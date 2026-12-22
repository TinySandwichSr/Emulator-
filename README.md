# TinySandwich Arcade

Play your own retro games in a web browser, on a phone, tablet or PC. Add game files once and they stay on the device, together with your saves. It can install to the home screen and works offline for any console you've already played.

## Consoles

| Console | File types |
|---|---|
| Game Boy / Game Boy Color | .gb .gbc |
| Game Boy Advance | .gba |
| Nintendo (NES) | .nes .fds |
| Super Nintendo | .sfc .smc |
| Nintendo 64 | .z64 .n64 .v64 |
| Nintendo DS | .nds |
| PlayStation | .cue/.bin, .chd, .pbp, .iso |
| Sega Genesis / Master System / Game Gear / 32X | .md .gen .sms .gg .32x |
| Sega CD, Sega Saturn | .cue/.bin, .chd, .iso (BIOS required) |
| Arcade (MAME 2003-Plus, FBNeo) | .zip ROM sets (pick the engine when adding) |
| PSP | .cso, .iso, .pbp (Chrome on Android or PC; heavy games may run slow) |

`.zip` files work too. For disc games with several files (.cue plus .bin), zip them together and add the zip. If the app can't tell which console a file is for, it asks.

PSP games need Chrome; Safari on iPhone/iPad can't run them yet. Large 3D PSP games can run slowly in a browser, and a native app like PPSSPP will run them better.

PlayStation 2 and Dreamcast aren't supported: no emulator runs them well in a browser.

## Using it

1. Open the site and tap **+ Add games**, then pick your game files.
2. Tap a game to play. On touch screens, see-through controls appear over the game.
3. The emulator's menu bar has save states, full screen, controls and settings. In-game saves are written automatically.
4. To install: in Chrome on Android, use the menu and pick **Install app** (or **Add to Home screen**). In Safari on iPhone or iPad, use **Share → Add to Home Screen**.

Everything the app needs is included in this repo; nothing loads from other servers. To use it with no internet at all, open **Settings → Download everything for offline** once (about 50 MB). Otherwise each console is saved the first time you play it.

### Arcade games

Arcade games are zip files whose names must stay exactly as they are (for example `pacman.zip`), and they must match the engine's ROM set version: MAME 2003-Plus uses MAME 0.78 sets, FBNeo uses its own sets. If a game shows a black screen or an error, try the other engine. Neo Geo games also need `neogeo.zip`, added under **Settings** for FBNeo.

### BIOS files

Sega CD and Sega Saturn need BIOS files from the real console. They're optional for PlayStation and DS. Add them under **Settings**, using the exact file names shown there.

## Game files

No games are included, and none should be added to this repo. Use game files you have the right to use.

## Publishing with GitHub Pages

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, then save.
3. After a minute the site is live at `https://<username>.github.io/<repo>/`.

## Credits and license

Emulation is done by [EmulatorJS](https://emulatorjs.org) and the RetroArch/libretro cores. Version 4.2.3 is bundled in the `ejs/` folder. This project is licensed under GPL-3.0, the same license as EmulatorJS (see `LICENSE`).
