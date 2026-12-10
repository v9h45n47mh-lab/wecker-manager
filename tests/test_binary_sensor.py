"""Alarm state entities follow saved cards, including additions and removal."""
import asyncio
from copy import deepcopy
import importlib
import sys
import types
from types import SimpleNamespace as NS
from unittest import IsolatedAsyncioTestCase
from unittest.mock import AsyncMock, Mock, patch

import test_wake_cards as wake_tests


class EntityStub:
    """The native entity attribute and lifecycle contract used by this platform."""
    @property
    def unique_id(self): return self._attr_unique_id
    @property
    def name(self): return self._attr_name
    @property
    def available(self): return self._attr_available
    @property
    def is_on(self): return self._attr_is_on
    @property
    def extra_state_attributes(self): return self._attr_extra_state_attributes
    async def async_added_to_hass(self): pass
    async def async_will_remove_from_hass(self): pass
    def async_write_ha_state(self):
        self.writes.append({'available':self.available,'on':self.is_on,
                            'name':self.name,'attributes':deepcopy(self.extra_state_attributes)})


class AlarmStatusTests(IsolatedAsyncioTestCase):
    @classmethod
    def setUpClass(cls):
        modules=patch.dict(sys.modules)
        modules.start();cls.addClassCleanup(modules.stop)
        wake_tests.WakeCardTests.setUpClass()
        module=types.ModuleType('homeassistant.components.binary_sensor')
        module.BinarySensorEntity=EntityStub
        sys.modules[module.__name__]=module
        sys.modules.pop('custom_components.wecker_manager.binary_sensor',None)
        cls.platform=importlib.import_module('custom_components.wecker_manager.binary_sensor')

    async def setup_platform(self):
        helper=wake_tests.WakeCardTests()
        hass,entry,owner,admin,paul,config,*_=helper.fixture()
        await helper.activate(hass,admin,config)
        listeners,unloaders,entities={},[],[]
        def listen(event,callback):
            listeners[event]=callback
            return lambda:listeners.pop(event,None)
        hass.bus.async_listen=Mock(side_effect=listen)
        entry.async_on_unload=Mock(side_effect=unloaders.append)
        def add(batch):
            for entity in batch:
                entity.hass=hass;entity.writes=[];entities.append(entity)
        await self.platform.async_setup_entry(hass,entry,add)
        async def finish_additions():
            for entity in entities:
                if not entity._attached:
                    await entity.async_added_to_hass();entity.async_write_ha_state()
        await finish_additions()
        async def changed():
            await listeners[helper.wake.EVENT](NS(data={'alarm_id':config['alarm_id']}))
            await finish_additions()
        return helper,hass,entry,owner,admin,paul,config,entities,changed,unloaders,listeners

    async def test_saved_switch_state_is_read_only_and_independent_of_calendar_or_date(self):
        helper,hass,entry,owner,admin,_,config,entities,changed,*_=await self.setup_platform()
        before=deepcopy(entry.options);hass.services.async_call.reset_mock();hass.mass.player_queues.play_media.reset_mock()
        self.assertEqual(len(entities),3)
        school=next(e for e in entities if e.extra_state_attributes['day_type_id']=='schultag')
        self.assertTrue(school.is_on);self.assertTrue(school.available)
        self.assertEqual(school.name,'Maximilian Wecker Schultag aktiv')
        self.assertEqual(school.extra_state_attributes['time'],'06:00')
        # A school-free calendar or a weekend does not alter the stored An/Aus switch.
        type(helper).now=type(helper).now.replace(day=14)
        hass.states.get('calendar.school').state='on'
        await changed();self.assertTrue(school.is_on)
        self.assertFalse(any(hasattr(school,name) for name in ['async_turn_on','async_turn_off','turn_on','turn_off']))
        self.assertEqual(entry.options,before)
        hass.services.async_call.assert_not_awaited();hass.mass.player_queues.play_media.assert_not_awaited()
        self.assertNotIn('execution_error',school.extra_state_attributes)

    async def test_school_switch_changes_live_and_each_child_keeps_an_independent_state(self):
        helper,hass,entry,owner,admin,paul,config,entities,changed,*_=await self.setup_platform()
        await helper.wake.set_enabled(hass,owner,config['alarm_id'],config['card_id'],'schultag',False,['schultag'])
        await changed();school=next(e for e in entities if e.extra_state_attributes['day_type_id']=='schultag')
        self.assertFalse(school.is_on);self.assertFalse(school.writes[-1]['on'])
        record=deepcopy(entry.options['wake_cards'][config['alarm_id']])
        record['binding'].update(alarm_id='paul_school',card_id='paul_card',owner_id=paul.id)
        record['name']='Paul';record['settings']['types']['schultag']['enabled']=True
        entry.options['wake_cards']['paul_school']=record
        await changed()
        paul_school=next(e for e in entities if e.extra_state_attributes['alarm_id']=='paul_school' and e.extra_state_attributes['day_type_id']=='schultag')
        self.assertTrue(paul_school.is_on);self.assertFalse(school.is_on)
        self.assertEqual(paul_school.name,'Paul Schultag aktiv');self.assertNotEqual(paul_school.unique_id,school.unique_id)
        await helper.wake.set_enabled(hass,owner,config['alarm_id'],config['card_id'],'schultag',True)
        await changed();self.assertTrue(school.is_on);self.assertTrue(paul_school.is_on)

    async def test_custom_day_addition_rename_removal_and_return_preserve_entity_identity(self):
        helper,_,entry,_,_,_,config,entities,changed,*_=await self.setup_platform()
        record=entry.options['wake_cards'][config['alarm_id']]
        school=next(e for e in entities if e.extra_state_attributes['day_type_id']=='schultag');original=school.unique_id
        days=helper.wake.day_definitions(record);days[0]['display_name']='Wochentag';record['days']=days
        record['settings']['types']['schultag']['time']='06:20'
        await changed();self.assertEqual(school.unique_id,original);self.assertIn('Wochentag',school.name)
        self.assertEqual(school.extra_state_attributes['time'],'06:20')
        custom=helper.custom_day(id='training',name='Training',display_name='Frühsport')
        record['days'].append(custom);record['settings']['types']['training']={'enabled':True,'time':'07:00'}
        await changed();self.assertEqual(len(entities),4)
        training=next(e for e in entities if e.extra_state_attributes['day_type_id']=='training');self.assertTrue(training.is_on)
        record['days']=[day for day in record['days'] if day['id']!='schultag'];record['settings']['types'].pop('schultag')
        await changed();self.assertFalse(school.available);self.assertFalse(school.writes[-1]['available'])
        record['days'].insert(0,days[0]);record['settings']['types']['schultag']={'enabled':False,'time':'06:30'}
        await changed();self.assertEqual(len(entities),4);self.assertEqual(school.unique_id,original)
        self.assertTrue(school.available);self.assertFalse(school.is_on)

    async def test_deleted_or_replaced_alarm_cannot_leave_an_active_status(self):
        _,_,entry,_,_,_,config,entities,changed,*_=await self.setup_platform()
        old=list(entities);record=entry.options['wake_cards'][config['alarm_id']]
        record['binding']['card_id']='replacement'
        await changed();self.assertEqual(len(entities),6)
        self.assertTrue(all(not e.available for e in old))
        self.assertTrue(all(e.available for e in entities if e not in old))
        entry.options['wake_cards'].clear();await changed()
        self.assertTrue(all(not e.available and not e.is_on for e in entities))

    async def test_disabled_entity_is_updated_before_being_added_and_no_write_occurs_after_removal(self):
        helper,_,entry,_,_,_,config,entities,_,_,listeners=await self.setup_platform()
        school=next(e for e in entities if e.extra_state_attributes['day_type_id']=='schultag')
        await school.async_will_remove_from_hass();count=len(school.writes)
        entry.options['wake_cards'][config['alarm_id']]['settings']['types']['schultag']['enabled']=False
        # Simulate the callback without the test platform reattaching it.
        await listeners[helper.wake.EVENT](NS(data={}))
        self.assertFalse(school.is_on);self.assertEqual(len(school.writes),count)

    async def test_reload_reads_current_state_and_unload_ignores_pending_events(self):
        helper,hass,entry,_,_,_,config,entities,changed,unloaders,listeners=await self.setup_platform()
        started,release=asyncio.Event(),asyncio.Event();original=hass.auth.async_get_user
        async def delayed(owner_id):
            started.set();await release.wait();return await original(owner_id)
        hass.auth.async_get_user=delayed
        pending=asyncio.create_task(listeners[helper.wake.EVENT](NS(data={})))
        await started.wait();counts=[len(e.writes) for e in entities]
        unloaders[0]();release.set();await pending
        self.assertNotIn(helper.wake.EVENT,listeners);self.assertEqual([len(e.writes) for e in entities],counts)
        entry.options['wake_cards'][config['alarm_id']]['settings']['types']['schultag']['enabled']=False
        hass.auth.async_get_user=original;fresh=[]
        await self.platform.async_setup_entry(hass,entry,lambda items:fresh.extend(items))
        school=next(e for e in fresh if e.extra_state_attributes['day_type_id']=='schultag')
        self.assertFalse(school.is_on);self.assertEqual(school.unique_id,entities[0].unique_id)

    async def test_failed_platform_unload_keeps_the_integration_and_scheduling_loaded(self):
        helper,hass,entry,*_=await self.setup_platform()
        hass.config_entries.async_unload_platforms=AsyncMock(return_value=False)
        frontend=types.ModuleType('custom_components.wecker_manager.frontend');frontend.async_unregister_frontend=AsyncMock()
        package=sys.modules['custom_components.wecker_manager']
        with patch.dict(sys.modules,{'custom_components.wecker_manager.frontend':frontend}),patch.object(helper.wake,'async_unload_wake_cards') as stop:
            self.assertFalse(await package.async_unload_entry(hass,entry));stop.assert_not_called()
            self.assertIn(entry.entry_id,hass.data['wecker_manager']);frontend.async_unregister_frontend.assert_not_awaited()

    async def test_successful_unload_removes_the_platform_before_stopping_the_integration(self):
        helper,hass,entry,*_=await self.setup_platform()
        frontend=types.ModuleType('custom_components.wecker_manager.frontend');frontend.async_unregister_frontend=AsyncMock()
        package=sys.modules['custom_components.wecker_manager']
        with patch.dict(sys.modules,{'custom_components.wecker_manager.frontend':frontend}),patch.object(helper.wake,'async_unload_wake_cards') as stop:
            self.assertTrue(await package.async_unload_entry(hass,entry))
            hass.config_entries.async_unload_platforms.assert_awaited_once_with(entry,['binary_sensor'])
            stop.assert_called_once_with(hass);frontend.async_unregister_frontend.assert_awaited_once_with(hass)
            self.assertNotIn(entry.entry_id,hass.data['wecker_manager'])

    async def test_queued_refresh_uses_the_switch_value_saved_during_an_auth_lookup(self):
        helper,hass,entry,_,_,_,config,entities,_,_,listeners=await self.setup_platform()
        started,release=asyncio.Event(),asyncio.Event();original=hass.auth.async_get_user
        async def delayed(owner_id):
            started.set();await release.wait();return await original(owner_id)
        hass.auth.async_get_user=delayed
        pending=asyncio.create_task(listeners[helper.wake.EVENT](NS(data={})))
        await started.wait()
        record=entry.options['wake_cards'][config['alarm_id']]
        record['settings']['types']['schultag']['enabled']=False
        release.set();await pending
        school=next(e for e in entities if e.extra_state_attributes['day_type_id']=='schultag')
        self.assertFalse(school.is_on);self.assertFalse(school.writes[-1]['on'])

    async def test_a_second_child_added_during_lookup_gets_the_correct_initial_entity_name(self):
        helper,hass,entry,_,_,paul,config,entities,_,_,listeners=await self.setup_platform()
        started,release=asyncio.Event(),asyncio.Event();original=hass.auth.async_get_user
        async def delayed(owner_id):
            started.set();await release.wait();return await original(owner_id)
        hass.auth.async_get_user=delayed
        pending=asyncio.create_task(listeners[helper.wake.EVENT](NS(data={})))
        await started.wait()
        record=deepcopy(entry.options['wake_cards'][config['alarm_id']])
        record['binding'].update(alarm_id='paul_school',card_id='paul_card',owner_id=paul.id)
        entry.options['wake_cards']['paul_school']=record
        release.set();await pending
        school=next(e for e in entities if e.extra_state_attributes['alarm_id']=='paul_school' and e.extra_state_attributes['day_type_id']=='schultag')
        self.assertEqual(school.name,'Paul Wecker Schultag aktiv');self.assertTrue(school.is_on)
