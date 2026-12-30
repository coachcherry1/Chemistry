/* tools/layout.js: checks the page fits a school Chromebook. Optional: needs
 * Playwright.
 *
 *   node tools/layout.js                      # the usual window sizes
 *   node tools/layout.js 1366x520,900x600     # just these
 *   SHOTS=dir node tools/layout.js            # also screenshot each checked view
 *
 * With the page at its top, not scrolled: the question, the chain, the cards,
 * the answer box, the line after a miss and the mole map must be on screen
 * together, for every reaction of the pool, as problem 1 (with the map) and, if
 * it can come last, as problem 4 (which has none). No step may scroll sideways, and
 * nothing may stick out of its box.
 *
 * 1366x650 is a Chromebook's browser tab; 1366x520 and 1280x560 allow for the
 * LMS's own header around the frame. Narrow windows are checked for sideways
 * scrolling and for text that sticks out only.
 */
const path = require('path');
const fs = require('fs');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) {
  try { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
  catch (e2) { console.error('Playwright is not installed; skipping.'); process.exit(0); }
}
const { Gen } = require('./load.js').load();
const URL = 'file://' + path.join(__dirname, '..', 'src', 'index.html');
const sizes = (process.argv[2] || '1366x650,1366x520,1280x560,1100x600,900x600,390x740,1920x950').split(',').map((s) => s.split('x').map(Number));
const shots = process.env.SHOTS;

(async () => {
  const b = await chromium.launch();
  let bad = 0, checked = 0;
  const reports = await Promise.all(sizes.map(async ([w, hgt]) => {
    const page = await b.newPage({ viewport: { width: w, height: hgt } });
    page.setDefaultTimeout(8000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const out = [], together = w >= 1280;
    page.on('pageerror', (e) => out.push('page error: ' + e.message));
    async function look(name, sels) {
      const r = await page.evaluate((list) => {
        const res = { side: document.documentElement.scrollWidth - window.innerWidth, out: '' };
        window.scrollTo(0, 0);
        document.querySelectorAll('.stage .panel, .stage .cell, .stage .chip, .stage .choice, .stage .pbox, .stage .bigcard, .screen-box, .stage .fb').forEach((e) => {
          if (res.out || !e.offsetParent) return;
          if (e.scrollWidth > e.clientWidth + 2) res.out = (e.className || e.tagName) + ' "' + e.textContent.slice(0, 40) + '"';
          const p = e.getBoundingClientRect();
          e.querySelectorAll('*').forEach((k) => { if (k.closest('.eq')) return; const q = k.getBoundingClientRect(); if (!res.out && q.width && (q.right > p.right + 2 || q.left < p.left - 2)) res.out = (k.getAttribute('class') || k.tagName) + ' out of ' + e.className; });
        });
        if (!list) return res;
        let worst = 0;
        for (const sel of list) {
          const els = Array.from(document.querySelectorAll(sel)).filter((e) => e.getClientRects().length);
          if (!els.length) { res.missing = sel; return res; }
          els.forEach((e) => { const k = e.getBoundingClientRect(); if (k.bottom > worst) { worst = k.bottom; res.name = sel; } });
        }
        res.over = Math.round(worst - window.innerHeight);
        return res;
      }, together ? sels : null);
      checked++;
      if (r.side > 0) out.push(name + ': scrolls sideways by ' + r.side + ' px');
      if (r.out) out.push(name + ': sticks out: ' + r.out);
      if (r.missing) out.push(name + ': ' + r.missing + ' not found');
      else if (r.over > 0) out.push(name + ': ' + r.name + ' is ' + r.over + ' px below the window');
      if (shots) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, w + 'x' + hgt + '-' + name + '.png') }); }
    }
    const open = (q) => page.goto(URL + q);
    /* places these cards, types the ratio and the answer, and checks, in the page itself */
    const work = (tiles, n, a) => page.evaluate(([T, N, A]) => {
      document.querySelectorAll('.rm').forEach(() => document.querySelector('.rm').click());
      T.forEach((t) => { document.querySelector('.chip[data-card="' + t[0] + '"]').click(); if (t[1]) { const f = document.querySelectorAll('.fl'); f[f.length - 1].click(); } });
      N.forEach((v, i) => { const x = document.querySelector('.blank[data-n="' + i + '"]'); if (x) { x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); } });
      const x = document.querySelector('input.ans'); x.value = A; x.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('.check').click();
    }, [tiles, n, a]);
    const ALL = ['.equation', '.prompt', '.chain', '.tray', '.check', '.molemap'];
    await page.goto(URL); await look('intro', ['.screen-box .primary']);
    await open('?step=road'); await look('road', ['.pics', '.choice']); await page.click('.choice[data-k="1"]'); await look('road-miss', ['.pics', '.choice', '.fb']); await page.click('.choice[data-k="0"]'); await look('ratio', ['.pics', '.rule', '.choice']); await page.click('.choice[data-k="1"]'); await look('ratio-miss', ['.pics', '.rule', '.choice', '.ask .fb']); await page.click('.choice[data-k="0"]'); await look('ratio-done', ['.pics', '.rule', '.choice', '.ask .fb']);
    await open('?step=watch');
    for (let k = 0; k < 3; k++) { await look('watch' + k, ['.chain', '.choice', '.molemap']); await page.click('.choice[data-k="2"]'); await look('watch' + k + '-miss', ['.chain', '.choice', '.ask .fb', '.molemap']); await page.click('.choice[data-k="0"]'); }
    await look('watch-done', ['.chain', '.fb', '.molemap']);
    await open('?step=fix'); await page.click('.pick[data-i="0"]'); await look('fix-miss', ['.chain', '.fb', '.molemap']); await page.click('.pick[data-i="1"]'); await look('fix', ALL.concat('.lead-line')); await page.click('.check'); await look('fix-back', ALL.concat('.fb')); await page.click('.check'); await page.click('.check'); await look('fix-offer', ALL.concat('.fb', '.show-me')); await page.click('.show-me'); await look('fix-shown', ['.answer-view', '.hide', '.molemap']);
    await page.click('.hide'); await work([['s0', 1], ['r', 1], ['m1', 0]], ['1', '2'], '17'); await look('fix-done', ['.chain', '.fb', '.molemap']);
    await open('?step=results&seed=4'); await look('results', ['.big-score', '.retake']);
    for (const [p, last] of Gen.POOL.map((p) => [p, false]).concat(Gen.POOL.filter((p) => p.k !== 'M').map((p) => [p, true]))) {
      const P = Gen.problem(p, 0), at = '?step=set&problem=' + (last ? 4 : 1) + '&show=' + p.id, id = p.id + (last ? '-last' : ''), SEE = last ? ALL.filter((s) => s !== '.molemap') : ALL;
      await open(at); await look(id, SEE); if (await page.locator('.molemap').count() !== (last ? 0 : 1)) out.push(id + ': the mole map belongs in every problem but the last');
      /* every card in the chain, the widest it gets, and what is said about it */
      await work(P.tray.map((c) => [c, 0]), P.right, ''); await look(id + '-all', SEE.concat('.fb'));
      /* two misses, so the longer line: a wrong ratio, then a wrong answer */
      await work(P.path, [P.c[1], P.c[0]], '3.33'); await look(id + '-ratio', SEE.concat('.fb')); await work(P.path, P.right, '777'); await look(id + '-miss', SEE.concat('.fb'));
      await open(at); await work(P.path, P.right, P.v.toFixed(4)); await look(id + '-done', ['.chain', '.fb', '.go-next'].concat(last ? [] : '.molemap'));
    }
    await page.close();
    return { w, hgt, out };
  }));
  reports.forEach((r) => { bad += r.out.length; console.log(r.w + 'x' + r.hgt + ': ' + (r.out.length ? r.out.length + ' problem(s)\n   ' + r.out.slice(0, 14).join('\n   ') : 'fits')); });
  await b.close();
  console.log(checked + ' views checked, ' + bad + ' problem(s).');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e.message.slice(0, 1200)); process.exit(1); });
