# v46 – Stabilität und Performance
23.12.2026 · Basis: GitHub main v45, Commit `940985b548fa73a0da35b403a3c7701209786386`.

## Umfang und Entscheidungen
- Chrome-Auto-Dark-Mode mit Meta-Tag und CSS `color-scheme: only light` ausdrücklich abwählen. Kein eigenes Dunkeldesign.
- Nur kleine UI-Fotovorschaubilder (Galerie, Projektkarte, Zuordnung, Lageplan-Miniatur) begrenzen: maximale Kante 600 px, IntersectionObserver mit 320 px Rand, 2 parallele Ladeaufgaben, 48 Einträge/8 MiB im flüchtigen Sitzungscache. Fallback ohne IntersectionObserver lädt mit gleicher Parallelitätsgrenze. Originaldatei, gespeicherte Editor-Vorschau, Canvas-Geometrie und Exportqualität bleiben unverändert. Kein neuer IndexedDB-Inhalt oder Schemawechsel. Kleine Vorschauen werden beim ersten Anzeigen erzeugt und danach im begrenzten Sitzungscache wiederverwendet.
- Große Canvas-Puffer nach erfolgreicher/fehlgeschlagener Blob-Kodierung und beim Schließen der Zeichenoberfläche freigeben. Vorhandenes ZIP-Streaming, atomare Speichertransaktionen und Cache-Installation bleiben unverändert. Keine spekulative Neustrukturierung von Lageplan/Gesten und Projektstart ohne Nachweis eines Engpasses.
- Equipmentliste entsteht aus der Begehung; keine Vorab-Importpflicht. ROADMAP und Projektkontext aktualisiert.

## Belastungstest
Realer lokaler Chromium 158 via Playwright, 800 × 1160 CSS-Pixel, DPR 1, Tablet-/Touch-Simulation, jeweils frischer Browserkontext und separate Testprojekte. Ein synthetisches Originalfoto (2000 × 1500 px, 464442 Byte) wird mit eigenen Foto- und Positions-IDs eingesetzt: pro Position zwei Positionsfotos (Frontfoto mit Symbol, Zusatzfoto) und ein Bereichsfoto; 20 % Bestand. Kein realer Bahnhof, keine Produktionsdaten. Alle Exporte werden wirklich erzeugt. Die Messzeiten sind einzelne Laborläufe, keine statistische Benchmark-Serie und kein Nachweis der Geschwindigkeit auf dem Samsung-Tablet. Keine tatsächliche Kamera.

| Positionen | Fotos | v45 ZIP-Export | v46 ZIP-Export | v45 Sicherung | v46 Sicherung | ZIP-Dateigröße (beide) |
|---:|---:|---:|---:|---:|---:|---:|
| 10 | 30 | 10.89 s | 9.80 s | 0.63 s | 0.54 s | 23.69 MB |
| 40 | 120 | 31.64 s | 25.69 s | 2.41 s | 2.15 s | 93.98 MB |
| 100 | 300 | 76.98 s | 75.16 s | 5.51 s | 5.67 s | 234.56 MB |

| Bereichsfotos im Projekt | v45 bereits geladene Vorschaubilder | v46 geladene Vorschaubilder (frühe Stichprobe) | Pixel v45 | Pixel v46 |
|---:|---:|---:|---:|---:|
| 10 | 10 | 3 | 24,300,000 | 810,000 |
| 40 | 40 | 5 | 97,200,000 | 1,350,000 |
| 100 | 100 | 6 | 243,000,000 | 1,620,000 |

- Eine 1800 × 1350 UI-Vorschau hat 2.43 Mio. Pixel, v46 600 × 450 = 0.27 Mio.; etwa 89 % weniger Pixel und theoretisch 1/9 RGBA-Puffer pro geladenem Bild. Die Summe sichtbarer decodierter Bilddimensionen ist **kein gemessener RAM-Verbrauch**. Browser können Bildpuffer selbst verwerfen. Die frühe Galeriestichprobe enthält nicht alle später sichtbaren Bilder; Laden weiterer Fotos beim Scrollen muss separat bestehen.
- Bei erstmaliger Erzeugung kleiner Vorschaubilder (insbesondere v45-Bestandsfotos) entsteht ein zusätzlicher Rechenaufwand; die erste kleine Vorschau kann später erscheinen. Bei wiederholtem Öffnen greift die begrenzte Sitzungscache-Wiederverwendung. Keine Behauptung, dass jede Interaktion schneller ist.
- Ergebnisse: 30/120/300 Originale je ZIP enthalten; Originalbeispiel über SHA-256 unverändert; bearbeitetes JPG beispielhaft in Originalauflösung 2000 × 1500, Word-Ebenenzahl korrekt (Bestand ausgeschlossen), Excel-XML vorhanden, Sicherungsdateien vollständig. ZIP- und Sicherungsgrößen sind in beiden Versionen identisch; dies allein ist kein vollständiger Bytegleichheitsnachweis des gesamten ZIPs. Keine JavaScript-Seitenfehler. Alle Testprojekte offline erneut geöffnet und Originalzugriff verifiziert.
- Cold-Start bis „Offline bereit“ (v45/v46): 850/703, 412/510, 334/299 ms. Offline-Neustart inkl. Projekt öffnen und Originalzugriff: 182/427, 225/703, 197/808 ms; Startzeiten schwanken, Offline-Neustart in diesen Läufen langsamer. Kein belastbarer Nachweis eines schnelleren App-Starts. Für Lageplan-Zoom waren Bild-Ladezeitpunkte nicht durchgehend vergleichbar; keine Geschwindigkeitsangabe. Der letzte v46-Durchlauf überlappte gegen Ende mit Start eines Update-Tests; Einzelmessungen als Richtwerte behandeln.

## Regressions- und Updateprüfung
- 19 Chromium-/Playwright-Hochformatprüfungen: 17 Ansichten, Fotoimport/Werkzeugstandard und vollständiger Offline-Regressionslauf. Auswahl/Abwahl mit echten Browser-Touch-Ereignissen und simulierten Pen-Ereignissen, Markierung löschen/rückgängig, Projekt-/Positionsfilter, Maße und Equipment, Lageplan, FIA-/DSA-Auswahl, Excel/ZIP/Sicherung. Keine Seitenfehler. axe-core hebt nur die beabsichtigte Sperre des Seitenzooms hervor (17 Ansichten), keine vollständige Barrierefreiheitszertifizierung.
- Zusätzliche Logik-/Pointer-Testfälle: Einfinger-Scrollen, Symbolkontakt, Freihand, Drop, Pinch-Wechsel, Stift und Abbruch, Bestandswerte, Zuordnung, Excel und Cachepfade bestanden.
- Update-Test am selben Origin von echter v45 auf v46: 2 Positionen (Neu/Bestand, Zuordnung, Annotation und Pins), 37 Fotos. Der erste Test-Reload erfolgte vor abgeschlossener Controller-Übernahme; nach explizitem Warten auf `controllerchange` war der Versionswechsel erfolgreich. Der v46-Cache war aktiv, nur v46-Cache verblieben; in IndexedDB gespeicherter Projekt-JSON exakt gleich. Originalgröße unverändert. Kein Browserdatenlöschen, keine Migration. Alte Galerie-Vorschau wird beim Scrollen korrekt geladen (max. 600 px), kein vollständiges Laden aller 36 Bereichsfotos vor dem Scrollen. Lageplan nach tatsächlichem Draw gezoomt; KMZ mit synthetischen Koordinaten und Bild erstellt.
- Offline nach Versionswechsel: Projekt erneut öffnen, 17.21 MB Backup erstellen und wiederherstellen (Positionen, 36 Bereichsfotos, Markierung, Zuordnung; Originalfoto der Wiederherstellung SHA-256-identisch). Word-Vorlage weiterhin bytegleich mit v45.
- Chromium CDP AutoDarkModeOverride aktiviert: dieselbe Projektansicht v45 dunkel (Hintergrundpixel RGB 35/38/41), v46 hell (237/241/245); berechnetes Farbschema `light only`. Samsung Internet/Android-Zielgerät kann sich unterscheiden, physischer Test offen.
- Kein echter S-Pen-, Kamera-, Microsoft-Word-Sichttest oder Messung von RAM/Temperatur/Akku auf Zielhardware. Erneute Geräteprüfung vor produktiver Begehung empfohlen. Veröffentlichung auf main am 23.12.2026 vom Nutzer freigegeben.

## Lighthouse (isolierte Wiederholungsmessung)
Lighthouse 13.9.1, Chromium 158, simuliertes Mobilprofil 800 × 1160, leere Projektliste, je ein Lauf ohne parallel laufende Lasttests. v45: Performance 87, Accessibility 94, Best Practices 100; v46: Performance 91, Accessibility 94, Best Practices 100. Largest Contentful Paint jeweils 2,4 s; Total Blocking Time 350 → 240 ms. Die Verbesserung ist ein Laborindikator, keine garantierte Gerätebeschleunigung; vorherige Messungen schwankten. Offline-Kern unverändert.
- Ergänzende Querformatprüfung 1160 × 800 CSS-Pixel: Start, Positionsübersicht, Fotoeditor, Lageplan, ausgewähltes Symbol – alle fünf bestanden einschließlich simulierter Touch-/Pen-Auswahl/Abwahl. axe-core wie im Hochformat nur beabsichtigte Seitenzoom-Sperre.
