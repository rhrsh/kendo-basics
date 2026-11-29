# CLAUDE.md

Lern-App für die Kendo-Prüfung zum 6. Kyu. Zielgruppe: Kendo-Anfänger, Nutzung vor allem auf dem Handy. Alle Texte in der App sind Deutsch.

## Architektur

- Statische Seite ohne Build und ohne Abhängigkeiten. `index.html` lädt `anim3d.js`, danach `app.js` (klassische Scripts, kein ES-Modul).
- `anim3d.js` definiert globale Konstanten (`EX`, `scene`, `poseAt`, …). `app.js` läuft in einem `{ }`-Block und darf keine gleichnamigen Top-Level-Namen anlegen.
- Am Ende von `anim3d.js` steht ein `module.exports`-Guard, damit `tools/render-sheets.js` die Engine in Node laden kann.
- PWA: `manifest.webmanifest`, `sw.js` (Netz zuerst, Cache als Rückfall), Icons in `icons/` (Quelle `icon.svg`). Bei neuen Dateien die Liste `FILES` in `sw.js` ergänzen und `V` hochzählen.

## Animations-Engine (`anim3d.js`)

- Eigene kleine 3D-Engine, die SVG ausgibt: Kapseln (`seg`) und Kugeln (`ball`), perspektivische Kamera, Sortierung nach Tiefe (Maleralgorithmus), IK mit zwei Gelenken für Arme und Beine.
- Weltkoordinaten in Metern: x = rechte Seite der Figur, y = oben, z = nach vorne. Die Figur ist etwa 1,7 m groß. Der Angreifer (`k`) steht bei z = 0 und blickt nach +z, der Partner (`m`) steht gegenüber mit `yaw: Math.PI`.
- Posenfelder (`BASE`): `rf`/`lf` Fuß-z, `rfx`/`lfx` Fuß-x, `rh`/`lh` Fersenhebung, `lx/ly/lz` linke Hand relativ zur Hüfte, `dx/dy/dz` Richtung des Shinai, `yaw` Körperdrehung, `f` Trefferblitz, `kv` Sichtbarkeit des Ausrufs.
- Abläufe entstehen mit `seq(base, [[dauer_ms, patch, beschriftung, ausruf], …])`. `aim(ziel, hand, länge)` berechnet Schritt und Schwertrichtung so, dass die Spitze das Ziel trifft. Damit landen Men, Kote, Dō und Tsuki auf dem Partner.
- Jede Übung in `EX` hat `figs`, `cams` (Name + Kamera; die erste ist der Standard) und `fr`. Die Zuordnung Karte → Übung steht in `AN` in `app.js`.
- Die Beschriftungen in `seq` werden nicht mehr angezeigt (auf Wunsch entfernt), dienen aber als Doku und tauchen in den Standbildern auf.

## Getroffene Entscheidungen

- Keine japanischen Schriftzeichen anzeigen. Sie bleiben in `D` (`k`, `y`), weil die japanische Sprachausgabe die Kana liest.
- Japanische Stimme bevorzugt. Fehlt sie auf dem Gerät, wird die deutsche Lautschrift vorgelesen.
- Keine YouTube- oder Fremdvideos.
- Animationen im 3D-Stil. Bevorzugte Ansicht: über die Schulter des Angreifers. Die zweite Ansicht ist per Knopf erreichbar.
- Statt einer Schrittliste erscheint beim Treffer der Ausruf („Men!“, „Kote!“, „Dō!“, „Tsuki!“).

## Offene Punkte

- Schrittfolge bei Sayu-Men und Naname-buri ist angenommen und nicht mit dem Verein abgestimmt.
- Figuren sind bewusst einfach (Kapseln). Mögliche Verbesserungen: Hakama als Rock-Form, Tare, Handgelenk-Einschnappen.
- Mögliche Funktion: eigene Trainingsclips hochladen.

## Prüfen

Nach Änderungen an Posen oder Kameras: `node tools/render-sheets.js <übung>` ausführen und die Bilder in `sheets/` ansehen. Treffer, Überdeckungen und Bildausschnitt kontrollieren.

## Veröffentlichen

Die App läuft über GitHub Pages vom Branch `main`. Der Nutzer will nicht selbst mergen: Nach jeder fertigen Änderung einen Pull Request nach `main` erstellen und ihn direkt selbst mergen (Squash). Bei geänderten App-Dateien vorher `V` in `sw.js` hochzählen.
