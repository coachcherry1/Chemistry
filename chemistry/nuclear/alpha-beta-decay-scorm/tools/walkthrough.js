/* tools/walkthrough.js: plays the whole activity as a student would, in a
 * real browser, against a fake LMS. Optional: needs Playwright.
 *
 *   node tools/walkthrough.js            # headless run, prints a report
 *   SHOTS=dir node tools/walkthrough.js  # also saves a screenshot per step
 *   DARK=1 ...                           # the same in dark mode
 *   MOTION=1 ...                         # with motion (the decays play) instead of reduced motion
 *
 * It checks that a save the browser kept is ignored inside the LMS; works the
 * review cards with the usual slips (the mass number for the neutrons, a
 * neutral atom's electrons for an ion); makes both predictions (Play stays
 * locked until then) and watches both decays; works every lesson equation
 * with a slip first (the alpha numbers swapped, the beta atomic number taken
 * down, the parent's symbol kept, a backwards one subtracted) and reads the
 * message each gets; builds the uranium chain. In the graded part it checks
 * that a choice is only selected until Submit answer, that a wrong answer is
 * struck out and must be put right, that an equation with an empty box is not
 * counted, misses some on purpose, reloads in the middle, and then checks what
 * reached the "LMS": the score, the completion status and one interaction per
 * graded item. Finally it starts a second attempt and opens the page with no
 * LMS at all.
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
const STORE = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', 'config.js'), 'utf8').match(/store: '([^']+)'/)[1];
const SHOTS = process.env.SHOTS;

/* The fake LMS keeps its data in sessionStorage and reads and writes it on every call. */
const fakeLMS = () => {
  const read = () => JSON.parse(sessionStorage.getItem('lms') || '{}');
  window.API = {
    LMSInitialize: () => 'true',
    LMSFinish: () => 'true',
    LMSGetValue: (k) => {
      const data = read();
      if (k === 'cmi.interactions._count') return String(Object.keys(data).filter((x) => /^cmi\.interactions\.\d+\.id$/.test(x)).length);
      return data[k] || '';
    },
    LMSSetValue: (k, v) => { const data = read(); data[k] = v; sessionStorage.setItem('lms', JSON.stringify(data)); return 'true'; },
    LMSCommit: () => 'true',
    LMSGetLastError: () => '0'
  };
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, colorScheme: process.env.DARK ? 'dark' : 'light' });
  if (!process.env.MOTION) await page.emulateMedia({ reducedMotion: 'reduce' });
  const problems = [];
  page.on('pageerror', (e) => problems.push('page error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
  await page.addInitScript(fakeLMS);
  const expect = (cond, msg) => { if (!cond) problems.push(msg); };
  const lms = () => page.evaluate(() => JSON.parse(sessionStorage.getItem('lms') || '{}'));
  let shot = 0;
  async function snap(name) {
    if (!SHOTS) return;
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.waitForTimeout(80);
    await page.screenshot({ path: path.join(SHOTS, String(++shot).padStart(2, '0') + '-' + name + '.png') });
  }
  const stepId = () => page.evaluate(() => App.STEPS[App.state().step].id);
  const fbText = (sel) => page.evaluate((s) => { const all = document.querySelectorAll((s || '') + ' .fb.show'); return all.length ? all[all.length - 1].textContent : ''; }, sel);
  async function next() {
    const id = await stepId();
    const ok = await page.waitForFunction(() => !document.getElementById('next').disabled, null, { timeout: 15000 }).then(() => true, () => false);
    expect(ok, 'Next stays disabled on ' + id);
    await page.click('#next');
    await page.waitForTimeout(30);
  }
  async function cardNext() { await page.click('.card-next'); await page.waitForTimeout(20); }

  /* the builder on screen: its problem and the right answer */
  const want = () => page.evaluate(() => { const b = document.querySelector('.builder'); const w = Builder.parts(b.__prob).want; return { A: w.A, Z: w.Z, S: w.sym, prob: b.__prob }; });
  async function fill(A, Z, S) {
    for (const [sel, v] of [['.builder .in-a', A], ['.builder .in-z', Z], ['.builder .in-s', S]]) {
      const ro = await page.$eval(sel, (e) => e.readOnly);
      if (!ro) await page.fill(sel, String(v));
    }
  }
  async function build(slip) {
    const w = await want();
    if (slip) {
      const s = slip(w);
      await fill(s.A, s.Z, s.S);
      await page.click('.builder .b-check');
      const msg = await fbText('.builder');
      expect(s.re.test(msg), 'slip on ' + JSON.stringify(w.prob) + ': got "' + msg + '", expected ' + s.re);
    }
    await fill(w.A, w.Z, w.S);
    await page.click('.builder .b-check');
    expect(/Right|Now it is right/.test(await fbText('.builder')), 'equation not accepted: ' + JSON.stringify(w.prob));
    if (w.prob.follow) {
      const n = await page.evaluate(() => Builder.followWant(document.querySelector('.builder').__prob));
      await page.fill('.builder .in-f', String(n));
      await page.click('.builder .f-check');
    }
    return w;
  }

  /* a save left in the browser by a standalone run must not be resumed inside the LMS */
  await page.goto(URL);
  await page.evaluate((k) => { localStorage.setItem(k, JSON.stringify({ v: 1, seed: 5, step: 9, max: 12, done: {}, d: {}, qa: { a: [] }, qf: { a: [] }, p: [] })); sessionStorage.clear(); }, STORE);
  await page.reload();
  expect((await page.evaluate(() => App.state().step)) === 0, 'a browser save was resumed inside the LMS');
  expect(await page.isVisible('#screen'), 'no intro screen');
  await snap('intro');
  await page.click('#screen .primary');

  /* ---- review */
  expect(await page.isVisible('.card-next'), 'the worked card should offer Next one');
  await snap('review');
  await cardNext();
  await page.fill('.in-c >> nth=1', '60'); await page.fill('.in-c >> nth=2', '27');
  await page.click('.rv-check');
  expect(/mass number/.test(await fbText()), 'neutrons = mass number slip not named');
  await page.fill('.in-c >> nth=1', '33'); await page.click('.rv-check');
  for (let k = 2; k < 5; k++) {
    await cardNext();
    const c = await page.evaluate((k) => Gen.LESSON.review[k], k);
    if (k === 3) {
      await page.fill('.in-c >> nth=0', String(c.Z)); await page.fill('.in-c >> nth=1', String(c.A - c.Z)); await page.fill('.in-c >> nth=2', String(c.Z));
      await page.click('.rv-check');
      expect(/neutral atom/.test(await fbText()), 'ion electrons slip not named');
    }
    await page.fill('.in-c >> nth=0', String(c.Z)); await page.fill('.in-c >> nth=1', String(c.A - c.Z)); await page.fill('.in-c >> nth=2', String(c.Z - c.q));
    await page.click('.rv-check');
    expect(/Right/.test(await fbText()), 'review card ' + (k + 1) + ' not accepted');
  }
  expect(await page.locator('.review-pic svg').count() === 1, 'the atom is not drawn after a right card');
  await snap('review-done');
  await next();

  /* ---- identity */
  await cardNext();
  {
    const c = await page.evaluate(() => Gen.LESSON.identity[1]);
    const sym = await page.evaluate((p) => Nuc.symOf(p), c.p);
    await page.fill('.in-a', String(c.p + c.n)); await page.fill('.in-z', String(c.p)); await page.fill('.in-s', 'O');
    await page.click('.id-check');
    expect(/periodic table/.test(await fbText()), 'wrong symbol not named');
    await page.fill('.in-s', ''); await page.click('.pt-el[data-sym="' + sym + '"]');
    await page.click('.id-check');
    expect(/Right/.test(await fbText()), 'identity card 2 not accepted (periodic table tap)');
    await cardNext();
    const c2 = await page.evaluate(() => Gen.LESSON.identity[2]);
    await page.fill('.in-a', String(c2.p + c2.n)); await page.fill('.in-z', String(c2.p)); await page.fill('.in-s', await page.evaluate((p) => Nuc.symOf(p).toLowerCase(), c2.p));
    await page.click('.id-check');
    expect(/Right/.test(await fbText()), 'a symbol typed in lower case should be accepted');
  }
  await snap('identity');
  await next();

  /* ---- watch alpha */
  async function watchStep(name) {
    expect(await page.$eval('.nuc-play', (b) => b.disabled), 'Play is open before the prediction on ' + name);
    await page.locator('.side-col .tile').nth(1).click();
    expect(!(await page.$eval('.nuc-play', (b) => b.disabled)), 'Play stays locked after the prediction on ' + name);
    await page.click('.nuc-play');
    await page.waitForFunction(() => /Play again/.test(document.querySelector('.nuc-play').textContent), null, { timeout: 8000 });
    const lbl = await page.$eval('.scene-svg', (s) => s.getAttribute('aria-label'));
    expect(/daughter/i.test(lbl), 'the scene does not describe the daughter on ' + name);
    await snap(name);
    await next();
  }
  await watchStep('watchA');

  /* ---- builds */
  async function builds(name, slips) {
    /* worked: finished by pressing Play */
    expect(!(await page.isVisible('.card-next')), name + ': Next one shows before the worked example is played');
    await page.click('.builder .nuc-play');
    await page.waitForSelector('.card-next', { state: 'visible', timeout: 8000 });
    await cardNext();
    await build(slips[0]);
    await cardNext();
    await build(slips[1]);
    await snap(name);
    await next();
  }
  await builds('buildA', [
    (w) => ({ A: w.A, Z: w.Z - 2, S: 'Ra', re: /bottom number of (⁴₂)?(42)?He is 2/ }),
    (w) => ({ A: w.A + 2, Z: w.Z - 2, S: 'Ra', re: /swapped/ })
  ]);
  await watchStep('watchB');
  await builds('buildB', [
    (w) => ({ A: w.A, Z: w.Z - 2, S: 'Rb', re: /UP by one/ }),
    (w) => ({ A: w.A, Z: w.Z, S: 'Th', re: /parent's symbol/ })
  ]);

  /* ---- checkpoint 1 */
  async function quiz(name, missFirst) {
    const qs = await page.evaluate((w) => App.questions(w).map((q) => ({ right: q.right, n: q.choices.length })), name === 'quizA' ? 'A' : 'F');
    for (let i = 0; i < qs.length; i++) {
      const sub = '.quiz .submit-answer';
      expect(await page.$eval(sub, (b) => b.disabled), name + ' q' + (i + 1) + ': Submit is open before a choice');
      const wrong = (qs[i].right + 1) % qs[i].n;
      await page.locator('.quiz .choice').nth(wrong).click();
      expect(await page.locator('.quiz .choice').nth(wrong).evaluate((b) => b.classList.contains('selected') && b.getAttribute('aria-pressed') === 'true'), name + ': a click should only select');
      expect(!(await page.isVisible('.quiz .fb.show')), name + ': a click answered without Submit');
      if (missFirst && i === 0) {
        await page.click(sub);
        expect(await page.locator('.quiz .choice').nth(wrong).evaluate((b) => b.classList.contains('wrong') && b.disabled), name + ': a wrong answer is not struck out');
        expect(!(await page.isVisible('.quiz .quiz-next')), name + ': Next shows before the wrong answer is put right');
      }
      await page.locator('.quiz .choice').nth(qs[i].right).click();
      await page.click(sub);
      await page.waitForSelector('.quiz .quiz-next', { state: 'visible' });
      if (i === 0) await snap(name);
      await page.click('.quiz .quiz-next');
      await page.waitForTimeout(30);
    }
  }
  await quiz('quizA', true);
  expect((await stepId()) === 'which', 'checkpoint 1 does not go on to Part 4');

  /* ---- which */
  for (let k = 0; k < 6; k++) {
    if (k) await cardNext();
    const mode = await page.evaluate((k) => Nuc.get(UI.shuffle(Gen.LESSON.which, UI.rng(UI.hash('which')))[k]).mode, k);
    const tiles = page.locator('.which .big-tile');
    if (k === 0) { await tiles.nth(mode === 'a' ? 1 : 0).click(); expect(/pick again/.test(await fbText()), 'which: a wrong pick is not answered'); }
    await tiles.nth(mode === 'a' ? 0 : 1).click();
    expect(/Right/.test(await fbText()), 'which card ' + (k + 1) + ' not accepted');
  }
  await snap('which');
  await next();

  /* ---- backwards */
  await build(null);
  await cardNext();
  await build((w) => ({ A: w.A - 0 - 0 - 214 + 214 - 0, Z: w.Z - 2, S: 'Pb', re: /backwards, add/ }));
  await cardNext();
  await build((w) => ({ A: 4, Z: 2, S: 'He', re: /already match/ }));
  await snap('backwards');
  await next();

  /* ---- chain */
  for (let k = 0; k < 6; k++) {
    if (k) await cardNext();
    await build(null);
  }
  /* the last card: count the decays */
  await cardNext();
  await page.fill('.in-alpha', '16'); await page.fill('.in-beta', '0'); await page.click('.count-check');
  expect(/drop in the mass number/.test(await fbText()), 'the decay-count slip is not named');
  await page.fill('.in-alpha', '4'); await page.fill('.in-beta', '2'); await page.click('.count-check');
  expect(/Right/.test(await fbText()), 'the decay count is not accepted');
  expect(await page.isVisible('.chart-box + .note'), 'the radon note does not show after the chain');
  const nodes = await page.locator('.chart-svg .cnode').count();
  expect(nodes === 15, 'the chain chart should show 15 nuclei from uranium-238 to lead-206, shows ' + nodes);
  await snap('chain');
  await next();

  /* ---- graded questions */
  await quiz('quizF', true);
  expect((await stepId()) === 'set', 'the questions do not go on to the equations');

  /* ---- graded equations */
  const before = await page.evaluate(() => App.rightItems());
  await page.click('.builder .b-check');
  expect(/not an answer/.test(await fbText('.builder')), 'an empty equation should not be an answer');
  expect(Object.keys(await lms()).filter((k) => /interactions\.\d+\.id/.test(k)).length === 8, 'an empty Check was recorded');
  const total = await page.evaluate(() => App.totalItems());
  let missed = 0;
  for (let i = 0; i < 10; i++) {
    if (i === 4) {
      const saved = (await lms())['cmi.suspend_data'] || '';
      expect(saved.length <= 4000, 'the save is ' + saved.length + ' characters, over the SCORM 1.2 limit');
      await page.reload();
      await page.click('#screen .primary');
      expect((await stepId()) === 'set', 'the reload did not come back to the equations');
      const at = await page.evaluate(() => App.state().view);
      expect(at === 4 || at === null || at === 4, 'the reload came back to equation ' + at);
    }
    const w = await want();
    if (i === 1 || i === 6) {
      /* a slip on purpose: the mass number off by two, so one item of three is lost whatever the kind */
      await fill(w.A + 2, w.Z, w.S);
      await page.click('.builder .b-check');
      missed += 1;
      expect(/first answer counts/.test(await fbText('.builder')), 'a graded miss does not say the first answer counts');
    }
    await build(null);
    if (i === 0) await snap('set-1');
    await page.waitForSelector('.builder .b-next', { state: 'visible' });
    await page.click('.builder .b-next');
    await page.waitForTimeout(30);
  }
  expect((await stepId()) === 'results', 'the last equation does not lead to the results');
  await snap('results');
  const right = await page.evaluate(() => App.rightItems());
  expect(right === total - 1 - 1 - missed, 'score ' + right + ' of ' + total + ', expected ' + (total - 2 - missed));
  const data = await lms();
  const raw = +data['cmi.core.score.raw'];
  expect(raw === Math.round(100 * right / total), 'LMS score ' + raw + ' for ' + right + '/' + total);
  expect(data['cmi.core.lesson_status'] === 'completed', 'not completed: ' + data['cmi.core.lesson_status']);
  const nInt = Object.keys(data).filter((k) => /interactions\.\d+\.id/.test(k)).length;
  expect(nInt === total, 'interactions recorded: ' + nInt + ', graded items: ' + total);
  expect(before === 6, 'the score before the equations should be 6 of 8 questions, is ' + before);

  /* ---- a second attempt keeps the best score */
  await page.click('text=Start a new attempt');
  await page.click('text=Yes, start again');
  expect((await page.evaluate(() => App.state().att)) === 2, 'no second attempt');
  expect(+(await lms())['cmi.core.score.raw'] === raw, 'the best score was not kept');
  expect((await page.evaluate(() => App.state().max)) >= 12, 'parts reached are not kept open');

  /* ---- standalone */
  const solo = await browser.newPage();
  const soloErr = [];
  solo.on('pageerror', (e) => soloErr.push(e.message));
  await solo.goto(URL);
  expect(/Standalone/.test(await solo.textContent('#lms')), 'standalone page does not say so');
  await solo.click('#screen .primary');
  await solo.click('.card-next');
  await solo.fill('.in-c >> nth=1', '33');
  expect(!soloErr.length, 'standalone errors: ' + soloErr.join('; '));
  await solo.close();

  await browser.close();
  if (problems.length) {
    console.log(problems.length + ' problem(s):\n  ' + problems.join('\n  '));
    process.exit(1);
  }
  console.log('Walkthrough passed: lesson, checkpoint, ' + total + ' graded items, LMS score ' + raw + ', interactions, reload, second attempt, standalone.');
})();
