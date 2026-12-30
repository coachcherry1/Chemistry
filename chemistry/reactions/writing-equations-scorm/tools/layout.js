/* tools/layout.js: checks the page fits a school Chromebook. Optional: needs
 * Playwright.
 *
 *   node tools/layout.js                      # the usual window sizes
 *   node tools/layout.js 1366x520,900x600     # just these
 *   SHOTS=dir node tools/layout.js            # also screenshot each checked view
 *
 * With the page at its top, not scrolled: the sentence, the boxes, the line
 * after a miss, the buttons and the picture must be on screen together, for
 * every sentence of the pool, with the ion list or the periodic table open
 * too. No step may scroll sideways, and nothing may stick out of its box.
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
const { Say } = require('./load.js').load();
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
        document.querySelectorAll('.stage .panel, .stage .col, .stage .el, .stage .choice, .stage .pbox, .screen-box, .stage .fb').forEach((e) => {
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
    /* fills both sides and checks, in the page itself */
    const write = (l, r) => page.evaluate(([L, R]) => {
      [L, R].forEach((list, n) => {
        const col = document.querySelectorAll('.col')[n];
        list.forEach((f, i) => { if (!col.querySelectorAll('input.ans')[i]) col.querySelector('.more').click(); const x = col.querySelectorAll('input.ans')[i]; x.value = f; x.dispatchEvent(new Event('input', { bubbles: true })); });
      });
      document.querySelector('.check').click();
    }, [l, r]);
    await page.goto(URL); await look('intro', ['.screen-box .primary']);
    await open('?step=elements'); await look('elements', ['.el', '.check']);
    for (const [k, v] of ['H', 'Cu2', 'Br2', 'N2', 'Na'].entries()) await page.locator('.els input').nth(k).fill(v);
    await page.click('.check'); await look('elements-miss', ['.el', '.fb', '.check']); await page.click('.ref-table'); await look('elements-table', ['.el', '.ref']);
    await page.locator('.els input').nth(0).fill('H2'); await page.locator('.els input').nth(1).fill('Cu'); await page.click('.check'); await look('contrast', ['.units', '.choice']);
    await page.click('.choice[data-k="1"]'); await look('contrast-miss', ['.units', '.choice', '.ask .fb']); await page.click('.choice[data-k="0"]'); await look('contrast-done', ['.units', '.choice', '.ask .fb']);
    await open('?step=watch');
    for (let k = 0; k < 6; k++) { await look('watch' + k, ['.eqline', '.pics', '.choice']); await page.click('.choice[data-k="1"]'); await look('watch' + k + '-miss', ['.eqline', '.pics', '.choice', '.ask .fb']); await page.click('.choice[data-k="0"]'); }
    await look('watch-done', ['.pics', '.fb']);
    await open('?step=finish'); await look('finish', ['.col', '.check', '.pics']); await page.fill('input.ans', 'AlI'); await page.click('.check'); await page.click('.check'); await look('finish-miss', ['.fb', '.check', '.pics']); await page.click('.check'); await page.click('.show-me'); await look('finish-shown', ['.eqline', '.hide']); await page.click('.hide');
    await page.fill('input.ans', 'AlI3'); await page.click('.check'); await look('finish-numbers', ['input.num', '.fb', '.check', '.pics']); await page.click('.check'); await page.click('.check'); await look('finish-numbers-miss', ['input.num', '.fb', '.check', '.pics']);
    for (const [i, v] of ['2', '3', '2'].entries()) await page.locator('input.num').nth(i).fill(v); await page.click('.check'); await look('finish-done', ['.eqline', '.said-good', '.pics']);
    await open('?step=read'); await look('read', ['.sort']); for (const [f, s] of [['C4H10', 'reacts'], ['CO2', 'forms'], ['H2O', 'forms']]) await page.click(`[data-id=butane] [data-f="${f}"] [data-side=${s}]`);
    await look('read-else', ['.sort', '.choice']); await page.click('[data-id=hbr] [data-f=HBr] [data-side=reacts]'); await look('read-miss', ['.sort', '.fb', '.choice']); await page.click('.choice[data-k="0"]'); for (const [f, s] of [['HBr', 'forms'], ['H2', 'reacts'], ['Br2', 'reacts']]) await page.click(`[data-id=hbr] [data-f="${f}"] [data-side=${s}]`); await look('read-done', ['.eqline.small']);
    await open('?step=mistake'); await page.click('[data-i="0"]'); await look('mistake', ['.picks', '.pics', '.fb']); await page.click('[data-i="1"]'); await look('mistake-fix', ['.col', '.check', '.pics']); await page.click('.check'); await look('mistake-miss', ['.col', '.fb', '.check']);
    await open('?step=results&seed=4'); await look('results', ['.big-score', '.retake']);
    for (const s of Say.POOL) {
      const rev = s.back ? '&back' : '', eq = '?step=set&equation=4&show=' + s.id + rev;
      await open(eq); await look(s.id, ['.say', '.col', '.check']);
      /* a wrong answer with the longest boxes, then again for the longer line */
      const wrong = [s.l.map((f) => (/\d/.test(f) ? f.replace(/[()]/g, '') : f + '2')), s.r.map((f) => f.replace(/[()]/g, '').replace(/\d$/, '') + '4')];
      await write(...wrong); await write(...wrong); await look(s.id + '-miss', ['.say', '.col', '.fb', '.check']);
      await page.click('.ref-ions'); await look(s.id + '-ions', ['.say', '.fb', '.check', '.ref']); await page.click('.ref-ions');
      await write(s.l, s.r); await look(s.id + '-numbers', ['.say', 'input.num', '.fb', '.check']);
      await page.locator('input.num').first().fill('9'); await page.click('.check'); await page.locator('input.num').first().fill('9'); await page.click('.check'); await look(s.id + '-numbers-miss', ['input.num', '.fb', '.check']);
      await open(eq + '&done'); await look(s.id + '-done', ['.say', '.eqline', '.go-next', '.pics']);
    }
    await page.close();
    return { w, hgt, out };
  }));
  reports.forEach((r) => { bad += r.out.length; console.log(r.w + 'x' + r.hgt + ': ' + (r.out.length ? r.out.length + ' problem(s)\n   ' + r.out.slice(0, 14).join('\n   ') : 'fits')); });
  await b.close();
  console.log(checked + ' views checked, ' + bad + ' problem(s).');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e.message.slice(0, 1200)); process.exit(1); });
