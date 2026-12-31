# The Elemental Deck — Fleur De Dance

An interactive dance and creative movement generator designed for solo practice, private lessons, partnering, and studio workshops. Built as an installable, zero-dependency static PWA hosted on **GitHub Pages**.

- **Live App (GitHub Pages):** https://fleurdedance.github.io/the-elemental-deck/

## Features
- **Studio-Grade Dark Mode:** High-contrast dark slate palette (`#0f1115`) with element color coding (Earth, Water, Fire, Air, Aether) legible from 10+ feet away.
- **Single, Fusion & Partner Modes:** Practice one Element across the whole body (`Single`), split into opposing **Upper Body** and **Lower Body** Elements (`Fusion`), or dance with a partner using opposing **Partner A** and **Partner B** Elements (`Partner` — guaranteed never to match, with an optional **Partner Connection Lens** bridge and dedicated partnering wildcards).
- **True Shuffle & Deal Deck:** Exhausts every eligible Element, Body Center, Dynamic, Wildcard, and Connection before reshuffling so sessions cover your full body.
- **Evolve Mode (Shift 1):** Optional mode in Studio Settings that mutates only one unlocked variable per shift to train organic mid-phrase transitions.
- **Elemental Ambience SFX & Custom Suno MP3 Support:**
  - Unique synthesized transition chime per Element (deep Tibetan bowl for Earth, liquid shimmer for Water, crisp spark bell for Fire, airy wind-chime for Air, open fifth for Aether).
  - Optional built-in organic **Elemental Sound Effects** (deep cavern rumble for Earth, flowing river & droplets for Water, crackling campfire for Fire, swirling wind gusts for Air, vast space shimmer for Aether) that never clash with your own dance playlist, smoothly crossfade on shifts, and layer in Fusion/Partner mode.
  - **Custom Suno MP3 Drop-In:** Drop looping tracks into `./audio/earth.mp3`, `./audio/water.mp3`, `./audio/fire.mp3`, `./audio/air.mp3`, and `./audio/aether.mp3` and set `"enabled": true` in `audio/tracks.json` to automatically crossfade your custom songs instead.
- **Musical Phrase Timer & 5-Minute Warm-Up Arc:** Choose `15s`, `30s`, `60s`, `15–45s`, musical phrases (`4×8` / `8×8` with **Tap BPM**), or the guided **5-Minute Elemental Warm-Up Arc** (`Earth → Water → Fire → Air → Aether`, 60s each with 20s sub-shifts), plus a 3-second pre-transition warning pulse.
- **Undo (`←` / `Z`), Favorite Combos (`★`), & Deck Filter:** Step back through recent draws, bookmark favorite movement combos to reload anytime, or mute specific prompts (e.g., **No Floor / Knees**) inside Studio Controls.
- **Mirror Mode & Offline PWA:** Fullscreen studio display, Voice Callouts (Web Speech API), One-Tap Reset, and installable offline Home Screen support via `manifest.webmanifest` and `sw.js`.

## Files
- `index.html` — Single-screen semantic layout + tabbed Studio Controls drawer
- `style.css` — Responsive `100dvh` dark studio theme
- `audio.js` — Web Audio Elemental Sound Signatures, 3s warning cue, & Adaptive Soundscape Engine
- `app.js` — Shuffle-bag deck engine, Evolve mode, Undo/Favorites, Phrase Timer, Warm-Up Arc, & Deck Filter
- `manifest.webmanifest` & `sw.js` — Offline PWA manifest and service worker
- `icon.svg`, `icon-192.png`, `icon-512.png` — Studio app icons
- `.nojekyll` — Disables Jekyll processing for GitHub Pages

## Local Preview & GitHub Pages Deployment
- **Local:** Open `index.html` directly in any modern browser, or serve the folder with any static server (e.g. `python3 -m http.server`).
- **GitHub Pages:** Push this folder to a GitHub repository and enable **Settings → Pages → Deploy from a branch** (`main` / root).
