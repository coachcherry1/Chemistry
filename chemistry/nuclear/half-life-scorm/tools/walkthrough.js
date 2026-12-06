/* tools/walkthrough.js: plays the whole activity as a student would, in a
 * real browser, against a fake LMS. Optional: needs Playwright.
 *
 *   node tools/walkthrough.js            # headless run, prints a report
 *   SHOTS=dir node tools/walkthrough.js  # also saves a screenshot per step
 *   DARK=1 ...                           # the same in dark mode
 *
 * It checks that a save the browser kept is ignored inside the LMS; builds
 * iodine-131's daughter with a slip first; makes the prediction (the button
 * stays locked until then) and lets five half-lives pass, checking the dots
 * and the graph; reads both graphs (a wrong reading first); draws the curve
 * (a wrong row first); works every lesson problem on the arrows with the usual
 * slips (divided by the number of half-lives, halved going back in time,
 * counted the masses instead of the arrows, multiplied instead of divided, the
 * percent left given as decayed, the periodic table's mass for one isotope)
 * and reads the message each gets; finds both mistakes. In the graded part it
 * checks that a choice is only selected until Submit answer, that a wrong
 * answer is struck out and must be put right, that a problem with an empty box
 * is not counted, misses some on purpose, reloads in the middle, and then
 * checks what reached the "LMS": the score, the completion status and one
 * interaction per graded item. Finally it starts a second attempt and opens
 * the page with no LMS at all.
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
  await page.emulateMedia({ reducedMotion: 'reduce' });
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

  /* the problem on screen and its answers */
  /* the problem being worked: the innermost one (atoms-to-grams problems hold the arrows problem inside) */
  const prob = () => page.evaluate(() => {
    const all = document.querySelectorAll('.calc'), p = all[all.length - 1].__prob, w = Gen.want(p);
    const out = { kind: p.kind, sub: p.sub, q: p.q, n: p.n, m0: p.m0, end: p.end, time: p.time, h: p.h, conv: p.conv, ans: w.text, v: w.v, key: p.key, worked: !!p.worked, pre: !!p.pre };
    if (p.kind === 'fromAtoms') { out.g = HL.sig(p.g, 3); out.A = Nuc.get(p.key).A; return out; }
    out.unit = Calc.chainSpec(p).unit; out.dir = Calc.chainSpec(p).dir;
    if (p.kind === 'daughter') { const D = Gen.daughterOf(p); out.dA = D.A; out.dg = HL.mass(D.g); }
    return out;
  });
  /* atoms to grams first (a slip on the grams first if asked), then the problem inside */
  async function fromAtoms(p, slip) {
    if (slip) {
      await page.fill('.calc .in-mm', String(p.A)); await page.fill('.calc .in-g0', String(+p.g * 1000));
      await page.click('.calc .f-check');
    }
    await page.fill('.calc .in-mm', String(p.A)); await page.fill('.calc .in-g0', p.g);
    await page.click('.calc .f-check');
    return prob();
  }
  async function daughterPart(p, slip) {
    if (slip) {
      await page.fill('.calc .in-mm', String(p.dA)); await page.fill('.calc .in-dg', String(+p.m0 / Math.pow(2, p.n) * p.dA));
      await page.click('.calc .d2-check');
      expect(/LEFT/.test(await fbText('.calc .part')), 'the daughter slip (using what is left) is not named');
    }
    await page.fill('.calc .in-mm', String(p.dA)); await page.fill('.calc .in-dg', p.dg);
    await page.click('.calc .d2-check');
    expect(/Right|Now it is right/.test(await fbText('.calc .part')), 'the daughter grams are not accepted: ' + p.key);
  }
  /* draw the arrows as a student would: one arrow at a time, typing each box */
  async function arrows(p) {
    if (p.worked || p.kind === 'graph') return;
    const have = await page.locator('.calc .abox').count();
    const addSel = '.calc .add-arrow';
    for (let i = have - 1; i < p.n; i++) await page.click(addSel);
    const vals = await page.evaluate((p) => {
      const out = [];
      for (let i = 0; i <= p.n; i++) out.push(Gen.qty(p.dir === 'down' ? +p.m0 / Math.pow(2, i) : +p.end * Math.pow(2, p.n - i), p.unit === '%' ? 'g' : p.q));
      return out;
    }, p);
    const boxes = page.locator('.calc .abox-in');
    for (let i = 0; i <= p.n; i++) {
      if (await boxes.nth(i).evaluate((e) => e.readOnly)) continue;
      await boxes.nth(i).fill(vals[i]);
    }
    if (!(await page.evaluate(() => App.STEPS[App.state().step].id === 'set'))) {
      const marks = await page.locator('.calc .abox.no').count();
      expect(marks === 0, 'a right arrow box is marked wrong (' + p.key + ')');
    }
  }
  async function answer(p, slip) {
    if (slip) {
      if (p.kind !== 'graph') await page.fill('.calc .in-n', String(slip.n != null ? slip.n : p.n));
      await page.fill('.calc .in-a', String(slip.a));
      await page.click('.calc .c-check');
      const msg = await fbText('.calc .answers');
      expect(slip.re.test(msg), 'slip on ' + p.kind + ' ' + p.key + ': got "' + msg + '", expected ' + slip.re);
    }
    if (p.kind !== 'graph') await page.fill('.calc .in-n', String(p.n));
    await page.fill('.calc .in-a', p.ans);
    await page.click('.calc .c-check');
    expect(/Right|Now it is right/.test(await fbText('.calc .answers')), 'answer not accepted: ' + p.kind + ' ' + p.key + ' ' + p.ans);
  }
  async function atomsPart(p, slipMM) {
    const A = await page.evaluate((k) => Nuc.get(k).A, p.key);
    const sci = await page.evaluate(([g, A]) => HL.sci(HL.atoms(g, A)), [p.v, A]);
    if (slipMM) {
      await page.fill('.calc .in-mm', String(A - 2) + '.0');
      await page.fill('.calc .in-co', sci[0]); await page.fill('.calc .in-ex', String(sci[1]));
      await page.click('.calc .b2-check');
      expect(/mass number/.test(await fbText('.calc .part')), 'the periodic table mass slip is not named');
    }
    await page.fill('.calc .in-mm', String(A));
    await page.fill('.calc .in-co', sci[0]); await page.fill('.calc .in-ex', String(sci[1]));
    await page.click('.calc .b2-check');
    const d = await page.evaluate((k) => Nuc.daughter(Nuc.get(k)), p.key);
    await page.fill('.calc .builder .in-a', String(d.A)); await page.fill('.calc .builder .in-z', String(d.Z)); await page.fill('.calc .builder .in-s', d.sym);
    await page.click('.calc .builder .b-check');
    expect(/Right/.test(await fbText('.calc .builder')), 'the decay equation of ' + p.key + ' is not accepted');
  }

  /* a browser save must not be resumed inside the LMS */
  await page.goto(URL);
  await page.evaluate((k) => { localStorage.setItem(k, JSON.stringify({ v: 1, seed: 5, step: 9, max: 12, done: {}, d: {}, qa: { a: [] }, p: [] })); sessionStorage.clear(); }, STORE);
  await page.reload();
  expect((await page.evaluate(() => App.state().step)) === 0, 'a browser save was resumed inside the LMS');
  await snap('intro');
  await page.click('#screen .primary');

  /* ---- what does it become */
  {
    const d = await page.evaluate(() => Nuc.daughter(Nuc.get(Gen.LESSON.decay)));
    await page.fill('.builder .in-a', String(d.A)); await page.fill('.builder .in-z', String(d.Z - 2)); await page.fill('.builder .in-s', 'Sb');
    await page.click('.builder .b-check');
    expect(/UP by one/.test(await fbText('.builder')), 'beta slip not named in the decay step');
    await page.fill('.builder .in-z', String(d.Z)); await page.fill('.builder .in-s', d.sym);
    await page.click('.builder .b-check');
    await snap('decay');
    await next();
  }

  /* ---- watch */
  expect(await page.$eval('.pass-btn', (b) => b.disabled), 'half-lives can pass before the prediction');
  await page.locator('.side-col .tile').nth(1).click();
  for (let k = 0; k < 5; k++) await page.click('.pass-btn');
  const dotsLeft = await page.$eval('.dots-svg', (s) => s.getAttribute('aria-label'));
  expect(/^2 of 64/.test(dotsLeft), 'after 5 half-lives 2 of 64 dots should be left: ' + dotsLeft);
  expect((await page.locator('.watch .g-point').count()) === 6, 'the graph should have 6 points');
  expect((await page.locator('.watch .chain-box .abox').count()) === 6, 'the arrows should have 6 boxes');
  await snap('watch');
  await next();

  /* ---- graphs */
  {
    const g = await page.evaluate(() => { const p = Gen.LESSON.graphs[0]; return { m0: +p.m0, h: p.h.v }; });
    await page.fill('.g-in >> nth=0', String(g.m0)); await page.click('.g-check >> nth=0');
    await page.fill('.g-in >> nth=1', String(g.m0 / 2)); await page.click('.g-check >> nth=1');
    expect((await page.locator('.g-guide').count()) === 1, 'the guide line is not drawn after half the start');
    await page.fill('.g-in >> nth=2', String(Math.round(g.h * 2))); await page.click('.g-check >> nth=2');
    expect(/Try again/.test(await fbText('.guided')), 'a wrong graph reading is not answered');
    await page.fill('.g-in >> nth=2', String(Math.round(g.h / 10) * 10)); await page.click('.g-check >> nth=2');
    await page.fill('.g-in >> nth=3', String(Math.round(g.h / 10) * 10)); await page.click('.g-check >> nth=3');
    await snap('graph-guided');
    await cardNext();
    const p = await prob();
    await page.click('.c-guide');
    expect((await page.locator('.calc .g-guide').count()) === 1, 'Show the guide lines does not draw them');
    await answer(p, { a: (2 * p.h.v).toFixed(2), re: /quarter/ });
    await snap('graph-pct');
    await next();
  }

  /* ---- draw */
  {
    const p = await page.evaluate(() => { const p = Gen.LESSON.draw; return { n: p.n, m0: +p.m0, h: p.h.v }; });
    for (let i = 1; i <= p.n; i++) {
      await page.fill('.d-t >> nth=' + i, String(+(i * p.h).toFixed(4)));
      await page.fill('.d-m >> nth=' + i, i === 2 ? String(p.m0 / 3) : String(p.m0 / Math.pow(2, i)));
    }
    await page.click('.draw-check');
    expect(/Row 2: the mass/.test(await fbText()), 'a wrong row is not named');
    await page.fill('.d-m >> nth=2', String(p.m0 / 4));
    await page.click('.draw-check');
    expect((await page.locator('.g-curve').count()) === 1, 'the curve is not drawn after the points are right');
    await cardNext();
    const q = await page.evaluate(() => { const p = Gen.LESSON.draw2; return { n: p.n, m0: +p.m0, h: p.h.v }; });
    expect((await page.locator('.g-ghost').count()) === 1, 'the first curve is not drawn on the second card');
    for (let i = 1; i <= q.n; i++) {
      await page.fill('.d-t >> nth=' + i, String(+(i * q.h).toFixed(4)));
      await page.fill('.d-m >> nth=' + i, String(q.m0 / Math.pow(2, i)));
    }
    await page.click('.draw-check');
    await page.locator('.compare .tile').nth(1).click();
    expect(/LONGER/.test(await fbText('.compare')), 'the comparison slip is not named');
    await page.locator('.compare .tile').nth(0).click();
    await snap('draw');
    await next();
  }

  /* ---- checkpoint 1 */
  {
    const qs = await page.evaluate(() => App.questions().map((q) => ({ right: q.right, n: q.choices.length })));
    for (let i = 0; i < qs.length; i++) {
      const sub = '.quiz .submit-answer';
      expect(await page.$eval(sub, (b) => b.disabled), 'q' + (i + 1) + ': Submit is open before a choice');
      const wrong = (qs[i].right + 1) % qs[i].n;
      await page.locator('.quiz .choice').nth(wrong).click();
      expect(await page.locator('.quiz .choice').nth(wrong).evaluate((b) => b.classList.contains('selected') && b.getAttribute('aria-pressed') === 'true'), 'a click should only select');
      if (i === 0) {
        await page.click(sub);
        expect(await page.locator('.quiz .choice').nth(wrong).evaluate((b) => b.classList.contains('wrong') && b.disabled), 'a wrong answer is not struck out');
        expect(!(await page.isVisible('.quiz .quiz-next')), 'Next shows before the wrong answer is put right');
      }
      await page.locator('.quiz .choice').nth(qs[i].right).click();
      await page.click(sub);
      if (i === 0) await snap('quizA');
      await page.click('.quiz .quiz-next');
      await page.waitForTimeout(30);
    }
    expect((await stepId()) === 'left', 'checkpoint 1 does not go on to the arrows');
  }

  /* ---- the four calculations, fractions, atoms */
  const SLIPS = {
    left: (p) => ({ a: (+p.m0 / p.n).toFixed(3), re: /divided by the number of half-lives/ }),
    orig: (p) => ({ a: (+p.end / Math.pow(2, p.n)).toFixed(4), re: /BIGGER/ }),
    time: (p) => ({ n: p.n + 1, a: ((p.n + 1) * p.h.v).toFixed(2), re: /Count the arrows, not the masses/ }),
    hl: (p) => ({ a: (+p.time * p.n).toFixed(2), re: /Divide, do not multiply/ }),
    pct: (p) => ({
      pctLeft: { a: (100 - 100 / Math.pow(2, p.n)).toFixed(3), re: /decayed/ },
      pctDecayed: { a: (100 / Math.pow(2, p.n)).toFixed(3), re: /LEFT/ },
      fracLeft: { a: (Math.pow(2, p.n) - 1) + '/' + Math.pow(2, p.n), re: /DECAYED/ },
      pctAge: { a: String(p.n), re: /number of half-lives/ },
      fracDecayed: { a: '1/' + Math.pow(2, p.n), re: /LEFT/ } }[p.sub])
  };
  /* the rest of the arrows fill in after two right boxes: on the third and later lesson cards, and in graded work */
  async function autoFilled(p, want) {
    if (p.worked || p.kind === 'graph') return;
    const own = (p.n + 1) - 1 - (p.pre || 0);
    const n = await page.locator('.calc .abox.auto').count();
    if (want && own > 2) expect(n === own - 2, p.key + ': ' + n + ' boxes filled in, expected ' + (own - 2));
    if (!want) expect(n === 0, p.key + ': boxes filled in on an early card');
  }
  for (const id of ['left', 'orig', 'count', 'frac']) {
    expect((await stepId()) === id, 'expected step ' + id + ', at ' + (await stepId()));
    const count = await page.locator('.cardbar .pnum').count();
    for (let k = 0; k < count; k++) {
      if (k) await cardNext();
      const p = await prob();
      if (id === 'count' && k === 2) {
        /* real keystrokes: the box being typed in keeps the focus when the rest fill in */
        for (let a = 0; a < p.n; a++) await page.click('.calc .add-arrow');
        const boxes = page.locator('.calc .abox-in');
        const v1 = String(+p.m0 / 2), v2 = (+p.m0 / 4).toFixed(1);
        await boxes.nth(1).pressSequentially(v1);
        await boxes.nth(2).pressSequentially(v2);
        const st = await page.evaluate(() => { const a = document.activeElement, all = [...document.querySelectorAll('.calc .abox-in')]; return { at: all.indexOf(a), v: a && a.value }; });
        expect(st.at === 2 && st.v === v2, 'typing lost the box when the rest filled in: focus on box ' + st.at + ', value ' + st.v);
      }
      await arrows(p);
      await autoFilled(p, k >= 2);
      if (id === 'count' && k === 2) await snap('autofill');
      await answer(p, k === count - 1 ? SLIPS[p.kind](p) : null);
      if (k === 1) await snap(id);
    }
    await next();
  }

  /* ---- find the mistake */
  for (let k = 0; k < 2; k++) {
    if (k) await cardNext();
    const lines = page.locator('.mistake-lines .line-choice');
    await lines.nth(0).click();
    expect(/right/.test(await fbText()), 'a right line picked as the mistake is not answered');
    expect(!(await page.locator('.calc-graph .graph-svg').count()), 'the right way is drawn before the mistake is found');
    await lines.nth(1).click();
    const reasons = page.locator('.calc-grid .tiles .tile');
    await reasons.nth(1).click();
    await reasons.nth(0).click();
    expect(/Right/.test(await fbText()), 'the right reason is not accepted');
    expect((await page.locator('.calc-graph .graph-svg').count()) === 1, 'the right way is not drawn after the mistake is found');
  }
  await snap('mistake');
  await next();

  /* ---- atoms, moles and other units: grams to atoms and the equation, an answer left in the half-life's own unit, atoms to grams, the daughter */
  expect((await stepId()) === 'atoms', 'expected the atoms, moles and units step');
  for (let k = 0; k < 4; k++) {
    if (k) await cardNext();
    let p = await prob();
    if (p.kind === 'fromAtoms') p = await fromAtoms(p, true);
    await arrows(p);
    await autoFilled(p, k >= 2);
    await answer(p, p.conv ? { a: String(p.v / p.conv.f), re: /The question asks for/ } : null);
    if (p.kind === 'atoms') await atomsPart(p, true);
    if (p.kind === 'daughter') await daughterPart(p, true);
    if (k === 0) await snap('atoms');
    if (k === 2) await snap('more-atoms');
    if (k === 3) await snap('more-daughter');
  }
  await next();

  /* ---- graded problems */
  const before = await page.evaluate(() => App.rightItems());
  expect(before === 3, 'checkpoint 1 should give 3 of 4, gives ' + before);
  await page.click('.calc .c-check');
  expect(/not an answer/.test(await fbText('.calc .answers')), 'an empty problem should not be an answer');
  const total = await page.evaluate(() => App.totalItems());
  let missed = 0;
  const COUNT = await page.evaluate(() => Gen.COUNT);
  for (let i = 0; i < COUNT; i++) {
    if (i === 5) {
      const saved = (await lms())['cmi.suspend_data'] || '';
      expect(saved.length <= 4000, 'the save is ' + saved.length + ' characters, over the SCORM 1.2 limit');
      await page.reload();
      await page.click('#screen .primary');
      expect((await stepId()) === 'set', 'the reload did not come back to the problems');
    }
    let p = await prob();
    if (p.kind === 'fromAtoms') {
      if (i === 2 || i === 7) missed += 1;
      p = await fromAtoms(p, i === 2 || i === 7);
    }
    if (i % 2 === 0) { await arrows(p); await autoFilled(p, true); }
    if (i === 4 && p.kind !== 'graph') {
      /* the filled-in boxes survive a reload */
      const before = await page.locator('.calc .abox.auto').count();
      await page.reload();
      await page.click('#screen .primary');
      const after = await page.locator('.calc .abox.auto').count();
      const ro = await page.$$eval('.calc .abox.auto .abox-in', (a) => a.every((e) => e.readOnly));
      expect(after === before && ro, 'filled-in boxes after a reload: ' + after + ' (was ' + before + ')');
      p = await prob();
    }
    if ((i === 2 || i === 7) && !(await page.isVisible('.calc .part .f-check')) && (await page.locator('.calc .in-g0').count()) === 0) {
      /* a slip on purpose: the wrong answer with the right count */
      if (p.kind !== 'graph') await page.fill('.calc .in-n', String(p.n));
      await page.fill('.calc .in-a', p.kind === 'graph' ? String(p.h.v * 3) : String(p.v * 7 + 1));
      await page.click('.calc .c-check');
      missed += 1;
      expect(/first answer counts/.test(await fbText('.calc .answers')), 'a graded miss does not say the first answer counts');
    }
    await answer(p, null);
    if (p.kind === 'atoms') await atomsPart(p, false);
    if (p.kind === 'daughter') await daughterPart(p, false);
    if (i === 0) await snap('set-1');
    if (p.kind === 'atoms') await snap('set-atoms');
    await page.waitForSelector('.calc .c-next', { state: 'visible' });
    await page.click('.calc .c-next');
    await page.waitForTimeout(30);
  }
  expect((await stepId()) === 'results', 'the last problem does not lead to the results');
  await snap('results');
  const right = await page.evaluate(() => App.rightItems());
  expect(right === total - 1 - missed, 'score ' + right + ' of ' + total + ', expected ' + (total - 1 - missed));
  const data = await lms();
  const raw = +data['cmi.core.score.raw'];
  expect(raw === Math.round(100 * right / total), 'LMS score ' + raw + ' for ' + right + '/' + total);
  expect(data['cmi.core.lesson_status'] === 'completed', 'not completed: ' + data['cmi.core.lesson_status']);
  const nInt = Object.keys(data).filter((k) => /interactions\.\d+\.id/.test(k)).length;
  expect(nInt === total, 'interactions recorded: ' + nInt + ', graded items: ' + total);

  /* ---- a second attempt keeps the best score */
  await page.click('text=Start a new attempt');
  await page.click('text=Yes, start again');
  expect((await page.evaluate(() => App.state().att)) === 2, 'no second attempt');
  expect(+(await lms())['cmi.core.score.raw'] === raw, 'the best score was not kept');

  /* ---- standalone */
  const solo = await browser.newPage();
  const soloErr = [];
  solo.on('pageerror', (e) => soloErr.push(e.message));
  await solo.goto(URL);
  expect(/Standalone/.test(await solo.textContent('#lms')), 'standalone page does not say so');
  await solo.click('#screen .primary');
  await solo.fill('.builder .in-a', '131');
  expect(!soloErr.length, 'standalone errors: ' + soloErr.join('; '));
  await solo.close();

  await browser.close();
  if (problems.length) {
    console.log(problems.length + ' problem(s):\n  ' + problems.join('\n  '));
    process.exit(1);
  }
  console.log('Walkthrough passed: lesson, checkpoint, ' + total + ' graded items, LMS score ' + raw + ', interactions, reload, second attempt, standalone.');
})();
