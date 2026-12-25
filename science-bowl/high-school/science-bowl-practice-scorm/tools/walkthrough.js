/* node tools/walkthrough.js: plays the activity as a student would, in a real browser, against a fake LMS.
 *
 *   SHOTS=dir   also saves screenshots      DARK=1   in dark mode
 *
 * Seven students run at the same time, in about half a minute altogether:
 *
 *   learn     no clock, silent, inside the LMS: the guided first question; right, wrong, wrong twice, passed; a choice is only
 *             selected until Submit; reloads before and after an answer; the results, the score, the completion, one interaction
 *             a question; a second set with the questions that were missed; a worse set keeps the best score
 *   regional  a stand-in voice and the page's own clock: buzzing during the reading, 5 s for a toss-up, the call at 5 s left of
 *             the 20 s of a bonus, 15 s to begin an answer, all with the words hidden until the answer
 *   judge     a close call decided both ways, a right idea in the wrong form, "my first answer means the same"
 *   dumb      a voice that never starts: the words go on at reading pace and the clock still runs
 *   keys      a whole set by keyboard only
 *   coming    the words and the choices come in as they are read, one choice at a time: with and without a clock, aloud, by ear
 *             only and silent; covered choices are not read; a choice that is not there yet cannot be chosen
 *   web       no LMS: the save goes to the browser, and nothing breaks
 */
const path = require('path');
const fs = require('fs');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const URL = 'file://' + path.join(__dirname, '..', 'src', 'index.html');
const STORE = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', 'config.js'), 'utf8').match(/store: '([^']+)'/)[1];
const SHOTS = process.env.SHOTS;
const problems = [], notes = [];

/* the LMS reads and writes sessionStorage on every call, so a reload finds what the page before it left */
const fakeLMS = () => {
  const read = () => JSON.parse(sessionStorage.getItem('lms') || '{}');
  window.API = {
    LMSInitialize: () => 'true', LMSFinish: () => 'true',
    LMSGetValue: (k) => { const d = read(); return k === 'cmi.interactions._count' ? String(Object.keys(d).filter((x) => /^cmi\.interactions\.\d+\.id$/.test(x)).length) : d[k] || ''; },
    LMSSetValue: (k, v) => { const d = read(); if (k === 'cmi.suspend_data' && v.length > 4096) return 'false'; d[k] = v; sessionStorage.setItem('lms', JSON.stringify(d)); return 'true'; },
    LMSCommit: () => 'true', LMSGetLastError: () => '0'
  };
};
/* a voice that says 15 characters a second and reports each word; or, with mute, one that never starts */
const fakeVoice = (mute) => {
  window.__said = [];
  let queue = [], now = null, timers = [];
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  function run() {
    if (now || !queue.length || mute) return;
    const u = now = queue.shift();
    window.__said.push(u.text);
    timers.push(setTimeout(() => u.onstart && u.onstart({}), 60));
    const re = /\S+/g; let m;
    while ((m = re.exec(u.text))) { const at = m.index; timers.push(setTimeout(() => u.onboundary && u.onboundary({ name: 'word', charIndex: at }), 60 + at * 1000 / 15 / u.rate)); }
    timers.push(setTimeout(() => { clear(); now = null; if (u.onend) u.onend({}); run(); }, 100 + u.text.length * 1000 / 15 / u.rate));
  }
  const synth = { getVoices: () => [{ name: 'Stand-in', lang: 'en-US', localService: true }], speak: (u) => { queue.push(u); run(); }, cancel: () => { queue = []; clear(); const u = now; now = null; if (u && u.onerror) u.onerror({ error: 'interrupted' }); }, resume() {}, addEventListener() {} };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; this.rate = 1; };
};

async function student(browser, name, opt, play) {
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 650 }, colorScheme: process.env.DARK ? 'dark' : 'light', reducedMotion: opt.still ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  const bad = (m) => problems.push(name + ': ' + m);
  page.on('pageerror', (e) => bad('page error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') bad('console: ' + m.text()); });
  page.setDefaultTimeout(8000);
  if (opt.lms) await page.addInitScript(fakeLMS);
  if (opt.voice) await page.addInitScript(fakeVoice, opt.voice === 'mute');
  if (opt.clock) await page.clock.install({ time: new Date('2027-01-10T15:00:00') });
  let shot = 0;
  const t = {
    page, bad,
    ok: (cond, msg) => { if (!cond) bad(msg); },
    lms: () => page.evaluate(() => JSON.parse(sessionStorage.getItem('lms') || '{}')),
    save: async () => { const d = (await t.lms())['cmi.suspend_data']; return d ? JSON.parse(d) : null; },
    q: () => page.evaluate(() => { const Q = App.q(); return Q && { id: Q.it.id, k: Q.it.k, phase: Q.phase, kind: Q.kind, first: Q.first, a: Q.it.a, ans: Q.it.j && Q.it.j.t === 'w' ? Q.it.j.ok[0] : null, word: Q.word, words: Q.words, buzz: Q.buzz, covered: Q.covered, toss: /T$/.test(Q.it.id) }; }),
    cur: () => page.evaluate(() => { const C = App.state().cur; return C && { i: C.i, n: C.seq.length, seq: C.seq, res: C.res }; }),
    /* an answer the judge accepts for the question on screen */
    right: () => page.evaluate(() => { const it = App.q().it; if (it.k !== 'sa') return null; const strip = (x) => (typeof x === 'string' ? x : x[0]).replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<[^>]+>/g, ''); const list = [strip(it.ans)].concat(it.j.ok || [], it.j.v !== undefined ? [String(it.j.v)] : []).concat(it.j.parts ? [it.j.parts.map((p) => (p.ok ? p.ok[0] : p.v !== undefined ? String(p.v) : '')).join(', ')] : []); return list.find((x) => Judge.check(it, x).v === 'right') || null; }),
    async shot(n) { if (!SHOTS) return; fs.mkdirSync(SHOTS, { recursive: true }); await page.screenshot({ path: path.join(SHOTS, name + '-' + String(++shot).padStart(2, '0') + '-' + n + '.png') }); },
    async setup(o) {
      for (const c of o.cats) if (await page.getAttribute('.tile[data-cat=' + c + ']', 'aria-pressed') === 'false') await page.click('.tile[data-cat=' + c + ']');
      await page.click('input[name=clock][value=' + o.clock + '] + b'); await page.click('input[name=hear][value=' + o.hear + '] + b');
    },
    /* choose or type an answer and submit it. how: right, wrong */
    async answer(how) {
      const q = await t.q();
      if (q.covered) await page.click('#uncover');
      if (await page.isVisible('#allnow')) await page.click('#allnow');
      if (q.k === 'mc') {
        const free = await page.evaluate((a) => [0, 1, 2, 3].filter((k) => k !== a && !document.querySelector('.choice[data-k="' + k + '"]').disabled), q.a);
        await page.click('.choice[data-k="' + (how === 'right' ? q.a : free[0]) + '"]');
      } else if (q.k === 'sa') await page.fill('#typed', how === 'right' ? await t.right() : await page.evaluate(() => { const it = App.q().it; return ['zzqx', '987654', '9x + 87y', '1, 1, 1, 1'].find((x) => Judge.check(it, x).v === 'wrong'); }));
      else {
        for (const n of await page.evaluate(() => [...document.querySelectorAll('.choice[aria-pressed=true]')].map((c) => c.dataset.k))) await page.click('.choice[data-k="' + n + '"]');
        const good = how === 'right', want = q.k === 'rank' ? (good ? q.a : q.a.slice().reverse()) : good ? q.a : [1, 2, 3].filter((n) => q.a.indexOf(n) < 0).concat(q.a.length ? [q.a[0]] : []).slice(0, Math.max(1, q.a.length === 1 ? 1 : 2));
        if (!want.length) await page.click('#none');
        for (const n of want) await page.click('.choice[data-k="' + (n - 1) + '"]');
      }
      await page.click('#submit');
    },
    /* the right answer, given once at the end */
    async once() {
      const q = await t.q();
      if (q.k === 'mc') { await page.click('.choice[data-k="' + q.a + '"]'); return; }
      await t.answer('right');
    },
    async passOn() { if ((await t.q()).phase === 'fix') await page.click('#showme'); if ((await t.q()).phase === 'reveal') await t.once(); const q = await t.q(); t.ok(q.phase === 'done', q.id + ' ends in ' + q.phase); await page.click('#next'); }
  };
  await page.goto(URL + (opt.query || ''));
  const at = Date.now();
  try { await play(t); } catch (e) { bad('stopped: ' + e.message.split('\n').slice(0, 3).join(' ')); if (SHOTS) await t.shot('stopped'); }
  notes.push(name + ' ' + ((Date.now() - at) / 1000).toFixed(1) + ' s');
  await ctx.close();
}

/* ------------------------------------------------------------------------------------------------ the students */

const learn = async (t) => {
  const { page, ok } = t;
  /* a save the browser kept from the web version must not be used inside the LMS */
  await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({ v: 1, n: 7, s: 'zzz', b: 99, d: 1, m: 1, r: '', t: [], h: [], o: [1, 0, 0, 10, 1, ''] })), STORE);
  await page.reload();
  ok(await page.evaluate(() => App.state().best) === 0, 'a browser save was used inside the LMS');
  ok(await page.isDisabled('#start'), 'Start works with no category chosen');
  await page.click('#rules'); ok(await page.isVisible('#rulesPanel'), 'the rules do not open'); await page.click('#rules');
  await t.shot('home');
  await t.setup({ cats: ['chem', 'bio'], clock: 'learn', hear: 'eye' });
  await page.click('#start');
  let q = await t.q();
  ok(q.kind === 'demo', 'the guided question does not come first');
  await t.answer('wrong'); ok((await t.q()).phase === 'fix', 'a miss on the guided question does not lead to the clue');
  await t.answer('right'); await page.click('#next');
  ok(Object.keys(await t.lms()).filter((k) => /interactions/.test(k)).length === 0, 'the guided question was reported');

  const plan = ['right', 'wrong', 'twice', 'pass', 'reload', 'right', 'right', 'wrong', 'right', 'right'], want = [];
  let n = 0, backs = 0, guard = 0;
  while (await page.evaluate(() => App.view()) === 'set' && guard++ < 40) {
    q = await t.q();
    if (q.kind === 2) { backs++; ok(await page.isVisible('.tag.back'), 'a question that is back is not marked'); await t.answer('right'); ok((await t.q()).phase === 'done', 'a right answer to a returned question does not end it'); await page.click('#next'); continue; }
    const how = plan[n++];
    if (n === 1 || how === 'reload') {
      /* a reload before the answer opens the same question */
      await page.reload(); await page.click('#resume'); const r = await t.q(); ok(r.id === q.id && r.phase === 'answer', 'a reload lost the open question');
    }
    if (q.k === 'mc') {
      /* a click only selects */
      if (q.covered) { ok(!(await page.isVisible('.choice')), q.id + ': the choices are not covered'); await page.click('#uncover'); }
      if (await page.isVisible('#allnow')) await page.click('#allnow');
      ok(await page.isDisabled('#submit'), q.id + ': Submit works with nothing chosen');
      await page.click('.choice[data-k="0"]'); await page.click('.choice[data-k="1"]');
      ok(await page.locator('.choice.selected').count() === 1 && (await t.q()).first === null, q.id + ': a click did more than select');
    }
    if (how === 'pass') { await page.click('#pass'); want.push(0); ok(await page.isVisible('.clue'), 'no clue after "I do not know"'); await t.shot('clue'); await t.passOn(); continue; }
    if (how === 'right') { await t.answer('right'); ok((await t.q()).first === 'right', q.id + ': the right answer was not taken'); want.push(1); if (n === 1) await t.shot('right'); await page.click('#next'); continue; }
    await t.answer('wrong'); want.push(0);
    ok((await t.q()).first === 'wrong' && (await t.q()).phase === 'fix', q.id + ': a wrong answer was not caught');
    await t.shot('wrong');
    if (how === 'reload') {
      await page.reload(); await page.click('#resume');
      const r = await t.q(); ok(r.id === q.id && r.phase === 'reveal' && r.first === 'wrong', 'a reload after a miss gave the question back');
      await t.once(); await page.click('#next'); continue;
    }
    if (how === 'twice') { await t.answer('wrong'); if ((await t.q()).phase === 'fix') await page.click('#showme'); ok((await t.q()).phase === 'reveal', 'no answer after two misses'); ok(await page.isVisible('#answer'), 'the answer is not on screen'); await t.shot('answer'); await t.passOn(); continue; }
    await t.answer('right'); ok((await t.q()).phase === 'done' && (await t.q()).first === 'wrong', q.id + ': the second try changed the first'); await page.click('#next');
  }
  ok(await page.evaluate(() => App.view()) === 'results', 'the set does not end in the results');
  ok(n === 10, n + ' counted questions, not 10'); ok(backs === want.filter((x) => !x).length - 0 || backs >= 3, backs + ' questions came back');
  const pct = want.reduce((a, b) => a + b, 0) * 10, d = await t.lms();
  await t.shot('results');
  ok(await page.textContent('#pct') === pct + '%', 'the results say ' + await page.textContent('#pct') + ', not ' + pct + '%');
  ok(d['cmi.core.score.raw'] === String(pct), 'the score is ' + d['cmi.core.score.raw'] + ', not ' + pct);
  ok(d['cmi.core.lesson_status'] === 'completed', 'the status is ' + d['cmi.core.lesson_status']);
  const ids = Object.keys(d).filter((k) => /^cmi\.interactions\.\d+\.id$/.test(k)).map((k) => d[k]);
  ok(ids.length === 10 && new Set(ids).size === 10, ids.length + ' interactions');
  ok(Object.keys(d).filter((k) => /\.result$/.test(k) && d[k] === 'correct').length === pct / 10, 'the interactions disagree with the score');

  /* the second set brings back what was missed, and a worse set keeps the best score */
  const missed = Object.keys((await page.evaluate(() => App.state().rev))).map(Number);
  await page.click('#another');
  const C = await t.cur(), due = C.seq.filter((x) => x[1] === 1).map((x) => x[0]);
  ok(due.length >= 3 && due.every((x) => missed.includes(x)), 'the second set has ' + due.length + ' questions to review');
  ok((await t.q()).kind !== 'demo', 'the guided question came twice');
  for (guard = 0; await page.evaluate(() => App.view()) === 'set' && guard < 40; guard++) { if ((await t.q()).kind === 2) { await page.click('#pass'); } else await t.answer('wrong'); await t.passOn(); }
  const e = await t.lms();
  ok(e['cmi.core.score.raw'] === String(pct), 'a worse set changed the score to ' + e['cmi.core.score.raw']);
  ok(await page.textContent('#pct') === '0%', 'the second results are wrong');
  notes.push('save after two sets: ' + e['cmi.suspend_data'].length + ' characters');
  await page.click('#home'); ok(await page.isVisible('.tile .due'), 'the home screen shows nothing to review');
};

const regional = async (t) => {
  const { page, ok } = t, run = (ms) => page.clock.runFor(ms);
  await t.setup({ cats: ['phys', 'es', 'en'], clock: 'regional', hear: 'ear' });
  await page.click('#start');
  await run(1500);
  ok((await page.evaluate(() => window.__said))[0].startsWith('Toss-up. Earth'), 'the introduction is not read');
  ok(!(await page.isVisible('#qtext')) && await page.isVisible('#listen'), 'the words can be seen in "Read aloud only"');
  await t.shot('listen');
  await run(20000); /* the guided question ends by the clock */
  ok((await t.q()).first === 'time', 'the clock did not end the guided question');
  await t.passOn();
  const done = {}, plan = ['early', 'call', 'timeout', 'stall', 'late', 'late', 'early', 'late', 'late', 'timeout'];
  let n = 0;
  for (let g = 0; g < 40 && await page.evaluate(() => App.view()) === 'set'; g++) {
    let q = await t.q();
    const how = q.kind === 2 ? 'late' : plan[n++];
    await run(700);
    if (how === 'early') {
      await run(3500); q = await t.q();
      ok(q.phase === 'read' && q.word >= 0 && q.word < q.words, q.id + ': not being read after 4 s (' + q.phase + ', word ' + q.word + ')');
      await page.keyboard.press('Space');
      q = await t.q(); ok(q.phase === 'answer' && q.buzz === -1, q.id + ': the buzz during the reading was not taken');
      const at = q.word; await run(3000); ok((await t.q()).word === at, q.id + ': the reading went on after the buzz');
      await t.answer('wrong');
      ok(await page.isVisible('#qtext'), 'the words stay hidden after the answer');
      if (await page.locator('.w.unheard').count() === 0) t.bad(q.id + ': the unread words are not marked');
      await page.click('#showme'); ok(/before the marked words|you had heard them/.test(await page.textContent('#buzzline')), 'no word about the early buzz: ' + await page.textContent('#buzzline'));
      await t.shot('early'); await t.once(); await page.click('#next'); done.early = 1; continue;
    }
    /* to the end of the reading */
    let k = 0; while ((await t.q()).phase === 'read' && k++ < 600) await run(100);
    q = await t.q(); ok(q.phase === 'think' && q.word === q.words, q.id + ': the clock did not start at the end of the reading');
    const lim = q.toss ? 5 : 20;
    if (how === 'timeout' || how === 'call') {
      if (q.toss) { await run(4600); ok((await t.q()).phase === 'think', q.id + ': the toss-up clock is too short'); await run(700); }
      else { await page.evaluate(() => { window.__said = []; }); await run(14500); ok(!(await page.evaluate(() => window.__said)).includes('5 seconds'), 'the call came too soon'); await run(900); ok((await page.evaluate(() => window.__said)).includes('5 seconds'), 'no call at 5 seconds left'); await t.shot('call'); await run(3900); ok((await t.q()).phase === 'think', 'the bonus clock is too short'); await run(1000); done.call = 1; }
      q = await t.q(); ok(q.phase === 'fix' && q.first === 'time', q.id + ': the clock ran out and nothing happened');
      await run(100); ok((await page.evaluate(() => window.__said)).slice(-1)[0] === 'Time.', q.id + ': "Time." is not said');
      ok(!(await page.isVisible('.clue')), 'the clue came before it was asked for'); await page.click('#giveclue'); ok(await page.isVisible('.clue'), 'no clue');
      await t.answer('right'); ok(/clock ran out/.test(await page.textContent('.verdict')), 'nothing about the clock'); await page.click('#next'); done.time = 1; continue;
    }
    if (how === 'stall') {
      await page.keyboard.press('Space'); await run(14000); ok((await t.q()).phase === 'answer', 'too little time to begin an answer'); await run(1500);
      q = await t.q(); ok(q.phase === 'fix' && q.first === 'wrong', 'a buzz with no answer was not counted as wrong'); ok(/did not begin/.test(await page.textContent('.verdict')), 'the stall is not explained'); await t.passOn(); done.stall = 1; continue;
    }
    await run(1200); await page.keyboard.press('Space'); q = await t.q(); ok(q.buzz > 1 && q.buzz < 1.6, q.id + ': buzz time ' + q.buzz);
    await run(2000);
    if (q.k === 'sa') { await page.keyboard.type('x'); await run(20000); ok((await t.q()).phase === 'answer', 'the last clock goes on while the student types'); }
    await t.answer('right'); ok((await t.q()).first === 'right', q.id + ': right after the buzz, but not taken'); await page.click('#next'); done.late = 1;
  }
  ok(['early', 'call', 'time', 'stall', 'late'].every((x) => done[x]), 'not every clock was tried: ' + Object.keys(done));
  ok(await page.evaluate(() => App.view()) === 'results', 'no results'); await t.shot('results');
  ok(/In a round this would be \d+ of 70 points/.test(await page.textContent('.points')), 'the points are wrong: ' + await page.textContent('.points'));
  const heads = await page.locator('.rtable thead th').allTextContents(); ok(heads.includes('Early buzzes'), 'no column for early buzzes');
};

/* one question put into the set, so that the judge's own paths are met */
const judge = async (t) => {
  const { page, ok } = t;
  const only = async (id) => { await page.evaluate((x) => { const S = App.state(), it = DATA.items.find((i) => i.id === x); S.demo = 1; S.sets = 0; S.cur = { cats: ['bio'], clock: 'learn', hear: 'eye', seq: [[it.n, 0]].concat(DATA.items.filter((i) => i.n !== it.n).slice(0, 5).map((i) => [i.n, 0])), i: 0, res: [] }; S.tot.bio = S.tot[it.cat] = [0, 0, 0, 0, 0, 0, 0]; delete S.rev[it.n]; App.home(); }, id); await page.click('#resume'); };
  const find = (v) => page.evaluate((want) => { for (const it of DATA.items) { if (it.k !== 'sa' || it.j.t !== 'w') continue; const base = it.j.ok[0]; for (let k = 1; k < base.length - 1; k++) for (const c of 'aeiourstln') { const x = base.slice(0, k) + c + base.slice(k + 1); const r = Judge.check(it, x); if (r.v === want) return [it.id, x]; } } return null; }, v);
  const close = await find('close'); ok(close, 'no close call found');
  await only(close[0]); await page.fill('#typed', close[1]); await page.click('#submit');
  ok((await t.q()).phase === 'own', 'a close call is not given to the student'); await t.shot('close');
  let s = await t.save(); ok(/^w/.test(s.c[5]), 'an undecided close call is not saved as a miss');
  await page.click('#ownyes'); ok((await t.q()).first === 'right', 'the own call does not count'); s = await t.save(); ok(/^ro/.test(s.c[5]), 'the own call is not marked in the save: ' + s.c[5]); ok(!s.q, 'the own call left a review');
  let d = await t.lms(), last = Math.max(...Object.keys(d).map((k) => +(/^cmi\.interactions\.(\d+)\.id$/.exec(k) || [0, -1])[1])); ok(d['cmi.interactions.' + last + '.result'] === 'correct', 'the own call is not reported as right'); ok(/ \(own call\)$/.test(d['cmi.interactions.' + last + '.student_response']), 'the own call is not marked for the teacher');
  await only(close[0]); await page.fill('#typed', close[1]); await page.click('#submit'); await page.click('#ownno'); const q = await t.q(); ok(q.first === 'wrong' && q.phase === 'reveal', '"not the same" does not lead to the answer');
  s = await t.save(); ok(s.q, 'a close call that was wrong is not kept for review'); ok((await t.cur()).seq.some((x) => x[1] === 2), 'and does not come back'); await t.once();
  /* the right idea in the wrong form */
  const form = await page.evaluate(() => { for (const it of DATA.items) if (it.k === 'sa' && it.j.t === 'n' && !Number.isInteger(+it.j.v)) { const x = (+it.j.v).toFixed(3); if (Judge.check(it, x).v === 'form') return [it.id, x]; } for (const it of DATA.items) if (it.k === 'sa' && it.j.ask) for (const a of it.j.ask) { const x = (a.w || [])[0]; if (x && Judge.check(it, x).v === 'form') return [it.id, x]; } return null; });
  ok(form, 'no question with a wrong form'); await only(form[0]); await page.fill('#typed', form[1]); await page.click('#submit');
  ok((await t.q()).phase === 'answer' && await page.isVisible('#msg'), 'a wrong form is not asked for again'); await t.shot('form');
  await page.click('#submit'); ok((await t.q()).first === 'wrong', 'the same wrong form twice is not a miss');
  /* the computer misread it */
  await only('17.1.1T'); await page.fill('#typed', 'loops of the inner labyrinth'); await page.click('#submit'); await page.click('#showme'); await page.click('#claim');
  ok((await t.q()).first === 'right' && (await t.q()).phase === 'done', '"means the same" does not count'); ok(!(await t.cur()).seq.some((x) => x[1] === 2), 'and the question still comes back');
  await only('17.1.1T'); await page.fill('#typed', 'cochlea'); await page.click('#submit'); ok(/one coiled tube/.test(await page.textContent('.verdict')), 'the line for a known wrong answer is missing'); await page.click('#showme'); ok(await page.locator('#claim').count() === 0, 'a known wrong answer can be claimed');
  /* cover, copy, compare */
  await page.click('#typed'); ok(await page.locator('.answer.cov').count() === 1, 'the answer is not covered while it is typed'); await page.fill('#typed', 'tubes'); await page.click('#submit'); ok((await t.q()).phase === 'reveal', 'a wrong copy was let through'); await page.fill('#typed', 'tubes'); await page.click('#submit'); ok((await t.q()).phase === 'done', 'the student is kept after two wrong copies');
};

const dumb = async (t) => {
  const { page, ok } = t;
  await t.setup({ cats: ['math'], clock: 'extra', hear: 'both' }); await page.click('#start');
  await page.clock.runFor(2500); ok((await t.q()).word < 0, 'words before the voice'); await page.clock.runFor(4000);
  ok((await t.q()).word > 0, 'the words do not go on without a voice'); let k = 0; while ((await t.q()).phase === 'read' && k++ < 60) await page.clock.runFor(500);
  ok((await t.q()).phase === 'think', 'the clock does not start without a voice'); await page.clock.runFor(9000); ok((await t.q()).phase === 'think', 'extra time is too short'); await page.clock.runFor(1500); ok((await t.q()).first === 'time', 'extra time does not end');
};

/* how the question arrives: which choices are on screen at each step of the reading */
const coming = async (t) => {
  const { page, ok } = t, run = (ms) => page.clock.runFor(ms);
  const look = () => page.evaluate(() => { const on = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; const li = [...document.querySelectorAll('#choices li')]; return { n: li.filter(on).length, can: li.filter((e) => !e.firstChild.disabled).length, words: [...document.querySelectorAll('#qtext .w')].filter(on).length, stem: App.q().it.w.length, phase: App.q().phase, all: App.q().it.o ? App.q().it.o.length : 0 }; });
  const pick = await page.evaluate(() => { const f = (g) => DATA.items.find(g).n; return { open: f((x) => x.k === 'mc' && x.open), shut: f((x) => x.k === 'mc' && !x.open), all: f((x) => x.k === 'all'), sa: f((x) => x.k === 'sa' && x.w.length > 12) }; });
  const only = async (n, clock, hear) => {
    await page.evaluate(([n, clock, hear]) => { const S = App.state(); S.demo = 1; S.opt.clock = clock; S.opt.hear = hear; S.opt.cats = [Sched.BY[n].cat]; window.__said = []; const B = Sched.build; Sched.build = function () { const C = B.apply(Sched, arguments); C.seq[0] = [n, 0]; return C; }; App.home(); document.getElementById('start').click(); Sched.build = B; }, [n, clock, hear]);
  };
  /* until the reading is over: the most that came in one step of a tenth of a second */
  const watch = async (name, want) => {
    let was = await look(), jump = 0, k = 0, seen = [was.n];
    ok(was.n <= 1, name + ': ' + was.n + ' choices are there at the start');
    while (was.n < want && k++ < 900) { await run(100); const s = await look(); jump = Math.max(jump, s.n - was.n); if (s.n !== was.n) seen.push(s.n); if (s.phase === 'answer') ok(s.can === s.n, name + ': ' + s.can + ' of ' + s.n + ' choices can be chosen'); was = s; }
    ok(jump === 1 && was.n === want, name + ': the choices come ' + seen.join(', ')); notes.push(name + ': choices ' + seen.join(', '));
  };
  for (const [clock, hear] of [['regional', 'both'], ['regional', 'ear'], ['regional', 'eye'], ['learn', 'both'], ['learn', 'ear'], ['learn', 'eye']]) {
    const name = clock + ' ' + hear;
    await only(pick.open, clock, hear); await run(clock === 'regional' ? 0 : 100);
    let s = await look();
    if (hear !== 'ear') ok(clock === 'learn' && hear === 'eye' ? s.words === s.stem : s.words < 3, name + ': ' + s.words + ' of ' + s.stem + ' words are there at the start');
    if (clock === 'learn') { await page.evaluate(() => { const c = document.querySelector('.choice'), d = c.disabled; c.disabled = false; c.click(); c.disabled = d; }); ok(await page.evaluate(() => App.q().sel) === null, name + ': a choice that is not there yet was chosen'); }
    await watch(name, 4);
    if (clock === 'regional') { let k = 0; while ((await look()).phase === 'read' && k++ < 200) await run(100); ok((await look()).phase === 'think', name + ': no clock after the last choice'); }
    else ok(!(await page.isVisible('#allnow')) || hear === 'both', name + ': "Show it all now" stays');
    if (clock === 'regional' && hear === 'both') await t.shot('all-read');
  }
  await only(pick.all, 'learn', 'both'); await run(100); await watch('a list, learn both', (await look()).all);
  /* covered choices: not read, not seen, and then one at a time */
  for (const hear of ['both', 'ear', 'eye']) {
    await only(pick.shut, 'learn', hear); await run(60000);
    let s = await look(); ok(s.n === 0 && await page.isVisible('#uncover'), hear + ': covered choices can be seen');
    if (hear !== 'eye') ok(!(await page.evaluate(() => window.__said)).some((x) => /^W: /.test(x)), hear + ': covered choices are read');
    await page.click('#uncover'); await run(100); await watch('uncovered, ' + hear, 4); await run(20000);
    if (hear !== 'eye') { const said = await page.evaluate(() => window.__said); ok(['W', 'X', 'Y', 'Z'].every((c) => said.filter((x) => x.startsWith(c + ': ')).length === 1), hear + ': the choices are not read once each'); ok(await page.isVisible('#again'), hear + ': no "Read it again"'); await page.click('#again'); await run(500); ok((await look()).n === 4, hear + ': reading it again hides the choices'); }
  }
  /* all of it at once for a student who does not want to wait; the voice goes on */
  await only(pick.sa, 'learn', 'both'); await run(300); let s = await look(); ok(s.words < s.stem, 'the words do not come as they are read'); ok(!(await page.isVisible('#again')), 'two buttons for the reading'); await t.shot('coming');
  const n = (await page.evaluate(() => window.__said)).length; await page.click('#allnow'); s = await look(); ok(s.words === s.stem && !(await page.isVisible('#allnow')), '"Show it all now" does not'); await run(30000); ok((await page.evaluate(() => window.__said)).length > n, 'the voice stopped at "Show it all now"');
};

const keys = async (t) => {
  const { page, ok } = t;
  await page.evaluate(() => { App.state().demo = 1; });
  await page.focus('#allsix'); await page.keyboard.press('Enter'); await page.focus('input[name=hear][value=both]'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowRight');
  ok(await page.evaluate(() => App.state().opt.hear) === 'eye', 'the arrow keys do not change the setting');
  await page.focus('#start'); await page.keyboard.press('Enter');
  const C = await t.cur(); ok(new Set(await page.evaluate(() => App.state().cur.seq.map((q) => Sched.BY[q[0]].cat))).size >= 5, 'a mixed set of ' + C.n + ' has too few categories');
  let g = 0;
  while (await page.evaluate(() => App.view()) === 'set' && g++ < 30) {
    const q = await t.q();
    if (q.covered) { await page.focus('#uncover'); await page.keyboard.press('Enter'); }
    if (await page.isVisible('#allnow')) { await page.focus('#allnow'); await page.keyboard.press('Enter'); }
    if (q.k === 'mc') { await page.keyboard.press('wxyz'[q.a]); await page.evaluate(() => document.activeElement.blur()); await page.keyboard.press('Enter'); }
    else if (q.k === 'sa') { await page.keyboard.type(await t.right()); await page.keyboard.press('Enter'); }
    else { if (!q.a.length) { await page.focus('#none'); await page.keyboard.press('Enter'); } for (const n of q.a) await page.keyboard.press(String(n)); await page.focus('#submit'); await page.keyboard.press('Enter'); }
    const r = await t.q(); ok(r.phase === 'done' && r.first === 'right', q.id + ' (' + q.k + ') by keyboard: ' + r.phase);
    if (r.phase !== 'done') break;
    await page.keyboard.press('Enter');
  }
  ok(await page.evaluate(() => App.view()) === 'results' && await page.textContent('#pct') === '100%', 'the keyboard set does not end at 100%');
};

const web = async (t) => {
  const { page, ok } = t;
  ok(/Saved on this computer/.test(await page.textContent('#lms')), 'the badge is wrong with no LMS');
  await t.setup({ cats: ['en'], clock: 'learn', hear: 'eye' }); await page.click('#start'); await t.answer('right'); await page.click('#next'); await t.answer('right');
  const id = (await t.q()).id; await page.reload(); await page.click('#resume'); ok((await t.q()).id === id && (await t.q()).phase === 'reveal', 'the web save is lost'); await t.passOn();
  await page.click('#leave'); ok(await page.isVisible('#resume'), 'Save and leave does not lead home');
  await page.click('#start'); ok((await t.q()).kind !== 'demo', 'the guided question came twice');
  await page.goto(URL + '?q=17.7.5B&show'); ok(await page.isVisible('#answer'), 'the teacher link does not show the answer');
};

(async () => {
  const browser = await chromium.launch(), only = process.argv[2];
  const list = [['learn', { lms: 1, still: 1, query: '?seed=11' }, learn], ['regional', { lms: 1, voice: 'yes', clock: 1, query: '?seed=4' }, regional], ['judge', { lms: 1, still: 1 }, judge], ['dumb', { lms: 1, voice: 'mute', clock: 1, query: '?seed=2' }, dumb], ['keys', { lms: 1, still: 1, query: '?seed=8' }, keys], ['coming', { voice: 'yes', clock: 1, query: '?seed=3' }, coming], ['web', { still: 1, query: '?seed=6' }, web]];
  await Promise.all(list.filter((x) => !only || x[0] === only).map((x) => student(browser, ...x)));
  await browser.close();
  console.log(notes.join('\n'));
  if (problems.length) { console.log(problems.join('\n')); console.log('WALKTHROUGH: ' + problems.length + ' PROBLEMS'); process.exit(1); }
  console.log('WALKTHROUGH: OK');
})();
