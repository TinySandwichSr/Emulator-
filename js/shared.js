// Shared storage + system list for the library page and the player page.
// Everything is stored on the device (IndexedDB). Nothing is uploaded anywhere.

// EmulatorJS 4.2.3 and every console core are bundled in the ejs/ folder, so the
// app needs no outside servers. The service worker keeps them on the device.
const EJS_DATA = 'ejs/';

// core = EmulatorJS system name. ext = file types that mean this system for sure.
// bios = optional/required BIOS note shown in Settings.
const SYSTEMS = [
  { core: 'gb', name: 'Game Boy / Color', short: 'GB/GBC', ext: ['gb', 'gbc', 'dmg', 'cgb'] },
  { core: 'gba', name: 'Game Boy Advance', short: 'GBA', ext: ['gba', 'agb'] },
  { core: 'nes', name: 'Nintendo (NES)', short: 'NES', ext: ['nes', 'fds', 'unf', 'unif'] },
  { core: 'snes', name: 'Super Nintendo', short: 'SNES', ext: ['smc', 'sfc', 'fig', 'swc', 'bs', 'st'] },
  { core: 'n64', name: 'Nintendo 64', short: 'N64', ext: ['n64', 'z64', 'v64'] },
  { core: 'nds', name: 'Nintendo DS', short: 'DS', ext: ['nds'], bios: 'Optional: bios7.bin, bios9.bin, firmware.bin (zip them together).' },
  { core: 'psx', name: 'PlayStation', short: 'PS1', ext: ['m3u'], bios: 'Optional but recommended: scph5501.bin (or scph1001.bin).' },
  { core: 'psp', name: 'PSP', short: 'PSP', ext: ['cso'], threads: true },
  { core: 'mame', name: 'Arcade: MAME 2003-Plus', short: 'MAME', ext: [], note: 'Needs MAME 0.78 (2003-Plus) ROM sets. Keep the zip name as-is, e.g. pacman.zip.' },
  { core: 'arcade', name: 'Arcade: FBNeo (Capcom, Neo Geo)', short: 'Arcade', ext: [], bios: 'Optional: neogeo.zip (needed for Neo Geo games only).', note: 'Needs FBNeo ROM sets. Keep the zip name as-is. Neo Geo games also need neogeo.zip as the BIOS.' },
  { core: 'segaMD', name: 'Sega Genesis', short: 'Genesis', ext: ['md', 'gen', 'smd', 'sgd'] },
  { core: 'segaMS', name: 'Sega Master System', short: 'SMS', ext: ['sms'] },
  { core: 'segaGG', name: 'Sega Game Gear', short: 'GG', ext: ['gg'] },
  { core: 'segaCD', name: 'Sega CD', short: 'Sega CD', ext: [], bios: 'Required: bios_CD_U.bin (US), bios_CD_E.bin, bios_CD_J.bin. Zip them together.' },
  { core: 'sega32x', name: 'Sega 32X', short: '32X', ext: ['32x'] },
  { core: 'segaSaturn', name: 'Sega Saturn', short: 'Saturn', ext: [], bios: 'Required: saturn_bios.bin.' },
];
const sysByCore = Object.fromEntries(SYSTEMS.map(s => [s.core, s]));

function extOf(name) { const m = /\.([a-z0-9]+)$/i.exec(name || ''); return m ? m[1].toLowerCase() : ''; }
function detectSystem(fileName) {
  const e = extOf(fileName);
  const s = SYSTEMS.find(s => s.ext.includes(e));
  return s ? s.core : null; // null = ask the user (bin, iso, cue, chd, img...)
}

let _dbp = null;
function db() {
  if (!_dbp) _dbp = new Promise((res, rej) => {
    const r = indexedDB.open('emu-shelf', 1);
    r.onupgradeneeded = () => {
      const d = r.result;
      if (!d.objectStoreNames.contains('games')) d.createObjectStore('games', { keyPath: 'id' });
      if (!d.objectStoreNames.contains('bios')) d.createObjectStore('bios');
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return _dbp;
}
async function tx(store, mode, fn) {
  const d = await db();
  return new Promise((res, rej) => {
    const t = d.transaction(store, mode); const r = fn(t.objectStore(store));
    t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error);
  });
}
const dbPut = (s, v, k) => tx(s, 'readwrite', o => o.put(v, k));
const dbGet = (s, k) => tx(s, 'readonly', o => o.get(k));
const dbDel = (s, k) => tx(s, 'readwrite', o => o.delete(k));
const dbAll = s => tx(s, 'readonly', o => o.getAll());

// Ask the device to keep our storage (less likely to be cleared)
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

// Offline support
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
