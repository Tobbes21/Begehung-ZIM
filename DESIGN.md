# Design- und Bedienstandard – v45

## Ziel
Eigenständige, iOS-inspirierte Arbeitsoberfläche für Samsung-Tablets, vorwiegend Hochformat. Kein Liquid Glass, keine Ablenkung, klare Lesbarkeit im Außeneinsatz. Offline-first; keine CDN-Abhängigkeiten, externen Fonts oder UI-Frameworks zur Laufzeit.

## Designsystem
- Heller neutraler Hintergrund `#edf1f5`, weiße Bedienflächen, blaue Hauptaktionen, dunkel lesbarer Text. Status zusätzlich ausgeschrieben, nicht nur durch Farbe.
- Konsistente Abstände, klar unterscheidbare Sektionen, flache Karten mit dezentem Rand. Häufige Aktionen direkt sichtbar, seltene in vorhandenen aufklappbaren Gruppen.
- Normale Touch-Schaltflächen mindestens 48 CSS-Pixel hoch; kompakte Positionsleiste und Filter mindestens 44 CSS-Pixel. Fokus sichtbar, keine rein farbliche Erkennung von Auswahl/Zustand. Reduzierte Animationen bei Systemvorgabe.
- Foto möglichst groß; Werkzeugleiste im Hochformat zweizeilig, Rückgängig breit rechts. Aufklappen der Symbolpalette verkleinert die Bildfläche nicht. Symbole, Gesten und Ebenen unverändert. Seit v44 startet jede Bildbearbeitung mit „Auswahl“; Freihand nur ausdrücklich wählen.
- Keine Vergrößerung der Eingabemaske, Pinch-Zoom nur auf vorgesehenen Bild-/Kartenausschnitten. S-Pen, Foto-Scrolling und Zoom-Grenzen gemäß AGENTS.md.
- Die Projektliste ist durchsuchbar, die Positionsliste nach Status und Art filterbar. Die Bearbeitungsansicht zeigt immer die gesamte Reihenfolge. Fortschritt basiert auf der bestehenden Vollständigkeitsprüfung, keine unabhängigen Statusdaten.
- Maße und Equipment sind in fachliche Gruppen gegliedert. Alle bisherigen Felder, Pflichtregeln, Auswahlmöglichkeiten und gespeicherten Werte bleiben erhalten.
- Exportoptionen in Dokumentation, einzelne Dateien und Sicherungen gruppieren. Keine Änderung der erzeugten Dokumente oder der Word-Vorlage.

## Werkzeuge für künftige Änderungen
- [Impeccable](https://github.com/pbakaus/impeccable): Richtlinien für Hierarchie, Konsistenz, Bedienung und Überarbeitung der Oberfläche; für die v43-Änderung anhand der veröffentlichten Anleitung verwendet.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): Regeln für Touch, Kontrast, Feedback und responsive Anordnung; anhand der veröffentlichten Anleitung verwendet.
- [Playwright](https://github.com/microsoft/playwright), [axe-core](https://github.com/dequelabs/axe-core), [Lighthouse](https://github.com/GoogleChrome/lighthouse): geplante Entwicklungstests, nicht an die ausgelieferte App binden. In dieser Umgebung fehlten Browser-Binärdatei bzw. Pakete; npm-Abruf war nicht möglich. Stattdessen echter WebKitGTK-Browser und bestehende Logiktests.
- [Lucide](https://github.com/lucide-icons/lucide): Orientierung für eine konsistente Icon-Sprache; vorhandene lokale SVG-Icons reichen aus und bleiben ohne neue Laufzeitabhängigkeit erhalten.

## Designrunde v45
- Startseite mit klarer Hauptaktion, kontrastreicher Fortsetzen-Karte und ruhiger Projektliste; Projektansicht mit stärkerer Navigation, kompakten Statusanzeigen und getrennten Kennzeichnungen Neu/Bestand.
- Konsistente Formgruppen, Auswahlzustände und Touch-Ziele, klarere Werkzeugleiste und direkter Löschknopf für ausgewählte Fotomarkierungen. Die Löschaktion nutzt die vorhandene Rückgängig-Logik. Auswahl bleibt Standardwerkzeug.
- Lokale Lucide-SVGs (29 Icons, Lizenz in `lucide-LICENSE.txt`), keine CDN- oder Framework-Abhängigkeit; fachliche ZIM-/Mast-Symbole bleiben unverändert. Geprüft nach [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines), Impeccable und UI/UX Pro Max.
- Status und Auswahl zusätzlich durch Text/Gestaltung erkennbar, stärkere Textkontraste, Screenreader-Beschriftungen, Skip-Link, sichtbare Fokuszustände und Unterstützung von `prefers-contrast`. Die gewollte Sperre des Browserseitenzooms bleibt bestehen; axe-core meldet sie bewusst als Einschränkung.
- Playwright 1.66.1, Chromium 158, axe-core 4.14.1 und Lighthouse 13.9.1 in separater Entwicklungsumgebung installiert, nicht Bestandteil der ausgelieferten App. Bis auf den gewollten Viewport-Zoom-Lock meldet axe-core in 17 geprüften Hochformatansichten keine weiteren automatisiert erkannten Verstöße; keine vollständige Barrierefreiheitszertifizierung.

## Abnahme vor Veröffentlichung
- Aktuelle main-Version und Cache-/HTML-Versionsgleichheit prüfen; hier v45 auf Basis v44.
- Tablet 800 × 1160 CSS-Pixel und Querformat/niedrige Viewporthöhe prüfen: keine seitliche Formularüberläufe, alle Aktionen erreichbar.
- Suche, Filter, Fortschritt, Auswahl und Reihenfolge, Foto/Symbolpalette, Maße, Bestand/FIA, Lageplan, Equipmentliste, Export/Backup, Offline-Neustart testen.
- In einer Umgebung mit Playwright-Browsern sowie axe-core und Lighthouse automatisierte Accessibility-/Performance-Prüfung nachholen; keine behauptete WCAG-Zertifizierung. Für echte Samsung-/S-Pen-Bedienung sowie Microsoft-Word-Sichtprüfung ist ein physischer Praxistest erforderlich.
- Keine neuen Funktionen ohne Freigabe und keine Veröffentlichung ohne ausdrückliche Freigabe. Die vorherige veröffentlichte Version bleibt bis dahin maßgeblich.

## Historische Prüfergebnisse v43
- JavaScript-Syntax, Cache v43/HTML v43 und Manifest-JSON: bestanden.
- Echte WebKitGTK-Browsertests mit synthetischen Testprojekten bei 800 × 1160 und 1160 × 800: Projektsuche, Filter, volle Reihenfolge im Bearbeitungsmodus, keine Veränderung der Positionsdaten durch Filter, Lageplan, Equipmentliste ohne Bestand, konstante Foto-Höhe beim Öffnen der Symbolpalette, Maßänderung und Summenberechnung, Bestandsreferenzen und DSA-Auswahl, erzeugtes ZIP/XLSX/Backup, Offline-Neustart nach Server-Sperre mit Originalfoto, Projekt und DSA-Cache bestanden.
- Zusätzliche gerenderte Ansichten: Start, Positionen, Foto, Maße, Lageplan, Equipmentliste, Export, Einstellungen, Bereichsauswahl.
- Simulierte Pointer-Gesten und bestehende FIA/DSA-/Zuordnungs-/Sicherung-/Excel-/Cache-Regressionen: bestanden.
- Berechnete Textkontraste ausgewählter Farbpaare: Haupttext 14,54:1, Sekundärtext 7,40:1, Primäraktion 8,00:1, Vollständig 6,34:1, Offen 6,01:1. Keine vollständige AXE-/Lighthouse-Prüfung.
- Word-Vorlage bytegleich mit v42; keine Änderung an Exportalgorithmen oder IndexedDB-Schema. Physischer Android-/S-Pen-Test, Word-Sichtprüfung, echte Außenanwendung und automatischer Accessibility-/Performance-Audit bleiben offen.

## Prüfergebnisse v45 (23.12.2026)
- Chromium/Playwright: 18 Hochformatprüfungen (17 Ansichten und Fotoübernahme) sowie 9 Querformatprüfungen (7 Ansichten, Fotoübernahme, vollständiger Offline-Neustart). Zusätzlich vollständige Hochformatregression vor den Accessibility-Korrekturen. Keine JavaScript-Seitenfehler in den abschließenden Prüfungen. Tatsächliche Browser-Touch-Ereignisse und simulierte Pen-Ereignisse für Auswahl/Abwahl erfolgreich, auch im Querformat. Logikregressionen zu Bestandsreferenzen, Zuordnung, Excel, Backup und Gesten erfolgreich. Fotoaufnahme per simuliertem Import, keine echte Kamera.
- axe-core: in den 24 geprüften Ansichten (17 Hoch-, 7 Querformat) einzig `meta-viewport` wegen der explizit geforderten Seitenzoom-Sperre. Automatisierte Prüfung, keine WCAG-Zertifizierung.
- Lighthouse 13.9.1, simuliertes Mobilgerät, isolierter Start: v44 Performance 93 / Accessibility 93 / Best Practices 100; v45 Performance 76 / Accessibility 94 / Best Practices 100. Sichtbarer Hauptinhalt in beiden Fällen nach etwa 2,5 s; Total Blocking Time 140 ms bzw. 800 ms. Messwerte sind Laborwerte mit variierender CPU-Auslastung (vorherige Messungen Performance 81 bzw. 75), kein Nachweis der Tablet-Geschwindigkeit. Nachprüfung auf Zielhardware empfohlen; keine riskanten Änderungen am Offline-Start nur für einen besseren Laborscore.
- Word-Vorlage bytegleich mit v44; kein Migrationsbedarf. Positions-, Foto-, Lageplan- und Exportlogik erhalten. Kein echter Samsung-, S-Pen-, Sonnenlicht- oder Microsoft-Word-Sichttest. Veröffentlichung von v45 auf main am 23.12.2026 vom Nutzer freigegeben.
