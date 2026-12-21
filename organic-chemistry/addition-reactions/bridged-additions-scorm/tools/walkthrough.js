/* tools/walkthrough.js: plays a whole package of the addition-reactions unit
 * as a student would, in a real browser, against a fake LMS. Needs Playwright.
 *
 *   node tools/walkthrough.js            # headless run, prints a report
 *   SHOTS=dir node tools/walkthrough.js  # also saves a screenshot per step
 *   DARK=1 ...                           # the same in dark mode
 *
 * It answers every warm-up card (a wrong choice first), makes every
 * prediction, fills every sentence (a wrong tile first), races the
 * molecules, draws every mechanism's arrows (an arrow from an atom and a
 * wrong arrow first), plays both faces in 3D, sorts every card (a wrong
 * answer first), slides the water to both ends, builds every product
 * (a wrong path first where it can), answers one core question of each
 * checkpoint wrongly on purpose (a choice, a drawing or a build), reloads
 * halfway, and checks what reached the "LMS": the score, the completion
 * status, the interaction records and the size of suspend_data. Before all
 * that it checks that a save from another release, or one the browser kept,
 * is ignored; at the end it starts a second attempt and checks the
 * gradebook keeps the best.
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
const SHOTS = process.env.SHOTS;

/* The fake LMS reads and writes sessionStorage on every call. */
const fakeLMS = () => {
  const read = () => JSON.parse(sessionStorage.getItem('lms') || '{}');
  window.API = {
    LMSInitialize: () => 'true',
    LMSFinish: () => 'true',
    LMSGetValue: (k) => {
      const data = read();
      if (k === 'cmi.interactions._count') return String(Object.keys(data).filter((x) => /^cmi\.interactions\.\d+\.id$/.test(x)).length);
      return data[k] || '';
    },
    LMSSetValue: (k, v) => { const data = read(); data[k] = v; sessionStorage.setItem('lms', JSON.stringify(data)); return 'true'; },
    LMSCommit: () => 'true',
    LMSGetLastError: () => '0'
  };
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, colorScheme: process.env.DARK ? 'dark' : 'light' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const problems = [];
  page.on('pageerror', (e) => problems.push('page error: ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 4).join(' ')));
  page.on('console', (m) => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
  await page.addInitScript(fakeLMS);
  await page.goto(URL);
  const STORE = await page.evaluate(() => CONFIG.store);
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  const expect = (cond, msg) => { if (!cond) problems.push(msg); };
  const feedback = () => page.textContent('#feedback');
  const fbClass = () => page.getAttribute('#feedback', 'class');
  const stepId = () => page.evaluate(() => App.STEPS[+document.getElementById('counter').textContent.match(/\d+/)[0] - 1].id);
  const stepKind = () => page.evaluate(() => App.STEPS[+document.getElementById('counter').textContent.match(/\d+/)[0] - 1].kind);
  let shot = 0;
  async function snap(name) {
    if (!SHOTS) return;
    fs.mkdirSync(SHOTS, { recursive: true });
    await page.waitForTimeout(120);
    await page.screenshot({ path: path.join(SHOTS, String(++shot).padStart(2, '0') + '-' + name + '.png'), fullPage: true });
  }
  let nexts = 0;
  async function next() {
    const id = await stepId();
    const ok = await page.waitForFunction(() => !document.getElementById('next').disabled, null, { timeout: 8000 }).then(() => true, () => false);
    if (!ok) {
      console.error('Stopped: Next is still disabled on ' + id + '. Feedback: ' + (await feedback()));
      if (problems.length) console.error(problems.join('\n'));
      await snap('stuck-' + id);
      await browser.close();
      process.exit(1);
    }
    await snap(id);
    await page.click(++nexts % 2 ? '#nextTop' : '#next');
    const [bottom, top] = [await page.isDisabled('#next'), await page.isDisabled('#nextTop')];
    expect(bottom === top, 'top and bottom Next disagree on ' + (await stepId()));
  }
  async function good(what) { const c = await fbClass(); expect(c.includes('good'), what + ': ' + (await feedback())); }
  async function bad(what) { const c = await fbClass(); expect(c.includes('bad'), what + ' was accepted: ' + (await feedback())); }
  const setRange = (sel, v) => page.$eval(sel, (el, x) => { el.value = x; el.dispatchEvent(new Event('input')); }, String(v));
  const saved = () => page.evaluate(() => JSON.parse(JSON.parse(sessionStorage.getItem('lms'))['cmi.suspend_data']));
  const TOOL = '.arrow-tool:not([hidden])';

  /* ------------------------------------------------------- pieces */

  async function predictions(wrongFirst) {
    for (let n = 0; n < 4; n++) {
      const open = await page.$$('.predict .choice:not([disabled])');
      if (!open.length) break;
      const ans = await page.evaluate(() => {
        const box = [...document.querySelectorAll('.predict')].find((p) => p.querySelector('.choice:not([disabled])'));
        const q = box.querySelector('.q-text').textContent;
        const P = Object.values(App.PREDICT).find((x) => x.q === q);
        return P ? P.answer : 0;
      });
      const pick = wrongFirst ? (ans === 0 ? 1 : 0) : ans;
      await page.click(`.predict .choice:not([disabled])[data-choice="${pick}"] >> nth=0`);
      await page.waitForTimeout(60);
    }
  }

  async function sayBacks() {
    for (let guard = 0; guard < 4; guard++) {
      const box = await page.$('.saybox:has(button.primary)');
      if (!box) return;
      const blanks = await box.$$eval('.say-row', (rows) => rows.length);
      /* a wrong tile in blank 1 first */
      for (let k = 0; k < blanks; k++) {
        const want = k === 0 ? 1 : 0;
        await page.click(`.saybox:has(button.primary) .say-row >> nth=${k} >> button[data-i="${want}"]`);
      }
      await page.click('.saybox:has(button.primary) button.primary');
      await bad('a wrong word in a sentence');
      await page.click('.saybox:has(button.primary) .say-row >> nth=0 >> button[data-i="0"]');
      await page.click('.saybox:has(button.primary) button.primary');
      await good('the right sentence');
      await page.waitForTimeout(60);
    }
  }

  /* draw the arrows of the tool on screen: an atom tail and a wrong arrow first */
  async function arrows(wrongFirst) {
    const want = await page.evaluate((s) => {
      const t = document.querySelector(s);
      if (!t || !t.__scene) return null;
      return { arrows: t.__scene.arrows.map((a) => ({ from: a.from[0], to: a.to[0] })),
               given: [...t.querySelectorAll('.arw.given')].length };
    }, TOOL);
    expect(want, 'no arrow scene on ' + (await stepId()));
    if (!want) return;
    const click = (k) => page.click(`${TOOL} [data-key="${k}"] >> nth=0`, { force: true });
    if (wrongFirst) {
      const atom = await page.$eval(`${TOOL} .tgt.atom`, (n) => n.getAttribute('data-key'));
      await click(atom);
      await bad('an arrow from an atom');
      await click(want.arrows[want.arrows.length - 1].from);
      const other = await page.evaluate((w) => {
        const keys = [...document.querySelectorAll('.arrow-tool:not([hidden]) .tgt.atom')].map((n) => n.getAttribute('data-key'));
        return keys.find((k) => !w.some((a) => a.to === k));
      }, want.arrows);
      await click(other);
      await page.click(`${TOOL} button:text-is("Check")`);
      await bad('a wrong arrow');
      await page.click(`${TOOL} button:text-is("Clear")`);
    }
    const drawn = await page.evaluate((s) => document.querySelectorAll(s + ' .arw-g').length, TOOL);
    for (const a of want.arrows.slice(drawn)) { await click(a.from); await click(a.to); }
    await page.click(`${TOOL} button:text-is("Check")`);
    await good('right arrows');
  }

  async function arrowsAll() {
    for (let guard = 0; guard < 12; guard++) {
      if (await page.$(TOOL)) {
        await arrows(guard === 0);
        expect(await page.isVisible('.play-host:not([hidden]) svg.player'), 'no animation after the arrows on ' + (await stepId()));
      }
      const btn = await page.$('button:not([disabled]):text-matches("^On to step|^Next problem|^Your turn")');
      if (btn) { await btn.click(); await page.waitForTimeout(80); continue; }
      if (!(await page.$(TOOL))) break;
    }
  }

  /* the builder: the model's answer, through the buttons */
  async function build(wrongFirst, graded) {
    const ans = await page.evaluate(() => {
      const n = [...document.querySelectorAll('.builder')].pop();
      const a = Builder.answerFor(n.__api.m, n.__api.key);
      return { a, locked: !!n.querySelector('.b-check[disabled]'), st: n.__api.st, other: Add.alkene(n.__api.m), path: n.__api.an.path };
    });
    if (ans.locked) return;
    const B = '.builder >> nth=-1';
    const chip = (t) => page.click(`${B} >> .chip:text-is("${t}")`);
    const PATHS = { cation: 'Through a carbocation', radical: 'With peroxides: no carbocation', bridge: 'Through a bridge', onestep: 'In one step' };
    if (wrongFirst && !graded && ans.st.path == null) {
      await chip(ans.a.path === 'cation' ? PATHS.radical : PATHS.cation);
      await bad('the wrong path');
    }
    if (ans.st.path == null || ans.st.path !== ans.a.path) await chip(PATHS[ans.a.path]);
    const st = await page.evaluate(() => [...document.querySelectorAll('.builder')].pop().__api.st);
    if (st.pick == null && ans.a.pick != null) {
      if (wrongFirst && !graded) {
        const wrongC = ans.a.pick === ans.other.a ? ans.other.b : ans.other.a;
        const sym = await page.evaluate(() => [...document.querySelectorAll('.builder')].pop().__api.an.regio === 'symmetric');
        if (!sym) { await page.click(`${B} >> svg .m-pick[data-drop="${wrongC}"]`); await bad('the H on the wrong carbon'); }
      }
      await page.click(`${B} >> svg .m-pick[data-drop="${ans.a.pick}"]`);
    }
    if (ans.a.path === 'cation') {
      const st2 = await page.evaluate(() => [...document.querySelectorAll('.builder')].pop().__api.st);
      if (st2.shift == null) {
        if (ans.a.shift === 'none') await chip('No: it stays');
        else {
          const letter = await page.evaluate((s) => [...document.querySelectorAll('.builder')].pop().__api.shifts().find((x) => x.from === s.from && x.kind === s.kind).letter, ans.a.shift);
          /* the letter is a badge inside the button: find it by its label */
          await page.click(`${B} >> .chip[aria-label="${(ans.a.shift.kind === 'H' ? 'Hydride' : 'Methyl') + ' shift from ' + letter}"]`);
        }
      }
    }
    if (ans.a.mark) await page.click(`${B} >> .seg[data-g="mark"] .mini:text-is("${ans.a.mark === 'w' ? 'wedge' : 'dash'}")`);
    if (ans.a.mark2) await page.click(`${B} >> .seg[data-g="mark2"] .mini:text-is("${ans.a.mark2 === 'w' ? 'wedge' : 'dash'}")`);
    if (ans.a.enan) await page.click(`${B} >> .mini:text-is("+ enantiomer")`);
    await page.click(`${B} >> .b-check`);
  }

  async function buildLoop(kind) {
    {
      const n = await page.evaluate((k) => App.STEPS.find((x) => x.kind === k).problems.length, kind);
      for (let i = 0; i < n; i++) {
        /* worked decisions: one Show this step each, starting from the alkene */
        const w = await page.evaluate(() => { const a = [...document.querySelectorAll('.builder')].pop().__api; return { worked: a.worked(), dec: a.decisions(), st: a.st }; });
        if (w.worked && w.st.path != null) throw new Error('problem ' + (i + 1) + ': a worked problem must start from the alkene');
        let shows = 0;
        while (await page.$('.builder .b-show-step')) {
          await page.click('.builder .b-show-step'); shows++;
          if (!(await page.$$('.builder .b-why')).length) throw new Error('problem ' + (i + 1) + ': a shown step has no reason');
          if (shows > 5) throw new Error('problem ' + (i + 1) + ': too many worked steps');
        }
        if (shows !== w.worked) throw new Error('problem ' + (i + 1) + ': ' + shows + ' steps shown, ' + w.worked + ' worked');
        if (w.worked < w.dec) await build(i === 2, false);
        await good('a right product');
        const nb = await page.$('button:text-is("Next problem →")');
        if (nb) await nb.click();
      }
    }
  }

  /* --------------------------------------------- step by step */

  const handled = {};
  async function doStep(kind, id) {
    handled[kind] = (handled[kind] || 0) + 1;
    if (kind === 'warmup') {
      const n = await page.$$eval('.warm-card', (c) => c.length);
      for (let i = 0; i < n; i++) {
        await page.click(`.warm-card >> nth=${i} >> .choice[data-choice="1"]`);
        await bad('a wrong warm-up answer');
        await page.click(`.warm-card >> nth=${i} >> .choice[data-choice="0"]`);
      }
      return;
    }
    if (kind === 'quiz') return quiz(id);
    if (kind === 'results') return;
    await predictions(kind === 'where');
    await page.waitForTimeout(80);
    if (kind === 'why') { await page.click('button:text-matches("^Race")'); await page.waitForTimeout(150); }
    if (kind === 'faces') {
      for (const face of ['top', 'bottom']) {
        await page.click(`button:text-is("Br⁻ from the ${face} face")`);
        await setRange('.c3d-wrap ~ .range-row .prog-range, .panel .range-row .prog-range', 100);
        await page.waitForTimeout(60);
      }
      const n = await page.$$eval('.sort-cards .card', (c) => c.length);
      for (let i = 0; i < n; i++) {
        const right = await page.evaluate((k) => {
          const s = App.STEPS.find((x) => x.kind === 'faces');
          return Add.analyse(alk(s.sort[k][0]), s.sort[k][1]).isomers.length === 2 ? 'Racemic mixture' : 'One product';
        }, i);
        const wrong = right === 'One product' ? 'Racemic mixture' : 'One product';
        await page.click(`.sort-cards .card >> nth=${i} >> button:text-is("${wrong}")`);
        await bad('a wrong sort');
        await page.click(`.sort-cards .card >> nth=${i} >> button:text-is("${right}")`);
      }
    }
    /* ------------------------------------------------- module 1 */
    /* after the reload halfway, a step that is already finished is left as it is */
    const finished = await page.evaluate(() => !document.getElementById('next').disabled);
    if (finished && ['addition', 'names', 'namepics', 'nature', 'naming', 'subst', 'temperature', 'polar', 'anti', 'either', 'three',
      'syn', 'oxidation', 'water3', 'hydrogenation', 'ozone', 'backwards', 'reagentsort', 'kleinq', 'onestepsyn', 'aorse', 'twostep'].includes(kind)) return;
    /* ------------------------------------------------- module 3 */
    if (kind === 'polar') await setRange('.stage .panel .range-row .prog-range', 100);
    if (kind === 'bromonium') { await sayBacks(); await arrowsAll(); }
    if (kind === 'anti') { await setRange('.c3d-wrap ~ .range-row .prog-range', 100); await page.waitForTimeout(60); await arrowsAll(); }
    if (kind === 'either') {
      for (const c of ['Br⁻ attacks C2', 'Br⁻ attacks C3']) {
        await page.click(`button:text-is("${c}")`);
        await setRange('.c3d-wrap ~ .range-row .prog-range', 100);
        await page.waitForTimeout(40);
      }
      const BINS = ['A pair of enantiomers', 'One product, no chirality centre'];
      const want = await page.evaluate(() => App.STEPS.find((x) => x.kind === 'either').sort.map((r) => ({ racemic: 0, one: 1 })[Add.analyse(alk(r[0]), r[1]).outcome]));
      for (let i = 0; i < want.length; i++) {
        await page.click(`.sort-cards .card >> nth=${i} >> button:text-is("${BINS[1 - want[i]]}")`);
        await bad('a wrong sort');
        await page.click(`.sort-cards .card >> nth=${i} >> button:text-is("${BINS[want[i]]}")`);
        await good('a right sort');
      }
    }
    if (kind === 'halohydrin' || kind === 'epoxide') { await sayBacks(); await arrowsAll(); }
    if (kind === 'three') {
      const REAG = ['Br₂', 'Hg(OAc)₂, H₂O', 'RCO₃H, then H₃O⁺'];
      for (let i = 0; i < 3; i++) {
        await page.click(`.three-cards .card >> nth=${i} >> .choice-row .ghostbtn:text-is("${REAG[(i + 1) % 3]}")`);
        await bad('a wrong reagent for a bridge');
        await page.click(`.three-cards .card >> nth=${i} >> .choice-row .ghostbtn:text-is("${REAG[i]}")`);
        await good('the right reagent');
        await page.click(`.three-cards .card >> nth=${i} >> .choice[data-choice="${(i + 1) % 3}"]`);
        await bad('a wrong product for a bridge');
        await page.click(`.three-cards .card >> nth=${i} >> .choice[data-choice="${i}"]`);
        await good('the right product');
      }
    }
    /* ------------------------------------------------- module 4 */
    if (kind === 'syn') { await setRange('.stage .panel .range-row .prog-range', 100); await page.waitForTimeout(40); }
    if (kind === 'hbmech') { await sayBacks(); await arrowsAll(); }
    /* cards answered until right: every choice in turn, a wrong one first where the card has one */
    async function untilRight(cardSel, btnSel) {
      const n = await page.$$eval(cardSel, (c) => c.length);
      let wrongSeen = false;
      for (let i = 0; i < n; i++) {
        const nBtn = await page.$$eval(`${cardSel} >> nth=${i} >> ${btnSel}`, (b) => b.length).catch(() => 4);
        for (let t = 0; t < Math.max(4, nBtn); t++) {
          if (await page.$eval(`${cardSel} >> nth=${i}`, (c) => c.classList.contains('done'))) break;
          await page.click(`${cardSel} >> nth=${i} >> ${btnSel} >> nth=${t}`);
          if ((await fbClass()).includes('bad')) wrongSeen = true;
        }
        expect(await page.$eval(`${cardSel} >> nth=${i}`, (c) => c.classList.contains('done')), cardSel + ' card ' + (i + 1) + ' never finished');
      }
      expect(wrongSeen, cardSel + ': no wrong answer was tried');
    }
    if (kind === 'water3') await untilRight('.water-cards .card', 'button.choice, button.ghostbtn');
    if (kind === 'backwards') await untilRight('.back-cards .card', 'button.choice');
    if (kind === 'hydrogenation') {
      await setRange('.stage .panel .range-row .prog-range', 100);
      await page.waitForTimeout(40);
      const BINS = ['A pair of enantiomers', 'One product, no chirality centre'];
      const want = await page.evaluate(() => App.STEPS.find((x) => x.kind === 'hydrogenation').sort.map((r) => ({ racemic: 0, one: 1 })[Add.analyse(alk(r[0]), r[1]).outcome]));
      for (let i = 0; i < want.length; i++) {
        await page.click(`.sort-cards .card >> nth=${i} >> button:text-is("${BINS[1 - want[i]]}")`);
        await bad('a wrong sort');
        await page.click(`.sort-cards .card >> nth=${i} >> button:text-is("${BINS[want[i]]}")`);
        await good('a right sort');
      }
    }
    if (kind === 'ozone') {
      const probs = await page.evaluate(() => App.STEPS.find((x) => x.kind === 'ozone').problems.map((p) => { const m = alk(p[0]);
        const db = m.bonds.filter((b) => b.order === 2 && m.atoms[b.a].el === 'C' && m.atoms[b.b].el === 'C').map((b) => [b.a, b.b]);
        return { worked: p[2] === 'worked', db, other: m.atoms.findIndex((x, i) => x.el === 'C' && !db.some((d) => d.includes(i))) }; }));
      /* click the drawn carbon that was atom `orig` of the alkene (the pieces renumber their atoms) */
      const clickAtom = async (orig) => {
        const ok = await page.evaluate((o) => {
          document.querySelectorAll('[data-wt]').forEach((n) => n.removeAttribute('data-wt'));
          for (const svg of document.querySelectorAll('.stage .panel svg')) {
            if (!svg.__back) continue;
            for (const pk of svg.querySelectorAll('.m-pick')) if (svg.__back[+pk.getAttribute('data-drop')] === o) { pk.setAttribute('data-wt', '1'); return true; }
          }
          return false;
        }, orig);
        expect(ok, 'no carbon ' + orig + ' to click in the ozonolysis drawing');
        if (ok) await page.click('[data-wt]', { force: true });
      };
      for (let i = 0; i < probs.length; i++) {
        const P = probs[i];
        if (P.worked) await page.click('.stage button.primary:text-is("Show this step")');
        else {
          if (P.other >= 0) { await clickAtom(P.other); await bad('a cut away from the C=C'); }
          for (let j = 0; j < P.db.length; j++) {
            await clickAtom(P.db[j][0]);
            await good('a cut at a C=C');
            if (j === 0 && P.db.length > 1) { await clickAtom(P.db[0][1]); await bad('the same C=C cut twice'); }
          }
          const rows = await page.$$eval('.cut-type', (r) => r.length);
          expect(rows === 2 * P.db.length, rows + ' C=O to name after ' + P.db.length + ' cuts');
          for (let j = 0; j < rows; j++) {
            await page.click(`.cut-type >> nth=${j} >> button.ghostbtn >> nth=0`);
            if ((await fbClass()).includes('bad')) await page.click(`.cut-type >> nth=${j} >> button.ghostbtn >> nth=1`);
            await good('a C=O named');
          }
        }
        const nb = await page.$('button:text-is("Next problem →")');
        if (nb) await nb.click();
      }
    }
    /* ------------------------------------------------- module 5 */
    if (kind === 'reagentsort') await untilRight('.reagent-cards .card', 'button.ghostbtn');
    if (kind === 'aorse') await untilRight('.sort-cards .card', 'button.ghostbtn');
    if (kind === 'kleinq' || kind === 'onestepsyn' || kind === 'twostep') {
      await sayBacks();
      let wrongs = 0, shows = 0;
      for (let guard = 0; guard < 200; guard++) {
        if (await page.$('.stage .b-show-step')) { await page.click('.stage .b-show-step'); shows++; continue; }
        const open = await page.$$('.kq-steps > li:last-child .choice-row button:not([disabled])');
        if (open.length) {
          let ok = false;
          for (let t = 0; t < open.length && !ok; t++) {
            const btns = await page.$$('.kq-steps > li:last-child .choice-row button:not([disabled])');
            if (!btns[t]) break;
            await btns[t].click();
            ok = (await fbClass()).includes('good');
            if (!ok) { wrongs++; expect(((await feedback()) || '').length > 20, 'a wrong answer with no reason: ' + (await feedback())); }
          }
          expect(ok, 'no right answer to a question on ' + id);
          continue;
        }
        const nb = await page.$('button:text-is("Next problem →")');
        if (nb) { await nb.click(); continue; }
        break;
      }
      expect(wrongs > 0, 'no wrong answer was tried on ' + id);
      await sayBacks();
    }
    if (kind === 'addition') {
      await setRange('.stage .range-row .prog-range', 100);
      await page.click('button:text-is("Now run it backwards")');
      await setRange('.stage .range-row .prog-range', 100);
    }
    if (kind === 'names') {
      const order = await page.evaluate(() => App.STEPS.find((x) => x.kind === 'names').order.map((id) => Add.ADDS.find((a) => a.id === id).groups));
      const TILE = { H: 'H', Br: 'Br (a halogen, X)', OH: 'OH' };
      for (let k = 0; k < order.length; k++) {
        if (await page.$('.b-show-step')) { await page.click('.b-show-step'); await good('the worked name'); }
        else {
          if (k === 1) {     /* hydration: H and H first, which is hydrogenation */
            await page.click('.chip.tile:text-is("H")'); await page.click('.chip.tile:text-is("H")');
            await page.click('.panel button.primary:text-is("Check")');
            await bad('the wrong groups for a name');
          }
          for (const g of order[k]) await page.click(`.chip.tile:text-is("${TILE[g]}")`);
          await page.click('.panel button.primary:text-is("Check")');
          await good('the right groups for a name');
        }
        expect(await page.$('.word-card'), 'no word card after name ' + (k + 1));
        const nb = await page.$('button:text-is("Next name →")');
        if (nb) await nb.click();
      }
    }
    if (kind === 'namepics') {
      for (let k = 0; k < 6; k++) {
        const n = await page.$$eval('.choice-row .ghostbtn', (b) => b.length);
        for (let i = 0; i < n; i++) {
          await page.click(`.choice-row .ghostbtn >> nth=${i}`);
          if ((await fbClass()).includes('good')) break;
        }
        await good('a picture named');
        const nb = await page.$('button:text-is("Next picture →")');
        if (nb) await nb.click();
      }
    }
    if (kind === 'nature') {
      const cards = await page.evaluate(() => App.STEPS.find((x) => x.kind === 'nature').cards.map((c) => {
        const m = Mol.parse(c.smiles);
        return { dbl: m.bonds.filter((b) => b.order === 2 && m.atoms[b.a].el === 'C' && m.atoms[b.b].el === 'C').map((b) => b.a),
                 single: m.atoms.map((a, i) => i).filter((i) => m.atoms[i].el === 'C' && !m.bonds.some((b) => b.order === 2 && (b.a === i || b.b === i))) };
      }));
      for (let i = 0; i < cards.length; i++) {
        if (cards[i].single.length && i === 2) { await page.click(`.cards.nature .card >> nth=${i} >> .m-pick[data-drop="${cards[i].single[0]}"]`); await bad('a carbon with only single bonds'); }
        for (const a of cards[i].dbl) await page.click(`.cards.nature .card >> nth=${i} >> .m-pick[data-drop="${a}"]`);
      }
    }
    if (kind === 'naming') {
      for (let guard = 0; guard < 60; guard++) {
        if (await page.$('.name-final')) {
          const nb = await page.$('button:text-is("Next problem →")');
          if (!nb) break;
          await nb.click(); continue;
        }
        if (await page.$('.namer .b-show-step')) { await page.click('.namer .b-show-step'); continue; }
        const picks = await page.$$('.namer .m-pick');
        if (picks.length) {
          await picks[0].click();
          if (!(await fbClass()).includes('good')) await page.click('.namer .m-pick >> nth=1');
          continue;
        }
        const chips = await page.$$('.namer .b-step:not(.done) .chip');
        for (let i = 0; i < chips.length; i++) {
          await page.click(`.namer .b-step:not(.done) .chip >> nth=${i}`);
          if ((await fbClass()).includes('good')) break;
        }
      }
      expect(await page.$('.name-final'), 'naming did not finish');
    }
    if (kind === 'subst') {
      const s = await page.evaluate(() => {
        const st = App.STEPS.find((x) => x.kind === 'subst');
        return { taps: st.tap.map((id) => {
          const m = alk(id), e = Add.alkene(m), att = [];
          [e.a, e.b].forEach((c) => m.carbonsOn(c).forEach((x) => { if (x.j !== e.a && x.j !== e.b && !att.includes(x.j)) att.push(x.j); }));
          const not = m.atoms.map((a, i) => i).filter((i) => m.atoms[i].el === 'C' && i !== e.a && i !== e.b && !att.includes(i));
          return { att, not };
        }), want: st.sort.map((id) => Add.substitution(alk(id))) };
      });
      for (let i = 0; i < s.taps.length; i++) {
        if (s.taps[i].not.length) { await page.click(`.pair-row.taps .mol-card >> nth=${i} >> .m-pick[data-drop="${s.taps[i].not[0]}"]`); await bad('a carbon not on the C=C'); }
        for (const j of s.taps[i].att) await page.click(`.pair-row.taps .mol-card >> nth=${i} >> .m-pick[data-drop="${j}"]`);
        await good('every carbon on the C=C');
      }
      const BIN = ['', 'mono', 'di', 'tri', 'tetra'];
      for (let i = 0; i < s.want.length; i++) {
        if (i === 0) { await page.click(`.sort-cards .card >> nth=${i} >> button:text-is("${BIN[s.want[i] === 4 ? 3 : s.want[i] + 1]}")`); await bad('a wrong degree of substitution'); }
        await page.click(`.sort-cards .card >> nth=${i} >> button:text-is("${BIN[s.want[i]]}")`);
      }
    }
    if (kind === 'temperature') {
      await setRange('.temp-range', 0);
      await setRange('.temp-range', 100);
    }
    if (kind === 'equilibrium') {
      await setRange('.stage .range-row input[type=range]', 100);
      await setRange('.stage .range-row input[type=range]', 0);
    }
    if (kind === 'peroxides') {
      for (let i = 0; i < 4; i++) {
        await page.click(`.cards .card >> nth=${i} >> .choice[data-choice="1"]`);
        await bad('a wrong product card');
        await page.click(`.cards .card >> nth=${i} >> .choice[data-choice="0"]`);
      }
    }
    if (kind === 'predict' || kind === 'oxidation') await buildLoop(kind);
    if (['mechYours', 'shift', 'hydmech', 'paths'].includes(kind)) await arrowsAll();
    await sayBacks();
    if (kind === 'hydmech') { await page.click('button:text-is("Your turn →")').catch(() => {}); await arrowsAll(); }
  }

  /* checkpoints: one core question wrong on purpose */
  let wrongCount = 0;
  async function quiz(stepIdNow) {
    let firstWrongDone = false;
    for (let guard = 0; guard < 120; guard++) {
      const qid = await page.getAttribute('.quiz', 'data-qid');
      const summary = await page.$('.q-summary');
      if (summary) break;
      const q = await page.evaluate((id) => { const x = App.question(id); return { type: x.type || 'choice' }; }, qid);
      const wrong = !firstWrongDone;
      if (q.type === 'choice') {
        if (wrong) { await page.click('.quiz .choice[data-choice="1"]'); await page.click('.quiz .submit-answer'); await bad('a wrong checkpoint answer'); wrongCount++; firstWrongDone = true; }
        else { await page.click('.quiz .choice[data-choice="0"]'); await page.click('.quiz .submit-answer'); }
        if (wrong) await page.click('.quiz .choice[data-choice="0"]');
      } else if (q.type === 'arrows') {
        if (wrong) {
          const atom = await page.$eval(`${TOOL} .tgt.atom`, (n) => n.getAttribute('data-key'));
          const w = await page.evaluate((s) => document.querySelector(s).__scene.arrows.map((a) => ({ from: a.from[0], to: a.to[0] })), TOOL);
          await page.click(`${TOOL} [data-key="${w[0].from}"] >> nth=0`, { force: true });
          await page.click(`${TOOL} [data-key="${atom === w[0].to ? w[w.length - 1].from.replace('bond', 'atom') : atom}"] >> nth=0`, { force: true }).catch(() => {});
          await page.click(`${TOOL} button:text-is("Check")`);
          await bad('a wrong graded drawing');
          wrongCount++; firstWrongDone = true;
          await page.click(`${TOOL} button:text-is("Clear")`);
        }
        await arrows(false);
      } else if (q.type === 'build') {
        if (wrong) {
          /* the wrong path, checked, counts */
          const path2 = await page.evaluate(() => [...document.querySelectorAll('.builder')].pop().__api.an.path);
          await page.click(`.builder >> .chip:text-is("${path2 === 'cation' ? 'With peroxides: no carbocation' : 'Through a carbocation'}")`);
          const a = await page.evaluate(() => { const n = [...document.querySelectorAll('.builder')].pop(); const x = Builder.answerFor(n.__api.m, n.__api.key); if (x.pick == null) x.pick = Add.alkene(n.__api.m).a; return x; });
          await page.click(`.builder svg .m-pick[data-drop="${a.pick}"]`);
          const st = await page.evaluate(() => [...document.querySelectorAll('.builder')].pop().__api.st);
          if (st.shift == null) await page.click('.builder .chip:text-is("No: it stays")');
          await page.click('.builder .b-check');
          await bad('a wrong graded build');
          wrongCount++; firstWrongDone = true;
          await page.click(`.builder >> .chip:text-is("${({ cation: 'Through a carbocation', radical: 'With peroxides: no carbocation', bridge: 'Through a bridge', onestep: 'In one step' })[path2]}")`);
        }
        await build(false, true);
      }
      await page.waitForTimeout(60);
      const nb = await page.$('.quiz button.primary:text-matches("^Next question|^Finish checkpoint")');
      expect(nb, 'no Next question button on ' + qid);
      if (nb) await nb.click();
    }
    expect(await page.$('.q-summary'), 'checkpoint did not finish: ' + stepIdNow);
  }

  /* ----------------------------------------- old saves are ignored */
  async function startsFresh(lmsVersion, what) {
    await page.evaluate((a) => {
      sessionStorage.setItem('lms', JSON.stringify({ 'cmi.suspend_data': JSON.stringify({ v: a.v, seed: 1, step: 5, max: 6, draws: {}, ans: {}, pr: {}, done: {} }), 'cmi.core.lesson_status': 'incomplete' }));
      localStorage.setItem(a.store, JSON.stringify({ v: CONFIG.schema, seed: 2, step: 4, max: 4, draws: {}, ans: {}, pr: {}, done: {} }));
    }, { v: lmsVersion, store: STORE });
    await page.reload();
    const text = await page.textContent('.screen-box .primary');
    expect(text === 'Start', what + ': the intro offers "' + text + '"');
    await page.evaluate(() => { sessionStorage.removeItem('lms'); localStorage.clear(); });
  }
  await startsFresh(-1, 'a save from another release');
  await page.reload();

  /* ----------------------------------------------------- the run */
  await page.click('.screen-box .primary');
  const total = await page.evaluate(() => App.STEPS.length);
  let reloaded = false;
  for (let guard = 0; guard < total + 5; guard++) {
    const id = await stepId(), kind = await stepKind();
    await doStep(kind, id);
    if (kind === 'results') break;
    if (!reloaded && guard === Math.floor(total / 2)) {
      reloaded = true;
      const before = await stepId();
      await page.reload();
      await page.click('.screen-box .primary');
      expect((await stepId()) === before, 'reload lost the step: ' + before + ' became ' + (await stepId()));
      await doStep(await stepKind(), await stepId());
    }
    await next();
  }

  /* ---------------------------------------------------- the LMS */
  const data = await page.evaluate(() => JSON.parse(sessionStorage.getItem('lms')));
  const graded = await page.evaluate(() => App.GRADED);
  const raw = +data['cmi.core.score.raw'];
  const want = Math.round(100 * (graded - wrongCount) / graded);
  expect(raw === want, `score ${raw}, expected ${want} (${wrongCount} wrong of ${graded})`);
  expect(data['cmi.core.lesson_status'] === 'completed', 'status ' + data['cmi.core.lesson_status']);
  const nInter = Object.keys(data).filter((k) => /^cmi\.interactions\.\d+\.id$/.test(k)).length;
  expect(nInter === graded, `${nInter} interaction records, ${graded} graded questions`);
  const size = (data['cmi.suspend_data'] || '').length;
  expect(size < 4000, 'suspend_data is ' + size + ' characters');
  await snap('results');

  /* a second attempt keeps the best */
  await page.click('button:text-is("Start a new attempt")');
  await page.click('button:text-is("Yes, start again")');
  const data2 = await page.evaluate(() => JSON.parse(sessionStorage.getItem('lms')));
  expect(+data2['cmi.core.score.raw'] === raw, 'a new attempt changed the gradebook score to ' + data2['cmi.core.score.raw']);
  const s2 = await saved();
  expect(s2.att === 2 && s2.best >= want - 1, 'the second attempt lost the best score');

  /* the page with no LMS */
  const p2 = await browser.newPage();
  const errs2 = [];
  p2.on('pageerror', (e) => errs2.push(e.message));
  await p2.goto(URL);
  await p2.click('.screen-box .primary');
  expect(!errs2.length, 'errors without an LMS: ' + errs2.join('; '));

  await browser.close();
  const kinds = Object.keys(handled).sort().join(', ');
  if (problems.length) { console.error(problems.length + ' problem(s):\n' + problems.map((p) => '  - ' + p).join('\n')); process.exit(1); }
  console.log(`Walkthrough passed: ${total} steps (${kinds}), score ${raw} with ${wrongCount} wrong on purpose, ${nInter} interactions, suspend_data ${size} characters.`);
})();
