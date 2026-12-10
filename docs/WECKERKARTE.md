# Weckerkarte 1.16.0

Für Lichtsignale und andere Automationen stehen pro Wecker und Tagestyp native HA-Binärsensoren zur Verfügung. Sie spiegeln **An/Aus** aus der Karte, auch für vorhandene Wecker von Maximilian und Paul. [Statusentitäten und YAML-Beispiele](STATUS_ENTITAETEN.md).

Die Integration führt Wecker zentral in Home Assistant aus. Dashboardkarten zeigen und ändern die zentral gespeicherten Daten. Der separat installierte Music Manager liefert die persönliche Musikauswahl.

## Anlegen und vollständig bearbeiten

Im Karteneditor beziehungsweise als Administrator unter **Zahnrad → Gesamte Karte bearbeiten** stehen dieselben fünf Schritte zur Verfügung:

1. **Tagestypen:** Zuerst den Namen des gesamten Weckers festlegen. Einen gemeinsamen Tagestyp übernehmen oder einen neuen Namen und Anzeigenamen, ein Symbol und die gültigen Wochentage festlegen. Optional Kalender und freie/gebuchte Tage wählen. Neue Übernahmen erhalten Musikverhalten und Ausschaltbestätigung aus der gemeinsamen Vorgabe; beide können je Karte angepasst werden.
2. **Musik:** Persönliches Musikkonto und eine oder mehrere freigegebene Sonos-Boxen wählen.
3. **Rollläden:** Optional Geräte und deren Zielpositionen wählen.
4. **Licht:** Optional Geräte wählen und einzeln einstellen oder eine passende Hue-Szene auswählen.
5. **Prüfen:** Im Home-Assistant-Karteneditor **Einrichtung übernehmen** wählen und danach die Dashboardkarte mit **Speichern** sichern. Unter **Gesamte Karte bearbeiten** übernimmt **Änderungen speichern** die Änderungen an der bereits vorhandenen Karte direkt.

Bis zum Speichern der Dashboardkarte sind es geprüfte Entwürfe, keine ausführbaren Wecker. Sie legen keine Music-Manager-Weckerzuordnung und keine verwendeten gemeinsamen Tagestypen an. Das Backend übernimmt die geprüfte Konfiguration beim Speichern des Dashboards; dafür muss der Browser anschließend nicht geöffnet bleiben. Entwürfe laufen nach 24 Stunden ab und können erneut geprüft werden. Abbrechen übernimmt keine neuen Bindungen. Fehler erhalten den Entwurf. Ein veralteter Entwurf überschreibt keine neuere Konfiguration. Eine vorhandene Karte behält ihre Kennung und Weckzeiten. Konto- oder Geräteänderungen werden auf allen Kopien derselben Karte sichtbar. Nur Administratoren dürfen die gesamte Karte bearbeiten; das Bedienen bleibt beim Eigentümer und bei Administratoren.

## Gemeinsame Tage

Der **Name** identifiziert den Tagestyp eindeutig in Verwaltung und Auswahl. Der **Anzeigename** wird auf der Weckerkarte dargestellt. Zum Beispiel können „Schultag Kinder“ und „Schultag Erwachsene“ beide den Anzeigenamen „Schultag“ haben. Alte Namen werden beim Update als Anzeigenamen übernommen; Kennungen, Uhrzeiten und Aktivierungen bleiben erhalten.

Name, Symbol, Wochentage, Kalender und die Regel für freie/gebuchte Tage gehören zum gemeinsamen Tagestyp. In jeder Karte bestehen weiterhin eigene Weckzeiten, Schnellzeiten, Aktivierungen, Musikschalter, Sonnenaufgangszeiten und Ausschaltbestätigungen.

Beispiel: **Schultag** bei Maximilian anlegen. Bei Paul im Setup **Gemeinsamen Tagestyp verwenden → Schultag → Tagestyp übernehmen** wählen. Paul erhält eine eigene Weckzeit. Wird später der gemeinsame Schultagskalender oder ein Wochentag geändert, erhalten beide Karten diese Regel. Der Tagestyp-Dialog weist darauf hin. Das Entfernen eines Typs aus einer Karte entfernt ihn nicht aus einer anderen Karte.

Vorhandene Tage werden beim Update übernommen. Identische gemeinsame Regeln werden zusammengeführt. Unterschiedliche Kalenderregeln bleiben getrennt. Kalenderzugriff wird für jeden verknüpften Eigentümer geprüft, bevor eine gemeinsame Änderung gespeichert wird.

## Gespeicherte Wecker verwalten und löschen

Als Administrator **Zahnrad → Wecker verwalten** öffnen. Die Ansicht zeigt zunächst **Ungenutzte**, mit **Alle** auch die verwendeten Wecker. Pro Wecker sind Name, Benutzer, Tagestypen mit Zeiten, Boxen und die aktuelle Dashboard- beziehungsweise Statuskartenverwendung sichtbar. **Aktualisieren** prüft die Verwendung erneut.

Beim gewünschten ungenutzten Wecker auf den Papierkorb klicken. **Wecker löschen** bestätigt den angezeigten Namen und Benutzer. Entfernt werden nur dieser Wecker, seine passende Music-Manager-Weckerzuordnung und zugehörige offene Konfigurationsentwürfe. Gemeinsame Tagestypen, andere Wecker und die persönlichen Musikfavoriten bleiben erhalten.

Solange eine aktuelle Dashboard- oder Statuskarte den Wecker benötigt, bleibt der Papierkorb deaktiviert. Entferne zunächst dessen Karten und aktualisiere die Übersicht. Ein aktuell laufender Weckvorgang oder ausstehender Musikstopp muss abgeschlossen sein. Der Server prüft vor jeder Löschung die Kartenverwendung und die geladene Revision erneut. Bei einem Fehler bleibt der Eintrag erhalten.

Die Verwaltung ist auch über **Wecker verwalten** im Platzhalter einer noch nicht eingerichteten Weckerkarte erreichbar. Damit können Administratoren aufräumen, wenn keine verwendete Weckerkarte mehr vorhanden ist.

## Tagestypen verwalten

Als Administrator **Zahnrad → Tagestypen verwalten** öffnen. Hier können gemeinsame Typen unabhängig von einer Karte angelegt, ihre Regeln bearbeitet und unbenutzte Typen gelöscht werden. Die Liste und der Bearbeitungsdialog zeigen, in welchen Weckerkarten und bei welchen Benutzern der Tagestyp verwendet wird. Zum Löschen eines verwendeten Typs muss er zunächst aus diesen Karten entfernt werden; aktive Typen können dabei eine Ausschaltbestätigung verlangen.

Im Bearbeitungsdialog (Stift) stehen außerdem **Musik → Immer an / In der Karte ein-/ausschaltbar** und **Ausschalten des Weckers → Mit einem Klick / Erst nach Bestätigung**. Diese Vorgaben gelten für neue Übernahmen des Tagestyps. Vorhandene Wecker behalten ihre individuellen Einstellungen, auch beim Update.

Mit **Musik und Ausschaltverhalten auf bestehende Wecker übernehmen** werden die beiden ausgewählten Werte beim Übernehmen auch in den aufgeführten bestehenden Weckern gesetzt. Bei **Immer an** wird deren Musik eingeschaltet. Weckzeiten, Aktivierungen, Schnellzeiten, Weckdauer und Gerätebindungen bleiben erhalten. Ohne diesen Schalter werden nur die Vorgaben geändert. Individuelle Anpassungen über **Gesamte Karte bearbeiten → Tagestypen** sind weiterhin möglich.

Beim Übernehmen eines bereits vorhandenen Typs bleibt dessen lokale Kennung erhalten. Identische Katalogeinträge werden zusammengeführt, ohne persönliche Weckzeiten zu entfernen. Wenn schon mehrere getrennte Wecker mit unterschiedlichen lokalen Kennungen bestehen, können diese bewusst im Karteneditor entfernt werden.

## Hue-Szenen je Lampe

Unter **Gesamte Karte bearbeiten → Licht → betreffende Lampe bearbeiten** steht die **Hue-Szene für diese Lampe**. Die Szene liefert deren gespeicherte Helligkeit, Farbe und gegebenenfalls Effekte. Mit **Individuell einstellen** wird wieder die manuelle Einstellung verwendet. Abbrechen verwirft die Änderung an der Lampe.

Es werden die gespeicherten Szenenwerte nur dieser Lampe übertragen. Ist ein Hue-Raum als Lichtgruppe ausgewählt, betrifft dies nur deren Mitglieder. Weitere Lampen derselben Szene werden nicht aktiviert. Die Zuordnung verwendet die tatsächlichen Hue-Ressourcen und wird einschließlich der Lampenrechte vor jeder Ausführung erneut geprüft. Reguläre Hue-Szenen werden unterstützt; Hue Smart Scenes bleiben ausgeschlossen.

Beim Sonnenaufgang werden dimmbare, in der Szene eingeschaltete Lampen zunächst auf 1 % gesetzt und anschließend mit der Szenenüberblendung bis zur Weckzeit aufgeblendet. Bestehende gemeinsame Hue-Szenen bleiben bis zur Bearbeitung verwendbar. Wenn alle benötigten Einzelwerte verfügbar sind, übernimmt das Setup sie automatisch auf die betreffenden Lampen.

## Kalender

Die gewählten Wochentage gelten immer. Ein Kalender fügt eine weitere Bedingung hinzu:

| Setup-Auswahl | Bedingung |
| --- | --- |
| Freie Kalendertage | Kein ganztägiger Termin an diesem Datum |
| Gebuchte Kalendertage | Mindestens ein ganztägiger Termin an diesem Datum |
| Ohne Kalenderprüfung | Nur die ausgewählten Wochentage |

Termine mit Uhrzeit zählen nicht, selbst wenn sie 24 Stunden dauern. Das Enddatum ganztägiger Termine ist exklusiv. Bei einem nicht erreichbaren Kalender pausiert der abhängige Typ; unabhängige Typen können weiterlaufen. Zur tatsächlichen Weckzeit wird der Kalender erneut abgefragt.

## Markierung für die nächsten 24 Stunden

Ein sehr leicht blauer Hintergrund des **gesamten Weckerbereichs** zeigt eine aktivierte, nach Wochentagen und Kalender passende Ausführung in den nächsten 24 Stunden. Ohne passende Ausführung bleibt der normale Hintergrund erhalten. Alle Symbole sind blau.

Bereits ausgeführte Wecker werden nicht erneut als ausstehend gezählt. Die Vorschau verwendet die Home-Assistant-Zeitzone und 24 tatsächlich verstrichene Stunden, auch bei Sommer-/Winterzeitwechseln. Nicht vorhandene Uhrzeiten beim Vorstellen der Uhr werden übersprungen. Die Anzeige aktualisiert sich regelmäßig und nach Änderungen. Es gibt keine Tagesüberschrift.

## Abspieldauer der Weckmusik

**Zahnrad → Weckmusik → Weckdauer** öffnen. Eine **Feste Dauer** mit Minuten oder **Wenn Titel endet** wählen und unten **Speichern** drücken. **Abbrechen** verwirft den Entwurf. Bereits gespeicherte Dauern bleiben beim Update erhalten. Die Musikauswahl enthält nur die Titel- und Senderauswahl.

Bei einer festen Dauer von 1 bis 1440 Minuten wird der gewählte Titel bei Bedarf wiederholt und zum geplanten Ende gestoppt. Beim Titelende spielt ein einzelner Titel mit ausgeschalteter Wiederholung vollständig aus; eine feste Abschaltfrist gibt es in diesem Modus nicht. Für Radiosender und die letzte Sonos-Wiedergabe ist eine feste Dauer erforderlich. Die Einstellung gilt für alle Tagestypen und Boxen dieser Weckerkarte. Bestehende Wecker behalten zunächst fünf Minuten.

Die feste Abschaltzeit wird in Home Assistant gespeichert und mit einem eigenen Timer ausgeführt. Nach einem Neustart werden ausstehende und überfällige Stopps erneut geplant. Gerätefehler bleiben sichtbar und werden erneut versucht. Die vorherige Wiederholungseinstellung wird nach einer festen Dauer wiederhergestellt.

## Laufende Einstellungen

Uhrzeit antippen und die Räder verwenden. Eine Schnellzeit übernimmt die Zeit sofort. Aktivierung und schaltbare Musik werden zentral gespeichert. Eine konfigurierte Ausschaltbestätigung wird auch serverseitig geprüft.

Unter dem Zahnrad stehen Weckdauer, Lautstärke 5–15 %, bis zu drei Schnellzeiten und Sonnenaufgang je Typ. Der Dialog ist höchstens 480 Pixel breit und passt sich kleineren Bildschirmen an. Unten im Dialog stehen Wecker-, Integrations- und UI-Kit-Version. Dimmbare Lichter werden beim Sonnenaufgang bis zur Weckzeit zur zugeordneten Zielhelligkeit aufgeblendet.

## Kompakte Statusübersicht

Die zusätzliche Karte **Wecker-Status** zeigt je Typ Symbol, An/Aus und die eingestellte Weckzeit. [Anleitung und YAML für zwei Karten nebeneinander](STATUSKARTE.md).

## Betrieb

Pro lokalem Tag, Typ und Phase wird höchstens einmal ausgeführt. Vollständig verpasste Wecker werden nicht nachgeholt. Musik stoppt nach der gewählten festen Dauer; ein überfälliger Stopp wird nach einem Neustart nachgeholt. Sonnenaufgang wird nicht über Mitternacht vorgezogen. Berechtigungen werden bei der Ausführung erneut geprüft.

Zeitpläne bleiben erhalten, wenn eine Dashboardkarte entfernt wird. Zum dauerhaften Beenden zuerst alle Tagestypen ausschalten und danach die Karte entfernen. Eine neu angelegte Karte mit derselben Weckerkennung ersetzt den vorherigen Zeitplan.

## Verwendung der Tagestypen aktualisieren

Unter **Zahnrad → Tagestypen verwalten → Aktualisieren** werden die gespeicherten Dashboardkonfigurationen erneut gelesen. Auch Karten in Abschnitten, Stapeln, bedingten Karten und Unteransichten sowie Statuskarten zählen. Jede gespeicherte Weckerkennung wird pro Tagestyp nur einmal gezählt, unabhängig von der Zahl ihrer Dashboardkopien. Entscheidend sind aktuelle Alarm- und Kartenkennung, nicht frühere Namen oder Aufrufe.

Ein gespeicherter Wecker ohne passende Dashboardkarte wird gesondert als **weiterhin gespeichert** aufgeführt. Für einen Typ ohne aktuelle Dashboard- oder Statuskarte ist **Löschen** auch bei solchen alten Einträgen verfügbar. Die Bestätigung nennt die gespeicherten Wecker, die zusammen mit dem Typ entfernt werden. Dabei werden deren Programme und passende Music-Manager-Weckerzuordnungen entfernt; andere gemeinsame Tagestypen bleiben im Katalog. Danach können auch diese ungenutzten Typen gelöscht werden.

Der Server prüft vor dem Löschen erneut alle Dashboardkarten und die bestätigten Weckerkennungen. Eine neu hinzugekommene Karte oder ein nicht lesbares Dashboard verhindert die Bereinigung. Aktuell laufende Weckaktionen und ausstehende Musikstopps müssen vor dem Bereinigen abgeschlossen sein. Die Prüfung selbst entfernt keine alten Programme automatisch.

Unter allen Tagestypen der Weckerkarte steht die Legende: **Blau hinterlegt: aktiv in den nächsten 24 Stunden.**

## Sonnenaufgang am Weckernamen erkennen

Bei eingeschalteter Sonnenaufgangsfunktion steht ein kleines blaues Sonnenaufgangssymbol direkt rechts neben dem Tagestypnamen. Der Hinweis am Symbol nennt die eingestellte Vorlaufzeit. Bei **Sonnenaufgang → Aus** verschwindet es nach dem Speichern. Das Symbol kennzeichnet die gespeicherte Funktion, auch wenn der Wecker selbst ausgeschaltet ist; die blaue Hintergrundfläche bleibt die Anzeige für eine Ausführung in den nächsten 24 Stunden.

## Fehlgeschlagene Weckaktionen

Unter **Fehlerdetails** stehen bei neuen Gerätefehlern Name und Entitätskennung des Geräts, Aktion und Fehlergrund. Der Kopf nennt Tagestyp, Zeitpunkt und **Wecken** oder **Sonnenaufgang**. Meldungen und Details sind ausschließlich für Home-Assistant-Administratoren sichtbar, auch in der Statuskarte. Das gilt unabhängig von delegierten Wecker-Verwaltungsrechten; Nicht-Admins erhalten die Diagnoseinformationen auch nicht über die WebSocket-Schnittstelle.

Unter der Meldung steht für Admins **Meldung quittieren**. Der Button entfernt den gespeicherten Fehler dauerhaft, auch nach einem Neustart und auf anderen geöffneten Karten. Weckzeiten, Aktivierung, Musik und laufende Stopptimer bleiben erhalten. Geräte werden dabei nicht geschaltet, und bereits erledigte Termine werden nicht erneut ausgeführt. Ist inzwischen ein neuer Fehler eingegangen, wird dieser zunächst geladen und kann anschließend gesondert quittiert werden.

Ohne Quittierung bleibt ein Gerätefehler über einen Home-Assistant-Neustart hinweg erhalten. Ein späterer erfolgreicher Durchlauf entfernt den bisherigen Gerätefehler. Eine vollständige Neukonfiguration verwirft alte Gerätedetails. Eingabe- und Berechtigungshinweise bei der normalen Bedienung bleiben für den jeweiligen Benutzer sichtbar.

Andere Geräteaktionen werden bei einem einzelnen Ausfall weiter ausgeführt. Die Fehleranzeige wiederholt keine Schaltbefehle. Alte Sammelmeldungen können nachträglich keine Gerätenamen liefern, da diese Informationen bisher nicht gespeichert wurden. Bei einem allgemeinen Integrationsfehler helfen Gerät, Aktion, Zeitpunkt und Fehlerklasse beim Abgleich mit dem Home-Assistant-Protokoll.

Seit **1.14.1** schreibt der Wecker jede neu fehlgeschlagene Geräteaktion selbst als Fehler in **Einstellungen → System → Protokolle**. Der Logger heißt `custom_components.wecker_manager.execution_errors`. Er nennt Wecker-/Kartenkennung, Tagestyp, Phase, Gerät, Aktion, Fehlerklasse und die Aufrufstellen. Externe Fehlermeldungen werden nicht ungefiltert übernommen. Erledigte Termine werden durch die Protokollierung nicht erneut ausgeführt. Vergangene Fehler lassen sich nicht rückwirkend ins Protokoll übertragen.

Bei neuen Musikfehlern stehen zusätzlich Quelle, Titel und der fehlgeschlagene Schritt in den Admin-Details, etwa **Lautstärke einstellen** oder **Weckmusik in Music Assistant starten**. Das Protokoll nennt auch die zuvor geprüfte Medienkennung. **MediaNotFoundError** weist auf einen von Music Assistant nicht gefundenen Medieninhalt hin; es belegt keine ausgefallene Box. Wähle die Weckmusik in der betroffenen Weckerkarte erneut aus und teste sie. Die Ursache eines fehlenden Katalogeintrags kann dieses Update allein nicht beheben. Bereits gespeicherte Fehler dieser Klasse erhalten den korrigierten Hinweis; damals nicht erfasste Quellen- und Titelangaben werden nicht ergänzt.

## Weckzeit nach einer Ausführung verschieben

Wird ein heutiger Wecker nach einem früheren Weckversuch auf eine andere Uhrzeit gestellt, wird dieser neue Termin berücksichtigt. Bei einer Weckzeit von 08:15 und zehn Minuten Sonnenaufgang liegen die neuen Lichtbefehle bei 08:05 und 08:15; die Rollladenfahrten liegen bei 08:15. Die 24-Stunden-Markierung sowie Light Manager und Shutter Manager verwenden dieselbe Vorschau. Wochentage, Aktivierung und Kalenderbedingungen gelten weiterhin.

Beim Update bereinigt der Neustart alte Ausführungsvermerke, die einen noch bevorstehenden Termin blockieren. Es werden keine vergangenen Weckzeiten nachgeholt. Ein unveränderter Termin bleibt auch nach Neustart oder Zeitumstellung vor doppelter Ausführung geschützt. Änderungen an Lautstärke, Musik oder Schnellzeiten sowie Aus-/Einschalten planen einen erledigten Termin nicht nochmals ein.


### Lichtsignale nach dem Schultagswecker

Im Setup unter **Licht** für jede Karte das passende Skript und ihren Schultag-Tagestyp auswählen. In den Wecker-Einstellungen unter diesem Tagestyp bis zu drei feste Uhrzeiten eintragen. Das Skript startet nur nach einem an diesem Tag ausgelösten, weiterhin eingeschalteten Schultagswecker. Wochentage und Kalenderregeln müssen gelten. Zeiten vor oder genau zur Weckzeit werden übersprungen. Abschließend die bisherigen separaten Zeitautomationen für die Lichtsignale deaktivieren und die Skripte behalten.
