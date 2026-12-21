{
const $ = id => document.getElementById(id);
let filter = 'all';

// ---------- System filter chips ----------
async function renderChips(games) {
  const used = new Set(games.map(g => g.system));
  const list = [{ core: 'all', short: 'All' }, ...SYSTEMS.filter(s => used.has(s.core))];
  if (!list.some(s => s.core === filter)) filter = 'all';
  $('chips').innerHTML = '';
  for (const s of list) {
    const b = document.createElement('button');
    b.className = 'chip'; b.textContent = s.short; b.setAttribute('aria-pressed', s.core === filter);
    b.onclick = () => { filter = s.core; render(); };
    $('chips').append(b);
  }
  $('chips').style.display = used.size > 1 ? 'flex' : 'none';
}

// ---------- Library ----------
async function render() {
  let games = [];
  try { games = await dbAll('games'); } catch (e) {}
  games.sort((a, b) => (b.played || 0) - (a.played || 0) || a.name.localeCompare(b.name));
  renderChips(games);
  $('empty').style.display = games.length ? 'none' : 'block';
  const grid = $('grid'); grid.innerHTML = '';
  for (const g of games.filter(g => filter === 'all' || g.system === filter)) {
    const li = document.createElement('li'); li.className = 'g';
    const p = document.createElement('button'); p.className = 'play';
    const nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = g.name;
    const sy = document.createElement('span'); sy.className = 'sy';
    const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = (sysByCore[g.system] || {}).short || g.system;
    if (g.builtin) { const b2 = document.createElement('span'); b2.className = 'tag'; b2.style.background = '#ffd23f'; b2.style.color = '#1b1a3a'; b2.textContent = 'Free'; sy.append(b2); }
    sy.append(tag, g.played ? 'Last played ' + new Date(g.played).toLocaleDateString() : 'Not played yet');
    p.append(nm, sy);
    p.onclick = () => { location.href = 'play.html?id=' + encodeURIComponent(g.id); };
    const x = document.createElement('button'); x.className = 'x'; x.textContent = '✕'; x.setAttribute('aria-label', 'Remove ' + g.name);
    x.onclick = async () => {
      if (x.dataset.sure !== '1') { x.dataset.sure = '1'; x.textContent = 'Remove?'; setTimeout(() => { x.dataset.sure = ''; x.textContent = '✕'; }, 2500); return; }
      await dbDel('games', g.id);
      if (g.builtin) { try { const r = JSON.parse(localStorage.getItem('builtin-removed') || '[]'); r.push(g.id); localStorage.setItem('builtin-removed', JSON.stringify(r)); } catch (e) {} }
      render();
    };
    li.append(p, x); grid.append(li);
  }
}

// ---------- Adding games ----------
const sel = $('pickSel');
sel.innerHTML = SYSTEMS.map(s => `<option value="${s.core}">${s.name}</option>`).join('');
function askSystem(fileName) {
  return new Promise(res => {
    $('pickName').textContent = fileName + ' could be more than one console. Pick the right one.';
    $('dPick').classList.add('open');
    $('pickOk').onclick = () => { $('dPick').classList.remove('open'); res(sel.value); };
    $('pickSkip').onclick = () => { $('dPick').classList.remove('open'); res(null); };
  });
}

$('bAdd').onclick = () => $('file').click();
$('file').onchange = async e => {
  const files = [...e.target.files]; e.target.value = '';
  for (const f of files) {
    let system = detectSystem(f.name), inner = f.name;
    // Big zips (over 64 MB) aren't opened to look inside: that can run a tablet out of memory.
    if (!system && extOf(f.name) === 'zip' && f.size < 64 * 1024 * 1024) {
      // Look inside the zip to figure out the console. The zip itself is kept as-is.
      try {
        const z = await JSZip.loadAsync(f);
        const names = Object.values(z.files).filter(x => !x.dir).map(x => x.name);
        for (const n of names) { const s = detectSystem(n); if (s) { system = s; inner = n; break; } }
        if (!system && names.length) inner = names[0];
      } catch (err) {}
    }
    if (!system) system = await askSystem(f.name);
    if (!system) continue;
    const name = f.name.replace(/\.[a-z0-9]+$/i, '').replace(/[_]+/g, ' ').trim();
    const game = { id: system + ':' + f.name + ':' + f.size, name, system, fileName: f.name, blob: f.slice(0, f.size, f.type), added: Date.now() };
    try { await dbPut('games', game); }
    catch (err) { console.log(err); $('empty').style.display = 'block'; $('empty').textContent = 'Could not save ' + f.name + '. The device may be out of storage.'; }
  }
  render();
};

// ---------- BIOS settings ----------
let biosFor = null;
async function renderBios() {
  const box = $('bios'); box.innerHTML = '';
  for (const s of SYSTEMS.filter(s => s.bios)) {
    const have = await dbGet('bios', s.core).catch(() => null);
    const d = document.createElement('div');
    const t = document.createElement('b'); t.textContent = s.name;
    const b = document.createElement('button'); b.textContent = have ? 'Replace' : 'Add file';
    b.onclick = () => { biosFor = s.core; $('biosFile').click(); };
    const sm = document.createElement('small'); sm.textContent = (have ? 'Loaded: ' + have.fileName + '. ' : '') + s.bios;
    d.append(t, b, sm);
    if (have) {
      const r = document.createElement('button'); r.textContent = 'Remove';
      r.onclick = async () => { await dbDel('bios', s.core); renderBios(); };
      d.insertBefore(r, sm);
      d.style.gridTemplateColumns = '1fr auto auto';
    }
    box.append(d);
  }
}
$('bSet').onclick = () => { renderBios(); $('dSet').classList.add('open'); };
$('setDone').onclick = () => $('dSet').classList.remove('open');
$('biosFile').onchange = async e => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f || !biosFor) return;
  await dbPut('bios', { fileName: f.name, blob: f.slice(0, f.size, f.type) }, biosFor);
  renderBios();
};

// ---------- Built-in games (games/preload.json) ----------
// Each entry: { "name", "system", "file", "author", "license", "source" }
async function loadBuiltins() {
  let list = [];
  try { list = await (await fetch('games/preload.json', { cache: 'no-cache' })).json(); } catch (e) { return; }
  let removed = [];
  try { removed = JSON.parse(localStorage.getItem('builtin-removed') || '[]'); } catch (e) {}
  for (const p of list) {
    const id = 'builtin:' + p.file;
    if (removed.includes(id)) continue;
    try {
      if (await dbGet('games', id)) continue;
      const blob = await (await fetch('games/' + p.file)).blob();
      await dbPut('games', { id, name: p.name, system: p.system, fileName: p.file, blob, builtin: true, added: Date.now() });
    } catch (e) { console.log('built-in game failed', p.file, e); }
  }
}

render();
loadBuiltins().then(render);
}
