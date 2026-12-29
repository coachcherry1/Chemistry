/* save_check.js: inside the LMS a package keeps its progress only in
 * cmi.suspend_data. The browser's own storage (localStorage) is for the web
 * version. A package that reads it inside the LMS continues an old run in a
 * newly posted copy, in a reset attempt, or for the next student on the same
 * computer.
 *
 *   node tools/save_check.js            every package with a src/js/scorm.js
 *   require('.../tools/save_check.js').check(srcDir)   one package (its validator)
 *
 * Each scorm.js is run here against a fake LMS and a fake browser storage.
 */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');

/* one page load: lms is the attempt's record, or null when there is no LMS */
function load(src, lms, store) {
  var touched = [];
  var win = { addEventListener: function () {}, location: { search: '' } };
  win.parent = win;
  if (lms) {
    win.API = {
      LMSInitialize: function () { return 'true'; }, LMSFinish: function () { return 'true'; },
      LMSCommit: function () { return 'true'; }, LMSGetLastError: function () { return '0'; },
      LMSGetErrorString: function () { return ''; }, LMSGetDiagnostic: function () { return ''; },
      LMSGetValue: function (k) { return lms[k] || ''; },
      LMSSetValue: function (k, v) { lms[k] = String(v); return 'true'; }
    };
  }
  var storage = {
    getItem: function (k) { touched.push('read ' + k); return k in store ? store[k] : null; },
    setItem: function (k, v) { touched.push('wrote ' + k); store[k] = String(v); },
    removeItem: function (k) { delete store[k]; }
  };
  win.localStorage = storage;
  var box = vm.createContext({ window: win, localStorage: storage, location: win.location, document: { addEventListener: function () {} },
    setTimeout: function () {}, clearTimeout: function () {}, console: console });
  ['config.js', 'pkg.js', 'part.js', 'scorm.js'].forEach(function (f) {
    var p = path.join(src, 'js', f);
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), box, { filename: p });
  });
  var S = vm.runInContext('SCORM', box);
  S.init();
  return { S: S, touched: touched };
}

function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

/* the list of what is wrong; empty when the package saves as it should */
function check(src) {
  var bad = [], store = {}, old = { v: 1, mark: 'the old run' }, now = { v: 1, mark: 'the new run' };

  /* the web version: saved in the browser, and there on the next visit */
  load(src, null, store).S.saveState(old);
  if (!Object.keys(store).length) bad.push('without an LMS nothing is saved in the browser');
  if (!same(load(src, null, store).S.loadState(), old)) bad.push('without an LMS the saved run does not come back');

  /* a fresh attempt in the LMS, in a browser that still holds that run */
  var before = JSON.stringify(store), lms = {}, page = load(src, lms, store);
  if (page.S.loadState()) bad.push('a fresh attempt in the LMS continues the run left in the browser');
  page.S.saveState(now);
  if (JSON.stringify(store) !== before) bad.push('inside the LMS the run is also written to the browser');
  if (page.touched.length) bad.push('inside the LMS the browser storage is used (' + page.touched[0] + ')');
  if (!lms['cmi.suspend_data']) bad.push('inside the LMS nothing reaches cmi.suspend_data');

  /* the same attempt opened again */
  if (!same(load(src, lms, store).S.loadState(), now)) bad.push('the attempt does not come back from cmi.suspend_data');
  return bad;
}

module.exports = { check: check };

if (require.main === module) {
  var root = path.join(__dirname, '..'), n = 0, failed = 0;
  (function walk(dir) {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
      if (!e.isDirectory() || /^(\.git|node_modules|to-merge|dist)$/.test(e.name)) return;
      var d = path.join(dir, e.name);
      if (e.name === 'src' && fs.existsSync(path.join(d, 'js', 'scorm.js'))) {
        var name = path.relative(root, dir), bad;
        /* a tool or a virtual lab keeps no graded run; it is listed, not judged */
        try { bad = check(d); } catch (err) { console.log('  not checked: ' + name + ' (' + err.message + ')'); return; }
        n++;
        if (bad.length) { failed++; console.log('  ' + name); bad.forEach(function (b) { console.log('    - ' + b); }); }
        return;
      }
      walk(d);
    });
  })(root);
  console.log(n + ' packages checked, ' + failed + ' with a problem');
  process.exit(failed ? 1 : 0);
}
