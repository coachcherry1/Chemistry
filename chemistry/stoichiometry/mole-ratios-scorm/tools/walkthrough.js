/* tools/walkthrough.js: plays the activity as students would, in a real
 * browser, against a fake LMS. Optional: needs Playwright.
 *
 *   node tools/walkthrough.js            # headless run, prints a report
 *   SHOTS=dir node tools/walkthrough.js  # also saves screenshots
 *   DARK=1 ...                           # the same in dark mode
 *   SEED=n ...                           # the same draws again
 *
 * Checked on the way: every wrong choice in the lesson, a chain that is sent
 * back is not counted, the first Check of the ratio and the answer counts, an
 * answer that follows from a wrong ratio counts, Show me hides before the
 * student writes, work survives a reload at any point, cards dragged with a
 * mouse, what reached the LMS (score, 8 records, completed, under 4096
 * characters), four new reactions on a retake with the best score kept, a new
 * LMS attempt, the keyboard alone, a finger, and no LMS.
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
const SHOTS = process.env.SHOTS, SEED = +process.env.SEED || Math.floor(Math.random() * 1e6);
/* reads and writes sessionStorage on every call, never a copy in the page */
const fakeLMS = () => {
  const read = () => JSON.parse(sessionStorage.getItem('lms') || '{}');
  window.API = {
    LMSInitialize: () => 'true', LMSFinish: () => 'true', LMSCommit: () => 'true', LMSGetLastError: () => '0',
    LMSGetValue: (k) => { const d = read(); return k === 'cmi.interactions._count' ? String(Object.keys(d).filter((x) => /^cmi\.interactions\.\d+\.id$/.test(x)).length) : d[k] || ''; },
    LMSSetValue: (k, v) => { const d = read(); d[k] = v; if (k === 'cmi.suspend_data') d.biggest = Math.max(d.biggest || 0, v.length); sessionStorage.setItem('lms', JSON.stringify(d)); return 'true'; }
  };
};
const problems = [];
const expect = (c, m) => { if (!c) problems.push(m); };

async function student(browser, name, withLMS, seed, phone) {
  const page = await browser.newPage(Object.assign({ viewport: { width: 1366, height: 768 }, colorScheme: process.env.DARK ? 'dark' : 'light' }, phone ? { viewport: { width: 390, height: 740 }, hasTouch: true, isMobile: true } : {}));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  page.on('pageerror', (e) => problems.push(name + ', page error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') problems.push(name + ', console: ' + m.text()); });
  await page.addInitScript((s) => { let a = s; Math.random = () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; }, seed);
  if (withLMS) await page.addInitScript(fakeLMS);
  page.setDefaultTimeout(5000);
  let shot = 0;
  const S = {
    page,
    lms: () => page.evaluate(() => JSON.parse(sessionStorage.getItem('lms') || '{}')),
    id: () => page.evaluate(() => App.STEPS[App.state().step].id),
    fb: () => page.evaluate(() => Array.from(document.querySelectorAll('.stage .fb.show')).map((x) => x.textContent).join(' | ')),
    async snap(n) { if (!SHOTS) return; fs.mkdirSync(SHOTS, { recursive: true }); await page.waitForTimeout(30); await page.screenshot({ path: path.join(SHOTS, name + '-' + String(++shot).padStart(2, '0') + '-' + n + '.png') }); },
    /* the graded problem on screen, from the model */
    p: () => page.evaluate(() => { const q = App.state().q, it = q.o[q.k], P = Gen.problem(Gen.byId[it[0]], it[1]); return { id: P.id, c: P.c, right: P.right, path: P.path, spare: P.spare, ans: P.ans, v: P.v, tray: P.tray, w: q.w[q.k] }; }),
    /* the cards of the path, each placed and flipped as needed */
    async cards(tiles) { for (const t of tiles) { await page.click(`.chip[data-card="${t[0]}"]`); if (t[1]) await page.locator('.fl').last().click(); } },
    async ratio(n) { for (let i = 0; i < 2; i++) await page.fill(`.blank[data-n="${i}"]`, String(n[i])); },
    async answer(a) { await page.fill('input.ans', String(a)); await page.click('.check'); },
    async good() { const p = await S.p(); await S.cards(p.path); await S.ratio(p.right); await S.answer(p.ans); expect(await page.locator('.go-next').count() === 1, name + ': the right work was refused for ' + p.id + ': ' + await S.fb()); return p; },
    /* the mole map is beside every graded problem but the last */
    async map(k) { expect(await page.locator('.molemap').count() === (k < 3 ? 1 : 0), name + ': the mole map in problem ' + (k + 1)); },
    async reload() { await page.reload(); await page.click('.screen-box .primary'); },
    async next(want) { expect(!(await page.isDisabled('#next')), name + ': Next is closed at the end of ' + await S.id()); await page.click('#nextTop'); expect(await S.id() === want, name + ': after Next: ' + await S.id() + ', wanted ' + want); },
    async lesson() {
      await page.click('.choice[data-k="0"]'); await page.click('.choice[data-k="0"]:not(:disabled)'); await S.next('watch');
      for (let k = 0; k < 3; k++) await page.click('.choice[data-k="0"]');
      await S.next('fix'); await page.click('.pick[data-i="1"]'); await page.locator('.fl').nth(1).click(); await page.click('.chip[data-card="m1"]'); await S.answer('17.0'); await S.next('set');
    }
  };
  return S;
}

/* makes every kind of mistake, reloads, takes it again */
async function careless(browser) {
  const S = await student(browser, 'careless', true, SEED + 1), { page, id, fb } = S;
  await page.goto(URL);
  await page.evaluate(() => sessionStorage.setItem('lms', JSON.stringify({ 'cmi.suspend_data': JSON.stringify({ v: 999, seed: 5, step: 3, max: 4 }) })));
  await page.reload();
  expect(await page.textContent('.screen-box .primary') === 'Start', 'a save from another release should be ignored');
  await S.snap('intro'); await page.click('.screen-box .primary');

  /* the new road */
  expect(await id() === 'road' && await page.isDisabled('#next'), 'starts at the first step');
  expect(await page.locator('.pics:not(.wait)').count() === 1, 'the equation once');
  await page.click('.choice[data-k="1"]'); expect(/one for one.*Pick again/.test(await fb()), '6 mol: ' + await fb()); await S.snap('road'); await page.click('.choice[data-k="2"]'); await S.reload(); expect(await page.locator('.choice.struck').count() === 2, 'the struck choices survive a reload');
  await page.click('.choice[data-k="0"]'); expect(await page.locator('.pics:not(.wait)').count() === 2 && /Mole ratio:/.test(await page.textContent('.rule')), 'twice, then the rule');
  await page.click('.choice[data-k="1"]'); expect(/count atoms/.test(await fb()), 'subscripts: ' + await fb()); await page.click('.choice[data-k="2"]'); await S.snap('ratio'); await page.click('.choice[data-k="0"]'); await S.next('watch');

  /* watch one: a wrong choice at every decision */
  for (let k = 0; k < 3; k++) { for (const c of [1, 2]) { await page.click(`.choice[data-k="${c}"]`); expect(/Pick again/.test(await fb()), 'watch ' + k + ': a reason'); } await S.snap('watch'); if (k === 1) { await S.reload(); expect(await page.locator('.choice.struck').count() === 2 && await page.locator('.chain .cell').count() === 2, 'the chain survives a reload'); } await page.click('.choice[data-k="0"]'); }
  expect(/12\.0 g H₂→6\.00 mol H₂→4\.00 mol NH₃→68\.0 g NH₃/.test(await page.textContent('.run')), 'the amounts: ' + await page.textContent('.run')); expect(await page.locator('.road.lit').count() === 3, 'three roads are lit'); await S.snap('watched'); await S.next('fix');

  /* fix one, then finish it */
  await page.click('.pick[data-i="0"]'); expect(/This one is right/.test(await fb()), 'the right conversion: ' + await fb()); await page.click('.pick[data-i="1"]'); await S.snap('fix');
  await page.click('.check'); expect(/Flip conversion 2/.test(await fb()) && !/counted/.test(await fb()), 'not flipped: ' + await fb());
  await page.locator('.fl').nth(1).click(); await page.click('.chip[data-card="s1"]'); await page.click('.check'); expect(/22\.4 L is for liters.*Take that card off/.test(await fb()), 'the card not needed: ' + await fb());
  await page.locator('.rm').nth(2).click(); await page.click('.check'); expect(/reached moles of NH₃/.test(await fb()), 'stopped early: ' + await fb());
  expect(await page.locator('.show-me').count() === 1, 'Show me after three misses'); await page.click('.show-me'); expect(await page.locator('.ansrow:visible, .chain:visible').count() === 0 && /17\.0/.test(await page.textContent('.answer-view')), 'shown with nothing to type into'); await S.snap('shown'); await S.reload(); expect(await page.locator('.answer-view:visible').count() === 1, 'still shown after a reload');
  await page.click('.hide'); expect(await page.locator('.chain .factor').count() === 0 && !/17\.0 \$|= 17\.0/.test(await page.textContent('.stage')), 'hidden again, the chain empty');
  await S.cards([['s0', 1], ['r', 1], ['m1', 0]]); await S.ratio([1, 2]); await S.answer('8.50'); expect(/not in your answer/.test(await fb()), 'ratio left out: ' + await fb()); await S.answer('17'); expect(/Sig figs: 17\.0, not 17\./.test(await fb()), 'the sig fig line: ' + await fb()); await S.snap('fixed'); await S.next('set');

  /* the graded four: 1 upside down but followed, 2 the answer wrong, 3 shown, 4 right with the longest note */
  const first = [];
  for (let k = 0; k < 4; k++) {
    const p = await S.p(); first.push(p.id); await S.map(k);
    await page.click('.check'); expect(/Choose a card.*Not counted/.test(await fb()) && (await S.p()).w.r == null, 'nothing done is not counted');
    if (k === 2) {
      /* never gets the cards right, asks to be shown before any counted Check */
      await page.click(`.chip[data-card="${p.spare}"]`); for (let i = 0; i < 3; i++) await page.click('.check');
      expect(/will not count/.test(await page.textContent('.show-me')) && (await S.p()).w.r == null, 'a warning before the answer is shown'); await page.click('.show-me'); await S.map(k); await S.snap('graded-shown'); await S.reload(); await page.click('.hide');
      await S.good(); await page.click('.go-next'); continue;
    }
    await S.cards(p.path); await page.click('.check'); expect(/type both numbers/.test(await fb()) && (await S.p()).w.r == null, 'an empty ratio is not counted: ' + await fb());
    if (k === 0) {
      const up = p.v * Math.pow(p.c[0] / p.c[1], 2);
      await S.ratio([p.c[1], p.c[0]]); await S.answer(up.toPrecision(4)); const w = (await S.p()).w; expect(w.r === 0 && w.x === 'up' && w.y === 1, 'upside down, followed: the ratio is wrong, the answer counts: ' + JSON.stringify(w)); expect(/swapped.*it counts/.test(await fb()), 'the line: ' + await fb()); await S.snap('graded-up');
      await S.reload(); expect((await S.p()).w.r === 0 && await page.locator('.factor').count() === p.path.length, 'the miss survives a reload');
      await S.ratio(p.right); await page.click('.check'); expect(/upside down/.test(await fb()), 'then the old answer is wrong: ' + await fb());
    } else if (k === 1) {
      await S.ratio(p.right); await S.answer((p.v * p.c[0] / p.c[1]).toPrecision(4)); const w = (await S.p()).w; expect(w.r === 1 && w.y === 0 && w.z === 'one', 'ratio left out of the arithmetic: ' + JSON.stringify(w)); await S.answer(p.v * 3.7); expect(/Try .* [×÷]/.test(await fb()), 'the second line has the keys: ' + await fb()); await S.snap('graded-answer');
      await S.answer(Number(p.v.toPrecision(1))); expect(/rounded too far/.test(await fb()) || await page.locator('.go-next').count() === 1, 'one figure: ' + await fb());
    } else await S.ratio(p.right);
    if (await page.locator('.go-next').count() === 0) await S.answer(k === 3 ? p.v.toFixed(5) : p.ans);
    expect(await page.locator('.go-next').count() === 1, 'refused: ' + await fb()); if (k === 3) expect(/Sig figs/.test(await fb()), 'the note'); await S.snap('graded-right');
    await S.reload(); await S.map(k); expect(await page.locator('.go-next').count() === 1, 'the finished problem survives a reload'); await page.click('.go-next');
  }
  expect(await id() === 'results', 'the results come after the fourth'); await S.snap('results');
  let d = await S.lms();
  expect(d['cmi.core.score.raw'] === '50' && d['cmi.core.lesson_status'] === 'completed' && d['cmi.core.exit'] === 'suspend', 'score 4 of 8, completed: ' + d['cmi.core.score.raw'] + ' ' + d['cmi.core.lesson_status']);
  const rec = Object.keys(d).filter((k) => /interactions\.\d+\.id$/.test(k)); expect(rec.length === 8 && rec.filter((k) => d[k.replace(/id$/, 'result')] === 'correct').length === 4, '8 records, 4 right: ' + rec.length);
  expect(/Mole ratios 2 \/ 4.*Answers 2 \/ 4/.test(await page.textContent('.split')), 'the two skills apart: ' + await page.textContent('.split'));

  /* a retake: new reactions, a worse score, the best is kept */
  await page.click('.retake'); const second = [];
  for (let k = 0; k < 4; k++) { const p = await S.p(); second.push(p.id); await S.map(k);
    /* problem 4, shown: the map does not come back */
    if (k === 3) { await page.click(`.chip[data-card="${p.spare}"]`); for (let i = 0; i < 3; i++) await page.click('.check'); await page.click('.show-me'); await S.map(k); await S.snap('last-shown'); await page.click('.hide'); await S.map(k); }
    await S.cards(p.path); if (k < 3) { await S.ratio([7, 5]); await S.answer(p.v * 3.3); } await S.ratio(p.right); await S.answer(p.ans); await page.click('.go-next'); }
  expect(!second.some((x) => first.includes(x)), 'four new reactions: ' + first + ' then ' + second);
  d = await S.lms(); expect(d['cmi.core.score.raw'] === '50' && /Best try: 50%/.test(await page.textContent('.stage')), 'the best score is kept'); await S.snap('results-2');
  for (let t = 0; t < 6; t++) { await page.click('.retake'); for (let k = 0; k < 4; k++) { await S.good(); await page.click('.go-next'); } }
  d = await S.lms(); expect(d['cmi.core.score.raw'] === '100', 'a better try raises it: ' + d['cmi.core.score.raw']); expect(d.biggest < 4000, 'the save is ' + d.biggest + ' characters');
  /* a new attempt in the LMS with nothing saved still keeps the score */
  await page.evaluate(() => sessionStorage.setItem('lms', JSON.stringify({ 'cmi.core.score.raw': '100' }))); await page.reload(); await page.click('.screen-box .primary'); await S.lesson();
  const p = await S.p(); await S.cards(p.path); await S.ratio([7, 5]); await S.answer('999'); expect((await S.lms())['cmi.core.score.raw'] === '100', 'a new attempt never lowers the score');
  await page.close();
  return d.biggest;
}

/* knows it all, no LMS; drags the cards, a phone's finger the second time */
async function ready(browser, phone) {
  const name = phone ? 'phone' : 'ready', S = await student(browser, name, false, SEED + (phone ? 4 : 2), phone), { page } = S;
  await page.goto(URL); await page.click('.screen-box .primary');
  await S.lesson();
  if (!phone) {
    /* the last card first, the first one dropped before it, one taken out again */
    const p = await S.p(), box = async (s) => { const b = await page.locator(s).first().boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; };
    const drag = async (from, to) => { const a = await box(from); await page.mouse.move(...a); await page.mouse.down(); await page.mouse.move(a[0] + 20, a[1] - 20, { steps: 3 }); await page.mouse.move(...to, { steps: 5 }); await S.snap('drag'); await page.mouse.up(); };
    await drag(`.chip[data-card="${p.spare}"]`, await box('.slot')); expect(await page.locator('.factor').count() === 1, 'dragged into the chain');
    await drag('.chip[data-card="r"]', await box('.cell.start')); expect((await S.p()).w.c.map((t) => t[0]).join() === 'r,' + p.spare, 'dropped before the first: ' + JSON.stringify((await S.p()).w.c));
    await drag('.factor[data-i="1"] .bar', [700, 740]); expect((await S.p()).w.c.map((t) => t[0]).join() === 'r', 'dragged out again'); expect(await page.locator('.ghost').count() === 0, 'nothing left behind');
    await page.click('.rm');
  }
  for (let k = 0; k < 4; k++) { await S.map(k); await S.good(); await S.snap('right'); await page.click('.go-next'); }
  expect(/8 \/ 8/.test(await page.textContent('.big-score')) && /nothing was sent/.test(await page.textContent('.stage')), 'standalone: the score and what was not sent');
  await S.reload(); expect(await S.id() === 'results' && /8 \/ 8/.test(await page.textContent('.big-score')), 'standalone: kept in the browser'); await S.snap('results');
  await page.click('.tab >> nth=0'); expect(await S.id() === 'road' && await page.locator('.choice.right').count() === 1, 'a finished step can be read again');
  await page.close();
}

/* never touches the mouse */
async function keys(browser) {
  const S = await student(browser, 'keys', true, SEED + 3), { page } = S, K = page.keyboard;
  const reach = async (sel) => { for (let i = 0; i < 60; i++) { if (await page.evaluate((q) => document.activeElement && document.activeElement.matches(q), sel)) return; await K.press('Tab'); } problems.push('keyboard: never reached ' + sel); };
  const press = async (sel) => { await reach(sel); await K.press('Enter'); };
  await page.goto(URL); await K.press('Enter');
  await press('.choice[data-k="0"]:not(.right)'); await press('.choice[data-k="0"]:not(.right)'); await press('#nextTop, #next'); expect(await S.id() === 'watch', 'keyboard: ' + await S.id());
  for (let k = 0; k < 3; k++) await press('.choice[data-k="0"]');
  await press('#nextTop, #next'); await press('.pick[data-i="1"]'); await press('.factor[data-i="1"] .fl'); await press('.chip[data-card="m1"]'); await reach('input.ans'); await K.type('17.0'); await K.press('Enter'); await press('#nextTop, #next'); expect(await S.id() === 'set', 'keyboard: ' + await S.id());
  for (let k = 0; k < 4; k++) {
    const p = await S.p();
    for (const [i, t] of p.path.entries()) {
      await press(`.chip[data-card="${t[0]}"]`);
      /* the mole ratio card puts the cursor in its first blank */
      if (t[0] === 'r') { expect(await page.evaluate(() => document.activeElement.matches('input.blank')), 'keyboard: the cursor is on the ratio'); const n = async () => +(await page.evaluate(() => document.activeElement.dataset.n)); await K.type(p.right[await n()]); await K.press('Enter'); await K.type(p.right[await n()]); }
      if (t[1]) { await K.press('Tab'); await press(`.factor[data-i="${i}"] .fl`); }
    }
    await reach('input.ans'); await K.type(p.ans); await K.press('Enter'); expect(await page.locator('.go-next').count() === 1, 'keyboard: ' + p.id + ': ' + await S.fb()); await K.press('Enter');
  }
  expect((await S.lms())['cmi.core.score.raw'] === '100', 'keyboard: all right');
  await page.close();
}

(async () => {
  const b = await chromium.launch(), t = Date.now();
  const r = await Promise.all([careless(b), ready(b), keys(b), ready(b, true)].map((p) => p.catch((e) => { problems.push(e.message.slice(0, 700) + (e.stack.match(/walkthrough\.js:\d+/) || [''])[0]); })));
  await b.close();
  if (problems.length) { console.error('seed ' + SEED + ': ' + problems.length + ' problem(s):\n  ' + problems.join('\n  ')); process.exit(1); }
  console.log('Four students, all good (seed ' + SEED + ', largest save ' + r[0] + ' characters, ' + Math.round((Date.now() - t) / 1000) + ' s).');
})();
