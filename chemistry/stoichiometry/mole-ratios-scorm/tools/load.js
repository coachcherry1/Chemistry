/* tools/load.js: loads the activity's scripts into one sandbox for the
 * validator and the answer key (no browser). The few DOM calls made while
 * the scripts load are stubbed. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const SRC = path.join(__dirname, '..', 'src');
function scripts() {
  const out = [];
  fs.readFileSync(path.join(SRC, 'index.html'), 'utf8').replace(/<script src="([^"]+)"><\/script>/g, (m, f) => { out.push(f); return m; });
  return out;
}
function load() {
  const sandbox = { console, Math, JSON, Date, document: { addEventListener() {} }, window: { addEventListener() {}, matchMedia() { return { matches: false }; } }, URLSearchParams, location: { search: '' } };
  vm.createContext(sandbox);
  let code = '';
  scripts().forEach((f) => { code += fs.readFileSync(path.join(SRC, f), 'utf8') + '\n;'; });
  vm.runInContext(code + '\nthis.out = { CONFIG, UI, Chem, Rx, Particles, ELEMENTS, Mass, Tex, Ratio, Gen, MoleMap, Work, Steps, App };', sandbox, { filename: 'activity.js' });
  return sandbox.out;
}
module.exports = { load, scripts, SRC };
