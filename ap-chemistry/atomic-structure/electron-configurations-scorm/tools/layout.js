/* tools/layout.js: checks the page fits a school Chromebook. Optional: needs Playwright.
 *
 *   node tools/layout.js    node tools/layout.js 1366x520    SHOTS=dir
 *
 * On every lesson card and every type of question, the question, its answer
 * box, the button, the orbital diagram and the periodic table must be on screen
 * together at 1366x650, 1366x520 and 1280x560 once the work is at the top of the
 * window, before an answer, with a wrong answer's message, and with the longest
 * right answer. No step may scroll sideways at any size.
 */
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) {
  try { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); } catch (e2) { console.error('Playwright is not installed; skipping.'); process.exit(0); }
}
const URL = 'file://' + path.join(__dirname, '..', 'src', 'index.html');
const sizes = (process.argv[2] || '1366x650,1366x520,1280x560,1100x600,900x600,390x800,1536x750,1920x950').split(',').map((s) => s.split('x').map(Number));
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  const size = async ([w, hh]) => {
    const page = await b.newPage({ viewport: { width: w, height: hh } });
    page.setDefaultTimeout(5000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const out = []; page.on('pageerror', (e) => out.push(e.message));
    const check = async (name, sels) => {
      n++;
      const r = await page.evaluate(([list, both]) => {
        const res = [];
        if (document.documentElement.scrollWidth > innerWidth + 1) res.push('scrolls sideways ' + (document.documentElement.scrollWidth - innerWidth));
        if (!both) return res;
        const t = document.querySelector('.stage .ask, .stage .two, .stage .cloudgrid, .stage .card-body'); window.scrollTo(0, t.getBoundingClientRect().top + scrollY - 4);
        list.forEach((s) => document.querySelectorAll('.stage ' + s).forEach((e) => { const q = e.getBoundingClientRect(); if (!q.width) return; if (q.bottom > innerHeight + 1 || q.top < -1) res.push(s + ' ends at ' + Math.round(q.bottom)); }));
        document.querySelectorAll('.stage .panel *').forEach((e) => { const p = e.closest('.panel').getBoundingClientRect(), q = e.getBoundingClientRect(); if (q.width && q.right > p.right + 1) res.push((e.className.baseVal || e.className || e.tagName) + ' sticks out of its panel'); });
        return res;
      }, [sels, w >= 1280]);
      if (r.length) { bad++; out.push(name + ': ' + [...new Set(r)].join('; ')); }
      if (process.env.SHOTS) { require('fs').mkdirSync(process.env.SHOTS, { recursive: true }); await page.screenshot({ path: path.join(process.env.SHOTS, w + 'x' + hh + '-' + name + '.png') }); }
    };
    const ALL = ['.prompt', '.control', '.btnrow button', '.fb.show', '.diagram', '.pt-grid', '.worklist', '.choices', 'canvas'];
    /* lesson: every card, opened as finished cards are */
    for (const id of ['clouds', 'words', 'read', 'ions']) {
      await page.goto(URL + '?step=' + id);
      const cards = await page.locator('.cardbar .pnum').count();
      for (let k = 0; k < cards; k++) {
        await page.goto(URL + '?step=' + id);
        await page.evaluate(([i, kk]) => { const s = App.state(); s.d[i] = { k: kk, c: [] }; document.querySelectorAll('.tab')[s.step].click(); }, [id, k]);
        while (await page.locator('.show-next:visible').count()) await page.click('.show-next');
        await check(id + '-' + (k + 1), ALL);
        if (id === 'clouds') {
          if (k === 0) await page.locator('.choice').first().click();
          if (k === 1) for (const i of [0, 1, 2]) await page.evaluate((j) => document.querySelector('[data-part="orb:2p:' + j + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })), i);
          if (k === 2) await page.click('[data-s="1s"]');
          await check(id + '-' + (k + 1) + '-shown', ALL);
        }
        if (await page.locator('.cfg').count()) { await page.fill('.cfg', '1s2 2s2 2p6 3s2 3p6 4s2 4d10 4p3'); await page.click('.check'); await check(id + '-' + (k + 1) + '-wrong', ALL); }
        if (id === 'ions' && k === 1) { await page.click('.choice:text-is("3d")'); await check('ions-2-reveal', ALL); }
      }
    }
    for (const seed of [2, 5]) for (let q = 1; q <= 10; q++) {
      await page.goto(URL + '?step=set&seed=' + seed + '&question=' + q);
      const x = await page.evaluate((k) => { const y = App.questions()[k]; return { kind: y.kind, type: y.type, want: y.want, ok: y.choices && y.choices.findIndex((c) => c.ok), full: y.sp && EC.text(EC.counts(y.sp)), noble: Ask.answerText(y) }; }, q - 1);
      const nm = seed + '-' + x.type;
      await check(nm, ALL);
      const part = (p) => page.evaluate((s) => document.querySelector('[data-part="' + s + '"]').dispatchEvent(new MouseEvent('click', { bubbles: true })), p);
      if (x.kind === 'write') { for (let k = 0; k < 3; k++) { await page.fill('.cfg', x.full.replace(/2s² ?/, '')); await page.click('.check'); } await check(nm + '-wrong', ALL); await page.fill('.cfg', x.type === 'noble' ? x.noble : x.full); await page.click('.check'); }
      else if (x.kind === 'number') { await page.fill('.num', String(x.want + 1)); await page.click('.check'); await check(nm + '-wrong', ALL); await page.fill('.num', String(x.want)); await page.click('.check'); }
      else if (x.kind === 'choice') { await page.locator('.choice').nth((x.ok + 1) % 4).click(); await page.click('.submit-answer'); await check(nm + '-wrong', ALL); await page.locator('.choice').nth(x.ok).click(); await page.click('.submit-answer'); }
      else if (x.kind === 'table') { await page.click('[data-z="' + (x.want + 1) + '"]'); await page.click('.submit-answer'); await check(nm + '-wrong', ALL); await page.click('[data-z="' + x.want + '"]'); await page.click('.submit-answer'); }
      else { await part('sub:1s'); await page.click('.submit-answer'); await check(nm + '-wrong', ALL); await part(x.want.t === 'shell' ? 'shell:' + x.want.n : x.want.t === 'sub' ? 'sub:' + x.want.s : 'orb:' + x.want.s + ':0'); await page.click('.submit-answer'); }
      await check(nm + '-right', ALL);
    }
    for (const s of ['results', 'practice']) { await page.goto(URL + '?step=' + s); const r = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); n++; if (r > 1) { bad++; out.push(s + ' scrolls sideways ' + r); } }
    console.log(w + 'x' + hh + ': ' + (out.length ? '\n  ' + out.join('\n  ') : 'ok'));
    await page.close();
  };
  /* the sizes run side by side, four at a time */
  const queue = sizes.slice();
  await Promise.all([1, 2, 3, 4].map(async () => { while (queue.length) await size(queue.shift()); }));
  await b.close();
  console.log(bad ? bad + ' of ' + n + ' FAILED' : 'All ' + n + ' layout checks passed.');
  process.exit(bad ? 1 : 0);
})();
