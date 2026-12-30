/* Learning logic without any DOM, so test.mjs can run it in Node. */
(function (root) {
'use strict';
const DAY = 86400000;

/* ---------- course index ---------- */
function build(course, extra = {}) {
  const words = {}, sents = {}, units = [];
  const lines = (t) => t.trim().split('\n').map((l) => l.trim()).filter(Boolean);
  const alts = (t) => (t || '').split(' / ').map((x) => x.trim()).filter(Boolean);
  course.forEach((line, li) => line.units.forEach((u) => {
    const unit = { ...u, line: li, n: units.length, wordIds: [], sentIds: [] };
    unit.lessons = u.lessons.map((l, i) => {
      const w = lines(l.w).map((t, k) => {
        const [sv, en] = t.split(' = ');
        const id = `${u.id}.${i}.w${k}`;
        words[id] = { id, kind: 'w', sv, en, unit: unit.n, lesson: i };
        return id;
      });
      const s = lines(l.s).map((t, k) => {
        const [raw, en, a, b] = t.split(/ = ?(?= = )| = /).map((x) => x.trim());
        const m = raw.match(/^(.*?)\{(.+?)\}(.*)$/);
        const opts = m[2].split('|');
        const id = `${u.id}.${i}.s${k}`;
        sents[id] = { id, kind: 's', sv: m[1] + opts[0] + m[3], en, altSv: alts(a), altEn: alts(b),
          gap: { before: m[1], after: m[3], opts }, unit: unit.n, lesson: i };
        return id;
      });
      unit.wordIds.push(...w); unit.sentIds.push(...s);
      return { ...l, w, s };
    });
    const more = extra[u.id] || { w: [], p: [] }, pairs = (t) => t.split(';').map((x) => x.trim().split(' = '));
    unit.packs = more.w.map(([name, list], i) => {
      const w = pairs(list).map(([sv, en], k) => { const id = `${u.id}.w${i}.w${k}`; words[id] = { id, kind: 'w', sv, en, unit: unit.n, lesson: 'w' + i }; return id; });
      unit.wordIds.push(...w); return { name, w };
    });
    unit.patterns = more.p.map(([sv, en, list], i) => {
      const s = pairs(list).map(([a, b], k) => { const id = `${u.id}.p${i}.s${k}`; sents[id] = { id, kind: 's', sv: sv.replace('~', a), en: en.replace('~', b), altSv: [], altEn: [], unit: unit.n, lesson: 'p' }; return id; });
      unit.sentIds.push(...s); return { sv, en, s };
    });
    units.push(unit);
  }));
  const items = { ...words, ...sents };
  const vocab = new Set();
  Object.values(items).forEach((it) => [it.sv, ...(it.altSv || []), ...(it.gap ? it.gap.opts : [])]
    .forEach((t) => tokens(t).forEach((w) => vocab.add(w))));
  const names = new Set(['Sam', 'Amir', 'England', 'English', 'Sweden', 'Swedish', 'Malmö', 'Kiruna', 'BankID', 'Swish', 'I', "I'm", "I'll", "I'd", "I've",
    'Saturday', 'Friday', 'Monday', 'Christmas', 'Easter', 'Göteborg', 'Gothenburg', 'Norge', 'Norway', 'Sverige']);
  return { course, units, words, sents, items, vocab, names };
}

/* ---------- comparing answers ---------- */
const strip = (t) => t.toLowerCase().normalize('NFC').replace(/[’‘`´]/g, "'").replace(/[.,!?…:;"“”()]/g, ' ').replace(/\s+/g, ' ').trim();
// spellings Swedes treat as the same word in everyday writing
const SAME = { nån: 'någon', nåt: 'något', nåra: 'några', sån: 'sådan', sånt: 'sådant', såna: 'sådana', de: 'dom', dem: 'dom', mej: 'mig', dej: 'dig', sej: 'sig',
  sedan: 'sen', ska: 'ska', skall: 'ska', alltså: 'asså', nice: 'najs', sa: 'sa', sade: 'sa', ok: 'okej', okey: 'okej', å: 'och', ngt: 'något', ngn: 'någon' };
function tokens(t) {
  return strip(t).replace(/(^|\s)hej d([åa])(?=\s|$)/g, '$1hejd$2').replace(/(^|\s)i (dag|går|kväll|morgon)(?=\s|$)/g, '$1i$2').split(' ').filter(Boolean);
}
const canon = (t) => tokens(t).map((w) => SAME[w] || w);
const plain = (t) => t.replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/é/g, 'e');
function dist(a, b) { // edits, counting two swapped neighbours as one
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
/* Returns {ok, exact, note}. A slip is forgiven only when it is not another real word from the course,
   so "trevlig" for "trevligt" is still wrong. */
function gradeTyped(input, answers, vocab) {
  const got = canon(input);
  if (!got.length) return { ok: false };
  let best = { ok: false };
  for (const ans of answers) {
    const want = canon(ans);
    if (want.length !== got.length) continue;
    let note = null, ok = true;
    for (let i = 0; i < want.length; i++) {
      const g = got[i], w = want[i];
      if (g === w) continue;
      if (vocab && vocab.has(g)) { ok = false; break; }
      if (plain(g) === plain(w)) { note = note || 'dots'; continue; }
      if (w.length >= 4 && dist(g, w) === 1) { note = 'typo'; continue; }
      ok = false; break;
    }
    if (ok && !note) return { ok: true, exact: true, note: null };
    if (ok) best = { ok: true, exact: false, note, answer: ans };
  }
  return best;
}
const gradeTiles = (list, answers) => { const g = strip(list.join(' ')); return answers.some((a) => strip(a) === g); };

/* ---------- tiles ---------- */
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
function toTiles(text, ix) {
  let start = true;
  return text.split(/\s+/).map((raw) => {
    const w = raw.replace(/^["“(]+|[.,!?…:;"”)]+$/g, '');
    const out = start && !ix.names.has(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w;
    start = /[.!?…:]["”]?$/.test(raw);
    return out;
  }).filter(Boolean);
}
function tilesFor(sent, lang, ix, extra = 3) {
  const answers = lang === 'sv' ? [sent.sv, ...sent.altSv] : [sent.en, ...sent.altEn];
  const base = toTiles(answers[0], ix);
  const used = new Set(answers.flatMap((a) => toTiles(a, ix).map((w) => w.toLowerCase())));
  const pool = new Set();
  const u = ix.units[sent.unit];
  u.sentIds.forEach((id) => { if (id !== sent.id) toTiles(ix.sents[id][lang], ix).forEach((w) => { if (!used.has(w.toLowerCase())) pool.add(w); }); });
  return shuffle(base.concat(sample([...pool], extra)));
}

/* ---------- making exercises ---------- */
function pickOpts(word, ix, field) {
  const others = shuffle(ix.units[word.unit].wordIds.map((id) => ix.words[id]).filter((w) => w.id !== word.id && w[field] !== word[field]));
  others.sort((a, b) => (b.lesson === word.lesson) - (a.lesson === word.lesson));
  return shuffle([word[field], ...others.slice(0, 3).map((w) => w[field])]);
}
function make(type, id, ix) {
  const it = ix.items[id];
  switch (type) {
    case 'pick': return { t: 'pick', id, opts: pickOpts(it, ix, 'en') };     // Swedish word, choose English
    case 'pickSv': return { t: 'pickSv', id, opts: pickOpts(it, ix, 'sv') }; // English word, choose Swedish
    case 'gap': return !it.gap ? make('toSv', id, ix) : { t: 'gap', id, opts: shuffle(it.gap.opts) };
    case 'toEn': return { t: 'toEn', id, tiles: tilesFor(it, 'en', ix) };
    case 'toSv': return { t: 'toSv', id, tiles: tilesFor(it, 'sv', ix) };
    case 'type': return { t: 'type', id };
    case 'match': return { t: 'match', ids: id };
  }
  throw new Error('Unknown exercise ' + type);
}
/* hard=true is used when a finished stop is played again */
function lessonSession(ix, unitN, lessonN, { hard = false, review = [] } = {}) {
  const l = ix.units[unitN].lessons[lessonN], M = (t, id) => make(t, id, ix), [a, b, c, d] = l.w, s = l.s, q = [];
  if (hard) {
    const S = shuffle(s);
    q.push(M('pickSv', a), M('toSv', S[0]), M('type', b), M('gap', S[1]), M('toSv', S[2]), M('type', S[3]), M('match', shuffle(l.w)), M('type', c), M('type', S[1]),
      M('type', S[0]), M('type', d), M('type', S[2]), M('toSv', S[3]));
  } else {
    q.push(M('pick', a), M('pick', b), M('toEn', s[0]), M('gap', s[1]), M('pick', c), M('pick', d), M('match', shuffle(l.w)), M('toEn', s[2]), M('toSv', s[0]),
      M('toSv', s[1]), M('gap', s[3]), M('pickSv', a), M('toSv', s[3]), M('type', b));
    if (s[4]) q.push(M('toSv', s[4]));
    q.push(M('type', s[0]));
  }
  return withReview(ix, q, review);
}
const withReview = (ix, q, review) => { review.slice(0, 2).forEach((id, i) => q.splice(5 + i * 4, 0, reviewExercise(ix, id, 2))); return q; };
/* 12 new words in groups of 4: meet them, match them, then recall them */
function wordSession(ix, unitN, k, { hard = false, review = [] } = {}) {
  const w = ix.units[unitN].packs[k].w, M = (t, id) => make(t, id, ix), q = [];
  if (hard) { const W = shuffle(w); W.forEach((id, i) => { q.push(M(i % 3 ? 'type' : 'pickSv', id)); if (i % 4 === 3) q.push(M('match', shuffle(W.slice(i - 3, i + 1)))); }); return q; }
  for (let g = 0; g < 12; g += 4) { const four = w.slice(g, g + 4); four.forEach((id) => q.push(M('pick', id))); q.push(M('match', shuffle(four))); sample(four, 2).forEach((id) => q.push(M('pickSv', id))); }
  sample(w, 3).forEach((id) => q.push(M('type', id)));
  return withReview(ix, q, review);
}
/* two sentence patterns, each filled in five ways, from reading to writing on your own */
function buildSession(ix, unitN, { hard = false } = {}) {
  const M = (t, id) => make(t, id, ix), [a, b] = ix.units[unitN].patterns.map((p) => p.s);
  if (hard) return shuffle([...a, ...b]).map((id) => M('type', id));
  const run = (s) => [M('toEn', s[0]), M('toSv', s[1]), M('toSv', s[2]), M('type', s[3]), M('toSv', s[4])];
  return [...run(a), ...run(b), M('type', a[4]), M('type', b[4]), M('type', a[1]), M('type', b[1])];
}
function reviewExercise(ix, id, box) {
  const w = ix.items[id].kind === 'w';
  const types = box <= 1 ? (w ? ['pick', 'pickSv'] : ['toEn', 'gap', 'toSv']) : box <= 3 ? (w ? ['pickSv', 'type'] : ['toSv', 'gap', 'type']) : (w ? ['type'] : ['type', 'toSv']);
  return make(types[Math.floor(Math.random() * types.length)], id, ix);
}
const reviewSession = (ix, srs, ids) => ids.map((id) => reviewExercise(ix, id, (srs[id] || { b: 0 }).b));
/* test over a range of units: used for the checkpoint (one unit) and for skipping ahead */
function testSession(ix, from, to, n) {
  const us = ix.units.slice(from, to + 1);
  const S = sample(us.flatMap((u) => u.sentIds), Math.ceil(n * 0.6)), W = sample(us.flatMap((u) => u.wordIds), n - S.length);
  const st = ['toSv', 'type', 'gap', 'toSv', 'toEn'], wt = ['pickSv', 'type', 'pick'];
  return shuffle([...S.map((id, i) => make(st[i % st.length], id, ix)), ...W.map((id, i) => make(wt[i % wt.length], id, ix))]);
}

/* ---------- spaced repetition ---------- */
const GAPS = [0, 1, 3, 7, 16, 35, 90]; // days until the next review, by box
function answered(srs, id, ok, now) {
  const r = srs[id] || { b: 0, due: 0, n: 0, bad: 0 };
  const next = { ...r, n: r.n + 1 };
  if (!ok) { next.b = Math.max(0, r.b - 2); next.bad = r.bad + 1; next.due = now; }
  else if (r.due <= now) { next.b = Math.min(GAPS.length - 1, r.b + 1); next.due = now + GAPS[next.b] * DAY - DAY / 4; }
  srs[id] = next;
  return next;
}
const dueIds = (srs, ix, now) => Object.keys(srs).filter((id) => ix.items[id] && srs[id].due <= now).sort((a, b) => srs[a].b - srs[b].b || srs[a].due - srs[b].due);
const weakIds = (srs, ix) => Object.keys(srs).filter((id) => ix.items[id]).sort((a, b) => srs[a].b - srs[b].b || srs[b].bad - srs[a].bad);

/* ---------- days, streak, quests ---------- */
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayNum = (k) => { const [y, m, d] = k.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / DAY); };
/* What the streak is worth today, before practising */
function streakNow(s, today) {
  if (!s.last) return { n: 0, missed: 0, alive: false };
  const missed = Math.max(0, dayNum(today) - dayNum(s.last) - 1);
  return missed > s.freezes ? { n: 0, missed, alive: false } : { n: s.n, missed, alive: true };
}
function touchStreak(s, today) {
  if (s.last && dayNum(today) <= dayNum(s.last)) return { ...s, grew: false };
  const now = streakNow(s, today);
  const n = now.n + 1;
  return { n, best: Math.max(s.best || 0, n), last: today, freezes: now.alive ? s.freezes - now.missed : s.freezes, grew: true, used: now.alive ? now.missed : 0 };
}
const QUESTS = [
  { id: 'xp', goal: 40, text: 'Earn 40 XP' }, { id: 'lessons', goal: 2, text: 'Finish 2 sessions' },
  { id: 'combo', goal: 8, text: 'Get 8 right in a row' }, { id: 'words', goal: 10, text: 'Meet 10 new words' },
  { id: 'typed', goal: 5, text: 'Type 5 answers correctly' }, { id: 'chats', goal: 1, text: 'Finish a conversation' },
  { id: 'reviewed', goal: 10, text: 'Review 10 words or phrases' }, { id: 'perfect', goal: 1, text: 'Finish a session with no mistakes' },
  { id: 'xp', goal: 80, text: 'Earn 80 XP' }];
function questsFor(day) {
  const n = dayNum(day), pool = QUESTS, out = [];
  for (let i = 0; out.length < 3; i++) { const q = pool[(n * 4 + i * (i + 3)) % pool.length] || pool[i]; if (!out.some((o) => o.id === q.id)) out.push(q); if (i > 60) break; }
  for (const q of pool) if (out.length < 3 && !out.some((o) => o.id === q.id)) out.push(q);
  return out;
}
const RANKS = [[0, 'Turist', 'Tourist'], [150, 'Nykomling', 'Newcomer'], [500, 'Stamgäst', 'Regular'], [1200, 'Granne', 'Neighbour'], [2500, 'Lokalbo', 'Local'], [4500, 'Halvsvensk', 'Half Swedish'], [8000, 'Hemma', 'At home']];
function rank(xp) { let i = 0; while (RANKS[i + 1] && xp >= RANKS[i + 1][0]) i++; return { i, sv: RANKS[i][1], en: RANKS[i][2], from: RANKS[i][0], to: RANKS[i + 1] ? RANKS[i + 1][0] : null }; }

const api = { build, tokens, strip, gradeTyped, gradeTiles, toTiles, tilesFor, make, shuffle, sample, lessonSession, wordSession, buildSession, reviewSession, testSession, answered, dueIds, weakIds,
  dayKey, dayNum, streakNow, touchStreak, questsFor, rank, RANKS, DAY };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Core = api;
})(typeof window === 'undefined' ? globalThis : window);
