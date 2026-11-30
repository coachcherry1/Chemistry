/* tools/layout.js: checks the page fits a school Chromebook. Optional: needs
 * Playwright.
 *
 *   node tools/layout.js                      # the usual window sizes
 *   node tools/layout.js 1366x520,900x600     # just these
 *   SHOTS=dir node tools/layout.js            # also screenshot each checked view
 *
 * What a student works with must be on screen together without zooming,
 * after scrolling the work to the top of the window: on every problem (the
 * lesson's of each kind and graded ones of every kind over a few seeds), the
 * prompt, the arrows with six arrows drawn, the answer boxes, Check and the
 * graph, then the message after a wrong Check; the atoms part with its boxes
 * and Check; the decay equation with its tally, Check and the periodic table;
 * the watch step's dots, graph, button and prediction; each guided graph step
 * with the graph; the draw table with its graph; each checkpoint question with
 * its picture, its choices and Submit answer; each find-the-mistake card. No
 * step may scroll sideways.
 *
 * 1366x650 is a Chromebook's browser tab; 1366x520 and 1280x560 allow for the
 * LMS's own header around the frame. Narrow windows are checked for sideways
 * scrolling only.
 */
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) {
  try { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
  catch (e2) { console.error('Playwright is not installed; skipping.'); process.exit(0); }
}
const dir = path.join(__dirname, '..');
const sizes = (process.argv[2] || '1366x650,1366x520,1280x560,1100x600,900x600,1536x750,1920x950')
  .split(',').map((s) => s.split('x').map(Number));
const shots = process.env.SHOTS;

(async () => {
  const b = await chromium.launch();
  let bad = 0, checked = 0;
  const page0 = await b.newPage();
  await page0.goto('file://' + dir + '/src/index.html?step=1');
  const steps = await page0.evaluate(() => App.STEPS.map((s) => ({ id: s.id, kind: s.kind })));
  const views = steps.filter((s) => s.kind !== 'set' && s.kind !== 'results').map((s) => ({ id: s.id, kind: s.kind, q: '&seed=1', name: s.id }));
  const seen = {};
  for (const seed of [1, 2, 3, 4]) {
    const list = await page0.evaluate((s) => Gen.set(s).map((p, i) => ({ i: i + 1, kind: p.kind + (p.pct ? 'pct' : '') + (p.sub || '') })), seed);
    list.forEach((p) => { if (!seen[p.kind]) { seen[p.kind] = 1; views.push({ id: 'set', kind: 'problem', q: '&seed=' + seed + '&problem=' + p.i, name: 'set-' + seed + '-' + p.i + '-' + p.kind }); } });
  }
  await page0.close();

  for (const [w, hgt] of sizes) {
    const page = await b.newPage({ viewport: { width: w, height: hgt } });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const errs = []; page.on('pageerror', (e) => errs.push(e.message));
    const out = [];
    const together = w >= 1280;
    async function fits(v, what, sels, top) {
      const r = await page.evaluate(([list, topSel]) => {
        const t = document.querySelector(topSel);
        if (!t) return { missing: topSel };
        window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 4);
        let worst = 0, name = '';
        for (const sel of list) {
          const els = Array.from(document.querySelectorAll(sel)).filter((e) => e.offsetParent !== null || e.tagName === 'svg');
          if (!els.length) return { missing: sel };
          els.forEach((e) => {
            const bb = e.getBoundingClientRect();
            if (bb.bottom > worst) { worst = bb.bottom; name = sel; }
            if (bb.top < -1) { worst = 1e6; name = sel + ' (above the window)'; }
            if (bb.right > window.innerWidth + 1) { worst = 1e6; name = sel + ' (off the right edge)'; }
          });
        }
        return { over: Math.round(worst - window.innerHeight), name };
      }, [sels, top]);
      checked++;
      if (r.missing) { bad++; out.push(v.name + ' ' + what + ': ' + r.missing + ' not found'); }
      else if (r.over > 0) { bad++; out.push(v.name + ' ' + what + ': ' + r.name + ' is ' + r.over + ' px below the window'); }
      if (shots && together) { require('fs').mkdirSync(shots, { recursive: true }); await page.screenshot({ path: path.join(shots, w + 'x' + hgt + '-' + v.name + '-' + what + '.png') }); }
    }
    const PROB = ['.calc .calc-prompt', '.calc .answers .ans-in', '.calc .c-check', '.calc .calc-graph svg'];
    async function problem(v) {
      let kind = await page.evaluate(() => document.querySelector('.calc').__prob.kind);
      if (kind === 'fromAtoms') {
        /* atoms to grams first: the setup, its boxes and Check together; then the arrows problem inside */
        await fits(v, 'atoms-to-grams', ['.calc .calc-prompt', '.calc .da', '.calc .f-check'], '.calc');
        const f = await page.evaluate(() => { const p = document.querySelector('.calc').__prob; return { A: Nuc.get(p.key).A, g: HL.sig(p.g, 3) }; });
        await page.fill('.calc .in-mm', String(f.A)); await page.fill('.calc .in-g0', f.g); await page.click('.calc .f-check');
        kind = await page.evaluate(() => { const a = document.querySelectorAll('.calc'); return a[a.length - 1].__prob.kind; });
        const INNER = ['.calc.inner .answers .ans-in', '.calc.inner .c-check', '.calc.inner .calc-graph svg', '.calc.inner .arrows'];
        await fits(v, 'arrows', INNER, '.calc-rest');
        return;
      }
      if (kind !== 'graph') {
        /* the longest row of arrows a problem needs */
        const pre = await page.locator('.calc .abox').count();
        for (let k = pre - 1; k < 6; k++) if (await page.isEnabled('.calc .add-arrow')) await page.click('.calc .add-arrow');
        await fits(v, 'arrows', PROB.concat(['.calc .arrows']), '.calc');
      } else await fits(v, 'graph', PROB, '.calc');
      await page.fill('.calc .in-a', '1');
      if (kind !== 'graph') await page.fill('.calc .in-n', '1');
      await page.click('.calc .c-check');
      await fits(v, 'message', PROB.concat(['.calc .answers .fb.show']), '.calc');
      if (kind === 'daughter') {
        const ans = await page.evaluate(() => { const p = document.querySelector('.calc').__prob; return { n: p.n, a: Gen.want(p).text }; });
        await page.fill('.calc .in-n', String(ans.n)); await page.fill('.calc .in-a', ans.a); await page.click('.calc .c-check');
        await fits(v, 'daughter', ['.calc .part .da', '.calc .d2-check'], '.calc .part');
      }
      if (kind === 'atoms') {
        const ans = await page.evaluate(() => { const p = document.querySelector('.calc').__prob; return { n: p.n, a: Gen.want(p).text }; });
        await page.fill('.calc .in-n', String(ans.n)); await page.fill('.calc .in-a', ans.a); await page.click('.calc .c-check');
        await fits(v, 'atoms', ['.calc .da', '.calc .b2-check'], '.calc .part');
        await page.click('.calc .b2-check');
        await fits(v, 'atoms-message', ['.calc .da', '.calc .part .fb.show'], '.calc .part');
      }
    }
    for (const v of views) {
      await page.goto('file://' + dir + '/src/index.html?step=' + v.id + v.q);
      await page.waitForTimeout(40);
      const side = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      checked++;
      if (side > 1) { bad++; out.push(v.name + ': scrolls sideways by ' + side + ' px'); }
      if (!together) continue;
      if (v.kind === 'decay') {
        await fits(v, 'equation', ['.builder .eqwrap', '.builder .tally', '.builder .b-check', '.builder .ptable', '.builder .bscene svg'], '.card-tag');
      } else if (v.kind === 'watch') {
        await fits(v, 'start', ['.dots-svg', '.watch .graph-svg', '.pass-btn', '.side-col .tile'], '.watch');
        await page.locator('.side-col .tile').first().click();
        for (let k = 0; k < 5; k++) await page.click('.pass-btn');
        await fits(v, 'done', ['.dots-svg', '.watch .graph-svg', '.pass-btn', '.chain-box', '.side-col .fb.show'], '.watch');
      } else if (v.kind === 'graphs') {
        const g = await page.evaluate(() => { const p = Gen.LESSON.graphs[0]; return { m0: +p.m0, h: p.h.v }; });
        await fits(v, 'guided-1', ['.guided .g-in', '.guided .g-check', '.calc-graph svg'], '.cardbar');
        await page.fill('.g-in >> nth=0', String(g.m0)); await page.click('.g-check >> nth=0');
        await page.fill('.g-in >> nth=1', String(g.m0 / 2)); await page.click('.g-check >> nth=1');
        await page.fill('.g-in >> nth=2', String(Math.round(g.h))); await page.click('.g-check >> nth=2');
        await fits(v, 'guided-4', ['.guided .gstep:last-child .g-in', '.guided .gstep:last-child .g-check', '.calc-graph svg'], '.guided .gstep:nth-child(3)');
        await page.fill('.g-in >> nth=3', String(Math.round(g.h))); await page.click('.g-check >> nth=3');
        await page.click('.card-next');
        await problem({ name: v.name + '-pct' });
      } else if (v.kind === 'draw') {
        await fits(v, 'table', ['.draw-table', '.draw-check', '.calc-graph svg'], '.calc-grid');
        await page.click('.draw-check');
        await fits(v, 'message', ['.draw-table', '.draw-check', '.calc-grid .fb.show'], '.calc-grid');
        /* the second card: the table, the graph with both curves, then the question */
        const d = await page.evaluate(() => { const p = Gen.LESSON.draw; return { n: p.n, m0: +p.m0, h: p.h.v }; });
        for (let i = 1; i <= d.n; i++) { await page.fill('.d-t >> nth=' + i, String(+(i * d.h).toFixed(4))); await page.fill('.d-m >> nth=' + i, String(d.m0 / Math.pow(2, i))); }
        await page.click('.draw-check');
        await page.click('.card-next');
        await fits(v, 'second', ['.draw-table', '.draw-check', '.calc-graph svg'], '.calc-grid');
        const e = await page.evaluate(() => { const p = Gen.LESSON.draw2; return { n: p.n, m0: +p.m0, h: p.h.v }; });
        for (let i = 1; i <= e.n; i++) { await page.fill('.d-t >> nth=' + i, String(+(i * e.h).toFixed(4))); await page.fill('.d-m >> nth=' + i, String(e.m0 / Math.pow(2, i))); }
        await page.click('.draw-check');
        await fits(v, 'compare', ['.compare .tile', '.calc-graph svg'], '.compare');
      } else if (v.kind === 'quizA') {
        for (let k = 0; k < 4; k++) {
          await fits(v, 'question-' + (k + 1), ['.quiz .prompt', '.quiz .choice', '.quiz .submit-answer', '.quiz .q-pic'], '.quiz');
          const right = await page.evaluate((k) => App.questions()[k].right, k);
          await page.locator('.quiz .choice').nth((right + 1) % 4).click();
          await page.click('.quiz .submit-answer');
          await fits(v, 'wrong-' + (k + 1), ['.quiz .choice', '.quiz .fb.show', '.quiz .submit-answer', '.quiz .q-pic'], '.quiz');
          await page.locator('.quiz .choice').nth(right).click();
          await page.click('.quiz .submit-answer');
          if (k < 3) await page.click('.quiz .quiz-next');
        }
      } else if (v.kind === 'mistake') {
        await fits(v, 'card', ['.mistake-lines', '.calc-graph'], '.cardbar');
        await page.locator('.mistake-lines .line-choice').nth(1).click();
        await fits(v, 'reasons', ['.mistake-lines', '.calc-grid .tiles .tile', '.calc-grid .fb.show'], '.cardbar');
      } else if (v.kind === 'problem') {
        await problem(v);
      } else {
        /* a run of problems: the worked one, then the faded one */
        await fits(v, 'worked', PROB.concat(['.calc .arrows']), '.calc');
        const p = await page.evaluate(() => { const p = document.querySelector('.calc').__prob; return { n: p.n, a: Gen.want(p).text }; });
        await page.fill('.calc .in-n', String(p.n)); await page.fill('.calc .in-a', p.a); await page.click('.calc .c-check');
        if (v.kind === 'atoms') {
          await fits(v, 'atoms', ['.calc .da', '.calc .b2-check'], '.calc .part');
          continue;
        }
        await page.click('.card-next');
        await problem(v);
      }
    }
    if (errs.length) { bad++; out.push('page errors: ' + errs.join('; ')); }
    console.log(w + 'x' + hgt + ': ' + (out.length ? out.length + ' problem(s)\n  ' + out.join('\n  ') : 'ok'));
    await page.close();
  }
  await b.close();
  console.log(bad ? bad + ' of ' + checked + ' layout checks FAILED' : 'All ' + checked + ' layout checks passed.');
  process.exit(bad ? 1 : 0);
})();
