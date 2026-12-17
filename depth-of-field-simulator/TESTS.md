# Prüfbericht

Stand: 11. Dezember 2026.

## Bestanden

- JavaScript-Syntax für `app.js` und `optics.js` geprüft.
- 9.571 mathematische Prüfungen über 810 Kombinationen aus fünf Brennweiten, neun Blenden, sechs Fokusdistanzen und drei Sensorformaten.
- Nah- und Ferngrenzen gegen unabhängig berechnete Dünnlinsen-Bildweiten und Strahlenkegel geprüft: An den Grenzen entspricht b dem c-Wert.
- b = 0 in der Fokusebene, hyperfokale Fernschärfe bis unendlich und Nahgrenze H/2 geprüft.
- Zunehmende Schärfentiefe beim Abblenden geprüft.
- Gleiche Vergrößerungsänderung bei festem Standpunkt und veränderte relative Größen nach Kamerabewegung bei gleichem Fahrradmaßstab geprüft.
- Browser lädt das Modul unter `/depth-of-field-simulator/` mit lokalen Assets.
- Alle drei Szenarien geprüft; Hyperfokalszenario zeigt 1,21 m bis unendlich.
- Perspektivvergleich 40/85 mm: Kamera von 1,40 m auf −2,65 m; Fahrradabstand von 3,60 m auf 7,65 m.
- Challenge: Start, Parametersperre, getrennte Rückmeldungen, erfolgreiche Lösung und Zurücksetzen geprüft.
- Fokus über Zahlenfeld und Motivtasten; beide zusätzlichen Sensorformate geprüft.
- Kamera, drei Motive und Fokus im Diagramm mit Pfeiltasten bewegt; Pflanze mit Zeiger gezogen, synchronisierte Entfernung und Bildbeschreibung bestätigt.
- Brennweite, Blende und Fokus an den Endpunkten geprüft. Die zusätzliche adaptive mm-Ausgabe wurde anschließend im Quellcode ergänzt und auf Zahlenwerte geprüft.
- Helle/dunkle Ansicht und Ein-/Ausstieg der kompakten Präsentationsansicht geprüft.
- Präsentationslayout bei 1280 × 720: beide Ansichten, vier Ergebniswerte und Reset innerhalb des sichtbaren Bereichs. Screenshot: `preview.jpg`.
- Mobile Ansicht bei 390 × 844: Dokumentbreite 390 px, kein horizontaler Seitenüberlauf; Diagramm scrollt separat.
- Keine Fehler oder Warnungen im Seitenprotokoll während der Browserprüfung.
- Vollständige Footer-Attribution mit dem öffentlich erreichbaren Vorgängermodul verglichen und übernommen.

## Prüfgrenzen

- Prüfung im integrierten Chromium-Browser, keine vollständige Safari-/Firefox-/Hardware-Matrix.
- Kompakte Präsentation geprüft; nativer Vollbildmodus wurde vom Prüf-Browser nicht aktiviert.
- Direktes Öffnen per `file://` war durch die URL-Regeln der Prüfoberfläche gesperrt. Die Website verwendet klassische lokale Skripte und relative Assets; benötigt weder Fetch noch Module oder einen Backenddienst.
- Keine Prüfung in PowerPoint/Web Viewer, auf echten Touchgeräten oder einer veröffentlichten GitHub-Pages-Version.
- Bildunschärfe ist eine visuelle Annäherung; die Tests bestätigen die dokumentierte Mathematik und ausgewählte Interaktionen, keine photometrische Übereinstimmung mit realen Objektiven.
- Keine Veröffentlichung und keine Änderungen an GitHub.
