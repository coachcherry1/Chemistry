/* tools/walkthrough.js: plays the activity as students would, in a real
 * browser, against a fake LMS. Optional: needs Playwright.
 *
 *   node tools/walkthrough.js            # headless run, prints a report
 *   SHOTS=dir node tools/walkthrough.js  # also saves screenshots
 *   DARK=1 ...                           # the same in dark mode
 *   SEED=n ...                           # the same draws again
 *
 * Checked on the way: every slip in the lesson is answered, answers sent back
 * are not counted, the first Submit of each step counts and a wrong one is put
 * right before the numbers, Show me hides before the student writes, work
 * survives a reload at any point, what reached the LMS (score, 8 records,
 * completed, under 4096 characters), four new sentences on a retake with the
 * best score kept, a new LMS attempt, the keyboard alone, and no LMS.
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

async function student(browser, name, withLMS, seed) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, colorScheme: process.env.DARK ? 'dark' : 'light' });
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
    s: () => page.evaluate(() => { const x = Say.byId[document.querySelector('.bench').dataset.id]; return { id: x.id, k: x.k, l: x.l, r: x.r, c: x.coefs, w: App.state().q.w && App.STEPS[App.state().step].id === 'set' ? App.state().q.w[App.state().q.k] : null }; }),
    /* fill one side, adding boxes as needed; side 0 or 1 */
    async side(n, list) {
      const col = page.locator('.col').nth(n);
      while (await col.locator('input.ans').count() < list.length) await col.locator('.more').click();
      for (let i = 0; i < await col.locator('input.ans').count(); i++) await col.locator('input.ans').nth(i).fill(list[i] || '');
    },
    async write(l, r) { if (l) await S.side(0, l); await S.side(1, r); await page.click('.check'); },
    async nums(c) { for (let i = 0; i < c.length; i++) await page.locator('input.num').nth(i).fill(c[i] > 1 ? String(c[i]) : ''); await page.click('.check'); },
    /* a whole equation, right the first time */
    async good() { const s = await S.s(); await S.write(s.l, s.r); expect(await page.locator('input.num').count() === s.c.length, name + ': right formulas were refused for ' + s.id + ': ' + await S.fb()); await S.nums(s.c); expect(await page.locator('.eqline.final').count() === 1, name + ': the right numbers were refused for ' + s.id + ': ' + await S.fb()); return s; },
    async reload() { await page.reload(); await page.click('.screen-box .primary'); },
    async next(want) { expect(!(await page.isDisabled('#next')), name + ': Next is closed at the end of ' + await S.id()); await page.click('#nextTop'); expect(await S.id() === want, name + ': after Next: ' + await S.id() + ', wanted ' + want); },
    /* the lesson, quickly and right */
    async lesson() {
      for (const [k, v] of ['H2', 'Cu', 'Br2', 'N2', 'Na'].entries()) await page.locator('.els input').nth(k).fill(v);
      await page.click('.check'); await page.click('.choice[data-k="0"]'); await S.next('watch');
      for (let k = 0; k < 6; k++) await page.click('.choice[data-k="0"]');
      await S.next('finish'); await S.write(null, ['AlI3']); await S.nums([2, 3, 2]); await S.next('read');
      for (const [id, f, side] of [['hbr', 'HBr', 'forms'], ['hbr', 'H2', 'reacts'], ['hbr', 'Br2', 'reacts'], ['butane', 'C4H10', 'reacts'], ['butane', 'CO2', 'forms'], ['butane', 'H2O', 'forms']]) await page.click(`[data-id=${id}] [data-f="${f}"] [data-side=${side}]`);
      await page.click('.choice[data-k="0"]'); await S.next('mistake');
      await page.click('.formula-pick[data-i="1"]'); await S.write(['Zn', 'I2'], ['ZnI2']); await S.nums([1, 1, 1]); await S.next('set');
    }
  };
  return S;
}

/* makes every kind of mistake, reloads, takes it again */
async function careless(browser) {
  const S = await student(browser, 'careless', true, SEED + 1), { page, id, fb } = S;
  await page.goto(URL);
  await page.evaluate(() => sessionStorage.setItem('lms', JSON.stringify({ 'cmi.suspend_data': JSON.stringify({ v: 999, seed: 5, step: 5, max: 6 }) })));
  await page.reload();
  expect(await page.textContent('.screen-box .primary') === 'Start', 'a save from another release should be ignored');
  await S.snap('intro'); await page.click('.screen-box .primary');

  /* elements */
  expect(await id() === 'elements' && await page.isDisabled('#next'), 'starts at the first step');
  const E = page.locator('.els input');
  await page.click('.check'); expect(/Fill in/.test(await fb()), 'an empty box is asked for');
  for (const [k, v] of ['H', 'cu', 'Br2', 'N2', 'Na2'].entries()) await E.nth(k).fill(v);
  expect(await page.locator('.el-pic svg').count() === 4, 'the picture is of what was typed'); expect(await E.nth(4).inputValue() === 'Na₂', 'numbers drop');
  await page.click('.check'); expect(/hydrogen.*pairs/.test(await fb()) && /sodium.*not one of/.test(await fb()), 'both slips are named: ' + await fb()); await S.snap('elements');
  await E.nth(0).fill('H2'); await E.nth(4).fill('Na'); await page.click('.check'); expect(/capital/.test(await fb()), 'capitals: ' + await fb());
  await S.reload(); expect(await E.nth(0).inputValue() === 'H₂', 'elements survive a reload');
  await E.nth(1).fill('Cu'); await page.click('.check'); await page.click('.choice[data-k="1"]'); expect(/Only on its own/.test(await fb()), 'the contrast question'); await page.click('.choice[data-k="0"]'); await S.snap('contrast'); await S.next('watch');

  /* watch one: a wrong choice at every decision */
  for (let k = 0; k < 6; k++) { await page.click('.choice[data-k="1"]'); expect(/Pick again/.test(await fb()), 'watch ' + k + ': a reason'); if (k === 3) { await S.snap('watch'); await S.reload(); expect(await page.locator('.choice.struck').count() === 1, 'the question survives a reload'); } await page.click('.choice[data-k="0"]'); }
  expect(await page.textContent('.stage .eqline') === 'What reacts2Nasodium+Cl₂chlorine→What forms2NaClsodium chloride', 'the worked equation: ' + await page.textContent('.stage .eqline')); await S.snap('watched'); await S.next('finish');

  /* finish one */
  expect(await page.locator('input.ans').count() === 1, 'only the right side is open');
  await S.write(null, ['AlI2']); expect(/charges|pair only/.test(await fb()), 'AlI2: ' + await fb()); await S.write(null, ['AlI2']); expect(/3\+/.test(await fb()), 'the second line is more direct: ' + await fb());
  await S.write(null, ['AlI']); expect(await page.locator('.show-me').count() === 1, 'Show me after three misses'); await page.click('.show-me'); expect(await page.locator('input.ans').count() === 0 && /AlI₃/.test(await page.textContent('.eqline')), 'shown with the box gone'); await S.snap('shown');
  await page.click('.hide'); expect(await page.locator('input.ans').inputValue() === '' && !/AlI₃/.test(await page.textContent('.stage')), 'hidden again before writing');
  await S.write(null, ['AlI3']); await S.nums([1, 1, 1]); expect(/I: 2 on the left, 3 on the right/.test(await fb()), 'balance: ' + await fb()); await S.nums([4, 6, 4]); expect(/divided by 2/.test(await fb()), 'doubled: ' + await fb()); await S.nums([2, 3, 2]); await S.snap('finished'); await S.next('read');

  /* read */
  for (const [i, f, side, back] of [['hbr', 'HBr', 'forms', 'reacts'], ['hbr', 'H2', 'reacts', 'forms'], ['hbr', 'Br2', 'reacts', 'forms'], ['butane', 'C4H10', 'reacts', 'forms'], ['butane', 'CO2', 'forms', 'reacts'], ['butane', 'H2O', 'forms', 'reacts']]) {
    await page.click(`[data-id=${i}] [data-f="${f}"] [data-side=${back}]`); expect(/Read it again/.test(await fb()), 'read: ' + f); await page.click(`[data-id=${i}] [data-f="${f}"] [data-side=${side}]`);
  }
  await page.click('.choice[data-k="1"]'); await S.snap('read'); await page.click('.choice[data-k="0"]'); expect(await page.locator('.eqline.small').count() === 2, 'both equations are shown'); await S.next('mistake');
  await page.click('.formula-pick[data-i="0"]'); await page.click('.formula-pick[data-i="2"]'); await S.snap('mistake'); await page.click('.formula-pick[data-i="1"]'); await S.write(['Zn', 'I'], ['ZnI2']); expect(/iodine.*pairs/.test(await fb()), 'I: ' + await fb()); await S.write(['Zn', 'I2'], ['ZnI2']); await S.nums([1, 1, 1]); await S.next('set');

  /* the graded four: 1 formulas wrong, 2 balancing wrong, 3 both, 4 right */
  const first = [];
  for (let k = 0; k < 4; k++) {
    const s = await S.s(); first.push(s.id);
    expect(await page.locator('.pics').count() === 0, 'no picture before the answer'); if (k === 0) expect(await page.locator('input.ans').count() === 2, 'one box a side to start: the number of substances is the student’s to decide');
    await page.click('.check'); expect(/did not count/.test(await fb()) && (await S.s()).w.f == null, 'nothing typed is not counted');
    if (k === 0 || k === 2) {
      await S.write(['Xe'], s.r); expect((await S.s()).w.f === 0, 'the first Submit counts'); await S.snap('graded-miss');
      await S.reload(); expect((await S.s()).w.f === 0 && await page.locator('input.ans').first().inputValue() === 'Xe', 'the miss survives a reload');
      await S.write(['Xe'], s.r); await S.write(['Xe'], s.r); await page.click('.show-me'); await page.click('.hide');
    }
    if (k === 1) { await page.click('.ref-ions'); expect(await page.locator('.ion-list li').count() === 20, 'the ion list'); await page.click('.ref-table'); expect(await page.locator('.pt-cell').count() === 118 && await page.locator('.ref').count() === 1, 'one reference at a time'); await S.snap('table'); await page.click('.ref-table'); expect(await page.locator('.ref').count() === 0, 'closed again'); }
    await S.write(s.l.slice().reverse(), s.r.slice().reverse());
    const n = await page.evaluate((i) => { const x = Say.byId[i]; return Write.numbers(x, x.l.slice().reverse(), x.r.slice().reverse()); }, s.id);
    if (k === 1 || k === 2) { await S.nums(n.map((x) => x + 1)); expect((await S.s()).w.b === 0, 'the first numbers count'); await S.snap('graded-numbers'); if (k === 2) { await S.nums(n.map((x) => x + 1)); await S.nums(n.map((x) => x + 1)); await page.click('.show-me'); expect(await page.locator('input.num').count() === 0, 'shown with the boxes gone'); await page.click('.hide'); } }
    await S.reload(); await S.nums(n); expect(await page.locator('.eqline.final').count() === 1 && await page.locator('.pics svg.pbox-svg').count() === 2, 'the equation and its picture'); await S.snap('graded-right');
    await S.reload(); expect(await page.locator('.go-next').count() === 1, 'the finished equation survives a reload');
    await page.click('.go-next');
  }
  expect(await id() === 'results', 'the results come after the fourth'); await S.snap('results');
  let d = await S.lms();
  expect(d['cmi.core.score.raw'] === '50' && d['cmi.core.lesson_status'] === 'completed' && d['cmi.core.exit'] === 'suspend', 'score 4 of 8, completed: ' + d['cmi.core.score.raw'] + ' ' + d['cmi.core.lesson_status']);
  const rec = Object.keys(d).filter((k) => /interactions\.\d+\.id$/.test(k)); expect(rec.length === 8 && rec.filter((k) => d[k.replace(/id$/, 'result')] === 'correct').length === 4, '8 records, 4 right: ' + rec.length);
  expect(/Formulas 2 \/ 4.*Balancing 2 \/ 4/.test(await page.textContent('.split')), 'the two skills apart');

  /* a retake: new sentences, a worse score, the best is kept */
  await page.click('.retake'); const second = [];
  for (let k = 0; k < 4; k++) { const s = await S.s(); second.push(s.id); if (k < 3) await S.write(['Xe'], ['Kr']); await S.write(s.l, s.r); if (k < 3) await S.nums(s.c.map((x) => x + 1)); await S.nums(s.c); await page.click('.go-next'); }
  expect(!second.some((x) => first.includes(x)), 'four new sentences: ' + first + ' then ' + second);
  d = await S.lms(); expect(d['cmi.core.score.raw'] === '50' && /Best try: 50%/.test(await page.textContent('.stage')), 'the best score is kept'); await S.snap('results-2');
  await page.click('.retake'); for (let k = 0; k < 4; k++) { await S.good(); await page.click('.go-next'); }
  d = await S.lms(); expect(d['cmi.core.score.raw'] === '100', 'a better try raises it: ' + d['cmi.core.score.raw']); expect(d.biggest < 4000, 'the save is ' + d.biggest + ' characters');
  /* a new attempt in the LMS with nothing saved still keeps the score */
  await page.evaluate(() => sessionStorage.setItem('lms', JSON.stringify({ 'cmi.core.score.raw': '100' }))); await page.reload(); await page.click('.screen-box .primary'); await S.lesson();
  await S.write(['Xe'], ['Kr']); expect((await S.lms())['cmi.core.score.raw'] === '100', 'a new attempt never lowers the score');
  await page.close();
  return d.biggest;
}

/* knows it all, no LMS */
async function ready(browser) {
  const S = await student(browser, 'ready', false, SEED + 2), { page } = S;
  await page.goto(URL); await page.click('.screen-box .primary');
  await S.lesson();
  for (let k = 0; k < 4; k++) { await S.good(); await page.click('.go-next'); }
  expect(/8 \/ 8/.test(await page.textContent('.big-score')) && /nothing was sent/.test(await page.textContent('.stage')), 'standalone: the score and what was not sent');
  await S.reload(); expect(await S.id() === 'results' && /8 \/ 8/.test(await page.textContent('.big-score')), 'standalone: kept in the browser'); await S.snap('results');
  /* the tabs */
  await page.click('.tab >> nth=0'); expect(await S.id() === 'elements' && await page.locator('.choice.right').count() === 1, 'a finished step can be read again');
  await page.close();
}

/* never touches the mouse */
async function keys(browser) {
  const S = await student(browser, 'keys', true, SEED + 3), { page } = S, K = page.keyboard;
  const press = async (sel) => { for (let i = 0; i < 60; i++) { if (await page.evaluate((q) => document.activeElement && document.activeElement.matches(q), sel)) { await K.press('Enter'); return; } await K.press('Tab'); } problems.push('keyboard: never reached ' + sel); };
  await page.goto(URL); await K.press('Enter');
  for (const t of ['H2', 'Cu', 'Br2', 'N2', 'Na']) { await K.type(t); await K.press('Enter'); }
  await press('.choice[data-k="0"]'); await press('#nextTop, #next'); expect(await S.id() === 'watch', 'keyboard: ' + await S.id());
  for (let k = 0; k < 6; k++) await press('.choice[data-k="0"]');
  await press('#nextTop, #next'); await K.type('AlI3'); await K.press('Enter'); await K.type('2'); await K.press('Tab'); await K.type('3'); await K.press('Tab'); await K.type('2'); await K.press('Enter');
  expect(await page.locator('.eqline.final').count() === 1, 'keyboard: finish one'); await press('#nextTop, #next'); expect(await S.id() === 'read', 'keyboard: ' + await S.id());
  for (const [i, f, side] of [['hbr', 'HBr', 'forms'], ['hbr', 'H2', 'reacts'], ['hbr', 'Br2', 'reacts'], ['butane', 'C4H10', 'reacts'], ['butane', 'CO2', 'forms'], ['butane', 'H2O', 'forms']]) await press(`[data-id=${i}] [data-f="${f}"] [data-side=${side}]`);
  await press('.choice[data-k="0"]'); await press('#nextTop, #next'); await press('.formula-pick[data-i="1"]'); await K.type('I2'); await K.press('Enter'); await K.press('Enter'); await press('#nextTop, #next'); expect(await S.id() === 'set', 'keyboard: ' + await S.id());
  for (let k = 0; k < 4; k++) {
    const s = await S.s();
    /* + adds a box and moves to it */
    await K.type(s.l.join('+')); for (let i = 0; i < 9 && !(await page.evaluate(() => /What forms/.test((document.activeElement.getAttribute('aria-label') || '')) && document.activeElement.matches('input'))); i++) await K.press('Tab');
    await K.type(s.r.join('+')); await K.press('Enter');
    for (let i = 0; i < s.c.length; i++) { if (i) await K.press('Tab'); if (s.c[i] > 1) await K.type(String(s.c[i])); }
    await K.press('Enter'); expect(await page.locator('.go-next').count() === 1, 'keyboard: ' + s.id + ': ' + await S.fb()); await K.press('Enter');
  }
  expect((await S.lms())['cmi.core.score.raw'] === '100', 'keyboard: all right');
  await page.close();
}

(async () => {
  const b = await chromium.launch(), t = Date.now();
  const r = await Promise.all([careless(b), ready(b), keys(b)].map((p) => p.catch((e) => { problems.push(e.message.slice(0, 700)); })));
  await b.close();
  if (problems.length) { console.error('seed ' + SEED + ': ' + problems.length + ' problem(s):\n  ' + problems.join('\n  ')); process.exit(1); }
  console.log('Three students, all good (seed ' + SEED + ', largest save ' + r[0] + ' characters, ' + Math.round((Date.now() - t) / 1000) + ' s).');
})();
