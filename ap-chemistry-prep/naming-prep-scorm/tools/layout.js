/* node tools/layout.js : the question, its buttons and the whole periodic table
   must be on screen together on a school Chromebook (1366x650, and 1366x520
   inside the LMS), and nothing may be cut off or scroll sideways down to a phone. */
const path = require('path');
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const PAGE = 'file://' + path.join(__dirname, '..', 'src', 'index.html');
const SIZES = [[1366, 650, 1], [1366, 520, 1], [1280, 800], [1024, 768], [768, 1024], [390, 844], [360, 740]];
(async () => {
  const b = await chromium.launch(), bad = [];
  await Promise.all(SIZES.map(async ([w, h, together]) => {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
    for (const part of [1, 2]) for (let at = 1; at <= (part === 1 ? 29 : 26); at++) {
      await p.goto(PAGE + `?preview&part=${part}&at=${at}`);
      await p.click('.screen .primary');
      const r = await p.evaluate(() => {
        const side = document.querySelector('#side'), out = [], box = side.getBoundingClientRect();
        if (document.documentElement.scrollWidth > innerWidth) out.push('page scrolls sideways');
        if (!side.hidden) {
          const cut = [...side.querySelectorAll('.pt-cell')].filter((c) => { const q = c.getBoundingClientRect(); return !q.width || q.left < box.left - 1 || q.right > box.right + 1; });
          if (cut.length) out.push(cut.length + ' elements cut off');
        }
        const low = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().bottom) : 0; };
        return { out, card: low('.current'), table: side.hidden ? 0 : Math.round([...side.querySelectorAll('.pt-cell')].reduce((m, c) => Math.max(m, c.getBoundingClientRect().bottom), 0)) };
      });
      if (together && r.card > h) r.out.push('question ends at ' + r.card);
      if (together && r.table > h) r.out.push('table ends at ' + r.table);
      /* after a wrong answer the feedback must be on screen, not below the fold */
      if (together) {
        const submit = p.locator('.submit-answer');
        if (await submit.count()) {
          const opts = p.locator('.current .opt');
          for (let k = 0; k < 2 && await submit.count() && !await p.locator('.feedback.bad').count(); k++) { await opts.nth(k).click(); await submit.click(); }
          const seen = () => { const e = document.querySelector('#feedback').getBoundingClientRect(); return !e.height || (e.bottom <= innerHeight + 1 && e.top >= 0); };
          const f = await p.waitForFunction(seen, null, { timeout: 1500 }).then(() => false, () => true);
          if (f) r.out.push('feedback off screen');
        }
      }
      if (r.out.length) bad.push(`${w}x${h} part ${part} question ${at}: ${r.out.join(', ')}`);
    }
  }));
  await b.close();
  console.log(bad.length ? bad.length + ' problems\n' + bad.slice(0, 40).join('\n') : 'OK');
  process.exit(bad.length ? 1 : 0);
})();
