# Entwicklungsregeln – Begehung-ZIM

Lies zu Beginn jeder Aufgabe [PROJEKTKONTEXT.md](PROJEKTKONTEXT.md), [ROADMAP.md](ROADMAP.md) und [CHANGELOG.md](CHANGELOG.md). Prüfe den tatsächlichen Code; die Dokumentation ist Orientierung, keine Garantie über das aktuelle Verhalten.

## Arbeitsablauf
- Dieses Repository (Tobbes21/Begehung-ZIM) ist die maßgebliche App, nicht das separate Repository Begehung.
- Beginne auf dem neuesten Stand von main. Verändere nur den beauftragten Umfang. Ideen in ROADMAP.md sind keine Implementierungsfreigabe.
- Bei umfangreichen Änderungen zuerst Vorgehen, Risiken und Akzeptanzkriterien erklären; bei unklaren fachlichen Entscheidungen nachfragen.
- Arbeite für App-Änderungen in einem separaten Branch bzw. einer überprüfbaren Arbeitskopie. Zeige Diff und Testresultate. Kein Merge in main, Push oder Deployment ohne ausdrückliche Freigabe. Ein Wunsch nach Umsetzung allein ist keine Freigabe zur Veröffentlichung.
- Aktualisiere bei bestätigten Änderungen PROJEKTKONTEXT.md, ROADMAP.md und CHANGELOG.md soweit betroffen; dokumentiere Tests, offene Grenzen und Migrationsbedarf.
- Nutzerkommunikation und UI auf Deutsch.

## Unverhandelbare Anforderungen
- Zielgerät: Samsung-Tablet, überwiegend Hochformat; einfache, eigenständige iOS-inspirierte Optik, keine Liquid-Glass-Oberfläche. Gute Touch-Ziele, übersichtliche Formulare, seltene Funktionen in Untermenüs.
- Offline-first: bestehende Projekte, Fotos, Plan, Bearbeitung und Export müssen ohne Netz funktionieren, sobald benötigte Ressourcen lokal vorhanden sind. Netz nur für explizite Online-Funktionen (z. B. Luftbildabruf).
- Erhalte IndexedDB-Projekte, Originalfotos, Annotationen und Backups bei Updates. Keine Löschung, Änderung von Identitäten oder verlustbehaftete Migration ohne geprüfte Strategie.
- Finger und S-Pen müssen Symbole anwählen, verschieben und durch Antippen freien Bildes abwählen können. Nur im ausdrücklich gewählten Freihandmodus zeichnen. Bild/ Karte nur per Zweifingergeste bewegen/zoomen; Luftbildplanung zusätzlich drehen.
- ZIM-Design, Mastgestaltung, Ebenenfolge, Seitenverhältnisse und Exportverhalten gemäß PROJEKTKONTEXT.md bewahren.
- Word-Vorlage (zim-word-template.docx) nicht umgestalten, Seiten 1 und 2 unverändert lassen. Bearbeitete Bilder ab Seite 3, je ein Bild pro Seite, mit Positionsinfo; Symbole separat verschiebbar.
- Keine GPS-Genauigkeit versprechen, die nicht nachgewiesen ist. Koordinatenquelle, gemeldete Genauigkeit und Kontrollpunktabweichung unterscheiden.
- Repository ist öffentlich. Keine realen Begehungsdaten, Fotos, Zugangsdaten, personenbezogenen Daten oder internen Unterlagen hinzufügen. Testdaten synthetisch halten.

## Technische Prüfung
- Die App ist statisch und benötigt keinen Server-Build. index.html enthält UI und Anwendungslogik; sw.js verwaltet Offline-Cache.
- Bei Änderungen an App-Ressourcen Cacheversion in sw.js und die sichtbare Versionsnummer (#app-version) in index.html gemeinsam erhöhen und auf Übereinstimmung prüfen. Reine Markdown-Dokumentationsänderungen benötigen keine Cache-Erhöhung.
- Prüfe JavaScript-Syntax; teste betroffene Pfade und relevante Regressionen: neues/gespeichertes Projekt, Löschen/Reihenfolge, Touch/S-Pen soweit testbar, Lageplan, Export/Backup, Offline-Neustart. Bei Georeferenzierung mathematische Tests für Transformation und Nordrichtung durchführen.
- Teste auf Tablet-Hochformat und bei Bedarf Querformat. Automatisierte Desktop-/Touchsimulation ersetzt keinen echten S-Pen-Test; Grenzen offen benennen.
- Bei Exportänderungen tatsächlich erzeugte Dateien prüfen (ZIP-Inhalt, Word-Layer/Vorlage, Excel, KMZ oder Lageplan). Keine Veröffentlichung als getestet bezeichnen, falls nur Code gelesen wurde.
