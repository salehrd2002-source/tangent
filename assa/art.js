/* All pictures are drawn here as SVG: the pigeon, the painted station walls and the icons. */
(function () {
'use strict';
const HATS = {
  keps: '<path d="M62 20c2-13 26-15 31-1l1 5-32 2z" fill="#d9342b"/><path d="M90 19c8-1 16 1 19 5-7 1-13 1-19 0z" fill="#a8231c"/>',
  brillor: '<path d="M66 33h36" stroke="#111b3d" stroke-width="3"/><path d="M77 29h13v5a6 6 0 0 1-13 0zM95 29h9v4a4 4 0 0 1-9 0z" fill="#111b3d"/>',
  mossa: '<path d="M61 26c-2-24 34-26 35-3z" fill="#1b8a4b"/><path d="M59 23c12-4 26-6 38-3l1 7c-12-3-26-1-38 3z" fill="#fff"/><circle cx="77" cy="4" r="5" fill="#fff"/>',
  krans: '<path d="M61 25c10-9 25-11 35-4" stroke="#1b8a4b" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#fff"><circle cx="64" cy="22" r="4"/><circle cx="80" cy="16" r="4"/><circle cx="95" cy="19" r="4"/></g><g fill="#ffcf33"><circle cx="72" cy="18" r="3"/><circle cx="88" cy="16" r="3"/></g>',
  lucia: '<path d="M62 25c10-7 24-9 33-4" stroke="#1b8a4b" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M66 6h4v14h-4zM77 2h4v14h-4zM88 4h4v14h-4z" fill="#fff" stroke="#c9d3ea"/><path d="M68 5c-4-4 0-7 0-9 2 3 4 6 0 9zM79 1c-4-4 0-7 0-9 2 3 4 6 0 9zM90 3c-4-4 0-7 0-9 2 3 4 6 0 9z" fill="#ffb31a"/>',
};
let uid = 0;
/* mood: calm | happy | sad */
function pigeon(mood = 'calm', hat = null, cls = '') {
  const g = 'neck' + (++uid);
  const eye = mood === 'happy' ? '<path d="M80 34q5-7 10 0" stroke="#111b3d" stroke-width="3" fill="none" stroke-linecap="round"/>'
    : `<circle cx="85" cy="32" r="6" fill="#ff8a1f"/><circle cx="86" cy="32" r="3" fill="#111b3d"/>${mood === 'sad' ? '<path d="M77 30l15-5v-4H77z" fill="#6f83ab"/>' : ''}`;
  const wing = mood === 'happy'
    ? '<path d="M58 76C40 68 18 46 10 24c18 2 48 16 58 38z" fill="#5d719c"/><path d="M22 36c10 6 26 18 36 30" stroke="#41527a" stroke-width="3" fill="none"/>'
    : '<path d="M66 64c-12-6-34 2-50 24 20 6 46 2 52-10z" fill="#5d719c"/><path d="M30 86c10-3 20-7 28-15M42 88c9-2 16-5 22-11" stroke="#41527a" stroke-width="3" fill="none" stroke-linecap="round"/>';
  return `<svg class="pigeon ${cls} ${mood}" viewBox="0 -10 124 130" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#8295ba"/><stop offset=".4" stop-color="#2f9d78"/><stop offset=".75" stop-color="#7a4fb0"/><stop offset="1" stop-color="#a3b3d3"/></linearGradient></defs>
  <path d="M52 98v14m-7 2 7-3 8 3M66 98v14m-7 2 7-3 8 3" stroke="#e8657a" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M30 78 2 92c6 6 22 8 36 4z" fill="#41527a"/>
  <path d="M24 84c2-22 26-32 44-34 18-2 30 12 28 28-2 18-20 26-38 25-16 0-30-6-34-19z" fill="#a3b3d3"/>
  <path d="M62 34c-2 14-8 22-6 34 8 12 32 14 40 4 2-10-2-18 0-32z" fill="url(#${g})"/>
  <circle cx="80" cy="33" r="18" fill="#8295ba"/>
  <path d="M96 31l17 6c-2 5-9 6-17 4z" fill="#33405f"/><path d="M93 30c1-5 8-5 9 0 0 4-8 5-9 0z" fill="#fff"/>
  ${wing}${eye}${hat && HATS[hat] ? HATS[hat] : ''}</svg>`;
}

/* seeded random, so the walls look the same every time */
const rng = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const f1 = (n) => n.toFixed(1);
function leaves(r) { // big painted vines, like the blue line at T-Centralen
  let out = '';
  for (let k = 0; k < 4; k++) {
    let x = -10 + k * 118 + r() * 30, y = 260, a = -Math.PI / 2 + (r() - 0.3) * 0.5, d = `M${f1(x)} ${y}`, l = '';
    for (let i = 0; i < 15; i++) {
      a += (r() - 0.5) * 0.5; x += Math.cos(a) * 19; y += Math.sin(a) * 19; d += `L${f1(x)} ${f1(y)}`;
      if (i > 1) for (const side of [1, -1]) {
        const s = 24 + r() * 16, t = (a + side * (0.75 + r() * 0.3)) * 180 / Math.PI;
        l += `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(t)})" d="M0 0Q${f1(s * 0.5)} ${f1(-s * 0.34)} ${f1(s)} 0Q${f1(s * 0.5)} ${f1(s * 0.34)} 0 0"/>`;
      }
    }
    out += `<g fill="#fff" opacity="${k % 2 ? 0.95 : 0.34}"><path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${l}</g>`;
  }
  return out;
}
function forest(r) { // spruces under a red sky, like Solna centrum
  let out = '';
  [['#7d1710', 150, 74], ['#14532f', 186, 60]].forEach(([c, base, h]) => {
    for (let x = -10; x < 470; x += 24 + r() * 14) {
      const s = h * (0.7 + r() * 0.9), y = base + r() * 10; let p = '';
      for (let i = 0; i < 4; i++) { const w = 7 + i * 5; p += `M${f1(x)} ${f1(y - s + i * s * 0.24)}l${w} ${f1(s * 0.36)}h${-2 * w}z`; }
      out += `<path d="${p}" fill="${c}"/>`;
    }
    out += `<path d="M0 ${base + 3}h460v120H0z" fill="${c}"/>`;
  });
  return out;
}
function birches(r) { // white trunks with black marks
  let out = '';
  for (let x = 14; x < 450; x += 34 + r() * 30) {
    const w = 11 + r() * 13;
    out += `<path d="M${f1(x)} -5h${f1(w)}v270h${f1(-w)}z" fill="#fff" opacity="${f1(0.6 + r() * 0.4)}"/>`;
    for (let y = 8 + r() * 20; y < 230; y += 17 + r() * 30) out += `<path d="M${f1(x + (r() > 0.5 ? 0 : w * 0.5))} ${f1(y)}h${f1(w * 0.5)}v3z" fill="#0c2a1a"/>`;
  }
  return out;
}
const wall = (line) => `<svg class="wall" viewBox="0 0 440 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[leaves, forest, birches][line](rng(line * 77 + 41))}</svg>`;
const edge = '<svg class="edge" viewBox="0 0 440 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 27V12l22-6 30 9 26-11 40 8 24 7 34-14 30 5 26 9 38-12 30 9 34-10 28 12 36-9 22 8 20-6v16z"/></svg>';

const P = (d) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const icon = {
  line: P('<path d="M6 21V13l6-6V3"/><circle cx="6" cy="15" r="3" fill="var(--bg)"/><circle cx="12" cy="6" r="3" fill="var(--bg)"/><path d="M15 15h5M17 6h4"/>'),
  practice: P('<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>'),
  words: P('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6"/>'),
  you: P('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'),
  sound: P('<path d="M4 9v6h3l5 4V5L7 9z" fill="currentColor"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>'),
  slow: P('<path d="M3 17h15M5 17c0-9 11-9 11 0M16 14c1-4 5-4 5-1 0 2-2 4-4 4M7 17v2M14 17v2"/>'),
  x: P('<path d="M5 5l14 14M19 5 5 19"/>'),
  check: P('<path d="M5 13l5 5L20 6"/>'),
  chat: P('<path d="M4 5h16v11h-9l-5 4v-4H4z"/>'),
  star: P('<path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.1 1.200-6.2L3 9.6l6.300-.8z" fill="currentColor"/>'),
  fire: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 2-5 1-9z" fill="#ff7a1a"/><path d="M12 21a3 3 0 0 1-3-3c0-2 2-3 3-5 1 2 3 3 3 5a3 3 0 0 1-3 3z" fill="#ffcf33"/></svg>',
  krona: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffcf33"/><circle cx="12" cy="12" r="7.6" fill="none" stroke="#b97f00" stroke-width="1.4"/><path d="M7.6 15.6 7 9l3 2.4L12 8l2 3.4L17 9l-.6 6.6z" fill="#b97f00"/></svg>',
  flake: P('<path d="M12 2v20M3.300 7l17.4 10M20.7 7 3.300 17M9.500 3.500 12 6l2.500-2.500M9.500 20.500 12 18l2.500 2.500"/>'),
  lock: P('<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>'),
  bulb: P('<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z"/>'),
  ear: P('<path d="M7 10a5 5 0 0 1 11 0c0 4-4 4-4 8a3 3 0 0 1-6 0M10 10a2 2 0 0 1 5 0c0 2-2 2-2 4"/>'),
  bolt: P('<path d="M13 2 4 14h7l-1 8 10-13h-8z" fill="currentColor"/>'),
  wrong: P('<path d="M12 7v6M12 17v.1"/><circle cx="12" cy="12" r="10"/>'),
  train: '<svg class="train" viewBox="0 0 46 24" aria-hidden="true"><path d="M2 3h31c7 0 11 7 11 13v4H2z" fill="currentColor"/><path d="M6 7h8v6H6zM17 7h8v6h-8zM28 7h5c3 0 5 3 6 6H28z" fill="#fff"/><circle cx="11" cy="20" r="3" fill="#111b3d"/><circle cx="33" cy="20" r="3" fill="#111b3d"/></svg>',
};
/* hat id: Swedish, English, price in kronor */
const hats = { keps: ['Keps', 'Cap', 40], brillor: ['Solglasögon', 'Sunglasses', 60], mossa: ['Mössa', 'Woolly hat', 80], krans: ['Midsommarkrans', 'Midsummer wreath', 120], lucia: ['Luciakrona', 'Lucia crown', 150] };
window.Art = { pigeon, wall, edge, icon, hats };
})();
