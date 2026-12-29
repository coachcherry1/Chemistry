/* tools/walkthrough.js: plays the whole activity as a student would, in a real
 * browser, against a fake LMS. Optional: needs Playwright.
 *
 *   node tools/walkthrough.js            # headless run, prints a report
 *   SHOTS=dir node tools/walkthrough.js  # also saves a screenshot per step
 *   DARK=1 ...                           # the same in dark mode
 *
 * Every lesson step is played with a mistake first and its feedback read. In
 * the graded part: a click grades nothing until Submit answer; one question
 * and three rows are missed on purpose; a blank box, a missing sign and an
 * answer rounded too far are not counted; wrong significant figures count,
 * with a short note; Show me appears after three misses; the work survives a
 * reload. Then what reached the LMS: score, status, one interaction per item,
 * the size of the save. Then a second attempt (best score kept), the
 * keyboard alone, and the page with no LMS.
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
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, colorScheme: process.env.DARK ? 'dark' : 'light' });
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
  const fb = () => page.evaluate(() => { const a = document.querySelectorAll('.stage .fb.show'); return a.length ? a[a.length - 1].textContent : ''; });
  const closed = () => page.isDisabled('#next');
  const score = () => page.textContent('#score');
  async function next(want) { expect(!(await closed()), 'Next is closed at the end of ' + await id()); await page.click('#next'); expect(await id() === want, 'after Next: ' + await id() + ', wanted ' + want); }
  /* the row being filled: its right answers */
  const row = () => page.evaluate(() => { const c = App.ctl(), P = c.P, s = c.work.s; return { s, t: P.t[s].map((x) => x.replace('−', '-')), lim: String(P.lim), id: P.id, r: c.work.r }; });
  async function fill(change, tidy) {
    const r = await row(), boxes = page.locator('.bca-work input.cell'), n = await boxes.count(), vals = [];
    for (let k = 0; k < n; k++) {
      const label = await boxes.nth(k).getAttribute('aria-label');
      const i = await page.evaluate((l) => App.ctl().P.sp.findIndex((f) => l.endsWith(', ' + Chem.pretty(f))), label);
      vals.push([boxes.nth(k), i]);
    }
    for (const [b, i] of vals) { let v = r.t[i]; if (change) v = change(v, i, r); await b.fill(v); }
    if (r.s === 'R') { const lim = change && change.lim ? change.lim(r) : r.lim; if (lim != null) await page.click('.lim[data-lim="' + lim + '"]'); }
    return r;
  }
  const check = () => page.click('.bca-check');
  async function finishTable() { for (let k = 0; k < 4 && !(await row()).r; k++) { await fill(); await check(); } expect((await row()).r === 1, 'the table should be finished on ' + await id()); }
  /* answer the question on screen: wrong first if asked, then right */
  async function answer(miss, sel) {
    const q = await page.evaluate(() => Array.from(document.querySelectorAll('.quiz .choice > span')).map((b) => b.textContent));
    if (miss != null) { await page.locator('.quiz .choice').nth(miss).click(); await page.click('.quiz .submit-answer'); expect(/^Not this one/.test(await fb()) && !/undefined/.test(await fb()), 'no reason for a wrong choice: ' + await fb()); expect(await page.locator('.quiz .struck').count() === 1, 'not struck out'); }
    const i = q.indexOf(sel);
    expect(i >= 0, 'no choice reads ' + sel + ' in ' + q.join(' | '));
    await page.locator('.quiz .choice').nth(i).click(); await page.click('.quiz .submit-answer');
    return q;
  }
  async function wrongIndex(sel) { return page.evaluate((s) => Array.from(document.querySelectorAll('.quiz .choice > span')).findIndex((b) => b.textContent !== s), sel); }

  /* ---- a save from another release is ignored */
  await page.goto(URL);
  await page.evaluate(() => { sessionStorage.setItem('lms', JSON.stringify({ 'cmi.suspend_data': JSON.stringify({ v: 999, seed: 5, step: 7, max: 9, p: [], q: { a: [] } }) })); localStorage.setItem('bca-tables-state', JSON.stringify({ v: 1, seed: 5, step: 7, max: 9, p: [], q: { a: [] } })); });
  await page.reload();
  expect(await page.textContent('.screen-box .primary') === 'Start', 'an old save should be ignored');
  await snap('intro');
  await page.click('.screen-box .primary');

  /* ---- warm-up */
  expect(await id() === 'warm' && await closed(), 'starts at the warm-up');
  for (let k = 0; k < 3; k++) { const s = await page.evaluate((j) => Steps.WARM[j].c[0], k); await answer(k ? null : await wrongIndex(s), s); if (k === 0) await snap('warm'); if (k < 2) await page.click('.quiz-next'); }
  await page.click('.quiz-next');

  /* ---- run the reaction */
  expect(await id() === 'react', 'react'); expect(await page.isDisabled('.react-once'), 'a prediction comes first');
  await page.click('.guess[data-k="1"]'); await page.click('.react-once'); expect((await page.locator('.runlog tbody tr').count()) === 2, 'one run'); await page.click('.react-once');
  expect(await page.isDisabled('.react-once'), 'it stops after 2 runs'); expect(await closed(), 'the last question comes first');
  await page.locator('.tile.end', { hasText: 'O₂, because' }).click(); expect(/still 1 O₂/.test(await page.textContent('#feedback')), 'wrong reactant');
  await page.locator('.tile.end', { hasText: 'H₂, even' }).click(); await snap('react'); await next('worked');

  /* ---- worked example */
  for (let k = 0; k < 4; k++) { expect(await closed(), 'worked: Next too early'); await page.click('.worked-next'); }
  await snap('worked'); await next('second');

  /* ---- your turn, in particles: fewer particles is not the reason */
  const flip = (v) => v; flip.lim = (r) => r.lim === '0' ? '1' : '0';
  await check(); expect(/every box/.test(await fb()), 'a blank row'); 
  await fill(flip); await check(); expect(/limiting|smaller|keep going/.test(await fb()), 'wrong limiting: ' + await fb());
  await fill(); await check(); expect((await row()).s === 'C', 'on to Change');
  await fill((v, i) => (i === 1 ? '-3' : v)); await check(); expect(await page.locator('.ghost').count() === 1 && /do not have/.test(await page.textContent('.ghost-note')), 'the missing O₂ should be outlined'); await snap('second-missing');
  await finishTable(); await snap('second'); await next('moles');

  /* ---- moles: Before and moles of reaction are given */
  expect((await row()).s === 'C' && /6.02/.test(await page.textContent('.word')), 'moles starts at Change'); await finishTable(); await next('plenty');
  expect(await page.locator('input.cell').count() === 1, 'xs: only one box in moles of reaction');
  await fill(flip); await check(); expect(/plenty/.test(await fb()), 'the excess reactant cannot limit: ' + await fb());
  await finishTable(); await snap('plenty'); await next('limit');
  await fill((v, i) => (i === 1 ? '6.00' : v)); await check(); expect(/divide by its coefficient, 3/.test(await fb()), 'not divided: ' + await fb());
  await finishTable(); await snap('limit'); await next('alone');

  /* ---- the whole table: every row typed, wrong figures explained */
  expect((await row()).s === 'B' && await page.locator('input.cell').count() === 3, 'Before is typed here');
  await fill((v, i) => ['4', '3', '0'][i]); await check(); expect(/coefficient/.test(await fb()), 'coefficients in Before: ' + await fb());
  await fill(); await check(); await fill((v) => ({ '1.50': '1.5', 1.67: '1.6666667' }[v] || v)); await check();
  expect(/^Right/.test(await fb()) && /Sig figs: 1.50, not 1.5. Dividing keeps 3/.test(await fb()), 'the note on figures: ' + await fb()); await snap('sigfigs');
  await finishTable(); await next('twins');

  /* ---- nearly the same */
  await page.locator('.twins .panel').nth(0).locator('.tile').nth(1).click(); expect(/bad/.test(await page.locator('.twins .panel').nth(0).locator('.fb').getAttribute('class')), 'twins: wrong');
  await page.locator('.twins .panel').nth(0).locator('.tile').nth(0).click(); await page.locator('.twins .panel').nth(1).locator('.tile').nth(1).click();
  { const s = await page.evaluate(() => Steps.TWINQ.c[0]); await answer(await wrongIndex(s), s); expect(await closed(), 'twins: one more question'); await page.click('.quiz-next'); const t = await page.evaluate(() => Steps.BOTHQ.c[0]); await answer(await wrongIndex(t), t); } await snap('twins'); await next('mistakes');

  /* ---- find the mistake, say why, fix it */
  for (let k = 0; k < 3; k++) {
    const m = await page.evaluate((j) => ({ row: Gen.LESSON.mistakes[j].row, c: Gen.LESSON.mistakes[j].c[0] }), k);
    await page.click('.rowpick [data-row="' + (m.row === 'A' ? 'B' : 'A') + '"]'); expect(/earlier mistake/.test(await fb()), 'mistake ' + k + ': wrong row: ' + await fb());
    await page.click('.rowpick [data-row="' + m.row + '"]'); if (!k) await snap('mistake-why'); await answer(await wrongIndex(m.c), m.c);
    if (k === 1) { await page.reload(); await page.click('.screen-box .primary'); expect(await page.locator('.bca-work').count() === 1, 'the fix survives a reload'); }
    const want = await page.evaluate((j) => { const P = Bca.make(Gen.LESSON.mistakes[j]), r = Gen.LESSON.mistakes[j].row; return { t: P.t[r].map((x) => x.replace('−', '-')), lim: String(P.lim), n: r === 'R' ? 0 : P.t[r].length }; }, k);
    expect(await page.locator('input.cell').count() === want.n, 'mistake ' + k + ': boxes to fix');
    for (let i = 0; i < want.n; i++) await page.locator('input.cell').nth(i).fill(want.t[i]);
    if (m.row === 'R') await page.click('.lim[data-lim="' + want.lim + '"]');
    await check(); if (!k) await snap('mistake-fixed');
    if (k < 2) await page.click('.bca-next');
  }
  await next('recall');
  expect(await page.locator('.word-key').count() === 0, 'the key words are away');
  await page.click('.order [data-k="4"]'); expect(/before that/.test(await page.textContent('#feedback')), 'recall: wrong order');
  for (let k = 0; k < 5; k++) await page.click('.order [data-k="' + k + '"]');
  await answer(null, 'moles of reaction'); await snap('recall'); await next('quiz');

  /* ---- graded questions: the second is missed */
  let items = 0, right = 0;
  for (let k = 0; k < 4; k++) {
    const q = await page.evaluate((j) => { const x = App.questions()[j]; return { r: x.right, n: x.choices.length }; }, k);
    await page.locator('.quiz .choice').nth((q.r + 1) % q.n).click(); await page.locator('.quiz .choice').nth(q.r).click();
    expect((await page.evaluate(() => App.state().q.a.length)) === k, 'a click must not grade'); await snap('q' + (k + 1));
    if (k === 1) {
      await page.locator('.quiz .choice').nth((q.r + 1) % q.n).click(); await page.click('.quiz .submit-answer'); expect(/^Not this one/.test(await fb()), 'q2 missed');
      await page.reload(); await page.click('.screen-box .primary'); expect(await page.locator('.quiz .struck').count() === 1, 'the miss survives a reload');
      await page.locator('.quiz .choice').nth(q.r).click();
    } else right++;
    items++;
    await page.click('.quiz .submit-answer'); expect(/^Right/.test(await fb()), 'q' + (k + 1) + ' right: ' + await fb());
    expect((await score()).startsWith('Score: ' + right + ' / 28'), 'score after q' + (k + 1) + ': ' + await score());
    await page.click('.quiz-next');
  }
  expect(await id() === 'set', 'on to the tables');

  /* ---- graded tables */
  for (let k = 0; k < 8; k++) {
    const pics = await page.locator('.pic-host .pbox').count();
    expect(pics === (k < 3 ? 2 : k < 5 ? 1 : 0), 'table ' + (k + 1) + ': ' + pics + ' pictures');
    const kind = await page.evaluate((j) => App.problems()[j].kind, k);
    for (const s of ['R', 'C', 'A']) {
      items++;
      const r = await row(); expect(r.s === s, 'table ' + (k + 1) + ': row ' + r.s + ', wanted ' + s);
      if (k === 0 && s === 'R') {
        await check(); await fill(null); await page.evaluate(() => { App.ctl().work.l = null; }); await check(); expect(/pick the limiting/.test(await fb()), 'no limiting reactant picked');
        await page.locator('input.cell').first().fill('abc'); await page.click('.lim[data-lim="0"]'); await check();
        expect((await page.evaluate(() => App.state().p[0].g.R)) === undefined, 'none of that is counted');
      }
      if (k === 0 && s === 'C') {
        await fill((v) => v.slice(1)); await check(); expect(/\+ or −/.test(await fb()) && (await page.evaluate(() => App.state().p[0].g.C)) === undefined, 'a missing sign is not counted: ' + await fb());
        /* the sign button, instead of typing it */
        for (let i = 0; i < await page.locator('.sign').count(); i++) { await page.locator('.sign').nth(i).click(); if (i >= 2) await page.locator('.sign').nth(i).click(); }
        await check(); right++;
      } else if (k === 1 && s === 'C') {                         /* three misses, then Show me */
        for (let m = 0; m < 3; m++) { expect(!(await page.isVisible('.show-me')), 'Show me too early'); await fill((v, i) => (i < 2 ? '-' : '+') + '77'); await check(); expect(!/undefined/.test(await fb()), 'feedback'); }
        await snap('miss'); await page.reload(); await page.click('.screen-box .primary'); await page.click('.show-me'); expect(/^Shown/.test(await fb()), 'Show me');
      } else if (k === 5 && s === 'R') {                          /* no picture until a miss */
        await fill(flip); await check(); expect(await page.locator('.pic-host .pbox').count() === 1, 'the picture comes back after a miss'); await fill(); await check();
      } else if (k === 6 && s === 'A') {
        await fill((v) => (parseFloat(v) ? String(parseFloat(v) + 5) : v)); await check(); await fill(); await check();
      } else {
        /* figures dropped: always counted */
        await fill((v) => (/^[+-]/.test(v) ? v[0] : '') + String(parseFloat(v.replace(/^[+-]/, '')))); await check(); right++;
      }
      expect((await score()).startsWith('Score: ' + right + ' / 28'), 'table ' + (k + 1) + ' ' + s + ' (' + kind + '): ' + await score() + ', wanted ' + right + '; ' + await fb());
    }
    expect(await page.locator('.pic-host .pbox').count() === 2, 'both boxes at the end of table ' + (k + 1)); await snap('table' + (k + 1));
    await page.click('.bca-next');
  }
  expect(await id() === 'results' && items === 28, 'results'); await snap('results');
  let d = await lms();
  const pct = Math.round(100 * right / 28);
  expect(d['cmi.core.score.raw'] === String(pct), 'score sent: ' + d['cmi.core.score.raw'] + ', wanted ' + pct);
  expect(d['cmi.core.lesson_status'] === 'completed', 'status ' + d['cmi.core.lesson_status']);
  const ids = Object.keys(d).filter((x) => /interactions\.\d+\.id$/.test(x)).map((x) => d[x]);
  expect(ids.length === 28 && new Set(ids).size === 28, 'interactions: ' + ids.length);
  expect(d.biggest < 3900, 'the save reaches ' + d.biggest + ' characters');
  expect(!Object.values(d).some((v) => /undefined|NaN/.test(String(v))), 'something undefined reached the LMS');
  await page.click('.review-tables summary'); expect(await page.isVisible('.review-tables .bca'), 'a table in the results');

  /* ---- a second attempt keeps the best */
  await page.click('text=Start a new attempt'); await page.click('text=Yes, start again');
  d = await lms(); expect(d['cmi.core.score.raw'] === String(pct), 'the best score is kept: ' + d['cmi.core.score.raw']);
  await page.click('.tab:nth-child(5)'); expect(await id() === 'quiz', 'the graded part is open on a new attempt');

  /* ---- the keyboard alone, in a lesson table */
  await page.click('.tab:nth-child(3)'); expect(await id() === 'limit', 'part 3');
  await page.locator('input.cell').first().focus(); await page.keyboard.type('2.50'); await page.keyboard.press('Tab'); await page.keyboard.type('2.00'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Enter');
  await page.locator('input.cell').nth(1).focus(); await page.keyboard.press('Enter'); expect((await row()).s === 'C', 'Enter checks the row');
  await page.keyboard.type('-2.00'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.type('-6.00'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.type('+4.00'); await page.keyboard.press('Enter');
  expect((await row()).s === 'A', 'the Change row from the keyboard: ' + await fb());

  /* ---- no LMS */
  const plain = await browser.newPage(); const errs = []; plain.on('pageerror', (e) => errs.push(e.message));
  await plain.goto(URL); await plain.click('.screen-box .primary'); expect(/Standalone/.test(await plain.textContent('#lms')), 'standalone');
  expect(await plain.evaluate(() => !!localStorage.getItem('bca-tables-state')), 'standalone saves in the browser');
  await plain.goto(URL + '?step=set&seed=3&table=8&done'); expect(await plain.locator('.bca.finished').count() === 1, 'the teacher link'); expect(!errs.length, 'standalone: ' + errs.join('; '));
  await browser.close();
  console.log(problems.length ? problems.length + ' PROBLEM(S)\n  ' + problems.join('\n  ') : 'Walkthrough passed: score ' + pct + '%, 28 interactions, largest save ' + d.biggest + ' characters.');
  process.exit(problems.length ? 1 : 0);
})().catch((e) => { console.error('Walkthrough stopped: ' + e.message); process.exit(1); });
