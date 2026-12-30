/* Asså: screens and interaction. Learning logic is in core.js, course text in content1-3.js, pictures in art.js. */
(function () {
'use strict';
const C = window.Core, A = window.Art, ix = C.build(window.COURSE), I = A.icon;
const $ = (s, r = document) => r.querySelector(s), app = $('#app'), over = $('#over');
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/* ---------- saved state ---------- */
const KEY = 'assa.v1';
const fresh = () => ({ v: 1, onboarded: false, goal: 40, xp: 0, kr: 0, done: {}, srs: {}, miss: {}, days: {}, tips: {},
  streak: { n: 0, best: 0, last: null, freezes: 1 }, hats: [], hat: null, rush: 0, set: { theme: 'auto', sfx: true, voice: true, rate: 1 }, session: null });
function adopt(raw) { // accept saved or restored data, filling anything missing
  const f = fresh(); if (!raw || typeof raw !== 'object' || raw.v !== 1) return null;
  for (const k of Object.keys(f)) if (raw[k] !== undefined && raw[k] !== null && typeof raw[k] === typeof f[k]) f[k] = raw[k];
  f.set = { ...fresh().set, ...f.set }; f.streak = { ...fresh().streak, ...f.streak };
  f.hat = typeof raw.hat === 'string' && A.hats[raw.hat] ? raw.hat : null; f.session = raw.session || null;
  if (!Array.isArray(f.hats)) f.hats = [];
  return f;
}
let S; try { S = adopt(JSON.parse(localStorage.getItem(KEY))) || fresh(); } catch (e) { S = fresh(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: keep going in memory */ } };
const today = () => C.dayKey();
const dayRec = () => (S.days[today()] = S.days[today()] || { xp: 0, lessons: 0, combo: 0, heard: 0, typed: 0, chats: 0, reviewed: 0, perfect: 0, claimed: [] });

/* ---------- sound ---------- */
const synth = window.speechSynthesis; let voice = null, voicesKnown = false, keep = null;
function findVoice() {
  const all = synth ? synth.getVoices() : []; if (!all.length) return;
  voicesKnown = true;
  const sv = all.filter((v) => /^sv/i.test(v.lang));
  voice = sv.find((v) => /premium|enhanced|siri/i.test(v.name + v.voiceURI)) || sv.find((v) => v.localService) || sv[0] || null;
}
if (synth) { findVoice(); if (synth.addEventListener) synth.addEventListener('voiceschanged', findVoice); }
const canHear = () => !!synth && S.set.voice && !(voicesKnown && !voice);
function say(text, slow) {
  if (!canHear()) return;
  findVoice(); synth.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/["…]/g, ' ')); u.lang = 'sv-SE'; if (voice) u.voice = voice;
  u.rate = (slow ? 0.55 : 0.95) * S.set.rate; keep = u; synth.speak(u);
}
let ac = null;
function tone(notes, type = 'triangle', vol = 0.14) {
  if (!S.set.sfx) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    let t = ac.currentTime + 0.01;
    for (const [f, d] of notes) {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d * 1.8); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d * 1.9); t += d;
    }
  } catch (e) { /* no audio available */ }
}
const fx = { right: () => tone([[660, 0.09], [880, 0.16]]), wrong: () => tone([[220, 0.13], [175, 0.2]], 'sine', 0.2), done: () => tone([[523, 0.13], [659, 0.13], [784, 0.13], [1047, 0.32]]), tap: () => tone([[520, 0.03]], 'sine', 0.05) };

/* ---------- small helpers ---------- */
function applyTheme() { const t = S.set.theme; if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t; }
let toastT; function toast(t) { const el = $('#toast'); el.textContent = t; el.className = 'on'; clearTimeout(toastT); toastT = setTimeout(() => { el.className = ''; }, 2600); }
const btn = (label, a, { v = '', cls = '', off = false } = {}) => `<button class="btn ${cls}" data-a="${a}" data-v="${esc(v)}" ${off ? 'disabled' : ''}>${label}</button>`;
function sheet(html, cls = '') { over.innerHTML = `<div class="veil" data-a="close"></div><section class="sheet ${cls}" role="dialog" aria-modal="true">${html}</section>`; const b = $('button', over); if (b) b.focus({ preventScroll: true }); }
const closeSheet = () => { over.innerHTML = ''; };
const speaker = (text, big) => (canHear() ? `<button class="say ${big ? 'big' : ''}" data-a="say" data-v="${esc(text)}" aria-label="Play">${I.sound}</button>${big ? `<button class="say slow" data-a="slow" data-v="${esc(text)}" aria-label="Play slowly">${I.slow}</button>` : ''}` : '');
const bird = (mood, cls) => A.pigeon(mood, S.hat, cls);

/* ---------- the line: stops and progress ---------- */
const STOPS = ['0', '1', '2', 'chat', 'test'];
const allStops = ix.units.flatMap((u) => STOPS.map((k) => ({ id: `${u.id}.${k}`, u, k })));
const isDone = (id) => !!S.done[id];
const current = () => allStops.find((s) => !isDone(s.id)) || null;
const stopName = (s) => (s.k === 'chat' ? s.u.chat.title : s.k === 'test' ? 'Checkpoint' : s.u.lessons[+s.k].name);
const seenIds = (kind) => Object.keys(S.srs).filter((id) => ix.items[id] && (!kind || ix.items[id].kind === kind));

let view = 'home', X = null, R = null, onHome = null; // X: running session or chat, R: match rush
function go(v) { view = v; if (R) { clearInterval(R.timer); R = null; } closeSheet(); render(); window.scrollTo(0, 0); if (v === 'home') toCurrent(); }
function toCurrent() { const el = $('.stop.now'); if (el && el.getBoundingClientRect().top > innerHeight * 0.75) el.scrollIntoView({ block: 'center' }); }

function render() {
  const inRun = ['run', 'chat', 'rush', 'end', 'hello'].includes(view);
  document.body.classList.toggle('running', inRun);
  app.innerHTML = { home, practice, words, you, run: runView, chat: chatView, rush: rushView, end: endView, hello }[view]() + (inRun ? '' : tabs());
  if (view === 'run') afterRun(); if (view === 'chat') afterChat();
}
function tabs() {
  const due = C.dueIds(S.srs, ix, Date.now()).length;
  return `<nav class="tabs" aria-label="Sections">${[['home', 'line', 'Line'], ['practice', 'practice', 'Practice'], ['words', 'words', 'Words'], ['you', 'you', 'You']]
    .map(([v, i, l]) => `<button data-a="go" data-v="${v}" ${view === v ? 'aria-current="page"' : ''}>${I[i]}<span>${l}</span>${v === 'practice' && due ? `<b class="dot" aria-label="${due} due">${due > 99 ? '99+' : due}</b>` : ''}</button>`).join('')}</nav>`;
}
function stats() {
  const st = C.streakNow(S.streak, today()), xp = dayRec().xp, lit = S.streak.last === today();
  return `<header class="stats"><button data-a="streak" class="${lit ? '' : 'unlit'}" aria-label="Streak ${st.n} days">${I.fire}<b>${st.n}</b></button>
    <button data-a="go" data-v="you" aria-label="${S.kr} kronor">${I.krona}<b>${S.kr}</b></button>
    <div class="goal" role="img" aria-label="${xp} of ${S.goal} XP today"><i style="width:${Math.min(100, xp / S.goal * 100)}%"></i><span>${xp} / ${S.goal} XP</span></div></header>`;
}
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const onIPhone = () => /iPhone|iPad|iPod/.test(navigator.userAgent);

function home() {
  const cur = current();
  let out = stats();
  if (S.session) out += `<div class="note"><p><b>You left a session halfway.</b> ${esc(S.session.title)}</p>${btn('Continue', 'resume', { cls: 'small' })}</div>`;
  if (onIPhone() && !installed()) out += '<div class="note"><p><b>Add Asså to your Home Screen</b> before you get far. Tap Share, then Add to Home Screen. Progress made here in Safari does not follow along.</p></div>';
  ix.course.forEach((ln, li) => {
    out += `<section class="metro l${li}"><div class="cave">${A.wall(li)}<div class="cavetext"><h1>${esc(ln.name)}</h1><p>${esc(ln.en)}</p></div>${A.edge}</div>`;
    ix.units.filter((u) => u.line === li).forEach((u) => { out += unitBlock(u, cur); });
    out += '</section>';
  });
  return out + `<p class="terminus">Slutstation. ${cur ? 'You will get here.' : 'You made it to the end of the line!'}</p>`;
}
const ROW = 78, TOP = 112;
function unitBlock(u, cur) {
  const xs = u.n % 2 ? [44, 44, 104, 104, 44] : [44, 104, 104, 44, 44], H = TOP + ROW * 5 + 6;
  const ys = xs.map((_, i) => TOP + 26 + i * ROW), nDone = STOPS.filter((k) => isDone(`${u.id}.${k}`)).length;
  const pts = [[44, 0], ...xs.map((x, i) => [x, ys[i]]), [44, H]];
  const path = (list) => list.map(([x, y], i) => {
    if (!i) return `M${x} ${y}`; const [px, py] = list[i - 1], dx = x - px; if (!dx) return `L${x} ${y}`;
    const m = (py + y) / 2, h = Math.abs(dx) / 2; return `L${px} ${Math.max(py, m - h)}L${x} ${Math.min(y, m + h)}L${x} ${y}`;
  }).join('');
  const open = !cur || u.n <= cur.u.n;
  return `<div class="unit" style="height:${H}px"><svg class="track" width="150" height="${H}" aria-hidden="true"><path class="rail" d="${path(pts)}"/>${nDone ? `<path class="ridden" d="${path(nDone === 5 ? pts : pts.slice(0, nDone + 1))}"/>` : ''}</svg>
    <div class="sign"><div><h2>${esc(u.name)}</h2><p>${esc(u.en)}</p></div>${open ? `<button class="tipbtn" data-a="tips" data-v="${u.n}" aria-label="Tips for ${esc(u.name)}">${I.bulb}</button>` : `<button class="skip" data-a="askskip" data-v="${u.n}">Skip to here</button>`}</div>
    ${STOPS.map((k, i) => {
      const id = `${u.id}.${k}`, d = isDone(id), now = cur && cur.id === id, lock = !d && !now;
      const face = d ? I.check : k === 'chat' ? I.chat : k === 'test' ? I.star : lock ? '' : I.bolt;
      return `<button class="stop ${d ? 'done' : now ? 'now' : 'locked'} ${k}" style="left:${xs[i]}px;top:${ys[i]}px" data-a="stop" data-v="${id}"><span class="face">${face}</span><span class="label">${esc(stopName({ u, k }))}${now ? '<small>Start here</small>' : k === 'chat' ? '<small>Conversation</small>' : ''}</span></button>${now ? `<div class="perch" style="top:${ys[i] - 40}px">${bird('calm')}</div>` : ''}`;
    }).join('')}</div>`;
}
function stopSheet(id) {
  const s = allStops.find((x) => x.id === id), cur = current(), d = isDone(id);
  if (!d && cur && cur.id !== id) return sheet(`<h2>${esc(stopName(s))}</h2><p>Finish the stops before this one first, or use Skip to here on the station sign.</p>${btn('Okay', 'close')}`);
  let body = '';
  if (s.k === 'chat') body = `<p>${esc(s.u.chat.place)}, with ${esc(s.u.chat.who)}. Pick and build your replies.</p>`;
  else if (s.k === 'test') body = `<p>12 questions on everything in ${esc(s.u.name)}. You can miss 3.</p>`;
  else body = `<ul class="preview">${s.u.lessons[+s.k].w.map((w) => `<li><b>${esc(ix.words[w].sv)}</b> ${esc(ix.words[w].en)}</li>`).join('')}</ul>${d ? '<p>You have done this one. Playing it again is harder, with more typing and listening.</p>' : ''}`;
  sheet(`<h2>${esc(stopName(s))}</h2>${body}${btn(d ? 'Play again' : 'Start', 'start', { v: id })}`);
}

/* ---------- running a session ---------- */
function begin(o) {
  X = { kind: 'review', title: 'Practice', q: [], i: 0, ok: 0, bad: 0, combo: 0, best: 0, total: 0, reviewed: 0, t0: Date.now(), tip: null, stop: null, ...o };
  X.total = X.q.length; U = {}; S.session = null; closeSheet(); view = 'run'; render(); window.scrollTo(0, 0);
}
let U = {}; // what the learner has done on the current exercise
function startStop(id) {
  const s = allStops.find((x) => x.id === id), audio = canHear();
  if (s.k === 'chat') return startChat(s);
  if (s.k === 'test') return begin({ kind: 'test', title: `${s.u.name}: checkpoint`, stop: id, q: C.testSession(ix, s.u.n, s.u.n, 12, audio), lives: 3 });
  const hard = isDone(id), review = C.dueIds(S.srs, ix, Date.now()).filter((r) => !r.startsWith(id + '.'));
  begin({ kind: 'lesson', title: s.u.lessons[+s.k].name, stop: id, tip: hard ? null : s.u.lessons[+s.k].tip, q: C.lessonSession(ix, s.u.n, +s.k, { audio, hard, review }) });
}
const isRetry = () => X.q[X.i].again;
const SV_PROMPT = { toEn: 'Translate this', toSv: 'Say it in Swedish', listen: 'Tap what you hear', type: 'Type it in Swedish', gap: 'Fill in the gap', pick: 'What does it mean?', pickSv: 'Which one is right?', hear: 'What do you hear?', match: 'Match the pairs' };

function runView() {
  if (X.tip) return `<div class="run"><div class="runtop">${closeX()}</div><div class="body tip">${bird('calm', 'mid')}<h1>${esc(X.tip[0])}</h1><p>${esc(X.tip[1])}</p></div><div class="foot">${btn('Got it', 'tipok')}</div></div>`;
  const e = X.q[X.i], it = ix.items[e.id], pct = Math.min(100, X.ok / X.total * 100);
  let b = '';
  const bubble = (html) => `<div class="speak">${bird(U.res ? (U.res.ok ? 'happy' : 'sad') : 'calm')}<div class="bubble">${html}</div></div>`;
  const options = () => `<div class="opts">${e.opts.map((o, i) => { const right = o === answerOf(e);
    return `<button class="opt ${U.sel === i ? 'sel' : ''} ${U.res ? (right ? 'right' : U.sel === i ? 'bad' : 'dim') : ''}" data-a="opt" data-v="${i}" ${U.res ? 'disabled' : ''}>${esc(o)}</button>`; }).join('')}</div>`;
  const tray = () => `<div class="answer" aria-label="Your answer">${(U.put || []).map((ti, k) => `<button class="tile" data-a="untile" data-v="${k}" ${U.res ? 'disabled' : ''}>${esc(e.tiles[ti])}</button>`).join('')}</div>
    <div class="tiles">${e.tiles.map((t, i) => ((U.put || []).includes(i) ? `<span class="tile gone">${esc(t)}</span>` : `<button class="tile" data-a="tile" data-v="${i}" ${U.res ? 'disabled' : ''}>${esc(t)}</button>`)).join('')}</div>`;
  switch (e.t) {
    case 'pick': b = bubble(`${speaker(it.sv)}<span lang="sv">${esc(it.sv)}</span>`) + options(); break;
    case 'pickSv': b = bubble(esc(it.en)) + options(); break;
    case 'hear': b = `<div class="listen">${speaker(it.sv, true)}</div>` + options(); break;
    case 'listen': b = `<div class="listen">${speaker(it.sv, true)}</div>` + tray(); break;
    case 'toEn': b = bubble(`${speaker(it.sv)}<span lang="sv">${esc(it.sv)}</span>`) + tray(); break;
    case 'toSv': b = bubble(esc(it.en)) + tray(); break;
    case 'gap': b = `<p class="hint">${esc(it.en)}</p><p class="gapline" lang="sv">${esc(it.gap.before)}<span class="gap">${U.sel != null ? esc(e.opts[U.sel]) : '&nbsp;'}</span>${esc(it.gap.after)}</p>` + options(); break;
    case 'type': b = bubble(esc(it.en)) + `<input id="typed" lang="sv" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Skriv här" aria-label="Your answer in Swedish" value="${esc(U.typed || '')}" ${U.res ? 'readonly' : ''}>
      ${U.res ? '' : `<div class="umlauts">${['å', 'ä', 'ö'].map((c) => `<button data-a="umlaut" data-v="${c}">${c}</button>`).join('')}</div>`}`; break;
    case 'match': b = matchBoard(e); break;
  }
  const cant = ['listen', 'hear'].includes(e.t) && !U.res ? '<button class="quiet" data-a="cantlisten">I can\'t listen now</button>' : '';
  return `<div class="run"><div class="runtop">${closeX()}<div class="prog" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i><span style="left:${pct}%">${I.train}</span></div>${X.lives != null ? `<b class="lives" aria-label="${X.lives} misses left">${X.lives} left</b>` : ''}</div>
    <div class="body"><h1>${isRetry() ? 'Try again: ' : ''}${isRetry() ? SV_PROMPT[e.t].toLowerCase() : SV_PROMPT[e.t]}</h1>${b}</div>${U.res ? feedback(e, it) : `<div class="foot">${cant}${e.t === 'match' ? '' : btn('Check', 'check', { off: !ready(e) })}</div>`}</div>`;
}
const closeX = () => `<button class="close" data-a="askquit" aria-label="Close">${I.x}</button>`;
const answerOf = (e) => { const it = ix.items[e.id]; return e.t === 'pick' ? it.en : e.t === 'gap' ? it.gap.opts[0] : it.sv; };
const ready = (e) => (e.opts ? U.sel != null : e.tiles ? (U.put || []).length > 0 : e.t === 'type' ? !!(U.typed || '').trim() : false);
const PRAISE = ['Snyggt!', 'Grymt!', 'Bra jobbat!', 'Perfekt!', 'Kanon!', 'Precis!', 'Toppen!'];
function feedback(e, it) {
  const r = U.res;
  let more = '';
  if (e.t !== 'match') {
    const shown = r.ok && r.answer ? r.answer : it.sv;
    if (!r.ok) more = `<p class="fix"><span lang="sv">${esc(shown)}</span><br><span class="en">${esc(it.en)}</span></p>`;
    else if (r.note === 'dots') more = `<p>Watch the dots and rings: <b lang="sv">${esc(shown)}</b></p>`;
    else if (r.note === 'typo') more = `<p>Small typo: <b lang="sv">${esc(shown)}</b></p>`;
    else if (e.t === 'toEn' || e.t === 'listen' || e.t === 'hear') more = `<p>${esc(it.en)}</p>`;
    else more = `<p lang="sv">${esc(it.sv)}</p>`;
  }
  const mayObject = !r.ok && ['toEn', 'toSv', 'type'].includes(e.t);
  return `<div class="foot result ${r.ok ? 'good' : 'bad'}" role="status"><h2>${r.ok ? I.check + esc(r.praise) : I.wrong + 'Not quite'}</h2>${more}${mayObject ? '<button class="quiet" data-a="object">My answer was right</button>' : ''}${btn('Continue', 'next', { cls: r.ok ? 'ok' : 'no' })}</div>`;
}
function afterRun() {
  const inp = $('#typed'); if (inp && !U.res) inp.focus({ preventScroll: true });
  if (X.tip || U.spoke) return; U.spoke = true;
  const e = X.q[X.i]; if (['pick', 'toEn', 'listen', 'hear'].includes(e.t)) say(ix.items[e.id].sv);
}
function check() {
  const e = X.q[X.i], it = ix.items[e.id]; if (U.res || !ready(e)) return;
  let r;
  if (e.opts) r = { ok: e.opts[U.sel] === answerOf(e) };
  else if (e.tiles) { const list = U.put.map((i) => e.tiles[i]); r = { ok: C.gradeTiles(list, e.t === 'toEn' ? [it.en, ...it.altEn] : e.t === 'listen' ? [it.sv] : [it.sv, ...it.altSv]) }; }
  else r = C.gradeTyped(U.typed, [it.sv, ...(it.altSv || [])], ix.vocab);
  settle(r);
}
function settle(r) {
  const e = X.q[X.i]; U.res = { ...r, praise: PRAISE[Math.floor(Math.random() * PRAISE.length)] };
  if (r.ok) { fx.right(); if ((X.combo + 1) % 5 === 0) U.res.praise = `${X.combo + 1} i rad!`; } else fx.wrong();
  const a = document.activeElement; if (a && a.blur) a.blur();
  render();
  if (e.t !== 'match' && !['listen', 'hear', 'pick', 'toEn'].includes(e.t)) setTimeout(() => { if (view === 'run' && U.res) say(ix.items[e.id].sv); }, 260);
}
/* Results are booked on Continue, so "My answer was right" can still change them */
function next() {
  if (!U.res) return;
  const e = X.q[X.i], ok = U.res.ok, d = dayRec();
  if (ok) { X.ok++; X.combo++; X.best = Math.max(X.best, X.combo); d.combo = Math.max(d.combo, X.combo); if (e.t === 'type') d.typed++; if (e.t === 'listen' || e.t === 'hear') d.heard++; }
  else { X.bad++; X.combo = 0; }
  if (e.id && !e.again) {
    const known = !!S.srs[e.id]; C.answered(S.srs, e.id, ok, Date.now());
    if (known) X.reviewed++;
    if (!ok) S.miss[e.id] = 1; else if (X.kind !== 'lesson') delete S.miss[e.id];
  }
  if (!ok) { if (X.lives != null) { X.lives--; X.total = Math.max(1, X.total - 1); } else X.q.push({ ...e, again: true }); }
  X.i++; U = {};
  if (X.lives != null && X.lives < 0) return finish(false);
  if (X.i >= X.q.length) return finish(true);
  S.session = { ...X, saved: Date.now() }; save(); render(); const b = $('.body'); if (b) b.scrollTop = 0;
}

/* match the pairs */
function matchBoard(e) {
  if (!U.m) U.m = { l: C.shuffle(e.ids), r: C.shuffle(e.ids), got: [], pick: null, miss: null };
  const m = U.m, cell = (side, id) => { const got = m.got.includes(id), on = m.pick && m.pick.side === side && m.pick.id === id, bad = m.miss && m.miss[side] === id;
    return `<button class="opt ${on ? 'sel' : ''} ${got ? 'paired' : ''} ${bad ? 'bad' : ''}" data-a="pair" data-v="${side}|${id}" ${got || U.res ? 'disabled' : ''}>${esc(ix.words[id][side === 'l' ? 'en' : 'sv'])}</button>`; };
  return `<div class="pairs">${m.l.map((id, i) => cell('l', id) + cell('r', m.r[i])).join('')}</div>`;
}
/* shared by the lesson board and Match rush: returns 'hit', 'miss' or null */
function pairTap(m, side, id) {
  m.miss = null; if (side === 'r') say(ix.words[id].sv);
  if (!m.pick || m.pick.side === side) { m.pick = m.pick && m.pick.id === id ? null : { side, id }; return null; }
  const other = m.pick; m.pick = null;
  if (other.id === id) { m.got.push(id); return 'hit'; }
  m.miss = { [side]: id, [other.side]: other.id }; return 'miss';
}

/* ---------- conversations ---------- */
function startChat(s) { X = { kind: 'chat', title: s.u.chat.title, stop: s.id, chat: s.u.chat, step: 0, log: [], bad: 0, ok: 0, best: 0, reviewed: 0, t0: Date.now() }; U = {}; S.session = null; closeSheet(); view = 'chat'; chatStep(); }
function chatStep() {
  const run = X, st = X.chat.steps[X.step]; U = {};
  if (!st) { X.over = true; render(); return; }
  if (st[0] === 'them') {
    X.typing = true; render();
    setTimeout(() => { if (X !== run || view !== 'chat') return; X.typing = false; X.log.push({ me: false, sv: st[1], en: st[2] }); X.step++; say(st[1]); chatStep(); }, 850);
    return;
  }
  if (st[0] === 'pick') { U.opts = C.shuffle([{ sv: st[2], ok: true }, { sv: st[3][0], why: st[3][1] }, { sv: st[4][0], why: st[4][1] }]); U.no = {}; }
  else { const own = C.toTiles(st[2], ix), have = new Set(own.map((w) => w.toLowerCase()));
    const extra = C.sample([...new Set(['inte', 'en', 'på', 'du', 'är', 'har', 'det'])].filter((w) => !have.has(w)), 3); U.tiles = C.shuffle([...own, ...extra]); U.put = []; }
  render();
}
function chatView() {
  const st = X.chat.steps[X.step];
  let foot = '';
  if (X.over) foot = btn('Finish', 'chatend');
  else if (!X.typing && st && st[0] === 'pick') foot = `<p class="task">${esc(st[1])}</p>${U.why ? `<p class="why" role="status">${esc(U.why)}</p>` : ''}<div class="opts">${U.opts.map((o, i) => `<button class="opt ${U.no[i] ? 'bad' : ''}" lang="sv" data-a="reply" data-v="${i}" ${U.no[i] ? 'disabled' : ''}>${esc(o.sv)}</button>`).join('')}</div>`;
  else if (!X.typing && st) foot = `<p class="task">${esc(st[1])}</p>${U.why ? `<p class="why" role="status">${esc(U.why)}</p>` : ''}<div class="answer">${U.put.map((t, k) => `<button class="tile" data-a="unctile" data-v="${k}">${esc(U.tiles[t])}</button>`).join('')}</div><div class="tiles">${U.tiles.map((t, i) => (U.put.includes(i) ? `<span class="tile gone">${esc(t)}</span>` : `<button class="tile" data-a="ctile" data-v="${i}">${esc(t)}</button>`)).join('')}</div>${btn('Send', 'csend', { off: !U.put.length })}`;
  return `<div class="run chat"><div class="runtop">${closeX()}<div class="who"><b>${esc(X.chat.who)}</b><span>${esc(X.chat.place)}</span></div></div>
    <div class="body log">${X.log.map((m, i) => `<button class="msg ${m.me ? 'me' : ''}" data-a="msg" data-v="${i}"><span lang="sv">${esc(m.sv)}</span>${m.show ? `<small>${esc(m.en)}</small>` : ''}</button>`).join('')}${X.typing ? '<div class="msg dots" aria-label="Typing"><i></i><i></i><i></i></div>' : ''}${X.log.length === 1 && !X.log[0].show ? '<p class="hint">Tap a message for the English.</p>' : ''}</div>
    <div class="foot">${foot}</div></div>`;
}
const afterChat = () => { const l = $('.log'); if (l) l.scrollTop = l.scrollHeight; };
function reply(sv, en) { X.log.push({ me: true, sv, en }); X.ok++; X.step++; fx.right(); say(sv); X.typing = true; const run = X; render(); setTimeout(() => { if (X === run && view === 'chat') { X.typing = false; chatStep(); } }, canHear() ? 1300 : 300); }

/* ---------- finishing ---------- */
function finish(passed) {
  const d = dayRec(), before = C.rank(S.xp); let xp = 0, kr = 0;
  X.passed = passed; X.secs = Math.max(1, Math.round((Date.now() - X.t0) / 1000)); X.perfect = passed && !X.bad;
  const firstTime = X.stop && !isDone(X.stop);
  if (passed) {
    xp = { lesson: 15, test: 20, chat: 15, skip: 20, rush: X.gain || 0 }[X.kind]; if (xp === undefined) xp = 10;
    if (X.perfect && X.kind !== 'rush') xp += 5; if (X.best >= 10) xp += 5;
    kr = 5 + (X.perfect && X.kind !== 'rush' ? 5 : 0);
    if (X.stop) S.done[X.stop] = 1;
    if (X.kind === 'skip') allStops.filter((s) => s.u.n < X.to).forEach((s) => { S.done[s.id] = S.done[s.id] || 1; });
  } else xp = Math.min(5, X.ok);
  S.xp += xp; S.kr += kr; d.xp += xp; d.reviewed += X.reviewed || 0;
  if (passed) { d.lessons++; if (X.kind === 'chat') d.chats++; if (X.perfect && X.kind !== 'rush') d.perfect++; }
  const won = C.questsFor(today(), canHear()).filter((q) => d[q.id] >= q.goal && !d.claimed.includes(q.text));
  won.forEach((q) => { d.claimed.push(q.text); S.kr += 10; });
  if (passed) S.streak = C.touchStreak(S.streak, today());
  const grew = passed && S.streak.grew, used = S.streak.used || 0; delete S.streak.grew; delete S.streak.used;
  const after = C.rank(S.xp);
  X.end = { xp, kr, won, grew, used, rank: after.i > before.i ? after : null, page: 0, firstTime, goal: d.xp >= S.goal && d.xp - xp < S.goal };
  S.session = null; save(); if (synth) synth.cancel(); (passed ? fx.done : fx.wrong)(); view = 'end'; render();
}
function week() {
  const names = ['S', 'M', 'T', 'O', 'T', 'F', 'L'], out = [];
  for (let i = 6; i >= 0; i--) { const t = new Date(); t.setDate(t.getDate() - i); const k = C.dayKey(t); out.push({ l: names[t.getDay()], xp: (S.days[k] || {}).xp || 0, now: !i }); }
  return out;
}
function endView() {
  const E = X.end, acc = X.ok + X.bad ? Math.round(X.ok / (X.ok + X.bad) * 100) : 100;
  if (E.page === 1) return `<div class="run end streakpage"><div class="body">${bird('happy', 'large')}<p class="bignum">${S.streak.n}</p><h1>${S.streak.n === 1 ? 'day streak. It starts here.' : 'days in a row'}</h1><div class="week">${week().map((w) => `<span class="${w.xp ? 'hit' : ''}">${w.xp ? I.fire : '<i></i>'}<b>${w.l}</b></span>`).join('')}</div>${E.used ? `<p>${E.used} streak freeze${E.used > 1 ? 's' : ''} saved you while you were away.</p>` : '<p>Come back tomorrow to keep it going.</p>'}</div><div class="foot">${btn('Continue', 'endnext')}</div></div>`;
  const title = !X.passed ? 'So close' : X.kind === 'rush' ? `${X.score} pairs` : X.kind === 'chat' ? 'You just had a conversation in Swedish' : X.kind === 'skip' ? 'You skipped ahead' : X.perfect ? 'Not a single mistake' : X.kind === 'test' ? 'Checkpoint cleared' : 'Session done';
  return `<div class="run end"><div class="body">${bird(X.passed ? 'happy' : 'sad', 'large')}<h1>${title}</h1>${!X.passed ? '<p>That was more than 3 misses. Practise a little and try again; nothing is lost.</p>' : X.kind === 'rush' ? `<p>${X.record ? 'A new personal best!' : `Your best is ${S.rush}.`}</p>` : ''}
    <dl class="score"><div><dt>XP</dt><dd>+${E.xp}</dd></div>${X.kind === 'rush' ? '' : `<div><dt>Correct</dt><dd>${acc}%</dd></div>`}<div><dt>Time</dt><dd>${Math.floor(X.secs / 60)}:${String(X.secs % 60).padStart(2, '0')}</dd></div><div><dt>Kronor</dt><dd>+${E.kr}</dd></div></dl>
    ${E.goal ? `<p class="win">${I.check} Daily goal reached</p>` : ''}${E.won.map((q) => `<p class="win">${I.krona} ${esc(q.text)}: +10 kronor</p>`).join('')}${E.rank ? `<p class="win">${I.star} New rank: ${E.rank.sv} (${E.rank.en})</p>` : ''}</div><div class="foot">${btn('Continue', 'endnext')}</div></div>`;
}

/* ---------- practice ---------- */
function practice() {
  const due = C.dueIds(S.srs, ix, Date.now()).length, seen = seenIds().length, miss = Object.keys(S.miss).filter((i) => ix.items[i]).length, w = seenIds('w').length;
  const chats = ix.units.filter((u) => isDone(`${u.id}.chat`)), d = dayRec();
  const row = (ic, t, sub, a, off, v = '') => `<button class="row" data-a="${a}" data-v="${v}" ${off ? 'disabled' : ''}><span class="ric">${I[ic]}</span><span><b>${t}</b><small>${sub}</small></span></button>`;
  return `${stats()}<div class="page"><h1>Practice</h1><section class="duecard">${bird(due ? 'calm' : 'happy')}<div><h2>${due ? `${due} ready to review` : seen ? 'All caught up' : 'Nothing to review yet'}</h2><p>${due ? 'You are about to forget these, which is the best moment to see them again.' : seen ? 'Practise your weakest words anyway, or come back tomorrow.' : 'Finish your first stop and it will show up here.'}</p>${btn(due || !seen ? 'Review' : 'Practise weak words', 'review', { off: !seen })}</div></section>
    <h2>Today</h2><ul class="quests">${C.questsFor(today(), canHear()).map((q) => { const n = Math.min(q.goal, d[q.id] || 0); return `<li class="${n >= q.goal ? 'hit' : ''}"><span>${esc(q.text)}</span><b>${n >= q.goal ? I.check : `${n} / ${q.goal}`}</b><i><u style="width:${n / q.goal * 100}%"></u></i></li>`; }).join('')}</ul>
    <h2>Games</h2>${row('bolt', 'Match rush', w < 8 ? 'Learn 8 words to unlock' : `60 seconds. Your best: ${S.rush} pairs`, 'rush', w < 8)}
    ${row('ear', 'Listening', canHear() ? (seen < 6 ? 'Finish a stop to unlock' : 'Train your ear on what you know') : 'Turn on the Swedish voice in You', 'listening', !canHear() || seen < 6)}
    ${row('wrong', 'Fix your mistakes', miss ? `${miss} to put right` : 'None waiting', 'mistakes', !miss)}
    ${chats.length ? `<h2>Conversations</h2>${chats.map((u) => row('chat', esc(u.chat.title), esc(u.chat.place), 'start', false, `${u.id}.chat`)).join('')}` : ''}</div>`;
}
function reviewIds(n) { const due = C.dueIds(S.srs, ix, Date.now()).slice(0, n); return C.shuffle(due.length >= 8 ? due : [...new Set([...due, ...C.weakIds(S.srs, ix)])].slice(0, 12)); }

/* match rush */
function startRush() {
  const pool = C.shuffle(seenIds('w')), first = pool.splice(0, 5);
  R = { pool, l: C.shuffle(first), r: C.shuffle(first), got: [], pick: null, miss: null, score: 0, bad: 0, end: Date.now() + 60000 };
  R.timer = setInterval(() => { const left = Math.max(0, R.end - Date.now()); const el = $('#clock'); if (el) { el.textContent = Math.ceil(left / 1000); $('#sand').style.width = left / 600 + '%'; } if (!left) endRush(); }, 200);
  closeSheet(); view = 'rush'; render();
}
function rushView() {
  const cell = (side, id) => `<button class="opt ${R.pick && R.pick.side === side && R.pick.id === id ? 'sel' : ''} ${R.miss && R.miss[side] === id ? 'bad' : ''}" data-a="rushtap" data-v="${side}|${id}">${esc(ix.words[id][side === 'l' ? 'en' : 'sv'])}</button>`;
  const left = Math.max(0, R.end - Date.now());
  return `<div class="run"><div class="runtop"><button class="close" data-a="go" data-v="practice" aria-label="Close">${I.x}</button><div class="sand"><i id="sand" style="width:${left / 600}%"></i></div><b id="clock">${Math.ceil(left / 1000)}</b></div><div class="body"><h1>${R.score} pairs</h1><div class="pairs">${R.l.map((id, i) => cell('l', id) + cell('r', R.r[i])).join('')}</div></div></div>`;
}
function rushTap(side, id) {
  const hit = pairTap(R, side, id);
  if (hit === 'miss') { R.bad++; fx.wrong(); }
  if (hit === 'hit') {
    R.score++; fx.right();
    if (!R.pool.length) R.pool = C.shuffle(seenIds('w').filter((w) => !R.l.includes(w)));
    // two different words may share a translation across units, so never show such a pair together
    const live = R.l.filter((w) => w !== id).map((w) => ix.words[w]);
    let k = R.pool.findIndex((w) => !R.l.includes(w) && !live.some((o) => o.en === ix.words[w].en || o.sv === ix.words[w].sv)); if (k < 0) k = 0;
    const [nw] = R.pool.splice(k, 1); R.l[R.l.indexOf(id)] = nw; R.r[R.r.indexOf(id)] = nw;
    const i = R.r.indexOf(nw), j = Math.floor(Math.random() * R.r.length); [R.r[i], R.r[j]] = [R.r[j], R.r[i]];
  }
  render();
}
function endRush() {
  clearInterval(R.timer); const r = R; R = null; const record = r.score > S.rush; if (record) S.rush = r.score;
  X = { kind: 'rush', title: 'Match rush', ok: r.score, bad: r.bad, best: 0, score: r.score, record, gain: Math.min(20, r.score), t0: Date.now() - 60000 }; finish(true);
}

/* ---------- words ---------- */
let query = '';
function words() { return `<div class="page top"><h1>Your words</h1><input id="q" type="search" placeholder="Search Swedish or English" aria-label="Search words" value="${esc(query)}"><div id="list">${wordList()}</div></div>`; }
function wordList() {
  const q = query.trim().toLowerCase(), hit = (it) => !q || it.sv.toLowerCase().includes(q) || it.en.toLowerCase().includes(q);
  const out = ix.units.map((u) => { const ids = [...u.wordIds, ...u.sentIds].filter((id) => S.srs[id] && hit(ix.items[id])); if (!ids.length) return '';
    return `<h2>${esc(u.name)}</h2><ul class="vocab">${ids.map((id) => { const it = ix.items[id], b = S.srs[id].b, lv = b >= 5 ? 3 : b >= 3 ? 2 : b >= 1 ? 1 : 0;
      return `<li><button data-a="say" data-v="${esc(it.sv)}"><span><b lang="sv">${esc(it.sv)}</b><small>${esc(it.en)}</small></span><span class="str s${lv}" role="img" aria-label="Strength ${lv} of 3"><i></i><i></i><i></i></span></button></li>`; }).join('')}</ul>`; }).join('');
  return out || `<div class="empty">${bird('calm', 'mid')}<p>${q ? 'No match among the words you have met.' : 'Words and phrases collect here as you ride the line. Tap one to hear it.'}</p></div>`;
}

/* ---------- you ---------- */
function you() {
  const r = C.rank(S.xp), wk = week(), max = Math.max(S.goal, ...wk.map((w) => w.xp)), known = seenIds('w').length;
  const seg = (a, cur, list) => `<div class="seg">${list.map(([v, l]) => `<button data-a="${a}" data-v="${v}" aria-pressed="${String(cur) === String(v)}">${l}</button>`).join('')}</div>`;
  return `${stats()}<div class="page"><section class="me">${bird('happy', 'mid')}<div><h1>${r.sv}</h1><p>${r.en}. ${S.xp} XP${r.to ? `, ${r.to - S.xp} to the next rank` : ''}</p><div class="bar"><i style="width:${r.to ? (S.xp - r.from) / (r.to - r.from) * 100 : 100}%"></i></div></div></section>
    <dl class="facts"><div><dd>${known}</dd><dt>words met</dt></div><div><dd>${S.streak.best}</dd><dt>longest streak</dt></div><div><dd>${allStops.filter((s) => isDone(s.id)).length}/${allStops.length}</dd><dt>stops done</dt></div></dl>
    <h2>This week</h2><div class="chart" role="img" aria-label="XP per day: ${wk.map((w) => w.xp).join(', ')}">${wk.map((w) => `<div class="${w.now ? 'now' : ''}"><span>${w.xp || ''}</span><i style="height:${Math.max(3, w.xp / max * 92)}px"></i><b>${w.l}</b></div>`).join('')}</div>
    <h2>Shop</h2><ul class="shop"><li><span class="ric">${I.flake}</span><span><b>Streak freeze</b><small>Covers one missed day. You have ${S.streak.freezes} of 2.</small></span>${btn(`${I.krona}50`, 'buyfreeze', { cls: 'small', off: S.kr < 50 || S.streak.freezes >= 2 })}</li>
    ${Object.entries(A.hats).map(([k, [sv, en, p]]) => { const own = S.hats.includes(k), on = S.hat === k; return `<li><span class="hatpic">${A.pigeon('calm', k)}</span><span><b>${sv}</b><small>${en}</small></span>${own ? btn(on ? 'Take off' : 'Wear', 'wear', { v: k, cls: 'small alt' }) : btn(`${I.krona}${p}`, 'buyhat', { v: k, cls: 'small', off: S.kr < p })}</li>`; }).join('')}</ul>
    <h2>Settings</h2><div class="setts"><p>Daily goal</p>${seg('setgoal', S.goal, [[20, '20 XP'], [40, '40 XP'], [80, '80 XP']])}<p>Appearance</p>${seg('settheme', S.set.theme, [['auto', 'Auto'], ['light', 'Light'], ['dark', 'Dark']])}
    <p>Swedish voice</p>${seg('setvoice', S.set.voice, [[true, 'On'], [false, 'Off']])}<p>Voice speed</p>${seg('setrate', S.set.rate, [[0.8, 'Slower'], [1, 'Normal'], [1.15, 'Faster']])}<p>Sound effects</p>${seg('setsfx', S.set.sfx, [[true, 'On'], [false, 'Off']])}
    <p class="small">${voicesKnown && !voice ? 'This device has no Swedish voice, so listening exercises are off.' : 'The voice comes from your phone.'} On iPhone, get a better one under Settings, Accessibility, Spoken Content (or Read &amp; Speak), Voices, Swedish.</p></div>
    <h2>Your progress</h2><p class="small">Progress is stored only on this device. Copy a backup now and then, or to move to another phone.</p><div class="two">${btn('Back up', 'backup', { cls: 'alt' })}${btn('Restore', 'restore', { cls: 'alt' })}</div><button class="quiet danger" data-a="askreset">Erase all progress</button></div>`;
}

/* ---------- first start ---------- */
let H = 0;
function hello() {
  const pages = [
    () => `<div class="hi">${A.wall(0)}${bird('happy', 'large')}</div><h1>Swedish the way people say it</h1><p>Short sessions, lots of tapping and typing, and the words you will hear in shops, texts and stairwells. No speaking exercises.</p>${onIPhone() && !installed() ? '<div class="note"><p><b>Do this first:</b> tap Share, then Add to Home Screen, and open Asså from there. That gives you full screen, offline use and safe progress.</p></div>' : ''}</div><div class="foot">${btn('Get started', 'hello', { v: 1 })}`,
    () => `<h1>How much a day?</h1><p>A session gives about 15 to 25 XP and takes a few minutes.</p><div class="opts">${[[20, 'One session'], [40, 'Two or three sessions'], [80, 'Four or five sessions']].map(([g, l]) => `<button class="opt ${S.goal === g ? 'sel' : ''}" data-a="hellogoal" data-v="${g}">${l}<small>${g} XP</small></button>`).join('')}</div></div><div class="foot">${btn('Continue', 'hello', { v: 2 })}`,
    () => `<h1>How much Swedish do you know?</h1><p>The last two start with a short test. If you miss it, you can start from the beginning or try again.</p><div class="opts"><button class="opt" data-a="level" data-v="0">I'm starting from zero</button><button class="opt" data-a="level" data-v="6">I can order coffee and make plans<small>Test for the red line</small></button><button class="opt" data-a="level" data-v="12">I get by, but I sound like a textbook<small>Test for the green line</small></button></div></div><div class="foot">`];
  return `<div class="run hello"><div class="body">${pages[H]()}</div></div>`;
}
function startSkip(to) { begin({ kind: 'skip', title: `Skip to ${ix.units[to].name}`, to, q: C.testSession(ix, Math.max(0, to - 6), to - 1, 14, canHear()), lives: 3 }); }

/* ---------- backup ---------- */
const pack = () => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ ...S, session: null }))).replace(/[\s\S]/g, (c) => c));
const unpack = (t) => adopt(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g, '')), (c) => c.charCodeAt(0)))));

/* ---------- actions ---------- */
const act = {
  go, close: closeSheet, say: (v) => say(v), slow: (v) => say(v, true),
  stop: stopSheet, start: startStop, resume: () => { X = S.session; U = {}; view = 'run'; render(); },
  tips: (v) => { const u = ix.units[+v]; sheet(`<h2>${esc(u.name)}</h2>${u.lessons.map((l) => `<h3>${esc(l.tip[0])}</h3><p>${esc(l.tip[1])}</p>`).join('')}${btn('Close', 'close')}`); },
  askskip: (v) => { const u = ix.units[+v]; sheet(`<h2>Skip to ${esc(u.name)}?</h2><p>14 questions from the stations before it. Miss no more than 3 and everything up to here is unlocked.</p>${btn('Take the test', 'skip', { v })}`); },
  skip: (v) => startSkip(+v),
  streak: () => { const s = C.streakNow(S.streak, today()); sheet(`<h2>${s.n} day streak</h2><p>${S.streak.last === today() ? 'Today is done. See you tomorrow.' : 'Finish one session today to keep it going.'} You have ${S.streak.freezes} streak freeze${S.streak.freezes === 1 ? '' : 's'}, used automatically if you miss a day.</p>${btn('Close', 'close')}`); },
  tipok: () => { X.tip = null; U = {}; render(); },
  opt: (v) => { const e = X.q[X.i]; U.sel = +v; fx.tap(); if (['pickSv'].includes(e.t)) say(e.opts[+v]); render(); },
  tile: (v) => { U.put = [...(U.put || []), +v]; fx.tap(); render(); }, untile: (v) => { U.put.splice(+v, 1); render(); },
  umlaut: (v) => { const el = $('#typed'), a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a; el.setRangeText(v, a, b, 'end'); el.focus(); el.dispatchEvent(new Event('input', { bubbles: true })); },
  check, next,
  object: () => { U.res = { ok: true, praise: 'Counted as right' }; render(); },
  cantlisten: () => { X.q = X.q.map((e, i) => (i < X.i || !['listen', 'hear'].includes(e.t) ? e : { ...C.make(e.t === 'listen' ? 'toSv' : 'pickSv', e.id, ix), again: e.again })); U = {}; if (synth) synth.cancel(); toast('No more listening in this session'); render(); },
  pair: (v) => { const [s, id] = v.split('|'), hit = pairTap(U.m, s, id); if (hit === 'hit') fx.right(); if (hit === 'miss') fx.wrong(); if (U.m.got.length === U.m.l.length) return settle({ ok: true }); render(); },
  askquit: () => sheet(`<h2>Leave now?</h2><p>${X.kind === 'chat' ? 'The conversation starts over next time.' : 'You can pick this session up again from the line.'}</p>${btn('Keep going', 'close')}<button class="quiet" data-a="quit">Leave</button>`),
  quit: () => { if (X.kind !== 'chat' && X.i > 0) S.session = { ...X, saved: Date.now() }; save(); X = null; if (synth) synth.cancel(); if (!S.onboarded) { H = 2; view = 'hello'; closeSheet(); return render(); } go('home'); },
  reply: (v) => { const o = U.opts[+v], st = X.chat.steps[X.step]; if (o.ok) return reply(o.sv, st[1]); U.no[v] = 1; U.why = o.why; X.bad++; fx.wrong(); render(); },
  ctile: (v) => { U.put.push(+v); U.why = null; fx.tap(); render(); }, unctile: (v) => { U.put.splice(+v, 1); render(); },
  csend: () => { const st = X.chat.steps[X.step]; const same = Object.values(ix.sents).find((x) => C.strip(x.sv) === C.strip(st[2])), mine = U.put.map((i) => U.tiles[i]);
    const hit = [st[2], ...(same ? same.altSv : [])].find((t) => C.gradeTiles(mine, [t])); if (hit) return reply(hit, st[1]); X.bad++; U.why = `Not quite. It starts with "${st[2].split(' ').slice(0, 2).join(' ')}".`; fx.wrong(); render(); },
  msg: (v) => { const m = X.log[+v]; m.show = !m.show; say(m.sv); render(); },
  chatend: () => finish(true),
  endnext: () => { if (X.end.grew && !X.end.page) { X.end.page = 1; return render(); } const p = X.passed, k = X.kind; X = null;
    if (!S.onboarded) { if (p) { S.onboarded = true; save(); } else { H = 2; view = 'hello'; return render(); } }
    go(['review', 'listening', 'mistakes', 'rush'].includes(k) ? 'practice' : 'home'); },
  review: () => { const ids = reviewIds(14); begin({ kind: 'review', title: 'Review', q: C.reviewSession(ix, S.srs, ids, canHear()) }); },
  listening: () => begin({ kind: 'listening', title: 'Listening', q: C.listenSession(ix, C.sample(C.weakIds(S.srs, ix).slice(0, 24), 10)) }),
  mistakes: () => begin({ kind: 'mistakes', title: 'Mistakes', q: C.reviewSession(ix, S.srs, C.sample(Object.keys(S.miss).filter((i) => ix.items[i]), 12), canHear()) }),
  rush: startRush, rushtap: (v) => { const [s, id] = v.split('|'); rushTap(s, id); },
  buyfreeze: () => { if (S.kr < 50 || S.streak.freezes >= 2) return; S.kr -= 50; S.streak.freezes++; save(); toast('Streak freeze ready'); render(); },
  buyhat: (v) => { const p = A.hats[v][2]; if (S.kr < p || S.hats.includes(v)) return; S.kr -= p; S.hats.push(v); S.hat = v; save(); toast(`${A.hats[v][0]} on!`); render(); },
  wear: (v) => { S.hat = S.hat === v ? null : v; save(); render(); },
  setgoal: (v) => { S.goal = +v; save(); render(); }, settheme: (v) => { S.set.theme = v; applyTheme(); save(); render(); },
  setvoice: (v) => { S.set.voice = v === 'true'; save(); say('Hej!'); render(); }, setrate: (v) => { S.set.rate = +v; save(); say('Hej! Läget?'); render(); }, setsfx: (v) => { S.set.sfx = v === 'true'; save(); fx.right(); render(); },
  backup: () => { const t = pack(); sheet(`<h2>Back up</h2><p>Keep this code somewhere safe, like Notes.</p><textarea id="code" readonly rows="4">${t}</textarea>${btn('Copy code', 'copy')}`); },
  copy: async () => { const el = $('#code'); try { await navigator.clipboard.writeText(el.value); toast('Copied'); closeSheet(); } catch (e) { el.select(); toast('Press and hold the code to copy it'); } },
  restore: () => sheet(`<h2>Restore</h2><p>Paste a backup code. It replaces the progress on this device.</p><textarea id="code" rows="4" aria-label="Backup code"></textarea>${btn('Replace my progress', 'dorestore')}`),
  dorestore: () => { let s = null; try { s = unpack($('#code').value); } catch (e) { /* not a code */ } if (!s) return toast('That code is not complete. Copy all of it and try again.'); S = s; S.onboarded = true; save(); applyTheme(); go('home'); toast('Progress restored'); },
  askreset: () => sheet(`<h2>Erase all progress?</h2><p>Your streak, words and kronor on this device go away for good.</p>${btn('Keep my progress', 'close')}<button class="quiet danger" data-a="reset">Erase everything</button>`),
  reset: () => { S = fresh(); save(); applyTheme(); H = 0; closeSheet(); view = 'hello'; render(); },
  hello: (v) => { H = +v; render(); }, hellogoal: (v) => { S.goal = +v; render(); },
  level: (v) => { if (+v) return startSkip(+v); S.onboarded = true; save(); go('home'); },
};
document.addEventListener('click', (ev) => { const b = ev.target.closest('[data-a]'); if (b && !b.disabled) act[b.dataset.a](b.dataset.v); });
document.addEventListener('input', (ev) => {
  if (ev.target.id === 'typed') { U.typed = ev.target.value; const c = $('[data-a=check]'); if (c) c.disabled = !U.typed.trim(); }
  if (ev.target.id === 'q') { query = ev.target.value; $('#list').innerHTML = wordList(); }
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape' && over.innerHTML) return closeSheet();
  if (ev.key !== 'Enter' || view !== 'run' || over.innerHTML) return;
  if (ev.target.id !== 'typed' && ev.target.closest('button')) return;
  ev.preventDefault(); if (X.tip) act.tipok(); else if (U.res) next(); else check();
});
// keep the Check button above the iPhone keyboard
const vv = window.visualViewport, fit = () => { const r = document.documentElement.style; r.setProperty('--vh', (vv ? vv.height : innerHeight) + 'px'); r.setProperty('--vt', (vv ? vv.offsetTop : 0) + 'px'); document.body.classList.toggle('kb', !!vv && innerHeight - vv.height > 120); };
if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); } addEventListener('resize', fit); fit();
document.addEventListener('visibilitychange', () => { if (!document.hidden && !document.body.classList.contains('running')) render(); });

/* ---------- start ---------- */
applyTheme();
if (S.session && (!S.session.q || Date.now() - S.session.saved > 12 * 3600e3 || S.session.q.some((e) => (e.id ? !ix.items[e.id] : !e.ids)))) S.session = null;
view = S.onboarded ? 'home' : 'hello'; render(); if (view === 'home') toCurrent();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
