# Änderungshistorie

## 22.12.2026 – v34 (Arbeitskopie, unveröffentlicht)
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
