/* tools/walkthrough.js: plays the whole activity as a student would, in a real
 * browser, against a fake LMS. Optional: needs Playwright.
 *
 *   node tools/walkthrough.js            # headless run, prints a report
 *   SHOTS=dir node tools/walkthrough.js  # also saves a screenshot per step
 *   DARK=1 ...                           # the same in dark mode
 *   SEED=n ...                           # the four graded problems of one draw
 *
 * Every lesson step is played with a mistake first and its feedback read. In
 * the graded part: a blank box and an answer rounded too far are not counted;
 * extra figures count, with a short note; a wrong molar mass, the wrong amount
 * picked from the table and a percent yield upside down are missed on purpose
 * and named; Show me appears after three misses; the work survives a reload.
 * Then what reached the LMS: score, status, one interaction per item, the size
 * of the save. Then a second attempt (best score kept), the keyboard alone,
 * and the page with no LMS.
 */
const path = require('path');
const fs = require('fs');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) {
  try { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
  catch (e2) { console.error('Playwright is not installed; skipping.'); process.exit(0); }
}
const URL = 'file://' + path.join(__dirname, '..', 'src', 'index.html');
const SHOTS = process.env.SHOTS;
const SEED = process.env.SEED ? +process.env.SEED : Math.floor(Math.random() * 1e6);
/* reads and writes sessionStorage on every call, never a copy in the page */
const fakeLMS = () => {
  const read = () => JSON.parse(sessionStorage.getItem('lms') || '{}');
  window.API = {
    LMSInitialize: () => 'true', LMSFinish: () => 'true', LMSCommit: () => 'true', LMSGetLastError: () => '0',
    LMSGetValue: (k) => { const d = read(); return k === 'cmi.interactions._count' ? String(Object.keys(d).filter((x) => /^cmi\.interactions\.\d+\.id$/.test(x)).length) : d[k] || ''; },
    LMSSetValue: (k, v) => { const d = read(); d[k] = v; if (k === 'cmi.suspend_data') d.biggest = Math.max(d.biggest || 0, v.length); sessionStorage.setItem('lms', JSON.stringify(d)); return 'true'; }
  };
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 650 }, colorScheme: process.env.DARK ? 'dark' : 'light' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const problems = [];
  page.on('pageerror', (e) => problems.push('page error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
  await page.addInitScript(fakeLMS);
  page.setDefaultTimeout(5000);
  const expect = (c, m) => { if (!c) problems.push(m); };
  const lms = () => page.evaluate(() => JSON.parse(sessionStorage.getItem('lms') || '{}'));
  let shot = 0;
  async function snap(name) { if (!SHOTS) return; fs.mkdirSync(SHOTS, { recursive: true }); await page.waitForTimeout(60); await page.screenshot({ path: path.join(SHOTS, String(++shot).padStart(2, '0') + '-' + name + '.png') }); }
  const id = () => page.evaluate(() => App.STEPS[App.state().step].id);
  /* the last message on screen; every one is checked for holes */
  const fb = async () => { const t = await page.evaluate(() => { const a = document.querySelectorAll('.stage .fb.show'); return a.length ? a[a.length - 1].textContent : ''; }); expect(!/undefined|\bNaN\b/.test(t), 'a hole in "' + t + '"'); return t; };
  const said = async (re, what) => { const t = await fb(); expect(re.test(t), what + ': "' + t + '"'); };
  const closed = () => page.isDisabled('#next');
  const score = () => page.textContent('#score');
  const again = async () => { await page.reload(); await page.click('.screen-box .primary'); };
  async function next(want) { expect(!(await closed()), 'Next is closed at the end of ' + await id()); await page.click('#next'); expect(await id() === want, 'after Next: ' + await id() + ', wanted ' + want); }

  /* ---- the table (as in package 1) */
  const row = () => page.evaluate(() => { const c = App.ctl(), t = c.table ? c.table() : c, P = t.P, s = t.work.s; return { s, t: P.t[s].map((x) => x.replace('−', '-')), lim: String(P.lim), r: t.work.r }; });
  async function fill(change) {
    const r = await row(), boxes = page.locator('.bca-work input.cell'), n = await boxes.count();
    for (let k = 0; k < n; k++) {
      const label = await boxes.nth(k).getAttribute('aria-label');
      const i = await page.evaluate((l) => { const c = App.ctl(), t = c.table ? c.table() : c; return t.P.sp.findIndex((f) => l.endsWith(', ' + Chem.pretty(f))); }, label);
      await boxes.nth(k).fill(change ? change(r.t[i], i, r) : r.t[i]);
    }
    if (r.s === 'R') await page.click('.lim[data-lim="' + (change && change.lim ? change.lim(r) : r.lim) + '"]');
    return r;
  }
  const check = () => page.click('.bca-check');
  const flip = (v) => v; flip.lim = (r) => (r.lim === '0' ? '1' : '0');

  /* ---- the lines: grams to moles, moles to grams, percent yield. The answers come from the model of the problem on screen */
  const facts = () => page.evaluate(() => { const P = App.ctl().P, w = App.ctl().work; return { id: P.id, ask: P.ask, want: P.want, lim: P.lim, coefs: P.coefs, sp: P.sp, mm: P.sp.map((f, i) => (P.u[i] === 'L' || (P.uo === 'L' && i === P.want) ? '22.4' : Mass.text(f))), last: Gram.per(Gram.lineM(P, 'A', P.want)), known: Gram.known(P, P.want), uo: P.uo, g: P.q, B: P.t.B, A: P.t.A, act: P.act, gt: P.gt, pt: P.pt, s: w.r ? 'end' : w.s === 'T' ? w.tb.s : w.s, m: w.m, r: w.r, g1: w.g, first: Gen.items(P) }; });
  async function lines(rows) { for (let i = 0; i < rows.length; i++) { const d = page.locator('.stage-box .da').nth(i); if (await d.locator('.mm').count()) await d.locator('.mm').fill(rows[i][0]); await d.locator('.out').fill(rows[i][1]); } await page.click('.work-check'); }
  const pick = (k) => page.click('.pick[data-k="' + k + '"]');
  const yieldLine = async (a, b, c) => { await page.fill('.y-p', a); await page.fill('.y-q', b); await page.fill('.y-z', c); await page.click('.work-check'); };
  /* the stage on screen, right */
  async function right() {
    const f = await facts();
    if ('RCA'.includes(f.s)) { await fill(); await check(); }
    else if (f.s === 'G') await lines([0, 1].map((i) => [f.mm[i], f.B[i]]));
    else if (f.s === 'M') { await pick('A' + f.want); await lines([[f.last, f.gt]]); }
    else if (f.s === 'Y') await yieldLine(f.act, f.gt, f.pt);
    return f.s;
  }
  async function finish() { for (let k = 0; k < 8 && (await facts()).s !== 'end'; k++) await right(); expect((await facts()).s === 'end', 'the problem should be finished on ' + await id()); }

  /* ---- choice questions: wrong first if asked, then right */
  async function answer(text, miss) {
    const all = await page.evaluate(() => Array.from(document.querySelectorAll('.quiz .choice > span')).map((b) => b.textContent)), i = all.indexOf(text);
    expect(i >= 0, 'no choice reads ' + text + ' in ' + all.join(' | '));
    if (miss) { await page.locator('.quiz .choice').nth((i + 1) % all.length).click(); await page.click('.quiz .submit-answer'); await said(/^Not this one\. \S/, 'a reason for a wrong choice'); expect(await page.locator('.quiz .struck').count() === 1, 'not struck out'); }
    await page.locator('.quiz .choice').nth(i).click(); await page.click('.quiz .submit-answer');
  }

  /* ---- a save from another release, and package 1's save, are ignored */
  await page.goto(URL);
  await page.evaluate(() => { const old = JSON.stringify({ v: 999, seed: 5, step: 7, max: 9, p: [], d: {} }); sessionStorage.setItem('lms', JSON.stringify({ 'cmi.suspend_data': old })); localStorage.setItem('bca-grams-yield-state', JSON.stringify({ v: 1, seed: 5, step: 7, max: 9, p: [], d: {} })); });
  await page.reload();
  expect(await page.textContent('.screen-box .primary') === 'Start', 'an old save should be ignored');
  await page.evaluate((n) => { App.state().seed = n; }, SEED);
  await snap('intro');
  await page.click('.screen-box .primary');

  /* ---- 1: a BCA table from memory */
  expect(await id() === 'warm' && await closed(), 'starts at the warm-up');
  expect((await row()).s === 'R', 'Before is given in the warm-up');
  await fill(flip); await check(); expect((await row()).s === 'R', 'the wrong limiting reactant is sent back');
  for (let k = 0; k < 3; k++) { await fill(); await check(); }
  await snap('warm'); await next('convert');

  /* ---- 2: grams and moles from memory */
  await page.click('.conv-check'); await said(/Fill in both boxes/, 'blanks');
  await page.fill('.mm', '18.0'); await page.fill('.out', '648'); await page.click('.conv-check'); await said(/multiplied/, 'multiplied instead');
  await page.fill('.out', '2'); await page.click('.conv-check'); expect(await page.locator('.conv .panel').count() === 2, 'the second line opens'); await said(/^Right|^$/, 'line 1');
  await page.click('.pt-btn'); expect(await page.locator('.pt').count() > 0 || await page.isVisible('text=Periodic table'), 'the periodic table opens'); await snap('table'); await page.click('.pt-btn');
  await page.fill('.mm', '44.0'); await page.fill('.out', '0.00568'); await page.click('.conv-check'); await said(/divided/, 'divided instead');
  { const l = await page.evaluate(() => Gen.LESSON.convert[1]); await page.fill('.out', l.to); await page.click('.conv-check'); }
  await page.fill('.mm', '28.0'); await page.fill('.out', '0.160'); await page.click('.conv-check'); await said(/molar mass of N₂, for grams/, 'the molar mass for liters'); await snap('convert-liters');
  await page.fill('.mm', '22.4'); await page.fill('.out', '100'); await page.click('.conv-check'); await said(/multiplied\. Liters/, 'liters multiplied');
  { const l = await page.evaluate(() => Gen.LESSON.convert[2]); await page.fill('.out', l.to); await page.click('.conv-check'); }
  await snap('convert'); await next('predict');

  /* ---- 3: which runs out? */
  expect(await page.locator('.stage .pbox').count() === 0, 'the particles wait for the prediction');
  await page.click('.guess[data-k="1"]'); await page.locator('.runs').nth(1).click(); await said(/2 N₂ need 6 H₂/, 'counting the particles');
  await page.locator('.runs').nth(0).click(); expect(/Grams cannot be compared/.test(await page.textContent('#feedback')), 'why grams do not decide'); await snap('predict'); await next('worked');

  /* ---- 4: worked example */
  for (let k = 0; k < 3; k++) { expect(await closed(), 'worked: Next too early'); await page.click('.worked-next'); }
  await snap('worked'); await next('check');

  /* ---- 5: the mass check */
  for (let k = 0; k < 2; k++) { const t = await page.evaluate((j) => Steps.CHECKQ[j].c[0], k); await answer(t, true); if (!k) { expect(await closed(), 'one more question'); await page.click('.quiz-next'); } }
  await snap('check'); await next('faded');

  /* ---- 6: with help: table, then back to grams */
  expect((await facts()).s === 'R' && await page.locator('.given-math .eq').count() === 2, 'the amounts are changed already');
  for (let k = 0; k < 3; k++) await right();
  expect((await facts()).s === 'M' && await page.isHidden('.work-check'), 'pick an amount first');
  await pick('B0'); await page.fill('.stage-box .out', '28.0'); await page.click('.work-check'); await said(/\S{3}/, 'the wrong amount'); expect((await facts()).s === 'M', 'the wrong amount is sent back');
  await pick('A2'); await page.fill('.mm', '44.0'); await page.fill('.out', '33.0'); await page.click('.work-check'); await said(/molar mass of CO₂, for grams/, 'grams when liters are asked'); await snap('faded-miss');
  await right(); await snap('faded'); await next('alone');

  /* ---- 7: a whole problem */
  expect((await facts()).s === 'G', 'starts from the grams');
  { const f = await facts(); await lines([[f.mm[0], '0.6'], [f.mm[1], '0.400']]); expect(/^Sig figs: 0\.600, not 0\.6\./.test(await page.textContent('.did-row .sf')), 'the note on figures stays in view beside the table: ' + await page.textContent('.did-row')); await snap('alone-note'); }
  await again(); expect(await id() === 'alone' && (await facts()).s === 'R', 'a lesson problem survives a reload');
  await finish(); await snap('alone'); await next('yields');

  /* ---- 8: percent yield */
  await yieldLine('17.0', '13.6', '125'); await said(/Upside down/, 'upside down');
  await yieldLine('13.6', '18.0', '75.6'); await said(/starting material|start/, 'over the starting mass');
  await yieldLine('13.6', '17.0', '0.8'); await said(/× 100|by 100/, 'not multiplied by 100');
  await yieldLine('13.6', '17.0', '80'); await said(/Sig figs: 80\.0/, 'the note on figures'); await snap('yield'); expect(await closed(), 'one more');
  await page.click('.work-next');
  await pick('A2'); await page.fill('.mm', '102.0'); await page.fill('.out', '40.8'); await page.click('.work-check'); await yieldLine('30.6', '40.8', '75.0'); await snap('yield2'); await next('causes');

  /* ---- 9: why is it not 100%? */
  for (let k = 0; k < 5; k++) {
    const c = await page.evaluate((t) => { const x = Steps.CAUSES.find((y) => y.t === t); return x ? x.a : -1; }, await page.textContent('.card'));
    await page.click('.sort .tile[data-k="' + ((c + 1) % 3) + '"]'); { const t = await page.locator('.stage .panel').first().locator('.fb').textContent(); expect(/\?$/.test(t), 'a question back: ' + t); }
    await page.click('.sort .tile[data-k="' + c + '"]'); if (k === 1) await snap('causes');
  }
  await next('mistakes');

  /* ---- 10: find it, say why, fix it */
  for (let k = 0; k < 3; k++) {
    const m = await page.evaluate((j) => { const x = Gen.LESSON.mistakes[j], P = Gram.make(x); return { line: x.line, fix: x.fix, c: x.c[0], want: P.want, mm: P.sp.map((f) => Mass.text(f)), B: P.t.B, gt: P.gt, act: P.act, pt: P.pt }; }, k);
    await page.click('.linepick [data-line="' + (m.line === 'M' ? 'A' : 'M') + '"]'); await said(m.line === 'B' ? /earlier mistake/ : /That step is right/, 'mistake ' + (k + 1) + ', the wrong step');
    await page.click('.linepick [data-line="' + m.line + '"]'); await answer(m.c, true);
    if (k === 1) { await again(); expect(await page.locator('.gwork').count() === 1, 'the fix survives a reload'); }
    if (m.fix === 'G') await lines([0, 1].map((i) => [m.mm[i], m.B[i]]));
    else if (m.fix === 'M') { await pick('A' + m.want); await lines([[m.mm[m.want], m.gt]]); }
    else await yieldLine(m.act, m.gt, m.pt);
    await said(/^Right/, 'mistake ' + (k + 1) + ' put right'); await snap('mistake' + (k + 1));
    if (k < 2) await page.click('.work-next');
  }
  await next('recall');

  /* ---- 11: from memory */
  expect(await page.locator('.word-key').count() === 0, 'the key words are away');
  await page.click('.order [data-k="4"]'); expect(/before that/.test(await page.textContent('#feedback')), 'recall: wrong order');
  for (let k = 0; k < 6; k++) await page.click('.order [data-k="' + k + '"]');
  await answer(await page.evaluate(() => Steps.RECALLQ.c[0]), true); await snap('recall'); await next('set');

  /* ---- 12: graded */
  let items = 0, good = 0;
  const upsideDown = async (f) => yieldLine(f.gt, f.act, String((100 * parseFloat(f.gt) / parseFloat(f.act)).toFixed(1)));
  let yielded = 0;
  for (let k = 0; k < 4; k++) {
    const list = (await facts()).first;
    for (const s of list) {
      items++;
      let f = await facts(); expect(f.s === s, 'problem ' + (k + 1) + ': stage ' + f.s + ', wanted ' + s);
      const at = 'problem ' + (k + 1) + ' ' + s;
      if (k === 0 && s === 'G') {                                    /* nothing here is counted: blanks, a value rounded too far */
        await page.click('.work-check'); await said(/Fill in every box/, at);
        await lines([[f.mm[0], 'abc'], [f.mm[1], f.B[1]]]); await said(/Fill in every box/, at);
        const n = f.B.slice(0, 2).findIndex((x) => Math.abs(+(+x).toPrecision(1) / +x - 1) > 0.03);
        if (n >= 0) { await lines([0, 1].map((i) => [f.mm[i], i === n ? String(+(+f.B[i]).toPrecision(1)) : f.B[i]])); await said(/Rounded too far/, at); }
        expect((await facts()).g1.G === undefined, 'none of that is counted');
        await lines([0, 1].map((i) => [f.mm[i], String(+(+f.g[i] / +f.mm[i]).toPrecision(8))])); good++;    /* every digit on the calculator */
      } else if (k === 1 && s === 'G') {                             /* turned round */
        await lines([0, 1].map((i) => [f.mm[i], String(+(+f.g[i] * +f.mm[i]).toPrecision(4))])); await said(/multiplied/, at); expect((await facts()).g1.G === 0, at + ' is counted');
        await snap('set-miss'); await again(); await right();
      } else if (k === 0 && s === 'C') {                             /* three misses, then Show me */
        for (let m = 0; m < 3; m++) { expect(!(await page.isVisible('.show-me')), 'Show me too early'); await fill((v, i) => (i < 2 ? '-' : '+') + '77'); await check(); await fb(); }
        await page.click('.show-me');
      } else if (k === 2 && s === 'M') {                             /* the right number of the wrong thing */
        const other = 1 - f.lim === f.want ? 2 : 1 - f.lim;
        await pick('A' + other); await page.fill('.stage-box .out', '9.99'); if (await page.locator('.mm').count()) await page.fill('.mm', f.mm[other]); await page.click('.work-check');
        await said(/\S{3}/, at); expect((await facts()).s === 'M' && await page.locator('.pick.wrong').count() === 1, at + ': the wrong amount is marked'); await snap('set-pick'); await right();
      } else if (k === 3 && s === 'M') {                             /* Show me in this stage too, across a reload */
        await pick('A' + f.want);
        for (let m = 0; m < 3; m++) { expect(!(await page.isVisible('.show-work')), 'Show me too early in M'); if (await page.locator('.mm').count()) await page.fill('.mm', f.last); await page.fill('.stage-box .out', '7.77'); await page.click('.work-check'); await fb(); }
        await again(); await page.click('.show-work');
      } else if (s === 'Y' && !yielded++) { expect(await page.locator('.stage-box .fig').count() === 0, 'no bar before a miss'); await upsideDown(f); await said(/Upside down/, at); expect(await page.locator('.stage-box .fig').count() === 1, 'the bar comes back after a miss'); await right(); }
      else { await right(); good++; }
      expect((await score()).startsWith('Score: ' + good + ' / 22'), at + ' (' + f.id + ', ' + f.ask + '): ' + await score() + ', wanted ' + good + '; ' + await fb());
    }
    const e = await facts(); expect(e.s === 'end' && await page.locator('.stage-box .fig').count() === 1, 'the bar at the end of problem ' + (k + 1)); await snap('set' + (k + 1));
    await page.click('.work-next');
  }
  expect(await id() === 'results' && items === 22, 'results: ' + items + ' items'); await snap('results');
  let d = await lms();
  const pct = Math.round(100 * good / 22);
  expect(d['cmi.core.score.raw'] === String(pct), 'score sent: ' + d['cmi.core.score.raw'] + ', wanted ' + pct);
  expect(d['cmi.core.lesson_status'] === 'completed', 'status ' + d['cmi.core.lesson_status']);
  const ids = Object.keys(d).filter((x) => /interactions\.\d+\.id$/.test(x)).map((x) => d[x]);
  expect(ids.length === 22 && new Set(ids).size === 22, 'interactions: ' + ids.length);
  expect(d.biggest < 3900, 'the save reaches ' + d.biggest + ' characters');
  expect(!Object.values(d).some((v) => /undefined|\bNaN\b/.test(String(v))), 'something undefined reached the LMS');
  for (let k = 0; k < 4; k++) await page.locator('.review-tables summary').nth(k).click();
  expect(await page.locator('.review-tables .bca:visible').count() === 4 && !/undefined|\bNaN\b/.test(await page.textContent('.review-tables')), 'the four solutions in the results'); await snap('solutions');

  /* ---- a second attempt keeps the best */
  const before = await page.evaluate(() => App.state().seed);
  await page.click('text=Start a new attempt'); await page.click('text=Yes, start again');
  d = await lms(); expect(d['cmi.core.score.raw'] === String(pct), 'the best score is kept: ' + d['cmi.core.score.raw']);
  expect(await page.evaluate(() => App.state().seed) !== before, 'new problems');
  await page.click('.tab:nth-child(5)'); expect(await id() === 'set', 'the graded part is open on a new attempt');

  /* ---- the keyboard alone, in a graded problem */
  {
    const f = await facts(), type = (t) => page.keyboard.type(t), key = (t) => page.keyboard.press(t);
    await page.locator('.stage-box .mm').first().focus();
    await type(f.mm[0]); await key('Tab'); await type(f.B[0]); await key('Tab'); await type(f.mm[1]); await key('Tab'); await type(f.B[1]); await key('Enter');
    expect((await facts()).s === 'R', 'Enter checks a line: ' + await fb());
    await fill(); await check(); await fill(); await check(); await fill(); await check();
    expect((await facts()).s === 'M' && await page.evaluate(() => document.activeElement.classList.contains('pick')), 'the focus is on the table when an amount has to be picked');
    await page.locator('.pick[data-k="A' + f.want + '"]').focus(); await key('Enter');
    if (!f.known) { await type(f.last); await key('Tab'); }
    await type(f.gt); await key('Enter'); expect((await facts()).s !== 'M', 'moles to grams from the keyboard: ' + await fb());
  }

  /* ---- no LMS, and the teacher's links */
  const plain = await browser.newPage(); const errs = []; plain.on('pageerror', (e) => errs.push(e.message));
  await plain.goto(URL); await plain.click('.screen-box .primary'); expect(/Standalone/.test(await plain.textContent('#lms')), 'standalone');
  const kept = await plain.evaluate(() => localStorage.getItem('bca-grams-yield-state')); expect(!!kept, 'standalone saves in the browser');
  for (let k = 1; k <= 4; k++) { await plain.goto(URL + '?step=set&seed=3&problem=' + k + '&done'); expect(await plain.locator('.gwork.stage-end .fig').count() === 1 && !/undefined|\bNaN\b/.test(await plain.textContent('.stage')), 'the teacher link, problem ' + k); }
  expect(await plain.evaluate(() => localStorage.getItem('bca-grams-yield-state')) === kept, 'a teacher link saves nothing');
  expect(!errs.length, 'standalone: ' + errs.join('; '));
  await browser.close();
  console.log((problems.length ? problems.length + ' PROBLEM(S)\n  ' + problems.join('\n  ') : 'Walkthrough passed: score ' + pct + '%, 22 interactions, largest save ' + d.biggest + ' characters.') + ' (SEED=' + SEED + ')');
  process.exit(problems.length ? 1 : 0);
})().catch((e) => { console.error('Walkthrough stopped: ' + e.message + ' (SEED=' + SEED + ')'); process.exit(1); });
