/* node assa/test.mjs : checks the course content and the learning logic */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('.', import.meta.url));
const ctx = { console, window: {} }; vm.createContext(ctx);
// share one realm-independent object: plain JSON for content, Core from the sandbox
for (const f of ['content1.js', 'content2.js', 'content3.js', 'content4.js', 'core.js']) vm.runInContext(fs.readFileSync(dir + f, 'utf8').replace(/^COURSE\./m, 'window.COURSE.'), ctx, f);
const C = ctx.window.Core, ix = C.build(ctx.window.COURSE, ctx.window.EXTRA);
let n = 0; const test = (name, f) => { f(); n++; console.log('ok  ' + name); };

test('every lesson has 4 words, 4+ sentences and a tip', () => {
  assert.equal(ix.units.length, 18);
  for (const u of ix.units) {
    assert.equal(u.lessons.length, 3, u.id);
    for (const l of u.lessons) { assert.equal(l.w.length, 4, l.name); assert.ok(l.s.length >= 4, l.name); assert.equal(l.tip.length, 2); }
    for (const f of ['sv', 'en']) assert.equal(new Set(u.wordIds.map((i) => ix.words[i][f])).size, u.wordIds.length, `duplicate ${f} in ${u.id}: ` + u.wordIds.map((i) => ix.words[i][f]).filter((x, i, a) => a.indexOf(x) !== i));
  }
});
test('sentences parse cleanly', () => {
  for (const s of Object.values(ix.sents)) {
    assert.ok(s.sv && s.en, s.id); assert.ok(!/[{}|=]/.test(s.sv + s.en + s.altSv + s.altEn), s.id + ' ' + s.sv + ' / ' + s.en);
    if (s.gap) assert.equal(new Set(s.gap.opts).size, 3, s.id);
    assert.ok(!s.altSv.some((a) => /\b(the|is|you|I'm|it's|we)\b/i.test(a)), 'English in Swedish alternatives: ' + s.id + ' ' + s.altSv);
    assert.ok(!s.altEn.some((a) => /[åäö]/.test(a.replace('Malmö', ''))), 'Swedish in English alternatives: ' + s.id);
  }
});
test('conversations are well formed and buildable', () => {
  for (const u of ix.units) for (const st of u.chat.steps) {
    if (st[0] === 'pick') { assert.equal(st.length, 5, u.id + st[1]); assert.ok(st[3].length === 2 && st[4].length === 2); }
    else assert.ok(['them', 'build'].includes(st[0]) && st.length === 3);
  }
});
test('tiles can always produce the right answer', () => {
  for (const s of Object.values(ix.sents)) for (const lang of ['sv', 'en']) {
    const t = C.tilesFor(s, lang, ix).map((x) => x), want = C.toTiles(s[lang], ix);
    want.forEach((w) => { const i = t.indexOf(w); assert.ok(i >= 0, s.id + ' ' + w); t.splice(i, 1); });
    assert.ok(C.gradeTiles(want, [s[lang]]), s.id + ' ' + want.join(' '));
  }
});
test('typed answers: the right ones pass, grammar errors do not', () => {
  for (const it of Object.values(ix.items)) assert.ok(C.gradeTyped(it.sv, [it.sv], ix.vocab).exact, it.id);
  const g = (a, b) => C.gradeTyped(a, [b], ix.vocab);
  assert.equal(g('hej da', 'Hejdå!').note, 'dots');
  assert.equal(g('hej då', 'Hejdå!').exact, true);
  assert.equal(g('vi ses i morgon', 'Vi ses imorgon').exact, true);
  assert.equal(g('jag ar hemma', 'Jag är hemma').note, 'dots');
  assert.equal(g('jag är hema', 'Jag är hemma').note, 'typo');
  assert.equal(g('jag är hem', 'Jag är hemma').ok, false);
  assert.equal(g('trevlig att träffas', 'Trevligt att träffas!').ok, false);
  assert.equal(g('en glas vatten', 'ett glas vatten').ok, false);
  assert.equal(g('de är redan här', 'Dom är redan här.').exact, true);
  assert.equal(g('', 'Hej').ok, false);
});
test('every unit has 3 packs of 12 words and 2 patterns of 5 sentences, with no word taught twice', () => {
  for (const u of ix.units) { assert.deepEqual([...u.packs.map((p) => p.w.length)], [12, 12, 12], u.id); assert.deepEqual([...u.patterns.map((p) => p.s.length)], [5, 5], u.id); }
  const all = Object.values(ix.words).map((w) => w.sv), twice = all.filter((w, i) => all.indexOf(w) !== i);
  assert.deepEqual(twice, []); assert.ok(Object.values(ix.words).every((w) => w.sv && w.en));
});
test('sessions build for every stop, and none need sound', () => {
  const okTypes = ['pick', 'pickSv', 'gap', 'toEn', 'toSv', 'type', 'match'];
  for (const u of ix.units) for (const hard of [true, false]) {
    const review = ['hej.0.w0', 'hej.p0.s0'];
    const qs = [0, 1, 2].flatMap((k) => [C.lessonSession(ix, u.n, k, { hard, review }), C.wordSession(ix, u.n, k, { hard, review })]).concat([C.buildSession(ix, u.n, { hard })]);
    for (const q of qs) { assert.ok(q.length >= 10); q.forEach((e) => { assert.ok(okTypes.includes(e.t), e.t); if (e.opts) assert.equal(new Set(e.opts).size, e.opts.length, JSON.stringify(e)); }); }
    assert.equal(C.testSession(ix, 0, u.n, 12).length, 12);
  }
});
test('spaced repetition moves items out and back', () => {
  const srs = {}, now = 1e12; C.answered(srs, 'hej.0.w0', true, now); assert.equal(srs['hej.0.w0'].b, 1);
  assert.equal(C.dueIds(srs, ix, now).length, 0); assert.equal(C.dueIds(srs, ix, now + C.DAY).length, 1);
  C.answered(srs, 'hej.0.w0', true, now); assert.equal(srs['hej.0.w0'].b, 1, 'no credit before it is due');
  C.answered(srs, 'hej.0.w0', false, now); assert.equal(C.dueIds(srs, ix, now).length, 1);
});
test('streak: grows daily, uses freezes, then resets', () => {
  let s = { n: 0, best: 0, last: null, freezes: 1 };
  s = C.touchStreak(s, '2026-03-28'); s = C.touchStreak(s, '2026-03-28'); assert.equal(s.n, 1);
  s = C.touchStreak(s, '2026-03-29'); s = C.touchStreak(s, '2026-03-30'); assert.equal(s.n, 3);
  s = C.touchStreak(s, '2026-04-01'); assert.equal(s.n, 4); assert.equal(s.freezes, 0);
  assert.equal(C.streakNow(s, '2026-04-03').n, 0); s = C.touchStreak(s, '2026-04-03'); assert.equal(s.n, 1); assert.equal(s.best, 4);
});
test('three different quests every day', () => {
  for (let d = 1; d <= 28; d++) { const q = C.questsFor(`2027-02-${String(d).padStart(2, '0')}`); assert.equal(new Set(q.map((x) => x.id)).size, 3); }
});
console.log(`\n${n} checks passed: ${ix.units.length} units, ${Object.keys(ix.words).length} words, ${Object.keys(ix.sents).length} sentences`);
