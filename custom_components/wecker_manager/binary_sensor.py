"""Read-only alarm switch states for Home Assistant automations."""
import asyncio

from homeassistant.components.binary_sensor import BinarySensorEntity

from .day_types import day_definitions
from .wake_cards import EVENT, KEY


async def async_setup_entry(hass, entry, async_add_entities):
    """Publish each configured day type, including existing saved alarms."""
    entities = {}
    lock = asyncio.Lock()
    active = True

    async def synchronize(event=None):
        async with lock:
            if not active:
                return
            # Auth lookups can yield. Include owners added while they run, then
            # read and publish the current settings without another yield.
            owners = {}
            while active:
                missing = {record["binding"]["owner_id"]
                           for record in entry.options.get(KEY, {}).values()} - owners.keys()
                if not missing:
                    break
                for owner_id in missing:
                    owners[owner_id] = await hass.auth.async_get_user(owner_id)
            if not active:
                return
            present, added = set(), []
            for record in entry.options.get(KEY, {}).values():
                binding = record["binding"]
                owner = owners.get(binding["owner_id"])
                owner_name = getattr(owner, "name", None) or "Wecker"
                for day in day_definitions(record):
                    key = (binding["card_id"], day["id"])
                    present.add(key)
                    if key not in entities:
                        entities[key] = WakeEnabledSensor(entry.entry_id, *key)
                        added.append(entities[key])
                    entities[key].refresh(record, day, owner_name)
            for key, entity in entities.items():
                if key not in present:
                    entity.mark_unavailable()
            if added:
                async_add_entities(added)

    unsubscribe = hass.bus.async_listen(EVENT, synchronize)

    def stop():
        nonlocal active
        active = False
        unsubscribe()

    entry.async_on_unload(stop)
    await synchronize()


class WakeEnabledSensor(BinarySensorEntity):
    """Mirror the card's An/Aus setting; never start or modify an alarm."""

    _attr_should_poll = False
    _attr_available = False
    _attr_is_on = False
    _attached = False

    def __init__(self, entry_id, card_id, day_id):
        self._attr_unique_id = f"{entry_id}:{card_id}:{day_id}:enabled"

    def refresh(self, record, day, owner_name):
        binding = record["binding"]
        label = record.get("name") or "Wecker"
        if owner_name.casefold() not in label.casefold():
            label = f"{owner_name} {label}"
        title = day.get("display_name") or day["name"]
        self._attr_name = f"{label} {title} aktiv"
        self._attr_icon = day["icon"]
        settings = record["settings"]["types"].get(day["id"])
        self._attr_available = settings is not None
        self._attr_is_on = bool(settings and settings.get("enabled"))
        self._attr_extra_state_attributes = {
            "alarm_id": binding["alarm_id"], "card_id": binding["card_id"],
            "owner_id": binding["owner_id"], "day_type_id": day["id"],
            "day_type_name": day["name"],
            "time": settings.get("time") if settings else None,
        }
        if self._attached:
            self.async_write_ha_state()

    def mark_unavailable(self):
        # Keep registry identity and references if this type is added again.
        self._attr_available = False
        self._attr_is_on = False
        if self._attached:
            self.async_write_ha_state()

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        self._attached = True

    async def async_will_remove_from_hass(self):
        self._attached = False
        await super().async_will_remove_from_hass()
