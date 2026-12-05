# CLAUDE.md

Lern-App für die Kendo-Kyu-Prüfungen. Zielgruppe: Kendo-Anfänger, Nutzung vor allem auf dem Handy. Alle Texte in der App sind Deutsch.

## Architektur

- Statische Seite ohne Build und ohne Abhängigkeiten. `index.html` lädt `anim3d.js`, danach `app.js` (klassische Scripts, kein ES-Modul).
- `anim3d.js` definiert globale Konstanten (`EX`, `scene`, `poseAt`, …). `app.js` läuft in einem `{ }`-Block und darf keine gleichnamigen Top-Level-Namen anlegen.
- Am Ende von `anim3d.js` steht ein `module.exports`-Guard, damit `tools/render-sheets.js` die Engine in Node laden kann.
- PWA: `manifest.webmanifest`, `sw.js` (Netz zuerst, Cache als Rückfall), Icons in `icons/`: Quelle `icon.svg` (Shinai vor roter Sonne, realistisch mit Verläufen, vom Nutzer gewählt), daraus `icon-192/512/180.png`; `icon-maskable.svg` ist dasselbe Motiv auf 86 % verkleinert für die runde Android-Maske (`icon-maskable-512.png`). PNGs mit `rsvg-convert` erzeugen. Bei neuen Dateien die Liste `FILES` in `sw.js` ergänzen und `V` hochzählen.

## Animations-Engine (`anim3d.js`)

- Eigene kleine 3D-Engine, die SVG ausgibt: Kapseln (`seg`) und Kugeln (`ball`), perspektivische Kamera, Sortierung nach Tiefe (Maleralgorithmus), IK mit zwei Gelenken für Arme und Beine.
- Weltkoordinaten in Metern: x = rechte Seite der Figur, y = oben, z = nach vorne. Die Figur ist etwa 1,7 m groß. Der Angreifer (`k`) steht bei z = 0 und blickt nach +z, der Partner (`m`) steht gegenüber mit `yaw: Math.PI`.
- Posenfelder (`BASE`): `rf`/`lf` Fuß-z, `rfx`/`lfx` Fuß-x, `rh`/`lh` Fersenhebung, `lx/ly/lz` linke Hand relativ zur Hüfte, `dx/dy/dz` Richtung des Shinai, `yaw` Körperdrehung, `f` Trefferblitz, `kv` Sichtbarkeit des Ausrufs, `sq` Hocke in Metern (Hüfte sinkt, Knie öffnen sich), `bend` Vorneigen des Oberkörpers in Radiant, `oh` rechte Hand lässt los (Sagetō). Neue Felder immer in `BASE` eintragen, sonst interpoliert `lerp` sie nicht.
- Abläufe entstehen mit `seq(base, [[dauer_ms, patch, beschriftung, ausruf, durchgang], …])`. Jede Pose ist ein Haltepunkt: Die Bewegung bremst dorthin ab und beschleunigt danach wieder. Eine Dauer von 1 ms wirkt als Schnitt (z. B. Ayumi-ashi springt nach den Schritten vorwärts zurück an den Start, weil nur vorwärts geprüft wird). Ist `durchgang` gesetzt (z. B. `"",1`), ist die Pose nur ein Wegpunkt, an dem die Bewegung mit Schwung durchläuft. Wegpunkte nutzen für alles, was nur den Weg vorgibt (Zwischenpose über dem Kopf, seitliches Kippen vor dem Schlag), sonst entsteht dort eine sichtbare Pause. Die Dauern links und rechts eines Wegpunkts so wählen, dass sie zum Drehwinkel passen, sonst ruckt es.
- Die Schwertrichtung wird per Winkel gemischt (`slerpDir`), Hände linear. Bewegen sich in einem Abschnitt beide Füße, tritt automatisch der Fuß in Bewegungsrichtung zuerst und der andere folgt zeitversetzt (`stepFeet`). Die Figur schreitet dadurch, statt zu gleiten. Fußpositionen in den Posen also einfach als Endstand angeben. `aim(ziel, hand, länge)` berechnet Schritt und Schwertrichtung so, dass die Spitze das Ziel trifft. Damit landen Men, Kote, Dō und Tsuki auf dem Partner.
- Körpermaße: Arme je 0,34 m (Schulter bis Griff 0,68 m, `ARM`), Beine Hüfte bis Knöchel höchstens 0,76 m. `reach()` zieht die Hände zur Schulter, wenn die rechte Hand (0,24 m vor der linken auf dem Griff) sonst nicht erreichbar wäre; `aim()` nutzt das automatisch. Freie Posen mit gestrecktem Shinai mit `reach({...})` schreiben. Bei weitem Stand senkt `figure()` die Hüfte automatisch, die Hände bleiben (Treffpunkte stabil).
- Bokuto Kihon 1 und 2 folgen „Bokuto ni yoru Kendo Kihon-waza Keiko-ho“ (Text nach den Vorgaben des japanischen Verbands, wortgleich bei Kaminarikan): Nach jedem Treffer geht Kakarite einen kleinen Schritt zurück in Chūdan (Zanshin), dann einen weiteren Schritt auf den Ausgangsplatz (`zanStep`: erst die Füße mit erhobener Klinge als Wegpunkt, dann Chūdan, sonst fährt die Klinge durch den Kopf des Partners). Kote: Motodachi hebt die Spitze leicht (nicht seitlich). Tsuki: Motodachi geht im selben Moment einen Schritt zurück, Kakarite zieht das Bokuto leicht zurück, beim letzten Schritt zurück von Kakarite geht Motodachi gleichzeitig vor. Kihon 2: Motodachi hebt die Spitze (Kote), geht dann einen Schritt zurück und öffnet Men; Kakarite schlägt Kote und Men mit je einem Schritt, danach kleiner Schritt zurück und zwei Schritte zurück, beim letzten geht Motodachi vor. Rei, Sonkyo und die neun Schritte Abstand am Anfang und Ende sind nicht animiert.
- Zieht nach einem Treffer der linke Fuß nach, rückt der Körper um die Hälfte vor: Hände dann um denselben Betrag zurücknehmen (`lz`), sonst schiebt sich die Spitze in den Partner.
- Jede Übung in `EX` hat `figs`, `cams` (Name + Kamera; die erste ist der Standard) und `fr`. Welche Karte welche Übung zeigt, steht im Feld `a` der Karte in `D`.
- Die Beschriftungen in `seq` werden nicht mehr angezeigt (auf Wunsch entfernt), dienen aber als Doku und tauchen in den Standbildern auf.

## Inhalte und Reiter

- Quelle ist die Kyu-Prüfungsordnung des DKenB (2023): https://dkenb.de/wp-content/uploads/2024/01/2023.Kyu-Pruefungsordnung.pdf
- Unten zwei Reiter: „Basics“ und „Kyu“. Der Kyu wird oben in der Leiste gewählt (`KYU` in `app.js`). Ein Kyu wird wählbar, sobald es Karten mit seinem `t` gibt, die anderen stehen als „folgt“ da. Bisher gibt es nur den 6. Kyu. Den nächsten Kyu erst einbauen, wenn der Nutzer den vorigen freigibt.
- In einen Kyu-Reiter kommt nur, was die Prüfungsordnung für diesen Kyu wörtlich abprüft. Jede solche Karte hat `p` mit der Anforderung („10×“, „beide Seiten“ …), angezeigt als „Prüfung:“, und `pk` als Kurzform für die Liste. Lange Namen bekommen `kn` (kurzer Name) für Liste und Blätterleiste. Die Liste zeigt keine Lautschrift, nur die Übung (auf Wunsch).
- Alles, was man dafür braucht, aber nicht eigens geprüft wird (Begriffe, Haltung, Etikette, Hilfs-Fußarbeit), kommt unter „Basics“ (`t:"b"`, ohne `p`).
- Kommt eine Übung in mehreren Kyu vor (z. B. Joge-buri im 6. Kyu ×10, im 5. Kyu ×20), bekommt jeder Kyu eine eigene Karte mit eigener Anforderung. Die Animation in `EX` wird wiederverwendet.
- Für spätere Kyu schon notiert: „Japanisch zählen“ steht in der Ordnung beim 5. Kyu. Die Basics-Karte „Zählen bis zehn“ gibt es schon, im 5. Kyu kommt eine eigene Prüfungskarte dazu.

## Laut sprechen

- Was man laut sagt, wird mitgeübt. Bei Übungen mit 10× oder 20× zählt man laut mit (`z:1`), bei 20× zweimal bis zehn. Die Animation spricht bei jedem Schlag die nächste Zahl (Knopf „Zählen“). Im Bild steht das Zahlwort nur auf der Basics-Karte „Zählen bis zehn“, bei den übrigen gezählten Übungen steht dort gar kein Wort (auf Wunsch, auch kein „Men!“).
- Kiai ist der Kampfschrei an sich, seine Form ist frei (Anfängern wird ein langes „Yaaa!“ empfohlen). Beim Schlag ruft man das Ziel („Men!“ …), das gehört ebenfalls zum Kiai. Bei Übungen mit Ziel ruft man also das Ziel. Steht in `r` ({t, y, s}) und erscheint in der Übung als „Rufen:“ mit eigenem Lautsprecher. Die Animation spricht den Ruf beim Schlag mit.
- Schläge sind in `seq` über das Feld `ausruf` markiert: das Wort („Men!“) oder `"#"` für einen Schlag ohne eigenes Wort (dort setzt die App die Zahl ein). `poseAt` liefert `seg`, damit die App den Schlag erkennt.
- In der Übung steht „Rufen: …“ nur als Text. Hören kann man es über den Knopf in der Animation (synchron). Einen eigenen Lautsprecher hat die Zeile nur, wenn die Animation etwas anderes ruft (`r.own`).
- Kiai-Karte hat eine eigene Animation `EX.kiai`: beide aus Sonkyo in Chūdan, dann Kampfschrei „Yaaa!“ ohne Schlag (Quelle: Kendo Jidai, Higashinaga Yukihiro: kurzer lauter Schrei nach dem Aufstehen aus Sonkyo, vor dem ersten Angriff).
- Mitsprechen in der Animation schaltet ein Knopf in der Animation selbst an und aus („Zählen“ bzw. „Rufen“, `callAnim`). Standard: aus. Die Wahl gilt für alle Übungen und bleibt gespeichert. Nicht in den Einstellungen (auf Wunsch).
- Synchron: Der Schlag (Abschnitt mit `ausruf`) beschleunigt bis in den Treffer und stoppt dort hart (`poseAt` behandelt ihn beim Ankommen wie einen Wegpunkt), sonst wirkt der Treffer im Bild früher als das Abschnittsende. Die Zähl-Aufnahmen laufen über Web Audio (dekodiert, beim Eintritt in den Schlag-Abschnitt auf den Treffer geplant, Ausgabeverzögerung `outputLatency` abgezogen, Beginn 50 ms vor dem Treffer). HTML-Audio war auf dem Handy 100–300 ms verspätet und bleibt nur Rückfall. Die Handy-Stimme (Rufen, Lehrbuch-Zählen) lässt sich nicht planen und startet 350 ms vor dem Treffer. Das Zahlwort im Bild erscheint im Moment des Treffers.
- Zählen klingt im Dojo einsilbig: Der letzte Vokal wird verschluckt (Vokal-Entstimmung: „ichi“ → „itsch“, „roku“ → „rok“), kurze Zahlen gedehnt („nii“, „goo“). Sieben spricht der Verein „tschi“ statt „shichi“ (vom Nutzer so gewünscht).
- Die Handy-Stimme spricht immer die Lehrbuchform, Schreibweisen wie „いちっ“ helfen nicht (vom Nutzer auf dem Pixel geprüft). Deshalb kommen die Zahlen aus Aufnahmen `audio/count-<n>-k.mp3`, erzeugt mit Kokoro-82M (neuronal, Apache 2.0, Stimme jm_kumo) über `tools/make-count-audio-kokoro.py`. Die Aussprache steht dort als IPA, der Endvokal ist weggelassen. Geprüft mit Whisper (small): hintereinander als 1 bis 10 erkannt, nur „tschi“ nicht als 7. Modell-Download braucht die Hosts huggingface.co und us.aws.cdn.hf.co (bei Bedarf freigeben lassen, danach wieder entfernen) und `HF_HUB_DISABLE_XET=1`.
- Verworfen nach Hörtest des Nutzers: Open JTalk mit nitech (männlich, „funktional, aber nicht toll“), Open JTalk mit tohoku-f01 (weiblich, schlechter), weibliche Kokoro-Stimmen (hängen Laute an). Kokoro jm_kumo klang „deutlich besser“.
- Einstellungen, „Zählen“: „Dojo“ (Aufnahmen, Standard, `countVar` `k`) oder „Lehrbuch“ (Handy-Stimme, `countVar` `a`).
- Basics, Abschnitt „Sprache“: Kiai (Animation und Rufen „Yaaa!“), Zählen bis zehn, Onegaishimasu, Arigatō gozaimashita, Kommandos (`cm`, Karte ohne Animation).
- Offen: Ob im Verein bei Sayu-Men „Men“ oder „Hidari-men/Migi-men“ gerufen wird, ist nicht geklärt. Bei Suburi wird derzeit gezählt statt gerufen.

## Bedienung

- Zwei Ebenen: Liste und Übung. Die Liste ist nach `g` gruppiert, jeder Abschnitt ist ein gemeinsamer Kasten (`.grp`) mit Trennlinien zwischen den Zeilen (Variante „Gruppiert“, vom Nutzer gewählt). Unter den Listen steht kein Hinweissatz (auf Wunsch). Tippen auf eine Zeile öffnet die Übung, die Animation läuft sofort, ohne extra Knopf.
- In der Übung blättert man mit Wischen, mit den Knöpfen unten oder mit den Pfeiltasten durch alle Übungen des Bereichs. Die Android-Zurück-Taste führt zur Liste (`history.pushState`).
- Die Reiter Basics und Kyu stehen immer unten, auch in der Übung (auf Wunsch). `.app` ist `position:fixed` mit `top/bottom:0` statt `height:100dvh`: In der installierten App auf dem Pixel fehlte mit `100dvh` die untere Leiste. Die Blätterleiste sitzt in der Übung direkt darüber. Ein Tipp auf einen Reiter in der Übung führt zur Liste dieses Bereichs.
- Reihenfolge in der Übung (auf Wunsch): kurzer Name (`kn`) groß, darunter klein der Rest des Namens und die Lautschrift, Übersetzung, Beschreibung, dann ein Kasten „In der Prüfung“ mit Umfang und Rufen (bei Basics nur „Rufen“), zuletzt Listen (Kommandos).
- Steuerung der Animation (Rufen/Zählen, Pause, Ansicht, Name der Ansicht) sitzt in einer Leiste unter der Bühne, nicht über dem Bild.
- Bühnenhöhe passt sich an (`fitStage` in `app.js`): Passt der Text der Übung nicht ganz, wird die Bühne niedriger, damit man nicht scrollen muss (Pixel 10). Erst fällt leere Wand und leerer Boden weg (Ausschnitt deckt alle Posen der Animation ab, `figSpan`), dann werden die Figuren kleiner, höchstens auf 75 %, und der Ausschnitt wird seitlich breiter. Wand und Boden sind dafür in `floor()` breiter gezeichnet als das Bild. Blätterleiste einzeilig ohne „zurück“/„weiter“.
- Jede Zeile der Liste hat links ein Vorschaubild, pro Karte ein eigenes (keines doppelt, auf Wunsch), gewählt als der Moment, an dem man die Übung erkennt: `THUMB` in `app.js`, Schlüssel ist der Kartenname (`kn` oder `n`), Felder `t` (Zeit in ms), `ci`/`cam`, `hl`/`solo` (andere Figur blass oder weg), `f` (Trefferblitz), `kw` (Wort über dem Kopf), `p` (Posenänderung nur fürs Bild), `body` (Ausschnitt nach dem Körper). Nur Figuren (`scene(…, bare)`), zugeschnitten über `lastBox()`. Fußarbeit als gezeichnete Fußspuren von oben (`TICON`: rechts rot, links blau, blass = Ausgangsstellung; Ayumi mit geschwungenem Pfeil, weil der hintere Fuß überholt, Okuri mit zwei geraden Pfeilen, weil das Paar gemeinsam vorrückt), Bokuto als gezeichnetes Holzschwert. Karten ohne Eintrag (Kommandos) zeigen ein Lautsprecher-Symbol. Im Dunkelmodus liegt das Bild auf einer helleren Kachel.
- Farben: Rot nur für Aktionen und Aktives (aktiver Reiter, eingeschaltete Knöpfe, Umriss des Lautsprechers). Lautschrift und Nebentexte grau.
- Dunkelmodus „Indigo mit Ebenen“ (vom Nutzer gewählt): sehr dunkler Hintergrund, hellere Karten mit Schatten, rote Akzente an Abschnittsüberschriften, Anforderungen und „In der Prüfung“. Bühne über `setStage("dark")` mit dunkler Wand und hellerem, bläulichem Boden (Kontrast zur dunkelblauen Figur). Folgt der Systemeinstellung, in den Einstellungen manuell wählbar („Darstellung“: System/Hell/Dunkel, `localStorage` `theme`). Ein Inline-Skript im `<head>` setzt `data-theme` und die Klasse `.dark` vor dem ersten Zeichnen; die Zusatzregeln des Dunkelmodus hängen an `.dark`, nicht an einer Media-Query. Verworfen: „Dojo am Abend“ (Anthrazit, Holzboden, Bambus-Gold).
- Kein Lernstand/Fortschritt pro Übung (vom Nutzer abgelehnt).
- Barrierefreiheit: Text-Kontrast mindestens 4,5:1 (WCAG AA), in beiden Modi. Schrift auf Rot über `--onred` (hell weiß, dunkel dunkelblau, weil Weiß auf dem hellen Dunkelmodus-Rot nur 2,76:1 hat). Alles Tippbare mindestens 44×44 px (Ausnahme: Links im Fließtext). Prüfskript: Kontrast jedes Textes gegen seinen echten Hintergrund und Größe aller Knöpfe messen, hell und dunkel.
- Nach einem automatischen Update zeigt die App kurz „Neue Version geladen“ (`sessionStorage` `updated`, gesetzt vor dem Neuladen).
- Kopfzeile ist nur eine schmale Leiste. Einstellungen hinter dem Zahnrad: „Langsam sprechen“, „Animation langsam“, Anzeige der aktiven Stimme, Darstellung (System/Hell/Dunkel), Wahl der Zähl-Aussprache (Dojo/Lehrbuch), Quelle.
- Es gibt keinen Abfrage-Modus mehr (auf Wunsch gestrichen) und keinen Knopf zur Wahl der Stimme.

## Getroffene Entscheidungen

- Keine japanischen Schriftzeichen anzeigen. Sie bleiben in `D` (`k`, `y`), weil die japanische Sprachausgabe die Kana liest.
- Japanische Stimme ist immer Standard. Nur wenn das Gerät keine japanische Stimme hat, liest die App automatisch die deutsche Lautschrift. Der Nutzer kann das nicht umschalten.
- Keine YouTube- oder Fremdvideos.
- Animationen im 3D-Stil. Bevorzugte Ansicht: über die Schulter des Angreifers. Die zweite Ansicht ist per Knopf erreichbar.
- Statt einer Schrittliste erscheint beim Treffer der Ausruf („Men!“, „Kote!“, „Dō!“, „Tsuki!“).

## Offene Punkte

- Naname-buri mit Hiraki-ashi: umgesetzt nach der Praxis im Verein des Nutzers. Auf der Stelle, weit ausholen wie Joge-buri, Schnitt etwa 45° bis Kniehöhe. Erster Schnitt nach links mit rechtem Fuß vorne (Hüfte dreht nach links), nächster nach rechts mit linkem Fuß vorne (Hüfte dreht nach rechts). Die Füße wechseln beim Kippen des Shinai über dem Kopf (Wegpunkt `NMID`). Öffentliche Quellen (Ken-Iku Frankfurt, British Kendo Association, Kendo-USA) beschreiben meist einen Zickzack vorwärts; ein deutsches Glossar nennt Hiraki-ashi „mit Fußwechsel“. Die Vereinsvariante steht so in keiner gefundenen Quelle. Nicht zurück auf den Zickzack ändern.
- Schrittfolge bei Sayu-Men ist angenommen (Schlag beim Vorgehen, ohne Schlag zurück) und nicht mit dem Verein abgestimmt. Verbreitet ist auch: vor mit linkem Men, zurück mit rechtem Men.
- Figuren sind bewusst einfach (Kapseln). Mögliche Verbesserungen: Hakama als Rock-Form, Tare, Handgelenk-Einschnappen.
- Mögliche Funktion: eigene Trainingsclips hochladen.

## Prüfen

- Nach Änderungen an Posen oder Kameras: `node tools/render-sheets.js <übung>` ausführen und die Bilder in `sheets/` ansehen. Treffer, Überdeckungen und Bildausschnitt kontrollieren.
- Die Standbilder zeigen nur Schlüsselposen. Fehler entstehen oft dazwischen, weil `lerp` die Schwertrichtung linear interpoliert: Liegen zwei Richtungen weit auseinander (z. B. Spitze hinten → Spitze vorne unten), schwingt das Shinai unten durch den Körper. Dann eine Zwischenpose über dem Kopf einfügen (siehe `JMID` bei Joge-buri).
- Endpunkte der Schläge gegen die Beschreibung prüfen (Spitzenhöhe über `figure(...).tip`): Joge-buri endet auf Kniehöhe (~0,45 m), Shomen-Suburi auf Kopfhöhe des gedachten Gegners (~1,6 m), Chūdan-Spitze auf Kehlenhöhe (~1,4 m).
- `node tools/check-animations.js` prüft alle Übungen alle 10 ms: Klinge im eigenen Kopf/Rumpf oder im Partner, überdehnte Arme und Beine, Fußstellung (linker Fuß vorne erlaubt nur bei Ayumi-ashi und Naname-buri), Stand breiter als 1,05 m, Sprung am Schleifenende. Muss „keine Befunde“ ausgeben.
- `node tools/check-clipping.js` prüft alle Übungen alle 10 ms darauf, ob die Klinge Kopf oder Rumpf der eigenen Figur schneidet. Muss „fertig“ ohne Treffer ausgeben.

## Veröffentlichen

Die App läuft über GitHub Pages vom Branch `main`. Der Nutzer will nicht selbst mergen: Nach jeder fertigen Änderung einen Pull Request nach `main` erstellen und ihn direkt selbst mergen (Squash). Bei geänderten App-Dateien vorher `V` in `sw.js` hochzählen. Nur dann merkt die installierte App das Update: Sie prüft beim Zurückholen in den Vordergrund `sw.js` und lädt sich neu, wenn sich die Datei geändert hat. GitHub Pages schickt `max-age=600`. Der Service Worker fragt eigene Dateien deshalb immer mit `no-cache` beim Server nach, sonst käme bis zu 10 Minuten lang der alte Stand aus dem Browser-Zwischenspeicher.
