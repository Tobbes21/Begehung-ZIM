# Änderungshistorie

## 23.12.2026 – v46 (veröffentlicht auf main)
- Helles Design auch bei automatischer Browser-Abdunklung, sparsame UI-Fotovorschaubilder mit Sichtnähe, begrenzter Parallelität und Sitzungscache, explizite Canvas-Freigabe nach Bildkodierung und beim Ansichtswechsel.
- Cache und HTML v46, keine Datenmigration; Originale, Editor-/Kartenauflösung, fachliche Funktionen, Exporte und Word-Vorlage unverändert. Belastungs-/Regressionsprüfungen siehe PERFORMANCE.md.

## 23.12.2026 – v45 (veröffentlicht auf main)
- Zweite Designrunde für Tablet: klarere Projektnavigation, Karten und Status, Auswahlzustände, Formulare, Buttons, Foto-Werkzeugleiste, Exportdialog und Einstellungen. Lokale Lucide-Icons, zusätzliche Accessibility-Verbesserungen nach Vercel Web Interface Guidelines. Direkte Aktion zum Löschen ausgewählter Fotomarkierungen samt Rückgängig.
- App-Shell, Manifest und Cache v45 abgestimmt; keine Datenmigration oder neue Laufzeitabhängigkeit. ZIM-Symbole, Fotogeometrie, fachliche Logik und Word-Vorlage unverändert.
- Chromium/Playwright, axe-core und Lighthouse verfügbar; Teststand siehe DESIGN.md. Physischer Android-/S-Pen-Test, Word-Sichtprüfung und Lesbarkeit bei Sonnenlicht offen.

## 22.12.2026 – v44 (veröffentlicht auf main)
- Bildbearbeitung startet bei allen Fotos (Neuer und Bestands-ZIM, Aufnahme/Dateiauswahl sowie Wiederöffnung) im Werkzeug „Auswahl“. Freihand nur durch ausdrückliche Auswahl des Werkzeugs.
- Cache und sichtbare Version v44. Keine Migration. JavaScript-Syntax, WebKit-Tablet-Test der Fotoübernahme und Werkzeugwahl bei beiden Positionstypen, simulierte Gesten-/Cache- und Exportregressionen bestanden. Physischer Samsung-/S-Pen-Test offen.

## 22.12.2026 – v43 (veröffentlicht auf main)
- Einheitliches, kontrastreiches Tablet-Design und größere Touch-Ziele, klarere Hierarchie und Gruppierung. Neue Projektsuche, Fortsetzen-Karte, Positionsfilter und Fortschrittsanzeige nach bestehender Vollständigkeitsprüfung.
- Fachlich gruppierte Maße/Equipment-Felder, zweizeilige Foto-Werkzeugleiste im Hochformat, breite Rückgängig-Aktion, Bildgröße unabhängig von Symbolpalette; Exportdialog und Einstellungen übersichtlicher, fixierte erste Equipmentlisten-Spalte.
- Cache und sichtbare Version v43, PWA-Farben abgestimmt. Keine Datenmigration, keine neue Laufzeitabhängigkeit, Word-Vorlage und Exportlogik unverändert. Designstandard siehe DESIGN.md.
- WebKitGTK mit synthetischen Daten im Hoch-/Querformat: Suche, Filter, Foto/Symbolpalette, Maße, Bestand, Exporte und Offline-Neustart bestanden. Simulierte Gesten-/Cache-Regressionen bestanden; physischer Samsung-/S-Pen-Test sowie axe-core/Lighthouse ausstehend.

## 22.12.2026 – v42 (veröffentlicht)
- Kleine Versionsnummer „v42“ unter dem App-Namen in der globalen Kopfzeile. Sie zeigt die tatsächlich geladene App-Datei an, auch offline. Versionsanzeige und Offline-Cache künftig gemeinsam erhöhen (AGENTS.md).
- Cache v42, keine Datenmigration. HTML- und Cache-Versionsabgleich, JavaScript-Syntax sowie simulierte Gesten-, FIA-/DSA-, Excel-, Backup- und Offline-Cache-Regressionen bestanden. Visuelle Prüfung am Tablet steht aus.

## 22.12.2026 – v41 (veröffentlicht)
- Frontfoto & Maße: Einfinger-Wischen auf freier Bildfläche scrollt die Seite im Auswahlmodus ohne aktive Markierung. Bei angewählter Markierung, anderen Werkzeugen und Symbol-Drag-and-Drop bleibt Scrollen über dem Foto gesperrt. S-Pen, Antippen zur Abwahl und Zweifingerzoom/-pan unverändert.
- Vertikale Scrollschwelle 8 CSS-Pixel; Scrollen folgt der Fingerbewegung ohne zusätzlichen Nachlauf. Bei Wechsel zum Zweifingerzoom werden Berührungspunkte auf die nun sichtbare Canvasposition umgerechnet.
- Cache v41. Keine Datenmigration. Syntax und simulierte Pointer-/Canvas-Tests für Scrollen, Auswahl, Zeichnen, Symbol-Drag/Drop, Stift und Pinch-Wechsel bestanden; FIA-/DSA-, Excel-, Backup- und Cache-Regressionen bestanden (simuliert). Echter Browser und physisches Tablet nicht geprüft, da Chromium-Binärdatei fehlt.

## 22.12.2026 – v40 (veröffentlicht, einschließlich v38/v39)
- DSA mit bereitgestelltem Foto als zusätzliche, eigene Bestands-Bildkarte in der Kategorie Dynamische Schriftanzeiger. Gespeicherter Typ „DSA“; Synchronisierung und Exporte über bestehende Bestandszuordnung.
- Cache v40 mit elf Bild-Assets. Öffentliche Verwendung der gelieferten Referenzbilder vom Nutzer bestätigt. Keine Migration.
- Syntax und Logiktest inkl. DSA-Auswahl, Zuordnung, Backup, erzeugter Excel-Datei und elf simulierten Offline-Cachepfaden bestanden; Browser-/Tablet-/S-Pen-Praxistest offen.

## 22.12.2026 – v39 (mit v40 veröffentlicht)
- Visuelle Bestandsmonitorauswahl mit zehn Referenzbildern der bereitgestellten FIA-Modellübersicht, ES/DS-Schaltflächen, textlichen Resttypen und Vorschau des gewählten Modells. TFT 24 und 65 Zoll ergänzt; bestehende Typbezeichnungen und Neuer-ZIM-Eingabe unverändert.
- Cache v39 mit zehn lokalen WebP-Assets. Keine Datenmigration. Bilder stammen aus der Nutzer-Vorlage; Freigabe für öffentliches GitHub vor Veröffentlichung v40 vom Nutzer bestätigt.
- Syntax und Logiktest inkl. Zuordnung, Backup, Excel und simulierter Offline-Cachepfade bestanden. Tatsächlicher Browser-/Tablet-/S-Pen-Test ausstehend.

## 22.12.2026 – v38 (mit v40 veröffentlicht)

- Bestands-FIA-Alt-Nummer mit Übernahme und laufender Synchronisierung über die Zuordnung; manuelle Werte bleiben erhalten. Equipmentliste übernimmt den wirksamen Wert nur für neue ZIM, KMZ-Details für verbundene und Bestandspositionen.
- Größere Auswahl beim Anlegen einer Position, orange Bestandslegende im JPG, Auswahl als Startwerkzeug für Bestandsfotos.
- Cache v38; keine zusätzliche Datenmigration.
- JavaScript-Syntax, Logiktest mit simuliertem DOM/Canvas, erzeugte XLSX-Daten und Farben des schematischen Beispielbildes geprüft. Lokaler Chromium nicht startbar, daher Browser-, Offline- und physischer Tablet-/S-Pen-Test noch ausstehend.

## 22.12.2026 – v37 (veröffentlicht)

- Bestands-ZIM mit fünf Erfassungsschritten, separater Nummerierung und orangefarbenen Lageplanmarkern ergänzt. Zuordnung zu neuen ZIM über dauerhafte IDs mit Bestätigung beim Ersetzen und Wiederherstellung des manuellen Anzeigertyps beim Trennen.
- Lageplanbearbeitung, JPG, KMZ, Foto-ZIP und Sicherung unterstützen Bestands-ZIM. Excel und Word schließen Bestandspositionen aus. Word-Vorlage unverändert.
- Cache v37. Bestehende Projekte bleiben nutzbar. Sicherungen mit Bestands-ZIM benötigen v37 oder neuer.
- Chromium im Tablet-Hochformat mit synthetischen Testdaten geprüft. Foto-Import, Frontfoto löschen und erneut importieren, Kartenauswahl nach simulierter Zweifingerdrehung, simulierte Stiftauswahl, Zuordnung, Typwechsel, Umsortieren, Löschen, Offline-Neustart und Wiederherstellung beider Sicherungsformate bestanden. Exportierte XLSX, DOCX, JPG und KMZ sowie ZIP-Dateinamen geprüft. Physische Kamera, Samsung-Tablet und S-Pen bleiben offen.

## 22.12.2026 – v36 (veröffentlicht)
- Lageplan: eigener Positionsbearbeitungsmodus mit Auswahl, Verschieben, Abwahl, explizitem Speichern und Abbrechen, auch in Großansicht.
- Entwürfe bleiben im RAM; erst erfolgreiche Projektspeicherung übernimmt Pins. Georeferenzierte Koordinaten und Exporte folgen, originale GPS-/EXIF-Daten und Positionsnummern bleiben erhalten.
- Cache v36; keine Datenmigration. Simulierte Tablet-Regression (720 × 1152) für mehrere Pins, Touch/Stift, Großansicht, Abbrechen, IndexedDB, JPG/KMZ und Offline-Neustart bestanden. Physischer Tablet-/S-Pen-Test offen.

## 22.12.2026 – v35 (veröffentlicht)
- Globale Seitenzoom-Sperre verstärkt (Viewport und Multi-Touch-Guard); nur lokale Foto-/Lageplan-/Luftbildgesten bleiben möglich. Browser-Test bestätigt gesperrte Zwei-Finger-Gesten in Projektmaske und Luftbildmenü, gemischte Berührungen, Einfinger-Scrollen und bestehende Bildgesten. Echter Tablet-Test noch offen.
- Luftbildauswahl als getrennte Ansicht bei neuem und bestehendem Projekt; Bahnhofsdaten und Speicheraktionen ausgeblendet.
- Zurück-Button unten; Übernahme kehrt ebenfalls zurück. Unbestätigte Luftbildauswahl verändert keine Bahnhofsfelder, bestehende Planentwürfe bleiben erhalten.
- Cache v35; keine Datenmigration.
- JavaScript-Syntax und simulierter Tablet-Browserregressionstest (720 × 1152) inkl. Luftbildgesten, Projektanlage/-bearbeitung, Export und Offline-Neustart bestanden. Kein physischer Gerätetest.

## 22.12.2026 – v34 (veröffentlicht, Commit 9f04630)
- Browser-Pinch in der App und in Dialogen unterbunden, Luftbildvorschau im Projektformular vergrößert.
- Word-Export filtert dokumentinternen Bearbeitungs- und Schreibschutz einschließlich Empfehlung. Vorlage unverändert.
- JPG-Export zeichnet gleich große Positionskreise mit einheitlicher Schrift und Randstärke ohne Abstandsprüfung oder Verschieben.
- Offline-Cache v34. Keine Datenmigration erforderlich.
- Geprüft in Chromium mit synthetischen Daten und simulierter Eingabe bei 800 × 1280 sowie ergänzend Dialoglayout bei 1280 × 800. Einfinger-Scrollen, Seitenzoom, Stiftauswahl mit anschließendem Fotozoom, Planzoom, Luftbildgesten mit simuliertem Bilddienst, Nordrichtung und Koordinaten, Offline-Neustart, Umordnen, Löschen, Sicherung und Wiederherstellung geprüft.
- ZIP mit 100 Positionen erzeugt, JPG mit engen Nachbarn visuell geprüft. DOCX-Struktur, Vorlageninhalt, Bildanker, Beschriftungen und Seitenumbrüche geprüft. Einzel-Export zusätzlich mit künstlichen Schutzmerkmalen geprüft. JavaScript-Syntax geprüft.
- Offen bleiben Praxistests mit Samsung-Tablet und S-Pen sowie die visuelle Seitenprüfung in Microsoft Word. Sehr nahe Marker können sich überdecken. Office kann weiterhin die geschützte Ansicht verwenden.

## 22.12.2026 – Codex-Übergabe
- AGENTS.md, PROJEKTKONTEXT.md, ROADMAP.md und diese Historie als dauerhafte Arbeitsgrundlage angelegt.
- Keine Änderung an App-Code, Word-Vorlage, Cacheversion oder Nutzerprojekten.

## App-Stand v33 – 21.12.2026
Basis-Commit: ebfb19631d28255729bbc701bc55dc47ba1a2f6e.
- Zwei-Finger-Drehung beim automatischen Luftbild; Nordpfeil in der sichtbaren Ansicht, im georeferenzierten Lageplan und im JPG-Export.
- Der vorherige Chat hat den tatsächlichen JPG-Export aus einer Beispiel-ZIP mit gedrehtem Luftbild geprüft; physischer Tablet-/S-Pen-Test nicht damit gleichzusetzen.
- Zum Übergabezeitpunkt wurden Cacheversion v33 und relevante Funktionen in index.html auf main verifiziert.
- Frühere Einzeländerungen sind im Git-Verlauf nachvollziehbar. PROJEKTKONTEXT.md fasst die fachlichen Anforderungen und bekannten Ist-Stand-Abweichungen zusammen; es ersetzt keine vollständige historische Commit-Liste.

## Format für kommende Einträge
Datum, App-Version, Zusammenfassung, Tests und bekannte Einschränkungen; offene Aufgaben separat in ROADMAP.md. Bei reiner Dokumentation keine Cache-Erhöhung.
