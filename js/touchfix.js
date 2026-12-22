// Better touch buttons for every console.
// EmulatorJS ties each touch to the first button it lands on, so you can't hold
// Run and roll your thumb onto Jump. This tracks every finger itself:
//  - press between two buttons and both are held (like a real thumb on Y+B)
//  - slide or roll from one button to another and the new one presses
//  - buttons stay held as long as a finger is on them
(() => {
  const SEL = '.ejs_virtualGamepad_button';
  const R = 14; // how far around the fingertip counts as touching (px)
  const OFFS = [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]];
  const fingers = new Map(); // touch id -> Set of buttons under it
  const held = new Map();    // button -> number of fingers on it

  const fire = (b, type) => { const ev = new Event(type, { cancelable: true }); ev._tf = true; b.dispatchEvent(ev); };
  const press = b => { const n = (held.get(b) || 0) + 1; held.set(b, n); if (n === 1) fire(b, 'touchstart'); };
  const release = b => { const n = (held.get(b) || 0) - 1; if (n <= 0) { held.delete(b); fire(b, 'touchend'); } else held.set(b, n); };

  function under(x, y) {
    const s = new Set();
    for (const [dx, dy] of OFFS) {
      for (const el of document.elementsFromPoint(x + dx, y + dy)) {
        if (el.matches && el.matches(SEL)) { s.add(el); break; }
      }
    }
    return s;
  }

  function handle(e) {
    if (e._tf) return; // our own events
    const t0 = e.target;
    if (!(t0 && t0.closest && t0.closest(SEL))) return; // not a face button: leave D-pad/stick alone
    const ending = e.type === 'touchend' || e.type === 'touchcancel';
    for (const t of e.changedTouches) {
      const cur = fingers.get(t.identifier) || new Set();
      const next = ending ? new Set() : under(t.clientX, t.clientY);
      for (const b of cur) if (!next.has(b)) release(b);
      for (const b of next) if (!cur.has(b)) press(b);
      if (ending) fingers.delete(t.identifier); else fingers.set(t.identifier, next);
    }
    e.stopPropagation();
    if (e.cancelable) e.preventDefault();
  }
  for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
    window.addEventListener(type, handle, { capture: true, passive: false });
  }
})();
