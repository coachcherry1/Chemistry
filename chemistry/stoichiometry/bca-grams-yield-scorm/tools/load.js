/* tools/load.js: loads the activity's scripts into one sandbox for the
 * validator and the answer key (no browser). The few DOM calls made while
 * the scripts load are stubbed. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = path.join(__dirname, '..', 'src');
const MODEL = ['config', 'util', 'chem', 'reactions', 'particles', 'elements', 'mass', 'tex', 'bca', 'grams', 'problems'].map((f) => 'js/' + f + '.js');

function scripts() {
  const html = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  const out = [];
  html.replace(/<script src="([^"]+)"><\/script>/g, (m, f) => { out.push(f); return m; });
  return out;
}

/* load('model') leaves out the screens */
function load(only) {
  const sandbox = {
    console, Math, JSON,
    document: { addEventListener() {}, getElementById() { return null; } },
    window: { addEventListener() {}, matchMedia() { return { matches: false }; } },
    URLSearchParams, location: { search: '' }
  };
  vm.createContext(sandbox);
  let code = '';
  (only ? MODEL : scripts()).forEach((f) => { code += fs.readFileSync(path.join(SRC, f), 'utf8') + '\n;'; });
  code += '\nthis.out = { CONFIG, UI, Chem, Rx, Particles, ELEMENTS, Mass, Tex, Bca, Gram, Gen' + (only ? '' : ', Table, Figs, Work, Steps, App') + ' };';
  vm.runInContext(code, sandbox, { filename: 'activity.js' });
  return sandbox.out;
}

module.exports = { load, scripts, SRC };
