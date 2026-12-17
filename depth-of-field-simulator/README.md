# Focus & Depth of Field Lab

Ein interaktives Fototechnik-Labor von **Icaro Orengo** für das **Interactive Design Learning Lab (IDLL)**.

**Explore. Experiment. Understand. Create.**

Eine erste funktionsfähige Version mit deutscher Lehroberfläche, fotografischer Bildansicht und synchroner räumlicher Draufsicht. Statisches HTML, CSS und JavaScript; ohne Backend, Build-Schritt oder externe Laufzeitabhängigkeiten.

![Focus & Depth of Field Lab in der Präsentationsansicht](preview.jpg)

## Starten

ZIP entpacken und `depth-of-field-simulator/index.html` im Browser öffnen. Die übrigen Dateien und der Ordner `assets/` müssen zusammenbleiben. Alternativ einen lokalen Webserver im übergeordneten Ordner starten und `/depth-of-field-simulator/` öffnen. Die Browserprüfung dieser Version erfolgte über einen lokalen Webserver; direktes Öffnen per `file://` konnte in der Prüfoberfläche nicht getestet werden.

## Als unabhängiges GitHub-Pages-Modul einfügen

1. Den vollständigen Ordner **depth-of-field-simulator/** in die vorhandene Veröffentlichungsquelle des IDLL-Repositories kopieren. Das bestehende Modul `exposure-triangle-simulator/` bleibt erhalten.
2. Die Datei `index.html` muss direkt unter `depth-of-field-simulator/` liegen. Das ZIP selbst nicht als Website hochladen. Bei einer Pages-Quelle `/docs` gehört der Modulordner unter `/docs`; bei `/(root)` in die Repository-Wurzel.
3. Die bestehende Pages-Konfiguration verwenden. Relative Dateipfade funktionieren unter einer Repository-Unteradresse.
4. Nach dem eigenen Commit und dem erfolgreichen Pages-Lauf den neuen Modulpfad öffnen.

Beim bisherigen IDLL-Projekt wäre die erwartete Adresse nach der Veröffentlichung:

[Focus & Depth of Field Lab](https://vortiff.github.io/Interactive-Design-Learning-Lab/depth-of-field-simulator/)

**Diese Version wurde nicht veröffentlicht.** Der Link bezeichnet das vorgesehene Ziel, keinen bestätigten Live-Stand. Es wurden keine GitHub-Dateien oder Repository-Einstellungen geändert.

`README.md` ist bereits rohes Markdown. Den Dateinamen mit `.md` beibehalten; keine umschließenden Markdown-Codezäune hinzufügen. Die mitgelieferte `.nojekyll` ist optional; bei Integration in ein bestehendes Projekt dessen vorhandene Pages-Konfiguration beibehalten.

## Experimente

| Experiment | Lernziel |
| --- | --- |
| Motiv freistellen | Fokus auf Pflanze, Fahrrad oder Fassade setzen; Wirkung der Blende vergleichen. |
| Viel Schärfentiefe | Bei 24 mm und f/8 auf die exakte Hyperfokaldistanz fokussieren; Ferngrenze unendlich beobachten. |
| Perspektive entdecken | Zuerst nur Brennweite ändern; anschließend 40 mm und 85 mm bei gleichem Fahrradmaßstab durch unterschiedliche Kamerapositionen vergleichen. |
| Mini-Challenge | Bei 50 mm das Fahrrad akzeptabel scharf und beide anderen Motive mit mindestens 3 × c Unschärfekreis abbilden. Nur Blende und Fokus sind veränderbar. |

Die Challenge ist lösbar, zum Beispiel mit Vollformat, f/2,8 und Fokus 5 m bei den festgesetzten Startpositionen. Sie meldet die drei Bedingungen getrennt. „Challenge beenden“, ein anderes Szenario oder „Zurücksetzen“ hebt die Sperren auf.

## Bedienung

- **Brennweite:** 24–135 mm, tatsächliche Brennweite, keine Kleinbild-Äquivalenz.
- **Blende:** f/1,4, 2, 2,8, 4, 5,6, 8, 11, 16, 22. Berechnet werden die angezeigten Zahlen.
- **Fokus:** 0,60–40 m; Schieberegler, Zahlenfeld, Motivtasten oder orange Fokusebene.
- **Sensor:** Vollformat, APS-C oder Micro Four Thirds; Sensorbreite steuert den Bildwinkel, der jeweilige c-Wert das Schärfekriterium.
- **Raum:** Kamera und Motive im Diagramm ziehen oder unter „Kamera & Motive bewegen“ einstellen. Die Positionen sind Weltkoordinaten. Der jeweilige Abstand zur Kamera wird separat angezeigt.
- **Tastatur:** Pfeiltasten bewegen Diagramm-Elemente um 0,05 m, mit Umschalt um 0,50 m; Pos1/Ende wählen die Grenzen. Native Schieberegler sind ebenfalls mit der Tastatur bedienbar.
- **Zurücksetzen:** stellt das erste Szenario wieder her und beendet die Challenge. Ansicht und Präsentationsmodus bleiben erhalten, wie im bestehenden Modul.
- **Präsentation:** kompakte Unterrichtsansicht; versucht zusätzlich den nativen Vollbildmodus. Falls dieser nicht zugelassen ist, bleibt die kompakte Ansicht nutzbar. Erneut klicken oder Escape zum Beenden.
- **Mobile:** einspaltiges Layout; die Draufsicht lässt sich innerhalb ihres Bereichs horizontal scrollen. Alle räumlichen Änderungen sind alternativ über die beschrifteten Regler möglich.

## Rechenmodell

Alle optischen Längen werden intern in **Millimetern** verarbeitet. Eingaben für Raum und Fokus sowie die meisten Ergebniswerte erscheinen in **Metern**. Sehr geringe Schärfentiefen werden in **Millimetern** ausgegeben, statt als 0,00 m zu verschwinden. Angezeigte Werte sind gerundet; das Hyperfokalszenario verwendet intern den ungerundeten Wert.

| Symbol | Bedeutung |
| --- | --- |
| f | Brennweite in mm |
| N | Blendenzahl |
| s | Fokusentfernung ab idealisierter Linsenebene in mm |
| d | Objektentfernung ab idealisierter Linsenebene in mm |
| c | akzeptabler Zerstreuungskreisdurchmesser auf dem Sensor in mm |
| H | Hyperfokaldistanz in mm |
| b | tatsächlicher geometrischer Unschärfekreisdurchmesser im Modell in mm |

Die dünne Linse und ähnliche Dreiecke ergeben:

- `H = f² / (N · c) + f`
- `q = H − f`
- `D_nah = q · s / (q + s − f)`
- `D_fern = q · s / (q − s + f)` für `s < H`, sonst `∞`
- `Schärfentiefe = D_fern − D_nah`
- `b(d) = f² · |d − s| / [N · d · (s − f)]`

Die Verwendung von `q = H − f` hält Grenzen und Unschärfekreis im selben Dünnlinsenmodell konsistent. Die Fernentscheidung toleriert nur Rundungsfehler der Gleitkommarechnung. Bei Fokus auf H liegt die Nahgrenze bei H/2.

Lehrwerte für c: Vollformat **0,030 mm**, APS-C **0,020 mm**, MFT **0,015 mm**. Diese Werte sind Konventionen für die Schärfebeurteilung, keine universellen Auflösungsgrenzen.

Startbeispiel: 50 mm, f/2,8, Vollformat, Fokus 5 m → Nahgrenze **4,29 m**, Ferngrenze **6,00 m**, Schärfentiefe **1,71 m**, Hyperfokaldistanz **29,81 m**.

Fachlicher Hintergrund: [ZEISS – Depth of Field and Bokeh](https://lenspire.zeiss.com/photo/app/uploads/2022/02/technical-article-depth-of-field-and-bokeh.pdf).

## Bilddarstellung und Grenzen

Die Bildansicht ist eine Fotomontage aus drei getrennten, KI-generierten Motiven. Alle Assets werden lokal mitgeliefert. Jedes Motiv hat eine Entfernung und erhält eine separat berechnete Unschärfe. Die Motive sind flache Ebenen ohne interne Tiefenkarte. Boden und Umgebungsfläche dienen nur als ruhige visuelle Orientierung.

Die perspektivische Skalierung folgt einer Lochkameraprojektion: `Skalierung = Bildbreite · f / (Sensorbreite · Objektentfernung)`. Eine Brennweitenänderung bei festem Kamerastandpunkt verändert alle Motivgrößen im gleichen Verhältnis. Erst eine Kamerabewegung verändert deren relative Größen. Focus Breathing wird bewusst nicht nachgebildet. Der sichtbare Ausschnitt hat für alle Formate 16:9 und nutzt die Sensorbreite.

Der Sensorkreis wird in Bildpixel umgerechnet: `b_px = b_mm / Sensorbreite_mm · 1200`. Das Bild verwendet einen Gaußfilter mit `σ = b_px / 3`, begrenzt auf 36 px. Die Begrenzung betrifft ausschließlich die Darstellung; Schärfekriterien und Zahlenwerte verwenden weiterhin b. Das ist eine plausible Unschärfeannäherung, kein physikalischer Bokeh-Renderer. Verdeckungen an Kanten, Linsenfehler, Beugung, Focus Breathing und Sensorrauschen werden nicht simuliert. Die Helligkeit bleibt beim Abblenden konstant.

Der Wechsel des Sensorformats bei identischer Brennweite verändert den Ausschnitt und das c-Kriterium. Er ist **kein** Vergleich bei gleicher Bildgestaltung. Bei langen Brennweiten oder kurzen Abständen können Motive außerhalb des Bildausschnitts liegen.

Die Draufsicht zeigt den horizontalen Bildwinkel und den Bereich akzeptabler Schärfe. Motivmarkierungen sind Symbole, keine maßstäblichen Grundrisse. Die Raumachse reicht von −3 bis 25 m. Außerhalb liegende Fokus- und Schärfegrenzen werden am Rand abgeschnitten und im normalen Modus textlich erklärt. Die berechneten Zahlen bleiben vollständig.

## Gestaltung und Herkunft

Referenz: [öffentlicher Exposure Triangle Simulator](https://vortiff.github.io/Interactive-Design-Learning-Lab/exposure-triangle-simulator/), im Browser am 11. Dezember 2026 geprüft, sowie die lokal vorhandenen Vorgängerdateien.

Übernommen wurden die IDLL-Farbe **#E58A2C**, die helle und dunkle Farbpalette, Systemschrift, Bedienbezeichnungen, Präsentationsverhalten und die vollständige Footer-Attribution inklusive Name, Rolle, IU-Zuordnung und Jahresangabe. Der fachliche Modellhinweis wurde für das neue Labor angepasst. Dies ist ein neues unabhängiges Modul, keine Änderung des vorherigen Simulators.

Die Bilder wurden mit dem integrierten OpenAI-Bildwerkzeug erzeugt. Pfade und vollständige Prompts stehen in [ASSETS.md](ASSETS.md). Es wurde **keine Lizenz ausgewählt oder ergänzt**.

## Dateien

| Datei | Aufgabe |
| --- | --- |
| `index.html` | Deutsche Oberfläche, Lerntexte und unveränderte Footer-Attribution |
| `styles.css` | Responsive Gestaltung, Dark Mode, Präsentation |
| `optics.js` | Eigenständige Dünnlinsenrechnung und perspektivische Projektion |
| `app.js` | Steuerung, Fotomontage, Diagramm, Szenarien und Challenge |
| `assets/` | Drei lokale PNG-Motive und übernommenes IDLL-Favicon |
| `tests/optics.test.cjs` | Abhängigkeitfreie mathematische Tests für Node.js |
| `TESTS.md` | Prüfbericht und verbleibende Prüfgrenzen |
| `preview.jpg` | Verifizierte Präsentationsansicht |
| `ASSETS.md` | Herkunft und Erzeugungsprompts der Bilddateien |
| `.nojekyll` | Optionale statische Pages-Hilfsdatei |

## Prüfung und Datenschutz

Die Website benötigt Node.js nicht. Die mathematischen Tests können optional mit `node tests/optics.test.cjs` gestartet werden. **9.571 Prüfungen über 810 optische Kombinationen bestanden**, zusätzlich Prüfung der Browserinteraktionen und responsive Ansichten. Details: [TESTS.md](TESTS.md).

Keine Konten, keine Tracker, keine externen Schriftarten, keine Bildanfragen an Drittanbieter und keine Speicherung persönlicher Daten. Die expliziten Referenzlinks öffnen externe Fachinformationen erst beim Anklicken.
