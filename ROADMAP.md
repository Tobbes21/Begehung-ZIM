# Roadmap – Vorschläge, noch nicht zur Umsetzung freigegeben

Stand 23.12.2026. Diese Liste enthält Diskussionsideen. Erst konkrete Freigabe des Nutzers macht daraus einen Entwicklungsauftrag. Bereits vorhandene Teilfunktionen zuerst überprüfen.

Abgeschlossener Entwicklungsauftrag: v46 Stabilität/Performance, inklusive Korrektur des erzwungenen Dunkelmodus. Veröffentlichung auf main vom Nutzer am 23.12.2026 freigegeben. Physischer Tablet-Test ausstehend.

| Priorität | Idee | Ziel / Abgrenzung |
|---|---|---|
| 1 | Position duplizieren | Equipment, Bereich, Gleis und Befestigung optional übernehmen; keine Fotos, individuellen Maße, Pins oder GPS kopieren. Bereichsvorbelegung existiert bereits. |
| 2 | Projektweite Vollständigkeitsprüfung | Alle offenen Angaben je Position anzeigen, direkt dorthin springen; einzelne Positionen werden bereits geprüft. v43 ergänzt Filter für offene Positionen und Fortschritt; eine detaillierte projektweite Fehlerliste bleibt offen. |
| 3 | Datensicherung und Wiederherstellung | Autosave/Backup bestehen teilweise; Papierkorb und Recover, Speicherwarnung, Export-Integrität prüfen. Kein Cloud-Zwang. |
| 4 | Export und Weiterverarbeitung | Equipmentliste entsteht aus der Begehung; keine vorhandene Equipmentliste als Voraussetzung. Word, Excel und spätere CAD-Weiterverarbeitung optimieren, ohne erneute Dateneingabe. |
| 5 | Interaktiver Lageplan | Pin-Detailvorschau, Filter, Entfernungsmessung, Nord-Reset, ggf. Wechsel Plan/Luftbild, GPS-Anzeige. Verschieben vorhandener Pins mit expliziter Speicherung ist in v36 umgesetzt. Bestehende Funktionen nicht erneut bauen. |
| 6 | Bildbearbeitung weiterentwickeln | Sperren, Ebenen-Sichtbarkeit, Ausrichtung, Winkel, Wiederholen, optionale zusätzliche Symbole, manuelles Unkenntlichmachen; Objektkopie existiert bereits. |
| 7 | Export ergänzen | DXF getrennte CAD-Layer mit Koordinatensystem; druckfertiges PDF. Genaue Formate vorab abstimmen. |
| 8 | Erfassungsblatt | Betriebliche Vorlage erhalten; nur abgestimmte Spalten, ggf. 0-IBN/Planer, Koordinaten nach Vorgabe. Nicht ohne Vorlagentest. |
| 9 | Optionale KI | Spracheingabe, Protokollentwürfe, Objekterkennung/Unkenntlichmachen; Nutzervalidierung, Datenschutz und Offline-Kern unverändert. |
| – | Mehrere Tablets | Mögliche Zusammenführung von Begehungen; Identitäts-/Konfliktkonzept vorher abstimmen. |

Offene fachliche Klärung: Soll die Lageplanfarben-/Nummerierung künftig pro einzelnem Bahnsteig (areaNo) oder wie im aktuellen Code pro Bereichskategorie erfolgen? Benennungen und Zuordnung zwischen Lageplan, Word, Excel und KMZ dabei konsistent halten.
