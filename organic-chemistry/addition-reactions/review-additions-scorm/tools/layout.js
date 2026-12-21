/* tools/layout.js: checks every step fits a school Chromebook. Needs Playwright.
 *
 *   node tools/layout.js                      # the usual window sizes
 *   node tools/layout.js 1366x520,900x600     # just these
 *   SHOTS=dir node tools/layout.js            # also screenshot each checked view
 *
 * Every step is opened at each window size and taken to where the student
 * works (predictions made). Then whatever a student works with must be on
 * screen at once, after scrolling the first of it to the top of the window:
 *   - a mechanism and its Check button; after Show me, the drawing, the
 *     picture of the right arrows and Check; once played, the step, its
 *     slider and the energy diagram it moves;
 *   - a 3D model, its slider and its face buttons;
 *   - the race and its button; the flask and its slider;
 *   - a sentence, its word tiles and its Check button;
 *   - the builder's drawing, its questions and its Check button;
 *   - a checkpoint question, its choices and Submit answer;
 *   - module 1: the addition and its slider, a name with its tiles, Check
 *     and drawing, the temperature slider with its bars and box, an
 *     alkene to name with its questions, a picture with its names.
 * No step may scroll sideways, and nothing drawn may stick out of its card or panel. 1366x650 is a Chromebook's browser tab;
 * 1366x520 and 1280x560 allow for the LMS's own header around the frame.
 */
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) {
  try { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
  catch (e2) { console.error('Playwright is not installed; skipping.'); process.exit(0); }
}
const dir = path.join(__dirname, '..');
const sizes = (process.argv[2] || '1366x650,1366x520,1280x560,1100x600,1536x750,1920x950').split(',').map((s) => s.split('x').map(Number));
const shots = process.env.SHOTS;

function groups() {
  const vis = (n) => n && n.getBoundingClientRect().height > 0;
  const first = (sel) => [...document.querySelectorAll(sel)].filter(vis)[0];
  const out = [];
  const tool = first('.arrow-tool');
  if (tool) out.push({ name: 'mechanism and Check', els: [tool.querySelector('svg'), tool.querySelector('.arrow-tools') || tool.querySelector('svg')] });
  const copy = first('.copy-arrows');
  if (tool && copy) out.push({ name: 'Show me picture, drawing and Check', els: [tool.querySelector('svg'), copy, tool.querySelector('.arrow-tools')] });
  const play = first('.player-box svg.player');
  if (play) out.push({ name: 'animation and its slider', els: [play, first('.player-box .prog-range')] });
  const c3d = first('.c3d-wrap');
  if (c3d) {
    const pnl = c3d.closest('.panel') || document;
    out.push({ name: '3D, slider and face buttons', els: [c3d, pnl.querySelector('.prog-range')].concat([...pnl.querySelectorAll('.view-row')]).filter(Boolean) });
  }
  /* module 3 */
  const pol = first('svg.polar');
  if (pol && pol.closest('.panel') && pol.closest('.panel').querySelector('.prog-range')) out.push({ name: 'Br₂ and its slider', els: [pol, pol.closest('.panel').querySelector('.prog-range')] });
  const three = first('.three-cards .card');
  if (three) out.push({ name: 'bridge, reagents and products', els: [three.querySelector('svg'), three.querySelector('.choice-row'), three.querySelector('.q-choices')] });
  /* module 4 */
  for (const cls of ['together', 'metal']) {
    const v = [...document.querySelectorAll('svg.' + cls)].filter((n) => vis(n) && !n.closest('.word-card') && !n.closest('.predict'))[0];
    if (v && v.closest('.panel') && v.closest('.panel').querySelector('.prog-range')) out.push({ name: 'picture and its slider (' + cls + ')', els: [v, v.closest('.panel').querySelector('.prog-range')] });
  }
  for (const sel of ['.water-cards .card', '.back-cards .card', '.sort-cards .card']) {
    const c = first(sel);
    if (c) out.push({ name: 'card picture and its choices (' + sel + ')', els: [c.querySelector('svg'), c.querySelector('.q-choices, .choice-row')].filter(Boolean) });
  }
  const cut = first('.cut-row');
  if (cut) out.push({ name: 'cut pieces and their C=O choices', els: [cut, [...cut.parentNode.querySelectorAll('.cut-type')].pop()].filter(Boolean) });
  /* module 5 */
  const kq = first('.kq');
  if (kq) {
    const li = [...kq.querySelectorAll('.kq-steps > li')].pop();
    out.push({ name: 'reaction and the open question', els: [kq.querySelector('.kq-pic, .route-row'), li].filter(Boolean) });
  }
  const race = first('svg.race');
  if (race) out.push({ name: 'race and its button', els: [race, [...document.querySelectorAll('button')].filter((b) => vis(b) && /^Race/.test(b.textContent))[0]].filter(Boolean) });
  const eq = first('svg.eqbox');
  if (eq && eq.closest('.panel') && !eq.closest('.word-card')) out.push({ name: 'flask and its slider', els: [eq, eq.closest('.panel').querySelector('input[type=range]')] });
  const say = first('.saybox');
  if (say && say.querySelector('button.primary')) out.push({ name: 'sentence, tiles and Check', els: [say.querySelector('.say-sentence'), say.querySelector('button.primary')] });
  const b = first('.builder');
  if (b) out.push({ name: 'builder drawing, questions and Check', els: [b.querySelector('.b-pic'), b.querySelector('.b-steps'), b.querySelector('.b-check') || b.querySelector('.b-steps')] });
  /* module 1 */
  const add = first('svg.addanim');
  if (add) out.push({ name: 'addition and its slider', els: [add, add.closest('.panel').querySelector('.prog-range')] });
  const word = first('.word-split');
  if (word) {
    const panel = word.closest('.panel'), right = panel.nextElementSibling;
    out.push({ name: 'name, tiles, Check and the drawing', els: [word, panel.querySelector('.slot-row'), panel.querySelector('.btnrow'), right && right.querySelector('svg')].filter(Boolean) });
  }
  const temp = first('.temp-viz');
  if (temp) out.push({ name: 'temperature slider, bars and box', els: [temp.querySelector('.temp-row'), temp.querySelector('svg.gbars'), temp.querySelector('svg.tempbox')] });
  const nm = first('.namer');
  if (nm) out.push({ name: 'alkene to name and its questions', els: [nm.querySelector('.b-pic svg'), nm.querySelector('.b-steps')] });
  const pics = first('.choice-row');
  if (pics && pics.closest('.panel') && pics.closest('.panel').querySelector('.fig-rxn')) out.push({ name: 'picture and its names', els: [pics.closest('.panel').querySelector('.fig-rxn'), pics] });
  const q = first('.quiz');
  if (q && q.querySelector('.q-choices')) out.push({ name: 'question, choices and Submit', els: [q.querySelector('.q-text'), q.querySelector('.q-choices'), q.querySelector('.submit-answer') || q.querySelector('.q-choices')] });
  return out;
}

(async () => {
  const br = await chromium.launch();
  const page0 = await br.newPage();
  await page0.goto('file://' + dir + '/src/index.html?step=1');
  const steps = await page0.evaluate(() => App.STEPS.map((s) => ({ id: s.id, kind: s.kind })));
  await page0.close();
  let bad = 0;
  for (const [w, hgt] of sizes) {
    const page = await br.newPage({ viewport: { width: w, height: hgt } });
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
      await page.waitForTimeout(150);
      /* pass 0: as opened; 1: after Show me (three misses); 2: arrows right, played */
      for (let pass = 0; pass < 3; pass++) {
        if (pass === 1 && await page.$('.b-show-step')) {
          /* a worked builder: every step shown (the tallest it gets) */
          while (await page.$('.b-show-step')) await page.click('.b-show-step');
          await page.waitForTimeout(100);
        } else if (pass === 1) {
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
          const res = { side: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, fit: [], spill: [] };
          /* nothing drawn may stick out of its card or panel (a row that cannot wrap spills both ways) */
          document.querySelectorAll('.word-card, .panel').forEach((box) => {
            const r = box.getBoundingClientRect();
            if (!r.width) return;
            for (const e of box.querySelectorAll('svg, figure, img, canvas, button, .plus, .eq-plus')) {
              const q = e.getBoundingClientRect();
              if (q.width && (q.right > r.right + 2 || q.left < r.left - 2)) {
                res.spill.push((box.getAttribute('data-word') || box.querySelector('h3, .word-term') && (box.querySelector('h3, .word-term').textContent || '').slice(0, 30)) + ' (' + e.tagName.toLowerCase() + ' by ' + Math.round(Math.max(q.right - r.right, r.left - q.left)) + 'px)');
                break;
              }
            }
          });
          const gs = (0, eval)('(' + src + ')')();
          gs.forEach((g) => {
            const els = g.els.filter(Boolean);
            const top = Math.min(...els.map((e) => e.getBoundingClientRect().top + scrollY));
            window.scrollTo(0, Math.max(0, top - 6));
            const rs = els.map((e) => e.getBoundingClientRect());
            const ok = rs.every((x) => x.top >= -1 && x.bottom <= innerHeight + 1);
            res.fit.push({ name: g.name, y: scrollY, ok, rs: rs.map((x) => Math.round(x.top) + '-' + Math.round(x.bottom)).join(' '),
              span: Math.round(Math.max(...rs.map((x) => x.bottom)) - Math.min(...rs.map((x) => x.top))) });
          });
          window.scrollTo(0, 0);
          return res;
        }, groups.toString());
        const probs = [];
        if (r.side) probs.push('scrolls sideways');
        r.spill.forEach((x) => probs.push('spills out of ' + x));
        r.fit.forEach((f) => { if (!f.ok) probs.push(`${f.name} needs ${f.span}px, window ${hgt} (${f.rs})`); });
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
  await br.close();
  console.log(bad ? bad + ' problem(s).' : 'Layout passed.');
  process.exit(bad ? 1 : 0);
})();
