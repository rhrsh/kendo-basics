# Kendo Basics – 6. Kyu

Lern-App für die Kendo-Kyu-Prüfungen. Eine kompakte Liste zeigt, was geprüft wird. Tippen öffnet die Übung mit animierter 3D-Figur, Erklärung und japanischer Aussprache. Durch die Übungen blättert man per Wischen.

Inhalte nach der [Kyu-Prüfungsordnung des DKenB (2023)](https://dkenb.de/wp-content/uploads/2024/01/2023.Kyu-Pruefungsordnung.pdf). Unten gibt es die Reiter „Basics“ und „Kyu“, den Kyu wählt man oben:

- **6. Kyu**: nur was geprüft wird, mit der Anforderung auf der Karte
  - Fußarbeit: Ayumi-ashi, Okuri-ashi
  - Suburi: Joge-buri, Shomen-Suburi, Naname-buri, Sayu-Men
  - Bokuto ni yoru Kendo Kihon-waza Keiko-ho: Kihon 1 und 2
- **Basics**: nötig, aber nicht eigens geprüft
  - Haltung: Chūdan-no-kamae, Rei, Sonkyo
  - Fußarbeit: Suri-ashi, Hiraki-ashi
  - Schlag: Ki-ken-tai-itchi
  - Begriffe: Suburi, Bokuto, Bokuto ni yoru …, Kakarite, Motodachi

Weitere Kyu folgen Schritt für Schritt.

## Starten

Es ist eine statische Seite ohne Build-Schritt. `index.html` im Browser öffnen oder lokal ausliefern:

```sh
python3 -m http.server 8000
# http://localhost:8000
```

Geht auch direkt mit GitHub Pages (Branch `main`, Ordner `/`).

## Als App aufs Handy

Die Seite ist eine installierbare Web-App (PWA) und läuft nach dem ersten Laden auch offline. Auf Android in Chrome die Pages-Adresse öffnen, dann Menü (⋮) → „Zum Startbildschirm hinzufügen“ → „Installieren“.

Nach Änderungen an App-Dateien in `sw.js` die Version `V` hochzählen.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Seite und Styles |
| `app.js` | Karten-Daten (`D`), Kyu-Liste (`KYU`), Liste, Übungsansicht mit Blättern, Einstellungen, Sprachausgabe, Animations-Player |
| `anim3d.js` | 3D-Engine: Figuren, Kamera, Posen und Ablauf jeder Übung (`EX`) |
| `manifest.webmanifest`, `sw.js`, `icons/` | Installierbare App: Name, Icon, Offline-Cache |
| `audio/`, `tools/make-count-audio.py` | Zähl-Aufnahmen (Open JTalk) und das Skript, das sie erzeugt |
| `tools/render-sheets.js` | Rendert Standbilder aller Keyframes zur Kontrolle |

## Standbilder prüfen

Braucht Node, `rsvg-convert` (librsvg) und `montage` (ImageMagick):

```sh
node tools/render-sheets.js            # alle Übungen
node tools/render-sheets.js sayu form1 # nur bestimmte
```

Die Bilder landen in `sheets/` (nicht im Repo).

## Lizenzen

Die Zähl-Aufnahmen in `audio/` sind mit [Open JTalk](https://open-jtalk.sourceforge.net/) erzeugt, mit den HTS-Stimmen „[tohoku-f01](https://github.com/icn-lab/htsvoice-tohoku-f01)“ des Intelligent Communication Network Laboratory der Tohoku University ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) und „nitech_jp_atr503_m001“ des Nagoya Institute of Technology ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)).
