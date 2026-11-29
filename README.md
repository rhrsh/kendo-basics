# Kendo Basics – 6. Kyu

Lern-App für die erste Kendo-Prüfung (6. Kyu). Jede Übung hat eine Karte mit Name, deutscher Lautschrift, Erklärung, Sprachausgabe und einer animierten 3D-Figur.

Inhalte nach den Prüfungsanforderungen von [Frankfurt Kendo](https://frankfurt-kendo.de/kyu-pruefungen/):

- Fußarbeit: Ayumi-ashi, Okuri-ashi, Hiraki-ashi
- Suburi: Joge-buri, Shomen-Suburi, Naname-buri, Sayu-Men
- Bokuto ni yoru Kendo Kihon-waza Keiko-ho: Kihon 1 und 2
- Rollen: Kakarite, Motodachi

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
| `app.js` | Karten-Daten (`D`), Filter, Abfrage-Modus, Sprachausgabe, Animations-Player |
| `anim3d.js` | 3D-Engine: Figuren, Kamera, Posen und Ablauf jeder Übung (`EX`) |
| `manifest.webmanifest`, `sw.js`, `icons/` | Installierbare App: Name, Icon, Offline-Cache |
| `tools/render-sheets.js` | Rendert Standbilder aller Keyframes zur Kontrolle |

## Standbilder prüfen

Braucht Node, `rsvg-convert` (librsvg) und `montage` (ImageMagick):

```sh
node tools/render-sheets.js            # alle Übungen
node tools/render-sheets.js sayu form1 # nur bestimmte
```

Die Bilder landen in `sheets/` (nicht im Repo).
