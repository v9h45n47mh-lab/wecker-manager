# UI-Kit-Prüfung für Wecker 1.16.1

Die Skript- und Tagestypauswahl verwenden die gemeinsamen Auswahlfelder. Die drei optionalen Signalzeiten verwenden das Zeitfeld des UI Kits.

Die Statussensoren verwenden die native HA-Entitätsverwaltung und benötigen keine zusätzlichen Bedienelemente in der Weckerkarte. Die Browserprüfung deckt Desktop- und Mobilbreiten in beiden Themes ab.

Musikquelle, Titel, Ausführungsschritt und die Erklärung zu nicht gefundener Musik verwenden dieselben unveränderten UI-Kit-Gerätezeilen. Die Browserprüfung prüft diesen Fall in Wecker- und Statuskarte bei 1100, 390 und 320 Pixeln in beiden Themes, einschließlich langer Entitätskennungen.

**Meldung quittieren** verwendet den gemeinsamen UI-Kit-Button und das bestehende Symbol `success`. Die Aktion steht unter den Fehlerdetails und passt auch auf schmale Mobilgeräte. Die Browserprüfung deckt Wecker- und Statuskarte bei 1100, 390 und 320 Pixeln in hellen und dunklen Themes ab. Sie prüft außerdem Live-Aktualisierung nach dem Quittieren sowie ausgeblendete Diagnosen für Nicht-Admins bei erhaltenen Wecker-Bedienfeldern.

Der Wecker bindet HA UI Kit 1.4.1 unverändert am Commit `393474e75869ba79195d800624a5a793a51fe2c4` ein. Der Build prüft die festgehaltenen Prüfsummen von JavaScript, CSS und Lizenz.

| Bereich | Verwendung |
| --- | --- |
| Einrichtungsschritte | Gemeinsame Navigation |
| Namen, Kalender, Kalenderbedingung, gemeinsame Tage | Gemeinsame Felder und Auswahlfelder |
| Wochentage | Gemeinsame Wochentagsauswahl |
| Zeilen, Text, Musikschalter, Buttons | Gemeinsame Komponenten und Schrift-/Farbregeln |
| Schnellzeiten | Gemeinsame Filterbuttons ohne eigene Farben, Schrift, Rahmen oder Innenabstände |
| Dialoge und Bestätigungen | Gemeinsame Dialogkomponenten |
| Geräteauswahl, Helligkeit und Farben | Gemeinsame Auswahl-, Bereichs- und Farbkomponenten |

Entfernt wurden die zusätzlichen 48-Pixel-Zeilenhöhen, die eigene 44-Pixel-Zeitbuttonhöhe, eigene Schriftgewichte, der eigene Buttonhintergrund und die graue Schnellzeitengestaltung. Die Musikzeile erhält keine abweichende Touch-Höhe mehr. Die Anordnung von Symbol, Text und Bedienelement bleibt weckerspezifisch; Gruppenabstände verwenden die UI-Kit-Tokens. Die Stunden-/Minutenräder bleiben eine eigene Weckerfunktion.

Die Browserprüfung vergleicht berechnete Schrift-, Farb- und Innenabstandswerte von Zeilentext, Schaltbutton, Schnellzeit und Musikschalter mit separat gerenderten unveränderten UI-Kit-Komponenten, jeweils auf Desktop und schmalen Displays in hellen und dunklen Themes. Screenshots prüfen außerdem Setup, Tagesdialog, 24-Stunden-Farben, vollständige Bearbeitung, zentrale Tagestypen-Verwaltung, Hue-Szenenauswahl und Einstellungen. Der separat installierte Music Manager wird über seine öffentliche Musikzeilen-Komponente eingebunden; dessen interner Shadow DOM wird nicht überschrieben.

Tagessymbole verwenden die primäre Theme-Farbe. Die 24-Stunden-Markierung verwendet dieselbe Farbe mit 14 % Deckkraft als Hintergrund des gesamten Weckerbereichs. Schrift, Innenabstände und gemeinsame Bedienelemente bleiben unverändert.

Weckdauer, Minuteneingabe und Aktualisieren verwenden unveränderte Auswahlfelder, Eingabefelder, Abschnitte und Buttons des UI Kits. Die Hintergrundlegende verwendet dessen Hinweistext. Die Browserprüfung deckt Dauer und Titelende in den Wecker-Einstellungen sowie die aktualisierte Verwendungsliste ausdrücklich ab.

Die Browserprüfung zeigt zusätzlich den geprüften Entwurf vor dem Home-Assistant-Speichern und die Bestätigung zum Aufräumen verwaister Wecker, jeweils auf Desktop und Mobilgeräten in beiden Themes. Name, Fortschrittsaktionen, Hinweis und Löschbestätigung verwenden die bestehenden UI-Kit-Komponenten.

Die Weckerverwaltung verwendet gemeinsame Zeilen, Filterbuttons, Hinweis- und Ladeanzeigen sowie den gemeinsamen Bestätigungsdialog. Browserbilder prüfen Liste und Löschbestätigung bei 1100, 390 und 320 Pixeln in hellen und dunklen Themes.

Musik und Ausschaltverhalten in der Tagestypenverwaltung verwenden die gemeinsamen Auswahlfelder. Die ausdrückliche Übernahme auf bestehende Wecker verwendet den gemeinsamen Schalter und Hinweistext. Browserprüfungen decken das Speichern nur der Vorgaben und die Anwendung auf vorhandene Wecker ab; Screenshots prüfen beide Bereiche bei 1100, 390 und 320 Pixeln in hellen und dunklen Themes.

Die Linie vor der Hintergrundlegende verwendet die gemeinsame Theme-Trennfarbe und den UI-Kit-Abstand für Abschnitte. Browserbilder prüfen die kräftigere 24-Stunden-Markierung und die Trennlinie in hellen und dunklen Themes bei Desktop- und Mobilbreiten.

Das Sonnenaufgangskennzeichen verwendet unmittelbar `icon('sunrise')` aus dem unveränderten UI Kit. Der lokale Layoutkontext setzt dessen Größenvariable `--fui-icon` auf 18 Pixel und die primäre Theme-Farbe auf Blau. Das SVG selbst wird unverändert übernommen. Browserbilder prüfen die Anzeige am Namen für Schultag und Wochenende in Desktop-/Mobilbreiten und beiden Themes; Funktionsprüfungen decken Abschalten, Abbrechen, eigene Tagestypen, bestehende Schultagsvorgaben und Live-Änderungen ab.

Die Fehlerdetails verwenden unveränderte UI-Kit-Hinweise, Abschnitte und Gerätezeilen. Browserbilder prüfen zwei gleichzeitige Gerätefehler sowie die Statuskarte bei 1100, 390 und 320 Pixeln in hellen und dunklen Themes. Gerätenamen und Meldungen werden als Text ausgegeben; lange Entitätskennungen brechen um.

Die Korrektur für verschobene Wecker verändert keine UI-Kit-Komponente oder Farbe. Die bestehende 24-Stunden-Markierung erhält wieder die korrigierten Vorschauwerte. Die Prüfung führt zusätzlich die tatsächlich gepinnten Vorschau-Module von Light Manager und Shutter Manager mit einem bereits ausgeführten und danach verschobenen Wecker aus.
