/* tools/layout.js: checks the page fits a school Chromebook. Optional: needs
 * Playwright.
 *
 *   node tools/layout.js                      # the usual window sizes
 *   node tools/layout.js 1366x520,900x600     # just these
 *   SHOTS=dir node tools/layout.js            # also screenshot each checked view
 *
 * What a student works with must be on screen together without zooming,
 * after scrolling the work to the top of the window: on every equation (the
 * lesson's, the chain's and graded ones of every kind), the equation, the
 * tally, Check, the periodic table and the decay picture (the chain's chart
 * instead), then the message after a wrong Check and the count question after
 * a right one; each review card with its boxes, Check and the atom; each
 * identity card with its nucleus, its box, Check and the table; each watch
 * step with the picture, Play and the prediction; each Alpha or beta? card
 * with both pictures and the two choices; each question with its picture,
 * its choices and Submit answer. No step may scroll sideways.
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
  /* graded equations: one of each kind, and one with a count, over a few seeds */
  const seen = {};
  for (const seed of [1, 2, 3]) {
    const list = await page0.evaluate((s) => Gen.set(s).map((p, i) => ({ i: i + 1, kind: p.unknown + p.mode, follow: !!p.follow })), seed);
    list.forEach((p) => {
      const k = p.kind + (p.follow ? 'f' : '');
      if (seen[k]) return;
      seen[k] = 1;
      views.push({ id: 'set', kind: 'eq', follow: p.follow, q: '&seed=' + seed + '&problem=' + p.i, name: 'set-' + seed + '-' + p.i + '-' + k });
    });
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
    const EQ = ['.builder .eqwrap', '.builder .tally', '.builder .b-check', '.builder .ptable'];
    async function equation(v, picture, followUp) {
      await fits(v, 'start', EQ.concat([picture]), '.builder');
      /* a wrong Check brings its message: it must fit too */
      const wnt = await page.evaluate(() => { const b = document.querySelector('.builder'); const x = Builder.parts(b.__prob).want; return { A: x.A, Z: x.Z, S: x.sym }; });
      const editable = async (sel) => !(await page.$eval(sel, (e) => e.readOnly));
      if (await editable('.builder .in-a')) await page.fill('.builder .in-a', String(wnt.A + 2));
      if (await editable('.builder .in-z')) await page.fill('.builder .in-z', String(wnt.Z));
      if (await editable('.builder .in-s')) await page.fill('.builder .in-s', wnt.S);
      if (!(await editable('.builder .in-a'))) await page.fill('.builder .in-z', String(wnt.Z + 1));
      await page.click('.builder .b-check');
      await fits(v, 'message', ['.builder .eqwrap', '.builder .tally', '.builder .b-check', '.builder .fb.show', '.builder .ptable'], '.builder');
      if (followUp) {
        await page.fill('.builder .in-a', String(wnt.A)); await page.fill('.builder .in-z', String(wnt.Z)); await page.fill('.builder .in-s', wnt.S);
        await page.click('.builder .b-check');
        await fits(v, 'count', ['.builder .eqwrap', '.builder .in-f', '.builder .f-check'], '.builder');
      }
    }
    for (const v of views) {
      await page.goto('file://' + dir + '/src/index.html?step=' + v.id + v.q);
      await page.waitForTimeout(40);
      const side = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      checked++;
      if (side > 1) { bad++; out.push(v.name + ': scrolls sideways by ' + side + ' px'); }
      if (!together) continue;
      if (v.kind === 'review') {
        await page.click('.card-next');
        await fits(v, 'card', ['.review .review-sym', '.review .count-fields', '.rv-check', '.review .rules'], '.cardbar');
        await page.fill('.in-c >> nth=1', '33'); await page.fill('.in-c >> nth=2', '27'); await page.click('.rv-check');
        await fits(v, 'atom', ['.review .count-fields', '.review .fb.show', '.review-pic svg'], '.cardbar');
      } else if (v.kind === 'identity') {
        await page.click('.card-next');
        await fits(v, 'card', ['.id-grid .still-svg', '.id-grid .nbox', '.id-check', '.ptable'], '.cardbar');
      } else if (/^watch/.test(v.kind)) {
        await fits(v, 'prediction', ['.scene-svg', '.nuc-play', '.side-col .prompt', '.side-col .tile'], '.watch');
        await page.locator('.side-col .tile').first().click();
        await page.click('.nuc-play');
        await fits(v, 'played', ['.scene-svg', '.nuc-play', '.side-col .fb.show'], '.watch');
      } else if (/^build/.test(v.kind) || v.kind === 'backwards') {
        if (await page.isVisible('.builder .nuc-play') && /^build/.test(v.kind)) {
          await fits(v, 'worked', EQ.slice(0, 2).concat(['.builder .bscene svg', '.builder .nuc-play', '.builder .fb.show']), '.card-tag');
          await page.click('.builder .nuc-play');
          await page.click('.card-next');
        }
        await equation(v, '.builder .bscene svg', false);
      } else if (v.kind === 'chain') {
        await equation(v, '.chart-svg', false);
      } else if (v.kind === 'which') {
        await fits(v, 'card', ['.which .eqline', '.which .big-tile', '.which .still-svg'], '.cardbar');
        await page.locator('.which .big-tile').first().click();
        await fits(v, 'answered', ['.which .big-tile', '.which .fb.show', '.which .still-svg'], '.cardbar');
      } else if (/^quiz/.test(v.kind)) {
        for (let k = 0; k < 4; k++) {
          await fits(v, 'question-' + (k + 1), ['.quiz .prompt', '.quiz .choice', '.quiz .submit-answer', '.quiz .q-pic'], '.quiz');
          const right = await page.evaluate(([w, k]) => App.questions(w)[k].right, [v.kind === 'quizA' ? 'A' : 'F', k]);
          await page.locator('.quiz .choice').nth((right + 1) % 4).click();
          await page.click('.quiz .submit-answer');
          await fits(v, 'wrong-' + (k + 1), ['.quiz .choice', '.quiz .fb.show', '.quiz .submit-answer', '.quiz .q-pic'], '.quiz');
          await page.locator('.quiz .choice').nth(right).click();
          await page.click('.quiz .submit-answer');
          if (k < 3) await page.click('.quiz .quiz-next');
        }
      } else if (v.kind === 'eq') {
        await equation(v, '.builder .bscene svg', v.follow);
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
