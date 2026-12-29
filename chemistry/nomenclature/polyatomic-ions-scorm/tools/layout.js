/* tools/layout.js: checks the page fits a school Chromebook. Optional: needs
 * Playwright.
 *
 *   node tools/layout.js                      # the usual window sizes
 *   node tools/layout.js 1366x520,900x600     # just these
 *   SHOTS=dir node tools/layout.js            # also screenshot each checked view
 *
 * With the page at its top, not scrolled: the question, its box, the charges
 * and Check must be on screen, and so must the slip after a miss, the card
 * after two and the line after a right answer. Every ion is opened both ways.
 * On the study screens all the cards and what comes next must be. No step may
 * scroll sideways, and nothing may stick out of its card or panel.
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
        document.querySelectorAll('.stage .panel, .stage .card, .stage .tile, .stage .choice, .screen-box, .stage .fb').forEach((e) => {
          if (res.out || !e.offsetParent) return;
          if (e.scrollWidth > e.clientWidth + 2) res.out = (e.className || e.tagName) + ' "' + e.textContent.slice(0, 40) + '"';
          const p = e.getBoundingClientRect();
          e.querySelectorAll('*').forEach((k) => { const q = k.getBoundingClientRect(); if (!res.out && q.width && (q.right > p.right + 2 || q.left < p.left - 2)) res.out = (k.getAttribute('class') || k.tagName) + ' out of ' + e.className; });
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
    await page.goto(URL); await look('intro', ['.screen-box .primary']);
    await open('?step=piece'); await look('piece', ['.water', '.choice']); await page.click('.choice[data-k="1"]'); await look('piece-miss', ['.choice', '.fb']); await page.click('.choice[data-k="0"]'); await look('piece-done', ['.water', '.fb', '.word']);
    await open('?step=ates'); await look('ates', ['.card', '.choice']); await page.click('.choice[data-k="1"]'); await page.click('.choice[data-k="0"]'); await look('ates-done', ['.card', '.fb', '.stage > .btnrow button']);
    await open('?step=count'); await look('rule', ['.pair', '.pair-to button']); await page.click('.pair-to button'); await look('rule-done', ['.pair', '.word', '.btnrow button']);
    await open('?step=count&stage=5'); await look('chlorine', ['.prompt', '.tap']); await page.click('.tap[data-ion="perchlorate"]'); await look('chlorine-miss', ['.tap', '.fb']);
    await open('?step=four'); await look('four', ['.pick-fig .card', '.choice']); await page.click('.choice[data-k="1"]'); await page.click('.choice[data-k="0"]'); await look('four-done', ['.choice', '.fb']);
    for (const k of [1, 3]) { await open('?step=eight&stage=' + k); await look('eight-' + k, ['.card', '.stage > .btnrow button']); }
    await open('?step=results&seed=2'); await look('results', ['.big-score', '.retake']);
    await open('?step=more'); await look('more', ['.go-ten', '.go-sprint']);
    /* one question: every ion both ways, asked, missed, shown and right */
    const F = ['.ask-prompt', '.ans', '.ask-check'];
    for (const [step, k] of [['count', 2], ['real', 1], ['real', 2], ['real', 3], ['real', 4], ['real', 5]]) {
      await open('?step=' + step + '&stage=' + k); await look(step + k, F);
      await page.evaluate(() => { const a = document.querySelector('.ask'), i = a.querySelector('.ans'), x = Ions.byName[a.dataset.ion]; i.value = a.dataset.dir === '1' ? 'sodium' : 'SO4'; const c = a.querySelector('.charge[data-q="-1"]'); if (c) c.click(); a.querySelector('.ask-check').click(); });
      await look(step + k + '-miss', F.concat(['.ask .fb']));
      await page.evaluate(() => { const a = document.querySelector('.ask'), i = a.querySelector('.ans'), x = Ions.byName[a.dataset.ion]; i.value = a.dataset.dir === '1' ? x.n : x.f; const c = a.querySelector('.charge[data-q="' + x.q + '"]'); if (c) c.click(); a.querySelector('.ask-check').click(); });
      await look(step + k + '-right', ['.ask .fb', '.ask-next']);
    }
    await open('?step=mix&seed=6');
    for (let c = 0; c < 40; c++) {
      await page.evaluate((v) => { document.querySelector('.stage').innerHTML = ''; window.W = {}; Ask.create(document.querySelector('.stage'), { i: v >> 1, dir: v % 2, work: window.W, pic: v % 4 === 1, next: function () {} }); }, c);
      const n = await page.evaluate((v) => Ions.LIST[v >> 1].n, c) + (c % 2 ? '-name' : '-formula');
      if (c < 2 || c > 37) await look(n, F);
      await page.evaluate((v) => { const i = document.querySelector('.ans'), t = Ions.LIST[v >> 1].n; i.value = v % 2 ? (t === 'permanganate' ? 'chromate' : 'permanganate') : (t === 'permanganate' ? 'CrO4' : 'MnO4'); const q = document.querySelector('.charge[data-q="-3"]'); if (q) q.click(); document.querySelector('.ask-check').click(); }, c);
      await look(n + '-miss', F.concat(['.ask .fb']));
      await page.click('.ask-check'); await look(n + '-card', ['.card.shown', '.ask .fb', '.ask-next']);
    }
    await page.close();
    return { w, hgt, out };
  }));
  reports.forEach((r) => { bad += r.out.length; console.log(r.w + 'x' + r.hgt + ': ' + (r.out.length ? r.out.length + ' problem(s)\n   ' + r.out.slice(0, 14).join('\n   ') : 'fits')); });
  await b.close();
  console.log(checked + ' views checked, ' + bad + ' problem(s).');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e.message.slice(0, 1200)); process.exit(1); });
