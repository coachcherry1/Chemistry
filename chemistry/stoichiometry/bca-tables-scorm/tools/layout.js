/* tools/layout.js: checks the page fits a school Chromebook. Optional: needs
 * Playwright.
 *
 *   node tools/layout.js                      # the usual window sizes
 *   node tools/layout.js 1366x520,900x600     # just these
 *   SHOTS=dir node tools/layout.js            # also screenshot each checked view
 *
 * What a student works with must be on screen together without zooming. On
 * every table (the lesson's, the tables with a mistake, and the graded ones
 * with the most columns and the longest formulas): after scrolling it to the
 * top of the window, the whole table, both boxes of particles and Check must
 * be on screen, before a Check, with the feedback after a miss, and when the
 * table is finished. In the questions, the picture, the question, every choice
 * and Submit answer must be. No step may scroll sideways, and nothing may
 * stick out of its cell or panel.
 *
 * 1366x650 is a Chromebook's browser tab; 1366x520 and 1280x560 allow for the
 * LMS's own header around the frame. Narrow windows are checked for sideways
 * scrolling only.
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
  const p0 = await b.newPage();
  await p0.goto(URL + '?step=1');
  const views = await p0.evaluate(() => {
    const v = App.STEPS.filter((s) => s.kind !== 'set').map((s) => ({ id: s.id, kind: s.kind, q: '&seed=1', name: s.id }));
    /* the graded tables with the longest formulas, and one of each kind */
    [1, 2, 3].forEach((seed) => {
      const l = Gen.set(seed).map((p, i) => ({ i: i + 1, n: p.sp.length * 100 + p.sp.join('').length, k: p.kind }));
      const pick = [l.slice().sort((x, y) => y.n - x.n)[0], l[0], l.find((x) => x.k === 'both')];
      pick.forEach((x) => v.push({ id: 'set', kind: 'bca', q: '&seed=' + seed + '&table=' + x.i, name: 'set-' + seed + '-' + x.i }));
    });
    [2, 3, 7].forEach((seed) => { for (let q = 0; q < Gen.QUIZ; q++) v.push({ id: 'quiz', kind: 'quiz', q: '&seed=' + seed, name: 'quiz-' + seed + '-' + (q + 1), at: q }); });
    return v;
  });
  await p0.close();

  const reports = await Promise.all(sizes.map(async ([w, hgt]) => {
    const page = await b.newPage({ viewport: { width: w, height: hgt } });
    page.setDefaultTimeout(8000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const out = [], together = w >= 1280;
    page.on('pageerror', (e) => out.push('page error: ' + e.message));
    async function look(v, what, sels, top) {
      const r = await page.evaluate(([list, topSel]) => {
        const res = { side: document.documentElement.scrollWidth - window.innerWidth, out: '' };
        document.querySelectorAll('.stage td, .stage th, .stage .tile, .stage .choice, .stage .panel').forEach((e) => { if (!res.out && e.offsetParent && e.scrollWidth > e.clientWidth + 2) res.out = (e.className || e.tagName) + ' "' + e.textContent.slice(0, 30) + '" by ' + (e.scrollWidth - e.clientWidth); });
        if (!list) return res;
        const t = document.querySelector(topSel);
        if (!t) { res.missing = topSel; return res; }
        window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 4);
        let worst = 0;
        for (const sel of list) {
          const els = Array.from(document.querySelectorAll(sel)).filter((e) => e.offsetParent !== null);
          if (!els.length) { res.missing = sel; return res; }
          els.forEach((e) => { const k = e.getBoundingClientRect(); if (k.bottom > worst) { worst = k.bottom; res.name = sel; } if (k.top < -1) { worst = 1e6; res.name = sel + ' (above the window)'; } });
        }
        res.over = Math.round(worst - window.innerHeight);
        return res;
      }, [together ? sels : null, top]);
      checked++;
      if (r.side > 0) out.push(v.name + ' ' + what + ': scrolls sideways by ' + r.side + ' px');
      if (r.out) out.push(v.name + ' ' + what + ': sticks out: ' + r.out);
      if (r.missing) out.push(v.name + ' ' + what + ': ' + r.missing + ' not found');
      else if (r.over > 0) out.push(v.name + ' ' + what + ': ' + r.name + ' is ' + r.over + ' px below the window');
      if (shots) { fs.mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, w + 'x' + hgt + '-' + v.name + '-' + what + '.png') }); }
    }
    /* fill the row on screen: right, or wrong on purpose */
    const fill = (wrong) => page.evaluate((x) => {
      const c = App.ctl(), P = c.P, s = c.work.s;
      document.querySelectorAll('.bca-work input.cell').forEach((e) => {
        const i = P.sp.findIndex((f) => e.getAttribute('aria-label').endsWith(', ' + Chem.pretty(f)));
        e.value = x ? (s === 'C' ? (i < 2 ? '-' : '+') : '') + '77.7' : P.t[s][i].replace('−', '-');
        e.dispatchEvent(new Event('input', { bubbles: true }));
      });
      if (s === 'R') document.querySelector('.lim[data-lim="' + (x ? 'both' : P.lim) + '"]').click();
      document.querySelector('.bca-check').click();
      return c.work.r;
    }, wrong);
    const T = ['table.bca', '.pic-host', '.bca-check'];
    for (const v of views) {
      await page.goto(URL + '?step=' + v.id + v.q);
      if (v.kind === 'bca') {
        await look(v, 'start', T, '.bca-work');
        for (let k = 0; k < 4; k++) {
          const s = await page.evaluate(() => App.ctl().work.s);
          await fill(true); await look(v, 'miss-' + s, T.concat(['.bca-left .fb']), '.bca-work');
          if (await fill(false)) break;
        }
        await look(v, 'done', ['table.bca', '.pic-host', '.bca-next', '.bca-left .fb'], '.bca-work');
      } else if (v.kind === 'quiz' || v.kind === 'warm') {
        for (let k = 0; k < (v.at || 0); k++) {
          await page.evaluate((j) => { const c = document.querySelectorAll('.quiz .choice'); c[App.questions()[j].right].click(); document.querySelector('.submit-answer').click(); document.querySelector('.quiz-next').click(); }, k);
        }
        await look(v, 'question', ['.quiz .bca-pics, .quiz .warm-fig', '.quiz .prompt', '.quiz .choice', '.submit-answer'], '.quiz .panel');
      } else if (v.kind === 'react') {
        await page.click('.guess'); await page.click('.react-once'); await page.click('.react-once');
        await look(v, 'end', ['.stage .pbox', '.runlog', '.react-q .tile'], '.stage .grid2');
      } else if (v.kind === 'worked') {
        for (let k = 0; k < 4; k++) { await look(v, 'step' + (k + 1), ['table.bca', '.bca-pics', '.worked-next', '.todo'], '.worked'); await page.click('.worked-next'); }
        await look(v, 'step5', ['table.bca', '.bca-pics', '.todo'], '.worked');
      } else if (v.kind === 'twins') {
        await look(v, 'start', ['.twins .bca-pics', '.twins .tile'], '.twins');
        await page.locator('.twins .panel').nth(0).locator('.tile').nth(0).click(); await page.locator('.twins .panel').nth(1).locator('.tile').nth(1).click();
        await look(v, 'question', ['.twins .bca-pics', '.quiz .choice', '.submit-answer'], '.twins');
      } else if (v.kind === 'mistakes') {
        for (let k = 0; k < 3; k++) {
          await look(v, 'find' + (k + 1), ['table.bca', '.rowpick .tile'], '.stage .panel');
          await page.click('.rowpick [data-row="' + await page.evaluate((j) => Gen.LESSON.mistakes[j].row, k) + '"]');
          await look(v, 'why' + (k + 1), ['table.bca', '.quiz .choice', '.submit-answer'], '.stage .panel');
          await page.evaluate((j) => { const c = Array.from(document.querySelectorAll('.quiz .choice')).find((x) => x.textContent === Gen.LESSON.mistakes[j].c[0]); c.click(); document.querySelector('.submit-answer').click(); }, k);
          await look(v, 'fix' + (k + 1), T, '.bca-work');
          if (k < 2) await page.evaluate((j) => {
            const M = Gen.LESSON.mistakes[j], P = Bca.make(M);
            document.querySelectorAll('.bca-work input.cell').forEach((e, i) => { e.value = P.t[M.row][i].replace('−', '-'); e.dispatchEvent(new Event('input', { bubbles: true })); });
            if (M.row === 'R') document.querySelector('.lim[data-lim="' + P.lim + '"]').click();
            document.querySelector('.bca-check').click(); document.querySelector('.bca-next').click();
          }, k);
        }
      } else await look(v, 'start', null);
    }
    await page.close();
    return [w + 'x' + hgt, out];
  }));
  await b.close();
  reports.forEach(([size, out]) => { bad += out.length; console.log(size + ': ' + (out.length ? out.length + ' problem(s)\n  ' + out.slice(0, 14).join('\n  ') : 'fits')); });
  console.log(bad ? bad + ' PROBLEM(S)' : 'Layout passed: ' + checked + ' views.');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('Layout test stopped: ' + e.message); process.exit(1); });
