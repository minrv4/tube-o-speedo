<img width="1024" height="1024" alt="speedo" src="https://github.com/user-attachments/assets/d97f9d06-b59b-41b5-85dd-e695db303fed" />
# Tube-o-Speedo

> "Speed has never killed anyone. Suddenly becoming stationary, that's what gets you."
> - some orangutans, probably.

A lightweight, compact browser extension for controlling YouTube playback speed from **0.1x to 16x**, docked cleanly at the top of the video player without blocking captions or seek previews.

## Features

- **Precision Slider (`0.1x` – `16x`)**: Fine-grained speed control (`0.05` step); double-click the slider to reset to `1.00x`.
- **Quick Presets**: One-click speed buttons (`1`, `1.25`, `1.5`, `1.75`, `2`, `2.25`, `2.5`).
- **Top-Docked Compact UI**: Stays out of the way of subtitles and progress bar previews on normal Watch, Theater, Fullscreen, and YouTube Shorts.
- **Auto-Hide & Collapsible**: Automatically hides with YouTube's player controls and includes a compact toggle to hide/show the slider.

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `V` | Show / hide controller |
| `B` | Expand / collapse slider |
| `S` | Decrease speed by `0.1x` |
| `D` | Increase speed by `0.1x` |
| `R` | Reset speed to `1.00x` |
| `G` | Toggle preferred speed (`2.00x` / `1.00x`) |

## Build from Source

Requires [Bun](https://bun.sh/).

```bash
bun install
bun run build
```

- Development build (with inline sourcemaps): `bun run build:dev`
- Package release archives (`.zip` in `extension/releases/`): `bun run build:release`

## Load Unpacked Extension

- **Chrome / Chromium / Brave**: Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select `extension/chrome`.
- **Firefox**: Open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on**, and select `extension/firefox/manifest.json`.
