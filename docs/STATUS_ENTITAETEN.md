# Weckerzustand für Lichtsignale und andere Automationen

Ab **1.15.0** erzeugt Wecker für jede gespeicherte Weckerkarte und jeden Tagestyp einen Binärsensor. Er liest direkt den gespeicherten **An/Aus**-Zustand der Karte und aktualisiert sich beim Umschalten. Bereits vorhandene Wecker erhalten die Statussensoren nach dem Update und dem Home-Assistant-Neustart automatisch. Neue Tagestypen werden auch ohne Neustart ergänzt.

## Maximilian und Paul

Öffne **Einstellungen → Geräte & Dienste → Wecker → Entitäten**. Suche für jeden der beiden Wecker den Eintrag mit dem passenden Namen und **Schultag aktiv** beziehungsweise deinem Anzeigenamen wie **Wochentag aktiv**. Die Benennung enthält den Benutzer und den Kartennamen, soweit der Benutzer nicht schon im Kartennamen steht.

Öffne die jeweilige Entität und kopiere ihre Entitäts-ID. Home Assistant erzeugt die ID aus dem Namen; bereits vergebene IDs können einen Zusatz erhalten. Für deine bisherigen Lichtsignale kannst du die beiden IDs in den Entitätseinstellungen selbst auf diese Namen setzen:

- `binary_sensor.m_wecker_schultag_aktiv`
- `binary_sensor.p_wecker_schultag_aktiv`

Es handelt sich um Statussensoren. Die früheren `input_boolean`-Helfer werden dafür nicht benötigt. Der Wecker wird weiterhin über seine Karte ein- und ausgeschaltet.

## Bedingung im Lichtsignal

Nach der entsprechenden Umbenennung prüft Maximilians Lichtsignal:

```yaml
condition: state
entity_id: binary_sensor.m_wecker_schultag_aktiv
state: "on"
```

Für Paul entsprechend:

```yaml
condition: state
entity_id: binary_sensor.p_wecker_schultag_aktiv
state: "on"
```

Ohne Umbenennung verwendest du jeweils die kopierte tatsächliche ID.

## Bedeutung des Zustands

| Zustand | Bedeutung |
| --- | --- |
| `on` | Der Tagestyp ist auf dieser Weckerkarte eingeschaltet. |
| `off` | Der Tagestyp ist auf dieser Weckerkarte ausgeschaltet. |
| `unavailable` | Der zugehörige Wecker oder Tagestyp ist nicht mehr vorhanden oder die Integration ist nicht geladen. |

Der Sensor zeigt den Schalterzustand. Ob der Wecker heute wegen Wochentag, Kalender oder eines bereits erledigten Termins tatsächlich ausführt, wird separat durch die Weckerlogik entschieden. Ein eingeschalteter Schultagswecker kann deshalb auch am Wochenende `on` sein. Bestehende Tages-/Kalenderbedingungen deiner Lichtsignale müssen zusätzlich gelten, wenn die Signale nur an tatsächlichen Schultagen laufen sollen.

Die Attribute nennen `alarm_id`, `card_id`, `owner_id`, `day_type_id`, `day_type_name` und die aktuell gewählte Uhrzeit `time`. Fehlerdetails und Musikkontodaten werden nicht als Statusattribute ausgegeben. Es gelten die normalen HA-Berechtigungen für Entitäten.

Entitätskennung und eigene Umbenennungen bleiben bei einem Neustart oder einer Änderung des Tagestypnamens erhalten. Wird ein Tagestyp entfernt, bleibt sein Statussensor als nicht verfügbar erhalten; eine spätere Wiederverwendung desselben Tagestyps auf derselben Karte reaktiviert ihn. Eine neu angelegte Ersatzkarte erhält eigene Sensoren.
