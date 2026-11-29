# CLAUDE.md

Lern-App für die Kendo-Kyu-Prüfungen. Zielgruppe: Kendo-Anfänger, Nutzung vor allem auf dem Handy. Alle Texte in der App sind Deutsch.

## Architektur

- Statische Seite ohne Build und ohne Abhängigkeiten. `index.html` lädt `anim3d.js`, danach `app.js` (klassische Scripts, kein ES-Modul).
- `anim3d.js` definiert globale Konstanten (`EX`, `scene`, `poseAt`, …). `app.js` läuft in einem `{ }`-Block und darf keine gleichnamigen Top-Level-Namen anlegen.
- Am Ende von `anim3d.js` steht ein `module.exports`-Guard, damit `tools/render-sheets.js` die Engine in Node laden kann.
- PWA: `manifest.webmanifest`, `sw.js` (Netz zuerst, Cache als Rückfall), Icons in `icons/` (Quelle `icon.svg`). Bei neuen Dateien die Liste `FILES` in `sw.js` ergänzen und `V` hochzählen.

## Animations-Engine (`anim3d.js`)

- Eigene kleine 3D-Engine, die SVG ausgibt: Kapseln (`seg`) und Kugeln (`ball`), perspektivische Kamera, Sortierung nach Tiefe (Maleralgorithmus), IK mit zwei Gelenken für Arme und Beine.
- Weltkoordinaten in Metern: x = rechte Seite der Figur, y = oben, z = nach vorne. Die Figur ist etwa 1,7 m groß. Der Angreifer (`k`) steht bei z = 0 und blickt nach +z, der Partner (`m`) steht gegenüber mit `yaw: Math.PI`.
- Posenfelder (`BASE`): `rf`/`lf` Fuß-z, `rfx`/`lfx` Fuß-x, `rh`/`lh` Fersenhebung, `lx/ly/lz` linke Hand relativ zur Hüfte, `dx/dy/dz` Richtung des Shinai, `yaw` Körperdrehung, `f` Trefferblitz, `kv` Sichtbarkeit des Ausrufs, `sq` Hocke in Metern (Hüfte sinkt, Knie öffnen sich), `bend` Vorneigen des Oberkörpers in Radiant, `oh` rechte Hand lässt los (Sagetō). Neue Felder immer in `BASE` eintragen, sonst interpoliert `lerp` sie nicht.
- Abläufe entstehen mit `seq(base, [[dauer_ms, patch, beschriftung, ausruf], …])`. `aim(ziel, hand, länge)` berechnet Schritt und Schwertrichtung so, dass die Spitze das Ziel trifft. Damit landen Men, Kote, Dō und Tsuki auf dem Partner.
- Jede Übung in `EX` hat `figs`, `cams` (Name + Kamera; die erste ist der Standard) und `fr`. Welche Karte welche Übung zeigt, steht im Feld `a` der Karte in `D`.
- Die Beschriftungen in `seq` werden nicht mehr angezeigt (auf Wunsch entfernt), dienen aber als Doku und tauchen in den Standbildern auf.

## Inhalte und Reiter

- Quelle ist die Kyu-Prüfungsordnung des DKenB (2023): https://dkenb.de/wp-content/uploads/2024/01/2023.Kyu-Pruefungsordnung.pdf
- Reiter stehen in `TABS` in `app.js`: „Basics“ und je Kyu einer. Bisher gibt es nur den 6. Kyu. Den nächsten Kyu erst einbauen, wenn der Nutzer den vorigen freigibt.
- In einen Kyu-Reiter kommt nur, was die Prüfungsordnung für diesen Kyu wörtlich abprüft. Jede solche Karte hat `p` mit der Anforderung („10×“, „beide Seiten“ …), angezeigt als „Prüfung:“.
- Alles, was man dafür braucht, aber nicht eigens geprüft wird (Begriffe, Haltung, Etikette, Hilfs-Fußarbeit), kommt unter „Basics“ (`t:"b"`, ohne `p`).
- Kommt eine Übung in mehreren Kyu vor (z. B. Joge-buri im 6. Kyu ×10, im 5. Kyu ×20), bekommt jeder Kyu eine eigene Karte mit eigener Anforderung. Die Animation in `EX` wird wiederverwendet.
- Für spätere Kyu schon notiert: „Japanisch zählen“ steht in der Ordnung beim 5. Kyu.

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
