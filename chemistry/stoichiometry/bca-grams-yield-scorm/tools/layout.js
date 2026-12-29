/* tools/layout.js: checks the page fits a school Chromebook. Optional: needs
 * Playwright.
 *
 *   node tools/layout.js                      # the usual window sizes
 *   node tools/layout.js 1366x520,900x600     # just these
 *   SHOTS=dir node tools/layout.js            # also screenshot each checked view
 *
 * What a student works with must be on screen together without zooming. For a
 * problem from grams (the lesson's and the graded ones with the longest
 * formulas): the question, the lines or the table, the blanks and Check, at
 * every stage, with the feedback after a miss, and when it is finished with
 * its bar. The page scrolls there by itself; nothing is scrolled here first.
 * No step may scroll sideways, and nothing may stick out of its cell or panel.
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
    /* the graded problems with the longest formulas and questions, and one of each kind */
    [1, 2, 3, 4].forEach((seed) => {
      const l = Gen.set(seed).map((p, i) => ({ i: i + 1, n: p.sp.length * 100 + p.sp.join('').length + Gram.prompt(p).length, k: p.ask, gas: p.o.inL != null }));
      const pick = [l.slice().sort((x, y) => y.n - x.n)[0]].concat(seed === 1 ? [l.find((x) => x.k === 'left'), l.find((x) => x.k === 'product'), l.find((x) => x.gas)] : []);
      pick.forEach((x) => v.push({ id: 'set', kind: 'work', q: '&seed=' + seed + '&problem=' + x.i, name: 'set-' + seed + '-' + x.i }));
    });
    return v;
  });
  await p0.close();

  const reports = await Promise.all(sizes.map(async ([w, hgt]) => {
    const page = await b.newPage({ viewport: { width: w, height: hgt } });
    page.setDefaultTimeout(8000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const out = [], together = w >= 1280;
    page.on('pageerror', (e) => out.push('page error: ' + e.message));
    /* top: scroll this element to the top first; null: look where the page has put itself */
    async function look(v, what, sels, top) {
      const r = await page.evaluate(([list, topSel]) => {
        const res = { side: document.documentElement.scrollWidth - window.innerWidth, out: '' };
        document.querySelectorAll('.stage td, .stage th, .stage .tile, .stage .choice, .stage .panel, .stage .da').forEach((e) => { if (!res.out && e.offsetParent && e.scrollWidth > e.clientWidth + 2) res.out = (e.className || e.tagName) + ' "' + e.textContent.slice(0, 30) + '" by ' + (e.scrollWidth - e.clientWidth); });
        if (!list) return res;
        if (topSel) {
          const t = document.querySelector(topSel);
          if (!t) { res.missing = topSel; return res; }
          window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 4);
        }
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
    /* the table row on screen: right, or wrong on purpose */
    const fillRow = (wrong) => page.evaluate((x) => {
      const c = App.ctl(), t = c.table ? c.table() : c, P = t.P, s = t.work.s;
      document.querySelectorAll('.bca-work input.cell').forEach((e) => {
        const i = P.sp.findIndex((f) => e.getAttribute('aria-label').endsWith(', ' + Chem.pretty(f)));
        e.value = x ? (s === 'C' ? (i < 2 ? '-' : '+') : '') + '77.7' : P.t[s][i].replace('−', '-');
        e.dispatchEvent(new Event('input', { bubbles: true }));
      });
      if (s === 'R') document.querySelector('.lim[data-lim="' + (x ? 'both' : P.lim) + '"]').click();
      document.querySelector('.bca-check').click();
    }, wrong);
    /* the lines of a stage: right, or wrong on purpose */
    const fillLines = (wrong) => page.evaluate((x) => {
      const all = document.querySelectorAll('.stage-box .da[data-f]'), P = App.ctl() ? App.ctl().P : null;
      const put = (e, v) => { if (!e) return; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); };
      if (all.length) {
        all.forEach((d, i) => { put(d.querySelector('.mm'), x ? '7.7' : d.getAttribute('data-u') === 'L' ? '22.4' : Mass.text(d.getAttribute('data-f'))); put(d.querySelector('.out'), x ? '777' : (all.length > 1 ? Gram.lineG(P, i) : Gram.lineM(P, 'A', P.want)).to); });
      } else { put(document.querySelector('.y-p'), x ? '777' : P.act); put(document.querySelector('.y-q'), x ? '7.7' : P.gt); put(document.querySelector('.y-z'), x ? '77' : P.pt); }
      document.querySelector('.work-check').click();
    }, wrong);
    const stage = () => page.evaluate(() => { const w = App.ctl().work; return w.r ? 'end' : w.s === 'T' ? w.tb.s : w.s; });
    for (const v of views) {
      await page.goto(URL + '?step=' + v.id + v.q);
      if (v.kind === 'bca') {
        const T = ['table.bca', '.pic-host', '.bca-check'];
        await look(v, 'start', T, '.bca-work');
        for (let k = 0; k < 3; k++) { await fillRow(true); await look(v, 'miss' + k, T.concat(['.bca-left .fb']), '.bca-work'); await fillRow(false); }
      } else if (v.kind === 'work') {
        const Q = '.gwork > .given-line';
        for (let k = 0, s; (s = await stage()) !== 'end' && k < 8; k++) {
          if ('RCA'.includes(s)) {
            const T = [Q, 'table.bca', '.bca-check'];
            await look(v, s, T, Q);
            await fillRow(true); await look(v, 'miss-' + s, T.concat(['.bca-left .fb']), Q); await fillRow(false);
          } else {
            if (s === 'M') { await look(v, 'pick', [Q, 'table.bca', '.pick-first'], k ? null : Q); await page.evaluate(() => { const P = App.ctl().P; document.querySelector('.pick[data-k="A' + P.want + '"]').click(); }); }
            const T = [Q, '.stage-box input.cell', '.work-check'].concat(s === 'G' ? [] : ['table.bca']);
            await look(v, s, T, k ? null : Q);
            await fillLines(true); await look(v, 'miss-' + s, T.slice(1).concat(['.stage-box .fb']), null); await fillLines(false);
          }
        }
        await look(v, 'end', [Q, 'table.bca', '.stage-box .fig', '.work-next', '.stage-box .fb'], null);
      } else if (v.kind === 'convert') {
        await look(v, 'start', ['.conv .da', '.conv .molar', '.conv-check'], '.conv');
        const C = await page.evaluate(() => Gen.LESSON.convert.map((l) => [Gram.per(l), l.to]));
        for (let k = 0; k < 2; k++) { await page.fill('.conv .mm', C[k][0]); await page.fill('.conv .out', C[k][1]); await page.click('.conv-check'); }
        await look(v, 'liters', ['.conv .gas', '.conv .da', '.conv-check'], '.conv .panel:last-child');
      } else if (v.kind === 'predict') {
        await page.click('.guess'); await page.locator('.runs').nth(1).click();
        await look(v, 'end', ['.fig', '.stage .pbox', '.runs', '.stage .fb.show'], '.stage .grid2');
      } else if (v.kind === 'worked') {
        for (let k = 0; k < 3; k++) { await look(v, 'step' + (k + 1), ['.worked .given-line', '.bca-pics', '.worked-next'], '.worked'); await page.click('.worked-next'); }
        await look(v, 'step4', ['table.bca', '.bca-pics', '.given-math'], '.worked');
      } else if (v.kind === 'check') {
        await look(v, 'question', ['.fig', '.quiz .choice', '.submit-answer'], '.stage .panel');
      } else if (v.kind === 'yields') {
        await look(v, 'first', ['.gwork > .given-line', 'table.bca', '.y-line', '.stage-box .fig', '.work-check'], '.gwork > .given-line');
        for (const [s, x] of [['.y-p', '13.6'], ['.y-q', '17.0'], ['.y-z', '80.0']]) await page.fill(s, x);
        await page.click('.work-check'); await look(v, 'first-end', ['table.bca', '.stage-box .fig', '.work-next'], null);
      } else if (v.kind === 'causes') {
        await look(v, 'card', ['.card', '.sort .tile', '.fig'], '.stage .grid2');
      } else if (v.kind === 'mistakes') {
        for (let k = 0; k < 3; k++) {
          await look(v, 'find' + (k + 1), ['table.bca', '.sol-line', '.linepick .tile'], '.stage .panel');
          const m = await page.evaluate((j) => Gen.LESSON.mistakes[j], k);
          await page.click('.linepick [data-line="' + m.line + '"]');
          await look(v, 'why' + (k + 1), ['table.bca', '.sol-line', '.quiz .choice', '.submit-answer'], '.stage .panel');
          await page.evaluate((t) => { Array.from(document.querySelectorAll('.quiz .choice')).find((x) => x.textContent === t).click(); document.querySelector('.submit-answer').click(); }, m.c[0]);
          await look(v, 'fix' + (k + 1), ['.gwork > .given-line', '.stage-box'], '.gwork > .given-line');
          if (k < 2) {
            const a = await page.evaluate((j) => { const P = Gram.make(Gen.LESSON.mistakes[j]); return { g: P.g.map((x, i) => [Mass.text(P.sp[i]), P.t.B[i]]), m: [Mass.text(P.sp[P.want]), P.gt], w: P.want, f: Gen.LESSON.mistakes[j].fix }; }, k);
            if (a.f === 'M') await page.click('.pick[data-k="A' + a.w + '"]');
            const rows = a.f === 'G' ? a.g : [a.m];
            for (let i = 0; i < rows.length; i++) { await page.locator('.da .mm').nth(i).fill(rows[i][0]); await page.locator('.da .out').nth(i).fill(rows[i][1]); }
            await page.click('.work-check'); await look(v, 'fixed' + (k + 1), ['table.bca', '.work-next', '.stage-box .fb'], null); await page.click('.work-next');
          }
        }
      } else await look(v, 'start', null);
    }
    await page.close();
    return [w + 'x' + hgt, out];
  }));
  await b.close();
  reports.forEach(([size, out]) => { bad += out.length; console.log(size + ': ' + (out.length ? out.length + ' problem(s)\n  ' + out.slice(0, 16).join('\n  ') : 'fits')); });
  console.log(bad ? bad + ' PROBLEM(S)' : 'Layout passed: ' + checked + ' views.');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('Layout test stopped: ' + e.message); process.exit(1); });
