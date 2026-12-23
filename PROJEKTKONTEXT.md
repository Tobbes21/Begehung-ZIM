# Projektkontext – ZIM Begehung

Stand der Übergabe: 22.12.2026. Zuletzt verifizierter App-Stand beim Anlegen dieser Dokumentation: Cache v33, App-Commit ebfb19631d28255729bbc701bc55dc47ba1a2f6e. Live: https://tobbes21.github.io/Begehung-ZIM/

## Veröffentlichter Stand v46 – Stabilität und Performance
- Basis: main-Commit `940985b548fa73a0da35b403a3c7701209786386` (v45). Veröffentlichung auf main vom Nutzer am 23.12.2026 freigegeben.
- Arbeitsablauf: Vor der Begehung sind meist kaum Auftragsinformationen vorhanden; die Equipmentliste entsteht erst aus der Begehung. Ziel ist eine einmalige Erfassung und die anschließende Weiterverarbeitung in Word, Equipmentliste und später CAD. Kein Equipmentlisten-Import zur Vorbereitung geplant.
- Helles Design ausdrücklich gegen automatischen Browser-Dunkelmodus abgesichert. Kleine UI-Vorschaubilder erst bei Sichtnähe laden, maximal 600 px Kantenlänge, höchstens zwei gleichzeitige Ladeaufgaben und begrenzter Sitzungscache. Originale, große Editor-/Lageplanvorschauen und Exportauflösung unverändert. Zeichenflächen nach Bildkodierung bzw. Schließen der Ansicht freigeben.
- Unverändertes IndexedDB-Schema, keine Datenmigration. Cache-/App-Shell v46. Prüfergebnisse siehe PERFORMANCE.md; echte Samsung-Hardwareprüfung noch ausstehend.

## Veröffentlichter Stand v45 – Designrunde
- Basis: verifizierter main-Commit `523b145f9771b50f2e333eeffbedfec32d72f220` (v44). Veröffentlichung auf main vom Nutzer am 23.12.2026 freigegeben.
- Zweite Designrunde nach DESIGN.md, mit Lucide-SVGs und verbesserten Kontrasten, Auswahlzuständen, Formularen und Navigation. Foto-Markierungen direkt löschbar, bestehende Undo-Logik bleibt erhalten. Keine Änderung an gespeicherten Daten, ZIM-Symbolen, Exportlogik oder Word-Vorlage. App-Shell/Cache v45, kein Migrationsbedarf.
- Automatisierte Chromium- und axe-core-Tests im Tabletformat, weitere Prüfergebnisse siehe DESIGN.md. Physischer Samsung-/S-Pen-Test ausstehend.

## Veröffentlichter Stand v44
- Bildbearbeitung startet grundsätzlich mit „Auswahl“ bei neuen und bestehenden ZIM. Gilt auch nach Fotoaufnahme/Dateiauswahl und beim Wiederöffnen. Freihand muss ausdrücklich aktiviert werden.
- Cache v44 und HTML-Version v44. Keine Migration; WebKit-Tablet-Test der Fotoübernahme, Werkzeugwahl und Wiederöffnung beider Positionstypen sowie simulierte Gesten-/Cache-/Exportregressionen bestanden. Physischer Samsung-/S-Pen-Test offen.

## Veröffentlichter Stand v43 – Design und Bedienung
- Siehe DESIGN.md für verbindliche Gestaltung und Teststrategie. Projektsuche, Positionsfilter, bestehender Vollständigkeitsstatus als Fortschritt, fachliche Feldgruppen, Foto-Werkzeugleiste und Exportdialog geordnet. Die Reihenfolgebearbeitung bleibt ungefiltert.
- App-Shell und Cache v43 gemeinsam erhöht. Kein neues Datenschema, keine neue Laufzeitabhängigkeit, bestehende Fachlogik und Word-Vorlage beibehalten.
- Basis: veröffentlichter main-Commit 479f1585163d06a8ea4d8e7b8b58995daba0fc42 (v42). Veröffentlichung auf main vom Nutzer freigegeben. Tests und offene Grenzen siehe DESIGN.md (WebKit-Hoch-/Querformat, simulierte Gesten, Export und Offline-Neustart bestanden).

## Veröffentlichter Stand v42
- In der globalen Kopfzeile steht klein unter „ZIM Begehung“ die Versionsnummer der tatsächlich geladenen App (v42). Sie ist Bestandteil der HTML-App-Shell, also auch offline korrekt; kein Abruf einer externen Versionsnummer. Bei Updates gemäß AGENTS.md Anzeige und Cache gemeinsam erhöhen.
- Cache v42, keine Migration. Versionsabgleich, Syntax und bisherige simulierte Gesten-, Export-/Backup- und Cache-Regressionen bestanden. Visuelle Prüfung und physischer Tablet-Test offen.

## Veröffentlichter Stand v41
- Frontfoto & Maße (Neuer und Bestands-ZIM): Mit einem Finger über freie Bildfläche scrollen, wenn „Auswahl“ aktiv und keine Markierung angewählt ist. Bei Symbolkontakt/aktiver Markierung oder anderen Werkzeugen kein Scrollen über dem Foto. Ein Symbol aus der Symbolleiste hineinziehen bleibt ein eigener Vorgang ohne Seitenscrollen. S-Pen-Bedienung sowie Bildzoom/-verschiebung mit zwei Fingern bleiben unverändert.
- Einfinger-Scrollen ab 8 CSS-Pixel vertikaler Bewegung, ohne zusätzlichen Nachlauf. Berührungspunkte werden beim Übergang zum Zweifingergestus aus Bildschirmkoordinaten neu berechnet. Andere Fotoansichten und Lagepläne unverändert.
- Cache v41, keine Datenmigration. JavaScript-Syntax und simulierte Gesten-/Canvas- und v40-Regressionsprüfungen (FIA/DSA, Excel, Sicherung, Cache) bestanden. Browser-/Samsung-/S-Pen-Praxistest offen.

## Veröffentlichter Stand v40
- DSA (Dynamischer Schriftanzeiger) als eigener Bestands-Anzeigertyp mit dem bereitgestellten Referenzfoto, separater Bildgruppe und Wert „DSA“. Zuordnung zum neuen ZIM, Equipmentliste und Sicherung nutzen dieselbe vorhandene Feldlogik. Neuer-ZIM-Eingabe unverändert.
- Cache v40, elf lokale Referenzbilder insgesamt; öffentliche Verwendung der gelieferten Referenzbilder vom Nutzer bestätigt. Keine zusätzliche Datenmigration.
- Syntax und Logiktest mit simuliertem DOM, DSA-Auswahl und Übernahme, Backup, erzeugte Excel-Daten sowie simulierte Installation/Abruf aller elf Bild-Cachepfade bestanden. Kein physischer Tablet-/S-Pen-Test, tatsächlicher Browser-Offline-Neustart noch offen.
- v38 und v39 gemeinsam mit v40 veröffentlicht.

## Veröffentlichter Stand v39
- Bestands-Anzeigertyp: Bildauswahl mit zehn Referenzausschnitten (FIA-LCD Typ 1–7, FIA-TFT 24/42/65 Zoll) aus der bereitgestellten DB-Modellübersicht, in Zuganzeiger und Informationstafeln unterteilt. ES/DS bei schon vorhandenen Varianten direkt auswählbar; dasselbe Frontbild stellt beide Varianten dar. Andere vorhandene Typen bleiben als Textauswahl erhalten, keine erfundenen Referenzbilder. TFT 24/65 Zoll als zusätzliche Bestandswerte ohne unbelegte ES/DS-Variante. Bisherige Datenwerte und Zuordnungslogik unverändert.
- Referenzbilder ohne die vollständige Vorlage in der privaten Arbeitskopie; Öffentliche Verwendung der Bildausschnitte für v40 vom Nutzer bestätigt. Lokale Assets in Service-Worker-Shell v39, keine Netzabfrage für Bildauswahl nach Cacheinstallation.
- JavaScript-Syntax und Logiktest mit simuliertem DOM: alle Typen, Auswahl/Abwahl, Übernahme in verbundenen neuen ZIM, Backup, erzeugte Excel-Daten sowie simulierte Installation/Abruf aller zehn Cachepfade geprüft. Kein realer Browser- oder Tablet-/S-Pen-Test, Chromium lokal nicht verfügbar. Keine Migration.

## Veröffentlichter Stand v38
- Bestands-ZIM: optionales Freitextfeld „Nummer FIA-Alt“ (auch Unbekannt/Keine), führende Nullen bleiben erhalten. Bei Zuordnung erscheint die Bestandsnummer im neuen ZIM und in dessen Equipmentlisten-Zeile sowie in KMZ-Details. Bei leerem Bestand bleibt die bisherige manuelle FIA-Nummer wirksam; nach Trennung gilt wieder der manuelle Wert.
- Auswahl Neuer/Bestands-ZIM: zwei große übereinander angeordnete Touch-Schaltflächen.
- Exportierte JPG-Legende nutzt dieselbe Farbfunktion wie Positionsmarker, Bestand orange #C2600A. Beim Öffnen eines Bestandsfotos startet Auswahl; bisheriges Startverhalten beim neuen ZIM bleibt unverändert.
- Keine neue Datenmigration: fiaNo ist bereits Bestandteil der gesicherten Positionsfelder. Cache v38. Logiktest mit synthetischen Testdaten und Canvas-Simulation, XLSX-Inhalt und Farben der simulierten JPG-Ausgabe geprüft. Echter Browser-/Tablet-/S-Pen-Test, tatsächlicher Canvas-Export und Offline-Neustart noch offen; lokaler Chromium-Binärpfad fehlt.

## Veröffentlichter Stand v37

- „Position anlegen“ bietet „Neuer ZIM“ mit dem bisherigen Ablauf und „Bestands-ZIM“ mit fünf Schritten. Der Bestandsablauf umfasst Bereich, Lageplan, Foto und Maße, optionale Zuordnung und weitere Fotos.
- Die Positionsliste nummeriert beide Typen getrennt. Im Lageplan hat der Bestand eine eigene Nummernfolge ab 1 und die Farbe #C2600A. Die bisherigen Bereichsfarben und Lageplannummern der neuen ZIM bleiben erhalten.
- Die Zuordnung speichert die dauerhafte ID des neuen ZIM. Die Zuordnungskarte zeigt neue ZIM mit Markierung und unterstützt Zoom, Verschieben und Rotation der Ansicht. Geografische Pin-Koordinaten bleiben bei der Auswahl erhalten. Ein neuer ZIM kann höchstens einem Bestands-ZIM zugeordnet sein. Das Ersetzen erfordert Bestätigung.
- Der Bestands-Anzeigertyp wird bei aktiver Zuordnung direkt aus dem Bestands-ZIM gelesen. Der vorherige manuelle Wert bleibt gespeichert und gilt nach Aufheben oder Löschen wieder.
- Die Lageplanbearbeitung übernimmt verschobene Bestands-Pins erst mit „Positionen speichern“. JPG und KMZ enthalten Bestands-ZIM. KMZ verwendet nur gültige Lageplan- oder GPS-Koordinaten. ZIP-Fotos erhalten den Namensbestandteil „Bestand“. Word und die Equipmentliste führen ausschließlich die dafür vorgesehenen Einzelpositionen der neuen ZIM. Der Typ des zugeordneten Bestands-ZIM erscheint in der Equipmentliste des neuen ZIM. Der bisherige Umgang mit Bereichsfotos bleibt erhalten.
- Bestehende Projekte werden als neue ZIM gelesen und erhalten beim Öffnen bei Bedarf Positions-IDs. Sicherungen mit Bestands-ZIM verwenden Formatversion 2 und benötigen mindestens App v37. Sicherungen im bisherigen Format 1 bleiben lesbar.

## Veröffentlichter Stand v36
Basis: veröffentlichter main-Commit v35 38b16a2af627ad1767837d5eb7ef4449956362e2.
- Lageplanübersicht und Großansicht bieten „Positionen anpassen“ bzw. „Positionen speichern“. Auswahl durch Antippen, Ziehen per Finger oder Stift, Abwahl auf freier Kartenfläche; Zwei-Finger-Zoom/Pan bleiben erhalten. Abbrechen verwirft den Entwurf; Wechsel/Export erfordert Speichern oder Abbrechen.
- Entwurf nur im Arbeitsspeicher, keine Änderung am Projekt bis zum erfolgreichen transaktionalen Speichern. Danach verwenden Lageplan, Sicherung und neue Exporte die neuen Pins. Georeferenzierte Standortkoordinaten werden neu abgeleitet; ursprüngliche GPS-/EXIF-Messungen bleiben unverändert. Positionsnummern und Zuordnung bleiben erhalten.
- Simulierter Tablet-Browsertest (720 × 1152) inkl. Touch-/Stiftauswahl, Verschieben mehrerer Pins, Abwahl, gespeicherter Datensatz vor/nach Speichern, Großansicht, Abbrechen, JPG/KMZ-Export und Offline-Neustart bestanden. Kein physischer Gerätetest.

## Veröffentlichter Stand v35
Basis: veröffentlichter main-Commit v34 9f04630095406e6bffb3d1383bb549f599b78bd6.
- Browser-Seitenzoom zusätzlich über feste Viewport-Skalierung und nicht-passiven Multi-Touch-Guard unterbunden. Nur zwei Berührungen innerhalb derselben expliziten Bild-/Kartensurface werden der lokalen Gestenlogik überlassen; gemischte Gesten werden blockiert. Einfinger-Scrollen bleibt erhalten. Simulierte Tests bestanden, Geräte-/Browser-Zoom-Override kann nur am echten Tablet geprüft werden.
- Die automatische Luftbildauswahl ist innerhalb des Projektdialogs eine eigene Ansicht; normale Bahnhofsfelder und Projektaktionen sind ausgeblendet. „Zurück zu den Bahnhofsdaten“ unten und Dialog-Abbruch führen zur Projektmaske zurück, ohne Eingaben oder das bisher gewählte/gespeicherte Luftbild zu verwerfen.
- Suchergebnisse werden erst bei Übernahme eines Luftbildes in Bahnhofsdaten übernommen; während der Auswahl erfolgen keine Projekt-Speicherungen. Luftbildübernahme kehrt ebenfalls zur Projektmaske zurück.
- Simulierter Tablet-Browsertest (720 × 1152, lokales WMS-Testbild) bestanden: Neu-/Bearbeitungsdialog, Zurück, Luftbildgesten, Georeferenzierung, Offline-Neustart. Physischer Tablet-Test offen.

## Veröffentlichter Stand v34
Commit 9f04630095406e6bffb3d1383bb549f599b78bd6.
- Die Seite und Dialoge erlauben natives Scrollen per Finger und unterbinden den Browser-Pinch über CSS. Die internen Gesten bleiben aktiv. Bei geöffnetem Luftbildbereich wird der Projektdialog breiter. Die Vorschau wächst proportional und bleibt im scrollbaren Formular.
- Der JPG-Lageplan verwendet für alle Positionskreise denselben Radius und Rand. Die längste Nummer bestimmt die gemeinsame Schriftgröße. Sehr nahe Kreise können sich überdecken, da ihre Koordinaten erhalten bleiben.
- Einzel- und Sammel-Word-Export entfernen in der Kopie von word/settings.xml gegebenenfalls documentProtection und writeProtection einschließlich Schreibschutzempfehlung. Die gelieferte Vorlage enthält beide Elemente derzeit nicht. Die geschützte Ansicht von Office bleibt unabhängig davon möglich.

## Zweck und Arbeitsablauf
Die deutschsprachige App dient der deutschlandweiten Vor-Ort-Dokumentation geplanter ZIM-Anzeiger an Bahnhöfen. Vorbereitung: Bahnhof/Projekt und Lageplan anlegen, ggf. automatisch georeferenziertes Luftbild abrufen. Vor Ort: Planungsbereich/Gleis, Position im Lageplan, Frontfoto, Symbole/Anmerkungen/Maße, Equipment und Standort erfassen, ggf. weitere Fotos. Im Büro: Excel/Equipmentliste, Bilder, bearbeitbare Word-Dokumentation, Lageplan und KMZ weiterverwenden. Ziel: minimale Begehungs- und Nachbearbeitungszeit, robuste Offline-Nutzung.

## Bedienung
- Tablet, überwiegend Hochformat, einfache iOS-inspirierte Gestaltung (Liquid Glass verworfen).
- Projektübersicht, Positionsliste, Lageplan, Equipmentliste. Positionen in der Übersicht umsortieren und löschen; sichtbare Nummern, Benennungen und Exporte nach aktueller Reihenfolge konsistent neu erzeugen. Frontfoto separat löschen und neu aufnehmen; kein Positionslöschbutton in Frontfoto/Maße.
- Großes Frontfoto unmittelbar nach Aufnahme bearbeiten; Maße und Equipment unterhalb per Scrollen. Häufige Auswahl sichtbar: Restzeitanzeiger, Zuganzeiger/Zugzielanzeiger, Gleisvoranzeiger; ZIM 2x32, 32, 2x43, 43; Mast, Dachabhängung, Dach-Ausleger. Weitere Varianten aufklappbar. ZHS/Uhr übersichtlich.
- Werkzeuggruppen ZIM, Mast, Sonstiges; Rückgängig rechts und breiter. Symbole einfügen/ziehen, anwählen, verschieben, löschen, proportional über Ecke skalieren. Antippen freier Bildfläche wählt ab und startet NICHT automatisch Freihandzeichnen. Finger und S-Pen sollen gleichermaßen funktionieren. Stifttaste als Radierer im Freihandmodus; Geräte-/Browserunterstützung in Praxis prüfen. Keine gelb-schwarzen Auswahlrahmen oder Kästen um Freihandzeichnung; dezenter Rahmen für ausgewählte Symbole. Foto nur mit zwei Fingern zoomen/verschieben, keine Anpassen-/Zoom-Buttons.

## Symbolgestaltung
- ZIM-Monitore ohne Mast (Vitrinen behalten Standfuß). Typbezeichnung vollständig innerhalb der blauen Monitorfläche, nicht darüber, ohne die frühere „4“ bei 2x32/2x43. Bestehende Monitorproportionen und rot/dunkel umrandete, blaue Optik erhalten.
- Vertikaler Mast ohne Beschriftung, Breite seitlich und Höhe nur oben unabhängig anpassen; separater leicht erreichbarer Verschiebegriff sinnvoll, keine Verbindungslinien zum Griff. Horizontalen Querträger als separates Symbol. Mast hinten, Querträger darüber, ZIM vorne. Leichte Transparenz der Körper, Beschriftung deckend.
- Word-Nachbearbeitung erfordert separate Bildebenen; Mast nachträglich hinter Monitor anordnen können. Keine Reduktion auf ein einziges zusammengefügtes Bild im Word-Export.

## Lageplan und Georeferenzierung
- Kleine Positionskreise, unterschiedliche Farben und eigene fortlaufende Nummern je Planungsbereich; Nummerierung lückenlos nach Löschung/Umsortierung. Aktueller Code gruppiert Lageplannummern nach area-Kategorie (z. B. alle Bahnsteige Bstg gemeinsam), nicht nach areaNo. Früher ausdrücklich gewünscht waren auch einzelne Bahnsteige verschiedenfarbig/nummeriert; diese Abweichung vor einer Änderung fachlich klären. Nicht stillschweigend ändern.
- Georeferenzierte Raster (GeoTIFF/unterstützte Projektionen, manuelle Referenzierung); automatisch Luftbild über Stationssuche und länderspezifische öffentliche WMS-Dienste. Kein QGIS-Zwang. Luftbild kann entfernt werden; Auswahl mit Zwei-Finger-Pan, sehr weitem Zoom und Drehung, ein Finger scrollt Menü. Nach Speicherung lokal verfügbar; Provider-Abruf und Stationsdaten müssen korrekt behandelt werden. Quellenhinweise im Export erhalten.
- Nordpfeil oben rechts, passend zu tatsächlicher Nordrichtung bei Rotation; im gespeicherten Lageplan und JPG-Export rendern. Nicht georeferenziert: Nordrichtung nicht ableitbar, keinen irreführenden Pfeil zeichnen. Lageplanpunktkoordinaten müssen auch nach Rotation geografisch konsistent bleiben. v33 ergänzt diese Dreh-/Nordpfeil-Funktion.
- Gewünschte Genauigkeit höchstens 3 m, keine Garantie durch Standard-GPS oder Luftbild. Frontfoto aus 5–15 m Entfernung ungeeignet als exakter ZIM-Standort. Standort separat direkt am ZIM erfassen; Live-Genauigkeit anzeigen, Nutzer bestätigt, GPS-Warmup optional. Bei gültigen Lageplan-Koordinaten bevorzugt diese verwenden. Pflichtprüfung bei aktivierter GPS-Erfassung und fehlender Standortquelle. EXIF-Koordinaten des Fotos sind keine separate Positionsmessung.
- Einstellungen derzeit: gps, mapCoordinates, gpsWarmup. Standortdaten und Quellen/Genauigkeit transparent behandeln.

## Export
- ZIP mit Excel-Equipmentliste und Lageplan-JPG (mit farbigen Markern, Legende, Nordpfeil bei Georeferenzierung), Originalfotos und bearbeiteten JPGs in Ordnern nach vollständigem Planungsbereich (z. B. Bahnsteig 1); übliche Fotobenennung erhalten, Nummern auf Export nach Umsortierung/Löschung aktualisieren.
- Word: unveränderte zwei Vorlagenseiten, bearbeitete Fotos ab Seite 3, ein Foto pro Seite, über dem Foto Bahnsteig/Planungsbereich, Gleis, Positionsnummer im Lageplan, ZIM-Variante. Originalfoto plus separate verschiebbare grafische Layer. Vorlagengestaltung inkl. Schrift/Symbole/Größen nicht verändern. Nicht behaupten, dass alle Layer native editierbare Word-Vektoren sind; aktuelle Word-Implementierung verwendet separate Bildobjekte.
- KMZ mit erfassten ZIM-Standorten und zugehörigen bearbeiteten Bildern/Metadaten; offline erzeugbar bei lokal vorhandenen Daten. Separater Projektbackup/Restore.
- Ausgefülltes betriebsspezifisches Erfassungsblatt, DXF und PDF-Lageplan: Ideen, nicht als bereits umgesetzt annehmen.

## Architektur und Orientierung im Code
- Statische Single-Page PWA: index.html (HTML, CSS, JS), manifest.json, Icons, sw.js (Cache-Version und App-Shell). Host GitHub Pages im main-Branch, root. Keine Backend-Pflicht.
- IndexedDB mit Projekten und Assets; Originale und Vorschauen getrennt; Annotationen als Objekte. Einstellungen lokal. PDF-Rendering über mitgelieferte pdf.min.mjs/pdf.worker.min.mjs. stations.json und Lizenzdateien, Word-Vorlage lokal.
- Relevante Funktionen: newProject/newPosition, normalizePositionNumbers/initializeMapNumbers, missing/stepStates, createSurface/editorTools/drawSymbol/drawObject, fitGeoref/geoToWgs/airGeo/airEnvelope/geoNorthAngle, setupAirPlanner, renderSketch/drawNorthArrow, renderPhoto, makeWorkbook/makeWordDocument/wordPhotoLayers/makeKmz/makeDropboxZip/makeBackup/restoreBackup.
- Tests und genaue Browserunterstützung am aktuellen Repo prüfen; die früheren lokalen Testartefakte sind nicht automatisch im GitHub-Repo enthalten. Kein bestehender Gerätestest wird durch diese Dokumentation garantiert.

## Zusammenarbeit
Der Nutzer bespricht Ideen und UI/Arbeitsablauf zunächst mit ChatGPT, anschließend können klar abgegrenzte Entwicklungsaufträge an Codex übergeben werden. GitHub ist gemeinsame Quelle für Code und dokumentierte Entscheidungen; Änderungen nach Freigabe dort zusammenführen. Keine Veröffentlichung ungefragter Ideen.
