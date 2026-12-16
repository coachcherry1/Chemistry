/* tools/layout.js: checks the page fits a school Chromebook. Optional:
 * needs Playwright.
 *
 *   node tools/layout.js                      # the usual window sizes
 *   node tools/layout.js 1366x520,900x600     # just these
 *   SHOTS=dir node tools/layout.js            # also screenshot each checked view
 *
 * Every step is opened at each window size and taken to where the student
 * works (predictions made). Then whatever a student works with must be on
 * screen at once, after scrolling the first of it to the top of the window:
 *   - a mechanism and its Check button; after Show me, the drawing, the picture
 *     of the right arrows and Check; once its arrows are right, the step
 *     played, its slider and the energy diagram the slider moves;
 *   - a 3D model, its slider and the energy diagram it moves;
 *   - a Newman projection, its turn buttons, the 3D model and Eliminate;
 *   - a chair drawing, its flip slider and its Newman projection;
 *   - the bins and the tray of a sort; Klein's table and its results.
 * Students should never have to zoom out or scroll while they work. No step
 * may scroll sideways.
 *
 * 1366x650 is a Chromebook's browser tab; 1366x520 and 1280x560 allow for the
 * LMS's own header around the frame.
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

function groups() {
  const vis = (n) => n && n.getBoundingClientRect().height > 0;
  const first = (sel) => [...document.querySelectorAll(sel)].filter(vis)[0];
  const out = [];
  const tool = first('.arrow-tool');
  if (tool) out.push({ name: 'mechanism and Check', els: [tool.querySelector('svg'), tool.querySelector('.arrow-tools') || tool.querySelector('svg')] });
  const copy = first('.copy-arrows');
  if (tool && copy) out.push({ name: 'Show me picture, drawing and Check', els: [tool.querySelector('svg'), copy, tool.querySelector('.arrow-tools')] });
  const play = first('.play-host svg.player');
  if (play) out.push({ name: 'animation, its slider and energy diagram', els: [play, first('.play-host .prog-range'), first('.energy')].filter(Boolean) });
  const nh = first('.newman-host');
  if (nh) {
    const turn = first('.turnbar');
    const go = [...document.querySelectorAll('button')].filter((b) => vis(b) && /^Eliminate$/.test(b.textContent))[0];
    out.push({ name: 'Newman, turns, 3D and Eliminate', els: [nh, turn, first('.c3d-wrap'), go].filter(Boolean) });
  } else if (first('.chair-host')) {
    out.push({ name: 'chair, flip slider and Newman', els: [first('.chair-host'), first('.prog-range'), first('.fig-card .newman')].filter(Boolean) });
  } else if (first('.c3d-wrap') && first('.prog-range')) {
    out.push({ name: '3D, slider and energy', els: [first('.c3d-wrap'), first('.prog-range'), first('.energy')].filter(Boolean) });
  }
  const bins = first('.bins');
  if (bins) out.push({ name: 'bins and tray', els: [bins, first('.tray')] });
  const t = first('.dtable');
  if (t) out.push({ name: 'table and results', els: [t, first('.tray')] });
  return out;
}

(async () => {
  const b = await chromium.launch();
  const page0 = await b.newPage();
  await page0.goto('file://' + dir + '/src/index.html?step=1');
  const steps = await page0.evaluate(() => App.STEPS.map((s) => ({ id: s.id, kind: s.kind })));
  await page0.close();
  let bad = 0;
  for (const [w, hgt] of sizes) {
    const page = await b.newPage({ viewport: { width: w, height: hgt } });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const errs = []; page.on('pageerror', (e) => errs.push(e.message));
    const out = [];
    for (const st of steps) {
      await page.goto('file://' + dir + '/src/index.html?step=' + st.id);
      await page.waitForTimeout(120);
      for (let n = 0; n < 3; n++) {
        const c = await page.$('.predict .choice:not([disabled])');
        if (!c) break;
        await c.click();
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(200);
      /* then the same step with its arrows right: the step, played */
      /* pass 0: as opened; 1: after Show me (three misses); 2: arrows right, played */
      for (let pass = 0; pass < 3; pass++) {
      if (pass === 1) {
        const tool = await page.$('.arrow-tool:not([hidden])');
        if (!tool) continue;
        for (let n = 0; n < 3; n++) await page.click('.arrow-tool:not([hidden]) button:text-is("Check")');
        const sm = await page.$('button:text-is("Show me"):visible');
        if (!sm) continue;
        await sm.click();
        await page.waitForTimeout(100);
      }
      if (pass === 2) {
        const played = await page.evaluate(() => {
          const t = [...document.querySelectorAll('.arrow-tool')].find((n) => !n.hidden && n.parentNode.__finish);
          if (!t) return false;
          t.parentNode.__finish();
          return true;
        });
        if (!played) break;
        await page.waitForTimeout(150);
      }
      const r = await page.evaluate((src) => {
        const res = { side: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, fit: [] };
        const gs = (0, eval)('(' + src + ')')();
        gs.forEach((g) => {
          const els = g.els.filter(Boolean);
          const top = Math.min(...els.map((e) => e.getBoundingClientRect().top + scrollY));
          window.scrollTo(0, Math.max(0, top - 6));
          const rs = els.map((e) => e.getBoundingClientRect());
          let ok = rs.every((x) => x.top >= -1 && x.bottom <= innerHeight + 1);
          /* the next-move pill (fixed in a corner) must not cover what the student works with */
          App.U.cueNow();
          const pill = document.querySelector('.cue-pill:not([hidden])');
          if (pill) {
            const pr = pill.getBoundingClientRect();
            if (rs.some((x) => x.left < pr.right && x.right > pr.left && x.top < pr.bottom && x.bottom > pr.top)) { ok = false; res.covered = (res.covered || []).concat(g.name); }
          }
          res.fit.push({ name: g.name, y: scrollY, ok, rs: rs.map((x) => Math.round(x.top) + '-' + Math.round(x.bottom)).join(' '),
            span: Math.round(Math.max(...rs.map((x) => x.bottom)) - Math.min(...rs.map((x) => x.top))) });
        });
        /* a finished step: Next (a button or the pill) is on screen wherever the student is */
        if (document.getElementById('next').classList.contains('go') || (App.U.isDone(App.STEPS[App.U.stepIndex()].id) && !document.getElementById('next').hidden)) {
          App.U.cueNow();
          const inView = (n) => { const r = n.getBoundingClientRect(); return r.bottom > 8 && r.top < innerHeight - 8; };
          if (!inView(document.getElementById('next')) && !inView(document.getElementById('nextTop')) && !document.querySelector('.cue-pill:not([hidden]) .cue-go')) res.noNext = true;
        }
        window.scrollTo(0, 0);
        return res;
      }, groups.toString());
      const probs = [];
      if (r.side) probs.push('scrolls sideways');
      r.fit.forEach((f) => { if (!f.ok) probs.push((r.covered || []).indexOf(f.name) >= 0 ? `${f.name} is covered by the next-move pill` : `${f.name} needs ${f.span}px, window ${hgt} (${f.rs})`); });
      if (r.noNext) probs.push('the step is done but no Next is on screen');
      if (probs.length) { bad++; out.push(`  ${st.id}${['', ' (Show me)', ' (played)'][pass]}: ${probs.join('; ')}`); }
      if (shots && r.fit.length) {
        require('fs').mkdirSync(shots, { recursive: true });
        for (let i = 0; i < r.fit.length; i++) {
          await page.evaluate((y) => window.scrollTo(0, y), r.fit[i].y);
          await page.screenshot({ path: path.join(shots, `${w}x${hgt}-${st.id}${['', '-showme', '-played'][pass]}-${i + 1}.png`) });
        }
      }
      }
    }
    bad += errs.length;
    console.log(`${w}x${hgt}: ${out.length ? '\n' + out.join('\n') : 'all steps fine'}${errs.length ? '\n  errors: ' + errs.join('; ') : ''}`);
    await page.close();
  }
  await b.close();
  console.log(bad ? bad + ' problem(s).' : 'Layout passed.');
  process.exit(bad ? 1 : 0);
})();
