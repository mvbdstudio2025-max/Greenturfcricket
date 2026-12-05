# GREEN TURF Cricket — modifications

Based on **Cricket Masters — Stadium Edition 2.1** (original game work credited in CREDITS.md). No build step: open `index.html` or upload the folder to any static host.

## Logo (action required)
1. Download `https://i.postimg.cc/FRNWczwd/34482-removebg-preview.png`.
2. Save as `assets/brand/green-turf-logo.png`.
3. Optional but recommended for opening from disk (`file://`) and Android `file:///android_asset`: run `python3 tools/embed-logo.py` (writes `assets/logo-data.js`). On a web host (https) this step is not needed.
Without the file the game shows the GREEN TURF text only; nothing breaks.

## Where the name/logo appear
Page title and favicon, header brand, venue label (GREEN TURF ARENA), intro title, HUD footer, stadium advertising boards (GREEN TURF, GREEN TURF ARENA), pavilion sign (GREEN TURF PAVILION), stadium scoreboard (header and GREEN TURF SERIES), batting-team jersey text. GREEN is green, TURF is white. Default team name: Green Turf XI. UI accent changed from gold to green, batting kit changed to green.

## Files
Modified: `index.html`, `css/style.css`, `js/stadium.js`, `js/players.js`, `js/game.js`, `CREDITS.md`.
New: `js/brand.js`, `assets/logo-data.js`, `assets/favicon.svg`, `assets/brand/README.txt`, `tools/embed-logo.py`, this file.
Gameplay, physics, controls and animation code are unchanged.

## Testing done (headless Chromium, software GL, file://)
Page loads, no script errors, Start enabled, game starts with Space, HUD/scoreboard render, branded boards/pavilion/scoreboard render, logo shows in header, intro, venue label, footer and 3D boards when a logo file is present (tested with a temporary placeholder image, since removed), and the game still runs when the logo is missing.
Not tested: real GPU/mobile devices, touch controls, Android WebView, a full match.

## Limitations
- Logo file not included (could not download it here).
- Opening via plain `file://` without `embed-logo.py`: the logo shows in the HTML UI but not on 3D boards (browser security); text-only boards are used.
- The supplied project has no licence file for the original game code; confirm you have the right to modify and redistribute it.
