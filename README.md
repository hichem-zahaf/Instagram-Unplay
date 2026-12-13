# Instagram Player

A lightweight browser extension that adds the browser's native HTML5 video player controls to every Instagram video: seek bar, volume, play/pause, playback speed, picture-in-picture, fullscreen — and on some videos, a download button.

Works on the Instagram feed, reels, stories, and on Instagram videos embedded in third-party pages.

## Features

- **Native video controls** (seek bar, volume, speed, PiP, fullscreen) on every Instagram video
- **One-click speed chip** on each video: click to speed up, right-click or Shift+click to slow down, scroll over it to step
- **Keyboard shortcuts** to adjust volume and playback speed from anywhere (see below)
- **Remember volume and playback speed** across videos (optional, configurable)
- **Options page** for all settings
- **No tracking, no analytics, no network requests.** The only permission is `storage`, used to save your settings.

## Install

### Chrome / Edge / Brave / any Chromium browser

1. Download or clone this repository
2. Open `chrome://extensions` (Edge: `edge://extensions`)
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked** and select the project folder

To update, pull the latest code and click the reload icon on the extension card in `chrome://extensions`.

### Firefox

1. Open `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on…** and select `manifest.json` in the project folder

Note: temporary add-ons are removed when Firefox restarts.

## Usage

1. Open any Instagram page with videos
2. Hover the bottom of a video — the native controls appear
3. Play/pause by clicking the center of the video (Instagram's own handler, so scrolling/autoplay behavior keeps working), or use the native play button
4. Change the playback speed with the small speed chip in the video's top-left corner: click it to go to the next speed, right-click or Shift+click to go back, or scroll over it. The chip always shows the current rate.

### Default shortcuts

| Action | Windows / Linux | Mac |
|---|---|---|
| Increase / decrease playback speed | `Alt + ↑` / `Alt + ↓` | `Alt + ↑` / `Alt + ↓` |
| Increase / decrease volume | `Ctrl + ↑` / `Ctrl + ↓` | `Cmd + ↑` / `Cmd + ↓` |

Shortcuts can be changed at `chrome://extensions/shortcuts`. There is also a **Reset playback speed** command with no default binding — assign one there if you want it.

### Options

Right-click the extension icon → **Options** to configure:

- Whether volume and playback rate are remembered across videos
- Default volume and playback rate
- Step sizes for the hotkeys

## How it works

Instagram renders its videos as plain `<video>` elements but disables the native controls and layers transparent, click-eating overlays on top of them. This extension:

1. Re-enables `controls` on each `<video>` element and overrides the CSS rule Instagram uses to hide the native control bar
2. Moves Instagram's overlays (play button, volume slider, caption block) up by 70px so the controls strip at the bottom stays clickable, and strips the paused-state scrim gradient so the video looks the same whether paused or playing
3. Removes Instagram's dark play/pause disc behind the glyph and keeps only the glyph, centered on the video
4. Re-applies these adjustments continuously (every 200ms), because Instagram's React frontend re-renders the page and can undo them at any time

## Known issues

- The native **download** button fails on many videos (Instagram serves media as streamed blobs) but works on some
- Instagram changes their DOM markup frequently — if the controls disappear, open an issue with the page URL and your Instagram UI language
- On stories, some videos require Instagram's own play/pause button
- "Remember volume / playback rate" may not apply to every video

## Credits

Forked from **Controls for Instagram Videos** by Chris Rehfeld, which had become incompatible with Instagram's current markup; substantially reworked and re-released under this name.

## License

[MIT](LICENSE)

Instagram is a trademark of Meta Platforms, Inc. This project is not affiliated with or endorsed by Instagram.
