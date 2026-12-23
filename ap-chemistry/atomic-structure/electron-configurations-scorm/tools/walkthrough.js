/* tools/walkthrough.js: plays the whole activity as a student would, in a real
 * browser, against a fake LMS. Optional: needs Playwright.
 *
 *   node tools/walkthrough.js      SHOTS=dir (screenshots)  DARK=1  MOTION=1  SEED=n (the graded set)
 *
 * It ignores a browser save inside the LMS; works each lesson step with a slip
 * first; plays the graded set by typing, by the on-screen keys and by keyboard
 * alone, missing three on purpose (a miss, a not-counted note, a struck choice),
 * reloads in the middle, checks the score, the status and one interaction per
 * question, tries a second attempt (the best score stays), the practice, and
 * the page with no LMS.
 */
const path = require('path');
const fs = require('fs');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) {
  try { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); } catch (e2) { console.error('Playwright is not installed; skipping.'); process.exit(0); }
}
const URL = 'file://' + path.join(__dirname, '..', 'src', 'index.html');
const STORE = 'electron-configurations-state';
const SHOTS = process.env.SHOTS, SEED = +(process.env.SEED || Math.floor(Math.random() * 1e6));
const fakeLMS = () => {
  const read = () => JSON.parse(sessionStorage.getItem('lms') || '{}');
  window.API = {
    LMSInitialize: () => 'true', LMSFinish: () => 'true', LMSCommit: () => 'true', LMSGetLastError: () => '0',
    LMSGetValue: (k) => { const d = read(); return k === 'cmi.interactions._count' ? String(Object.keys(d).filter((x) => /^cmi\.interactions\.\d+\.id$/.test(x)).length) : d[k] || ''; },
    LMSSetValue: (k, v) => { const d = read(); d[k] = v; sessionStorage.setItem('lms', JSON.stringify(d)); return 'true'; }
  };
};
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, colorScheme: process.env.DARK ? 'dark' : 'light' });
  if (!process.env.MOTION) await page.emulateMedia({ reducedMotion: 'reduce' });
  const bad = [];
  page.on('pageerror', (e) => bad.push('page error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') bad.push('console: ' + m.text()); });
  await page.addInitScript(fakeLMS);
  const expect = (c, m) => { if (!c) bad.push(m); };
  const lms = () => page.evaluate(() => JSON.parse(sessionStorage.getItem('lms') || '{}'));
  let shot = 0;
  const snap = async (n) => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await page.waitForTimeout(60); await page.screenshot({ path: path.join(SHOTS, String(++shot).padStart(2, '0') + '-' + n + '.png') }); } };
  const fb = () => page.locator('.stage .fb.show').last().textContent();
  const step = () => page.evaluate(() => App.STEPS[App.state().step].id);
  const part = (p) => page.locator('.diagram [data-part="' + p + '"]').click({ position: p.startsWith('orb') ? undefined : { x: 12, y: 14 } });

  /* a standalone save is not resumed in the LMS */
  await page.goto(URL);
  await page.evaluate((k) => { localStorage.setItem(k, JSON.stringify({ v: 3, seed: 1, step: 3, max: 3, a: [], done: {}, d: {} })); sessionStorage.clear(); }, STORE);
  await page.reload();
  expect((await page.evaluate(() => App.state().step)) === 0, 'a browser save was resumed inside the LMS');
  await snap('intro');
  await page.click('#screen .primary');

  /* clouds */
  expect(await page.locator('canvas.cloud').count() === 1, 'only 1s before the prediction');
  await snap('1s'); await page.click('.choice:text-is("The same size, but a different shape")');
  expect(/bigger/.test(await fb()) && await page.locator('canvas.cloud').count() === 3, '2s and 3s not shown'); await page.waitForTimeout(process.env.MOTION ? 2000 : 50); await snap('sizes'); await page.click('.card-next');
  await part('orb:2p:0'); await snap('one-2p'); await part('orb:2p:1'); expect(await page.isHidden('.card-next'), 'done after two of three'); await page.focus('[data-part="orb:2p:2"]'); await page.keyboard.press('Enter');
  expect(/three directions/.test(await fb()), '2p not finished');
  const ink = () => page.evaluate(() => document.querySelector('canvas.cloud').toDataURL().length + document.querySelector('canvas.cloud').toDataURL().slice(500, 900));
  const was = await ink(); await page.focus('canvas.cloud'); await page.keyboard.press('ArrowRight'); expect(await ink() !== was, 'the cloud did not turn'); await snap('2p');
  await part('sub:2p'); await part('sub:3d'); expect(/all five 3d orbitals/.test(await page.locator('.cloudbox .pic-head').textContent()), '3d label'); await snap('3d'); await page.click('.card-next');
  await page.click('[data-s="1s"]'); expect(/shell 2 is bigger/.test(await fb()), 'size slip'); await page.click('[data-s="2p"]'); expect(/are round/.test(await fb()), 'shape slip'); await page.click('[data-s="2s"]');
  await snap('which');
  expect(!(await page.isDisabled('#next')), 'Next closed after clouds'); await page.click('#next');

  /* words */
  await part('orb:3p:0'); expect(/That is one box/.test(await fb()), 'orbital for shell: ' + await fb());
  await part('shell:3'); expect(/^Right/.test(await fb()), 'shell 3 refused'); await snap('shell'); await page.click('.card-next');
  await part('orb:3p:1'); expect(/one box: an orbital/.test(await fb()), 'orbital for subshell'); await part('sub:2p'); expect(/shell 2/.test(await fb()), 'wrong shell');
  await part('sub:3p'); expect(/^Right/.test(await fb()), '3p refused'); await page.click('.card-next');
  await part('sub:3p'); expect(/whole group/.test(await fb()), 'subshell for orbital');
  await page.focus('[data-part="orb:3p:2"]'); await page.keyboard.press('Enter'); expect(/^Right/.test(await fb()), '3p orbital by keyboard'); await snap('orbital'); await page.click('.card-next');
  await page.click('.choice:text-is("The number of orbitals")'); expect(/not written/.test(await fb()), 'notation slip');
  for (const t of ['The shell', 'The type of subshell', 'The number of electrons']) await page.click('.choice:text-is("' + t + '")');
  await snap('notation'); expect(!(await page.isDisabled('#next')), 'Next closed after words'); await page.click('#next');

  /* read */
  while (await page.isVisible('.show-next')) await page.click('.show-next');
  await snap('worked-S'); await page.click('.card-next');
  expect((await page.inputValue('.cfg')).startsWith('1s2 2s2 2p6 3s2 3p6'), 'As is not started');
  await page.fill('.cfg', '1s2 2s2 2p6 3s2 3p6 4s2 4d10 4p3'); await page.click('.check'); expect(/one less than the row/.test(await fb()), '4d slip');
  await page.fill('.cfg', '1s2 2s2 2p6 3s2 3p6 3d10 4s2 4p3'); await page.click('.check'); expect(/4s comes before 3d/.test(await fb()), '3d first');
  await page.fill('.cfg', '1s22s22p63s23p64s23d104p3'); await snap('As-typing'); await page.click('.check'); expect(/^(Right|Now)/.test(await fb()), 'As refused: ' + await fb());
  await snap('As'); await page.click('.ask-next');
  expect(!(await page.locator('.stage .diagram').count()) && /3d¹⁰/.test(await page.locator('.given').textContent()), 'the diagram gives the As count away');
  await page.fill('.num', '15'); await page.click('.check'); expect(await page.locator('.stage .diagram').count() === 1, 'no diagram after a wrong As count'); expect(/3d is in shell 3/.test(await fb()), 'As 15 valence'); await page.fill('.num', '5'); await page.keyboard.press('Enter'); await page.click('#next');

  /* ions */
  while (await page.isVisible('.show-next')) await page.click('.show-next');
  await snap('worked-S2'); await page.click('.card-next');
  expect(!(await page.locator('.stage .diagram').count()) && /3d⁶/.test(await page.locator('.echo.big').textContent()), 'the diagram gives Fe away');
  await page.click('.choice:text-is("3d")'); expect(/natural guess/.test(await fb()), 'Fe prediction'); expect(await page.locator('.arr.leaving').count() === 2, 'two electrons leave'); await snap('Fe'); await page.click('.card-next');
  await page.fill('.cfg', '[Ar] 4s2 3d8'); await page.click('.check'); expect(/4s before 3d/.test(await fb()), 'Zn slip: ' + await fb());
  await page.fill('.cfg', '[Ar] 3d10'); await page.click('.check'); expect(/Now it is right/.test(await fb()), 'Zn'); await snap('Zn');

  /* the graded set, with a known seed */
  await page.evaluate((s) => { const st = App.state(); st.seed = s; }, SEED);
  await page.click('#next');
  expect(await step() === 'set', 'not at the set');
  const answer = async (i, miss) => {
    const q = await page.evaluate((k) => { const x = App.questions()[k]; return { kind: x.kind, type: x.type, want: x.want, right: x.choices && x.choices.findIndex((c) => c.ok), ans: Ask.answerText(x), id: x.id }; }, i);
    if (await page.locator('.submit-answer').count()) expect(await page.isDisabled('.submit-answer'), 'Submit answer open before a choice');
    expect(!(await page.locator('.pt-grid.blocks').count()), 'blocks coloured in the graded set');
    const plain = q.ans.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(d));
    if (q.kind === 'write') {
      await page.fill('.cfg', '1s2 2s'); await page.click('.check'); expect(/Not counted yet/.test(await fb()), 'an unfinished answer was counted');
      expect((await page.evaluate((k) => App.state().a[k].f, i)) == null, 'unfinished answer recorded');
      if (miss) { for (let k = 0; k < 3; k++) { await page.fill('.cfg', '1s2 2s1'); await page.click('.check'); } await snap('miss-' + q.type); await page.click('.show-me'); expect((await fb()).includes(q.ans), 'Show me'); }
      await page.fill('.cfg', '');
      for (const k of plain.replace(/ /g, '').match(/\[\w+\]|./g)) await page.click('.key:text-is("' + k + '")');
      expect((await page.locator('.echo').textContent()).trim() === q.ans, 'echo ' + await page.locator('.echo').textContent());
      await page.click('.check');
    } else if (q.kind === 'number') { expect(!(await page.locator('.stage .diagram').count()), 'the diagram gives the count away'); await snap('ask-valence'); if (miss) { await page.fill('.num', '0'); await page.click('.check'); } await page.fill('.num', q.ans); await page.press('.num', 'Enter'); }
    else if (q.kind === 'choice') {
      if (q.type === 'lose') { expect(!(await page.locator('.stage .diagram').count()), 'the diagram gives the lose question away'); await snap('ask-lose'); }
      if (miss) { await page.locator('.choice').nth((q.right + 1) % 4).click(); await page.click('.submit-answer'); expect(await page.locator('.choice.wrong').count() === 1, 'not struck out'); expect(/Choose again/.test(await fb()), 'choice feedback'); await snap('miss-' + q.type); }
      await page.locator('.choice').nth((q.right + 2) % 4).click(); expect((await page.evaluate((k) => App.state().a[k].r, i)) == null, 'a click graded');
      await page.locator('.choice').nth(q.right).click(); await page.click('.submit-answer');
    } else if (q.kind === 'table') {
      if (miss) { await page.click('[data-z="2"]'); await page.click('.submit-answer'); await snap('miss-find'); }
      await page.click('[data-z="' + q.want + '"]'); await snap('select-find'); await page.click('.submit-answer');
    } else {
      if (miss) { await part(q.want.t === 'shell' ? 'shell:1' : 'sub:1s'); await page.click('.submit-answer'); }
      await part(q.want.t === 'shell' ? 'shell:' + q.want.n : q.want.t === 'sub' ? 'sub:' + q.want.s : 'orb:' + q.want.s + ':1'); await snap('select-part'); await page.click('.submit-answer');
    }
    expect(/^(Right\.|Now it is right\.)/.test(await fb()), q.id + ' refused: ' + await fb());
    await snap('q' + (i + 1) + '-' + q.type);
  };
  const run = async (misses, reloadAt) => {
    for (let i = 0; i < 10; i++) {
      await answer(i, misses.includes(i));
      if (i === reloadAt) {
        await page.reload(); await page.click('#screen .primary');
        expect(await page.evaluate(() => App.state().a.filter((x) => x.r).length) === i + 1, 'answers lost on reload');
        expect((await page.locator('.counter').textContent()).startsWith('Question ' + (i + 2)), 'did not resume at the next question');
      } else await page.click('.ask-next');
    }
  };
  await run([1, 4, 7], 4);
  let d = await lms();
  expect(await step() === 'results', 'not at the results');
  await snap('results');
  expect(d['cmi.core.score.raw'] === '70', 'score ' + d['cmi.core.score.raw']);
  expect(d['cmi.core.lesson_status'] === 'completed', 'status ' + d['cmi.core.lesson_status']);
  const ints = () => lms().then((x) => Object.keys(x).filter((k) => /\.\d+\.id$/.test(k)).length);
  expect(await ints() === 10, 'interactions ' + await ints());
  expect(d['cmi.suspend_data'].length < 4000, 'save is ' + d['cmi.suspend_data'].length + ' characters');
  expect(await page.locator('.missed .diagram').count() === 3, 'missed questions drawn');

  /* a second, worse attempt: the best score stays */
  await page.click('.again');
  expect(await step() === 'set', 'a retake starts at the graded set');
  await run([0, 1, 2, 3, 5], -1);
  d = await lms();
  expect(d['cmi.core.score.raw'] === '70' && d['cmi.core.lesson_status'] === 'completed', 'best score lost: ' + d['cmi.core.score.raw']);
  expect(await ints() === 20, 'interactions after the retake ' + await ints());
  await snap('results-2');
  await page.click('#next');
  for (let i = 0; i < 12; i++) {
    const want = await page.evaluate(() => { const q = document.querySelector('.ask').__q; return { kind: q.kind, a: Ask.answerText(q), z: q.want, i: q.choices && q.choices.findIndex((c) => c.ok) }; });
    if (want.kind === 'write') { await page.fill('.cfg', want.a); await page.click('.check'); }
    else if (want.kind === 'number') { await page.fill('.num', want.a); await page.click('.check'); }
    else if (want.kind === 'choice') { await page.locator('.choice').nth(want.i).click(); await page.click('.submit-answer'); }
    else if (want.kind === 'table') { await page.click('[data-z="' + want.z + '"]'); await page.click('.submit-answer'); }
    else { await part(want.z.t === 'shell' ? 'shell:' + want.z.n : want.z.t === 'sub' ? 'sub:' + want.z.s : 'orb:' + want.z.s + ':0'); await page.click('.submit-answer'); }
    expect(/^Right/.test(await fb()), 'practice refused ' + want.a);
    await page.click('.ask-next');
  }
  expect((await lms())['cmi.core.score.raw'] === '70' && await ints() === 20, 'practice was graded');
  await snap('practice');

  /* no LMS */
  const solo = await browser.newPage(); solo.on('pageerror', (e) => bad.push('no LMS: ' + e.message));
  await solo.goto(URL); await solo.click('#screen .primary'); await solo.locator('.choice').first().click(); await solo.reload();
  expect(/Continue/.test(await solo.locator('#screen .primary').textContent()) || (await solo.evaluate(() => App.state().d.clouds.k)) === 1, 'standalone save');
  await browser.close();
  if (bad.length) { console.error('seed ' + SEED + '\n' + bad.join('\n')); process.exit(1); }
  console.log('Walkthrough passed (seed ' + SEED + ').');
})();
