/* images.js: the feedback pictures as PNG files, for the index page and the review copies.
 *
 *   node build/images.js        -> images/<figure>.png, at twice the size it is shown at
 *
 * The student's page draws the same pictures itself from src/js/figs*.js. Run this after a picture changes; a file that no
 * question uses any more is deleted. The names are the "figure" field of questions.json.
 */
'use strict';
const fs = require('fs'), path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const { PKG, BANK } = require('./build.js');
const OUT = path.join(BANK, 'images'), JS = path.join(PKG, 'src', 'js');

(async () => {
  const bank = JSON.parse(fs.readFileSync(path.join(BANK, 'questions.json'), 'utf8'));
  const want = [...new Set(bank.map((q) => q.figure).filter(Boolean))].sort();
  const files = ['figs.js'].concat(fs.readdirSync(JS).filter((f) => /^figs-/.test(f)).sort());
  const css = fs.readFileSync(path.join(PKG, 'src', 'css', 'styles.css'), 'utf8');
  const light = /:root\s*\{([^}]*)\}/.exec(css)[1];
  const b = await chromium.launch();
  fs.mkdirSync(OUT, { recursive: true });
  /* several pages share the list, so that all the pictures take about 20 seconds */
  const todo = want.slice(), page = async () => {
    const p = await b.newPage({ deviceScaleFactor: 2, viewport: { width: 700, height: 500 }, colorScheme: 'light' });
    await p.setContent('<!doctype html><style>:root{' + light + '}body{margin:0;background:#fff}svg{display:block}</style><div id="d" style="width:max-content"></div>');
    for (const f of files) await p.addScriptTag({ path: path.join(JS, f) });
    for (let name; (name = todo.shift());) {
      const [fn, ...arg] = name.split('-');
      const box = await p.evaluate(([f, a]) => {
        const d = document.getElementById('d');
        d.innerHTML = Figs.draw(f, a || undefined, '');
        const s = d.firstChild, v = s.getAttribute('viewBox').split(' ');
        s.setAttribute('width', v[2]); s.setAttribute('height', v[3]);
        return { x: 0, y: 0, width: Math.ceil(+v[2]), height: Math.ceil(+v[3]) };
      }, [fn, arg.join('-')]);
      await p.screenshot({ path: path.join(OUT, name + '.png'), clip: box });
    }
  };
  await Promise.all([page(), page(), page()]);
  await b.close();
  fs.readdirSync(OUT).forEach((f) => { if (/\.png$/.test(f) && !want.includes(f.replace(/\.png$/, ''))) fs.unlinkSync(path.join(OUT, f)); });
  /* 96 colours are enough for these drawings, and make the files about a quarter of the size */
  require('child_process').execFileSync('python3', ['-c', 'import sys\nfrom multiprocessing import Pool\nfrom PIL import Image\n' +
    'def small(f): Image.open(f).convert("RGB").quantize(96, dither=Image.Dither.NONE).save(f, optimize=True)\n' +
    'with Pool(3) as p: p.map(small, sys.argv[1:], 20)', ...want.map((n) => path.join(OUT, n + '.png'))]);
  console.log(want.length + ' pictures in images/');
})().catch((e) => { console.error(e); process.exit(1); });
