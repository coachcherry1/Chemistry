/* check-edits.js: the wording edits made on the index page come back to the right line. Run it after tools/build_index.py.
 *
 *   node build/check-edits.js
 *
 * 1. Every editable line, as the index page shows it, compiles to exactly the line it came from.
 * 2. Every line of every question is edited in turn, and only that line of the bank changes. */
'use strict';
const fs = require('fs'), path = require('path');
const B = require('./build.js');
const page = fs.readFileSync(path.join(B.BANK, '..', '..', 'index.html'), 'utf8');
const data = JSON.parse(/const DATA=(\[.*?\]),TAX=/s.exec(page)[1].replace(/<\\\//g, '</')).filter((d) => d.c === 'sb' && d.k === 'question');
const bank = () => JSON.parse(B.files().bank);
const line = (q, f) => (f === 'fit' ? q.fits : f === 'clue' ? q.clue : f === 'why' || f === 'explanation' ? q.why
  : /^fb/.test(f) ? (q.kind === 'mc' ? q.wrong['WXYZ'.indexOf(f[2])] : q.reasons[f[2] - 1])
    : q[{ no: 'wrong', near: 'near', ask: 'ask' }[f.replace(/\d+$/, '')]][f.replace(/^\D+/, '') - 1][1]);
let n = 0, bad = 0;
const fail = (...x) => { bad++; if (bad < 20) console.log('EDITS:', ...x); };

const base = bank(), by = Object.fromEntries(base.map((q) => [q.id, q]));
if (data.length !== base.length) fail('the index page has ' + data.length + ' questions, the bank has ' + base.length);
data.forEach((d) => d.fl.forEach(([f]) => { n++; const got = B.T.html(B.unplain(d.ed[f])); if (got !== line(by[d.id], f)) fail(d.id, f, 'comes back as', got); }));
const count = (q) => (q.wrong || []).filter(Boolean).length + (q.near || []).length + (q.ask || []).length + (q.reasons || []).length + (q.fits ? 1 : 0) + 2;
data.forEach((d) => { if (d.fl.length !== count(by[d.id])) fail(d.id, 'has a line that cannot be edited'); });

const most = Math.max(...data.map((d) => d.fl.length));
for (let i = 0; i < most; i++) {
  const ed = {};
  data.forEach((d) => { if (d.fl[i]) ed[d.id] = { [d.fl[i][0]]: 'NEW LINE' }; });
  B.withEdits(ed);
  bank().forEach((q) => {
    if (!ed[q.id]) return;
    const f = Object.keys(ed[q.id])[0];
    if (line(q, f) !== 'NEW LINE' || JSON.stringify(q).split('NEW LINE').length !== 2) fail(q.id, f, 'did not change that line, and only that line');
  });
}
console.log(bad ? 'EDITS: ' + bad + ' problems' : 'EDITS: OK (' + n + ' lines can be edited on the index page)');
process.exit(bad ? 1 : 0);
