/* tools/walkthrough.js: plays all three days as a student would, in a real
 * browser, against a fake LMS, with the date moved on between days. Optional:
 * needs Playwright.
 *
 *   node tools/walkthrough.js            # headless run, prints a report
 *   SHOTS=dir node tools/walkthrough.js  # also saves screenshots
 *   DARK=1 ...                           # the same in dark mode
 *
 * Checked on the way: slips are named, answers sent back are not counted, the
 * card replaces the box after two misses and the ion comes back, the work
 * survives a reload at any point, Day 2 and the quiz ask for a night's wait
 * but never lock, the quiz closes the other days while it is open, what
 * reached the LMS, a retake the other way round with the best score kept, the
 * refresher, the sprint, the keyboard alone, and the page with no LMS.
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
const problems = [];
const expect = (c, m) => { if (!c) problems.push(m); };

async function student(browser, name, withLMS) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, colorScheme: process.env.DARK ? 'dark' : 'light' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  page.on('pageerror', (e) => problems.push(name + ', page error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') problems.push(name + ', console: ' + m.text()); });
  if (withLMS) await page.addInitScript(fakeLMS);
  page.setDefaultTimeout(5000);
  let shot = 0;
  const S = {
    page,
    lms: () => page.evaluate(() => JSON.parse(sessionStorage.getItem('lms') || '{}')),
    id: () => page.evaluate(() => App.STEPS[App.state().step].id),
    fb: () => page.evaluate(() => { const a = document.querySelector('.stage .ask .fb.show, .stage .fb.show'); return a ? a.textContent : ''; }),
    day: (d) => page.clock.setFixedTime(new Date(d + 'T15:00:00')),
    async snap(n) { if (!SHOTS) return; fs.mkdirSync(SHOTS, { recursive: true }); await page.waitForTimeout(40); await page.screenshot({ path: path.join(SHOTS, name + '-' + String(++shot).padStart(2, '0') + '-' + n + '.png') }); },
    q: () => page.evaluate(() => { const a = document.querySelector('.ask'); if (!a) return null; const x = Ions.byName[a.dataset.ion]; return { n: x.n, f: x.f, q: x.q, dir: +a.dataset.dir }; }),
    async type(text, q) { await page.fill('.ans', text); if (q != null) await page.click('.charge[data-q="' + q + '"]'); await page.click('.ask-check'); },
    async good() { const q = await S.q(); await S.type(q.dir ? q.n : q.f, q.dir ? null : q.q); expect(await page.locator('.ask .fb.good').count() === 1, name + ': the right answer was refused for ' + q.n + ': ' + await S.fb()); return q; },
    go: () => page.click('.ask-next'),
    /* right answers in the page itself, quickly; miss: every nth question is not known */
    bulk: (miss) => page.evaluate((m) => {
      let k = 0, asked = 0;
      while (document.querySelector('.ask .ans') && k++ < 400) {
        const a = document.querySelector('.ask'), x = Ions.byName[a.dataset.ion], i = a.querySelector('.ans'); asked++;
        if (m && k % m === 0) a.querySelector('.ask-dunno').click();
        else { i.value = a.dataset.dir === '1' ? x.n : x.f; i.dispatchEvent(new Event('input', { bubbles: true })); if (a.dataset.dir === '0') a.querySelector('.charge[data-q="' + x.q + '"]').click(); a.querySelector('.ask-check').click(); }
        document.querySelector('.ask-next').click();
      }
      return asked;
    }, miss || 0),
    press: (t) => page.locator('.stage .primary', { hasText: t }).click(),
    async reload() { await page.reload(); await page.click('.screen-box .primary'); },
    async next(want) { expect(!(await page.isDisabled('#next')), name + ': Next is closed at the end of ' + await S.id()); await page.click('#next'); expect(await S.id() === want, name + ': after Next: ' + await S.id() + ', wanted ' + want); }
  };
  return S;
}

/* one student, three days, with an LMS */
async function threeDays(browser) {
  const S = await student(browser, 'three', true), { page, id, fb } = S;
  await S.day('2027-02-08');
  await page.goto(URL);
  await page.evaluate(() => sessionStorage.setItem('lms', JSON.stringify({ 'cmi.suspend_data': JSON.stringify({ v: 999, seed: 5, step: 7, max: 9 }) })));
  await page.reload();
  expect(await page.textContent('.screen-box .primary') === 'Start Day 1', 'a save from another release should be ignored');
  await S.snap('intro'); await page.click('.screen-box .primary');

  /* ---- Day 1 */
  expect(await id() === 'piece' && await page.isDisabled('#next'), 'starts at the first step');
  await page.click('.choice[data-k="1"]'); expect(/do not come apart/.test(await fb()), 'piece: a reason for a wrong choice'); await page.click('.choice[data-k="0"]');
  expect(await page.locator('.water .wet').count() === 1, 'the pieces are drawn after the answer'); await S.snap('piece'); await S.next('ates');
  expect(await page.locator('.cards .card').count() === 6 && !(await page.locator('.stage > .btnrow').isVisible()), 'six cards, and the question first');
  await page.click('.choice[data-k="2"]'); await page.click('.choice[data-k="0"]'); await S.snap('ates'); await S.press('Hide them');
  expect(await page.locator('.card').count() === 0, 'the cards are gone while writing');
  /* sent back, not counted; then two misses, the card, and the ion comes back */
  const first = await S.q();
  await page.click('.ask-check'); expect(/did not count/.test(await fb()), 'a blank answer');
  await S.type(first.f.toLowerCase(), first.q); expect(/capital/.test(await fb()), 'capitals: ' + await fb());
  await page.click('.charge[data-q="1"]'); await S.type(first.f, 1); expect(/atoms are right. The charge is not/.test(await fb()) && /Try once more/.test(await fb()), 'wrong charge: ' + await fb()); await S.snap('charge');
  await S.reload(); expect(/The charge is not/.test(await fb()) && await page.inputValue('.ans') !== '', 'a miss survives a reload');
  await S.type('XeF2', 1); expect(await page.locator('.ans').isVisible() === false && await page.locator('.card.shown').count() === 1, 'after two misses the card shows and the box is gone'); await S.snap('card');
  await S.reload(); expect(await page.locator('.card.shown').count() === 1, 'the card survives a reload'); await S.go();
  let seen = []; for (let k = 0; k < 6 && await page.locator('.ask .ans').count(); k++) { seen.push((await S.good()).n); if (!k) await S.snap('right'); await S.go(); }
  expect(seen.indexOf(first.n) === 3 || seen.indexOf(first.n) === 4, 'a miss comes back three or four later: ' + first.n + ' in ' + seen.join(', '));
  await S.bulk(); expect(await page.locator('.cards .card').count() === 6, 'the six once more at the end'); await S.press('Next: count the O');

  expect(await id() === 'count', 'count'); await S.press('Take one O away'); expect(await page.locator('.ghost-o').count() === 1, 'the O that left is outlined'); await S.snap('rule'); await S.press('Your turn');
  expect((await S.q()).n === 'sulfite', 'sulfite first'); await S.type('SO4', -2); expect(/SO₄ is sulfate\. -ite is one O fewer than -ate\. The charge is right/.test(await fb()), 'sulfite: ' + await fb()); await S.snap('sulfite');
  await S.good(); await S.snap('sulfite-right'); await S.go(); await S.good(); await S.go(); await S.good(); await S.go();
  await page.click('.tap[data-ion="perchlorate"]'); expect(/Not that one/.test(await fb()), 'tap: wrong');
  for (const n of await page.evaluate(() => Steps.TEXT.TAPS)) await page.click('.tap[data-ion="' + n + '"]');
  await S.snap('chlorine'); await S.press('Hide them'); expect((await S.bulk(3)) > 8, 'missed ones come back'); await S.press('Next: one question');
  await page.click('.choice[data-k="1"]'); await page.click('.choice[data-k="0"]'); await S.snap('four'); await S.next('eight');
  await S.snap('eight-a'); await S.press('Hide them'); await S.bulk(); await S.press('The other four'); await S.snap('eight-b'); await S.press('Hide them'); await S.bulk(3); await S.press('Next: all 20');
  expect(await id() === 'mix', 'mix');
  for (let k = 0; k < 4; k++) { await S.good(); await S.go(); } await S.snap('mix');
  await S.reload(); expect(/4 of 40/.test(await page.textContent('.drill-head')), 'the pile survives a reload');
  const asked = 4 + await S.bulk(6);
  expect(asked > 44 && /Day 1 is done/.test(await page.textContent('.stage')) && /tomorrow/.test(await page.textContent('.stage')), 'the end of Day 1, after ' + asked); await S.snap('day1');
  expect(!(await S.lms())['cmi.core.score.raw'] && (await S.lms())['cmi.core.lesson_status'] === 'incomplete' && (await S.lms())['cmi.core.exit'] === 'suspend', 'Day 1 sends no score');
  await S.next('cold'); expect(await page.locator('.ask').count() === 0 && /best tomorrow/.test(await page.textContent('.stage')), 'the same day: asked to wait'); await S.snap('wait');

  /* ---- Day 2 */
  await S.day('2027-02-09'); await page.reload(); await S.snap('intro2');
  expect(/Day 2/.test(await page.textContent('.screen-box .primary')), 'the opening screen knows it is Day 2'); await page.click('.screen-box .primary');
  expect(await id() === 'cold' && await page.locator('.ask').count() === 1, 'the next day: straight to Day 2');
  const c = await S.q(); await page.click('.ask-dunno'); await S.go();
  const ways = []; for (let k = 0; k < 14; k++) { const q = await S.good(); if (q.n === c.n) ways.push(q.dir); await S.go(); }
  expect(ways.length === 2 && ways[0] === c.dir && ways[1] !== c.dir, 'Day 2: a miss is asked both ways: ' + ways.join()); await S.bulk(9); await S.snap('day2'); await S.press('Next: in real things');
  expect(await id() === 'real', 'real'); await S.type('sodium'); expect(/element/.test(await fb()), 'real: ' + await fb()); await S.good(); await S.snap('bleach');
  expect(/NaClO is Na⁺ and ClO⁻/.test(await fb()), 'the compound taken apart'); await S.go(); await S.bulk(); 
  expect(await id() === 'quiz' && /best tomorrow/.test(await page.textContent('.stage')), 'the quiz asks for a night too');

  /* ---- Day 3 */
  await S.day('2027-02-10'); await page.reload(); await page.click('.screen-box .primary'); expect(await id() === 'quiz', 'Day 3');
  expect(!(await page.isDisabled('#parts .tab:nth-child(1)')), 'open before the first answer');
  const missed = [], quiz = [];
  for (let k = 0; k < 20; k++) {
    const q = await S.q(); quiz.push(q);
    if (k === 1) { q.dir ? await S.type(q.n.replace(/(..)$/, '')) : await S.type(q.f, null); expect(/did not count/.test(await fb()), 'quiz: sent back: ' + await fb()); }
    if (k === 3 || k === 8) {                                          /* a wrong charge, or a wrong name */
      if (q.dir) await S.type('nitride'); else await S.type(q.f, q.q === -1 ? -2 : -1);
      if (!q.dir) expect(/^The atoms are right\. The charge is not\. Try once more\.$/.test(await fb()), 'quiz: wrong charge: ' + await fb());
      missed.push(q.n); await S.snap('quiz-miss');
      if (k === 3) { expect(await page.isDisabled('#parts .tab:nth-child(1)') && await page.isDisabled('#back'), 'the quiz closes the other days'); await S.reload(); expect((await S.q()).n === q.n && /Try once more|does not fit/.test(await fb()), 'the same question after a reload'); }
      await S.good(); await S.go(); continue;
    }
    if (k === 12) { await page.click('.ask-dunno'); missed.push(q.n); expect(!(await page.locator('.card-note').count()), 'no hints on a quiz card'); await S.snap('quiz-card'); await S.go(); continue; }
    await S.good(); await S.go();
  }
  let d = await S.lms();
  expect(d['cmi.core.score.raw'] === '85' && d['cmi.core.lesson_status'] === 'incomplete', 'after 20 questions: ' + d['cmi.core.score.raw'] + ' ' + d['cmi.core.lesson_status']);
  expect(quiz.filter((q) => q.dir === 0).length === 10 && new Set(quiz.map((q) => q.n)).size === 20, '20 ions, 10 each way');
  expect(/do not count/.test(await page.textContent('.drill-head')), 'the missed ones come once more'); expect((await S.bulk()) === 3, 'three come back');
  expect(await id() === 'results' && /17 \/ 20/.test(await page.textContent('.big-score')), 'results: ' + await page.textContent('.stage')); await S.snap('results');
  expect(await page.locator('.review .card').count() === 3 && /Did not know/.test(await page.textContent('.review')), 'the three to study, with what went wrong'); expect(/3 days/.test(await page.textContent('.days')), 'three days');
  d = await S.lms(); const n = Object.keys(d).filter((k) => /^cmi\.interactions\.\d+\.id$/.test(k)).length;
  expect(n === 20 && d['cmi.core.lesson_status'] === 'completed' && Object.keys(d).filter((k) => /result$/.test(k) && d[k] === 'wrong').length === 3, 'interactions ' + n + ', ' + d['cmi.core.lesson_status']);

  /* ---- more practice, a retake, and coming back later */
  await S.press('More practice'); await page.click('.go-ten'); expect((await S.bulk(4)) > 10, 'refresher'); expect(await page.locator('.cards .card').count() > 0, 'refresher: what to look at'); await S.press('Back to practice');
  await page.click('.go-sprint'); await page.evaluate(() => { for (let k = 0; k < 20; k++) { const a = document.querySelector('.ask'), x = Ions.byName[a.dataset.ion], i = a.querySelector('.ans'); if (k === 5) { a.querySelector('.ask-dunno').click(); document.querySelector('.ask-next').click(); continue; } i.value = a.dataset.dir === '1' ? x.n : x.f; if (a.dataset.dir === '0') a.querySelector('.charge[data-q="' + x.q + '"]').click(); a.querySelector('.ask-check').click(); } });
  expect(/0:05\.0/.test(await page.textContent('.big-score')) && /1 miss/.test(await page.textContent('.stage')), 'sprint: 5 seconds for a miss'); await S.snap('sprint'); await S.press('Back to practice').catch(() => page.locator('.ghostbtn', { hasText: 'Back to practice' }).click()); expect(/0:05/.test(await page.textContent('.sprint-best')), 'best time kept');
  await page.click('#parts .tab:nth-child(4)'); await page.click('.retake'); expect(await id() === 'quiz' && /try 2/.test(await page.textContent('#stepTitle')), 'a retake');
  const two = await page.evaluate(() => App.state().q.o.map((c) => Ions.LIST[Sched.ion(c)].n + Sched.dir(c)));
  expect(quiz.every((q) => two.includes(q.n + (1 - q.dir))), 'a retake asks every ion the other way');
  await S.bulk(2); expect(await id() === 'results' && /Best try: 85%/.test(await page.textContent('.stage')), 'the best score stays'); d = await S.lms(); expect(d['cmi.core.score.raw'] === '85' && d['cmi.core.lesson_status'] === 'completed', 'after a worse retake: ' + d['cmi.core.score.raw']);
  await S.day('2027-03-20'); await page.reload(); expect(/finished the quiz. Best score: 85%/.test(await page.textContent('.screen-box')), 'coming back in March'); await S.snap('later'); await page.click('.screen-box .primary'); expect(await id() === 'more', 'straight to practice');
  /* a new LMS attempt with an empty save */
  await page.evaluate(() => { const x = JSON.parse(sessionStorage.getItem('lms')); delete x['cmi.suspend_data']; window.API.LMSSetValue = () => 'true'; sessionStorage.setItem('lms', JSON.stringify(x)); }); await page.reload();
  expect(await page.evaluate(() => App.state().best) === 85, 'an empty save keeps the best score');
  const big = (await S.lms()).biggest; expect(big < 4000, 'the largest save: ' + big); await page.close();
  return { asked, big };
}

/* everything in one sitting, with no LMS */
async function oneDay(browser) {
  const S = await student(browser, 'one', false), { page, id } = S;
  await S.day('2027-02-08'); await page.goto(URL); await page.click('.screen-box .primary');
  expect(/Standalone/.test(await page.textContent('#lms')), 'no LMS');
  await page.click('.choice[data-k="0"]'); await S.next('ates'); await page.click('.choice[data-k="0"]'); await S.press('Hide them'); await S.bulk(); await S.press('Next');
  await S.press('Take one'); await S.press('Your turn'); for (let k = 0; k < 3; k++) { await S.good(); await S.go(); } for (const n of await page.evaluate(() => Steps.TEXT.TAPS)) await page.click('.tap[data-ion="' + n + '"]'); await S.press('Hide them'); await S.bulk(); await S.press('Next');
  await page.click('.choice[data-k="0"]'); await S.next('eight'); await S.press('Hide them'); await S.bulk(); await S.press('The other'); await S.press('Hide them'); await S.bulk(); await S.press('Next');
  expect((await S.bulk()) === 40, 'all right: 40 questions'); await S.next('cold'); await page.click('.go-now'); expect((await S.bulk()) === 20, 'nobody is locked out of Day 2');
  await S.press('Next: in real'); await S.bulk(); await page.click('.go-now'); await S.bulk();
  expect(await id() === 'results' && /20 \/ 20/.test(await page.textContent('.big-score')) && /on one day/.test(await page.textContent('.days')) && /All 20 right/.test(await page.textContent('.stage')), 'all right on one day'); await S.snap('results');
  expect(await page.evaluate(() => !!localStorage.getItem('polyatomic-ions-state')), 'saved in the browser');
  await page.goto(URL + '?step=quiz&question=3&seed=4'); await page.goto(URL); expect(/finished/.test(await page.textContent('.screen-box')), 'a teacher link saves nothing'); await page.close();
}

/* the keyboard alone, and a phone */
async function keyboard(browser) {
  const S = await student(browser, 'keys', false), { page } = S;
  await page.goto(URL + '?step=mix&seed=2');
  for (let k = 0; k < 8; k++) {
    const q = await S.q(); await page.keyboard.type(q.dir ? q.n : q.f);
    if (!q.dir) { expect(await page.inputValue('.ans') === await page.evaluate((f) => Ions.sub(f), q.f), 'SO4 reads SO₄ as it is typed'); await page.keyboard.press('Enter'); expect(/choose the charge/.test(await S.fb()), 'no charge yet'); await page.keyboard.press(q.q > 0 ? '+' : String(-q.q)); }
    await page.keyboard.press('Enter'); expect(await page.locator('.ask .fb.good').count() === 1, 'keyboard: ' + q.n + ' ' + await S.fb()); await page.keyboard.press('Enter');
  }
  expect(/8 of 40/.test(await page.textContent('.drill-head')), 'keyboard: 8 right');
  await page.keyboard.press('Tab'); await page.close();
}

(async () => {
  const browser = await chromium.launch();
  const [r] = await Promise.all([threeDays(browser), oneDay(browser), keyboard(browser)]);
  await browser.close();
  if (problems.length) { console.log(problems.length + ' problem(s):'); problems.forEach((p) => console.log(' - ' + p.slice(0, 400))); process.exit(1); }
  console.log('Three days, a retake and more practice played against a fake LMS, all of it on one day with no LMS, and the keyboard alone: no problems. Day 1 mixed pile: ' + r.asked + ' questions; largest save ' + r.big + ' characters.');
})().catch((e) => { console.log(problems.join('\n')); console.error(e.message.slice(0, 1200)); process.exit(1); });
