/* drive.js: plays the activity in Playwright the way a student would, for
 * tools/walkthrough.js and tools/layout.js. It serves the package and a fake
 * LMS page from this process, and reads the right answers from the page's
 * own model (window.Game), so the tests follow whatever the run draws.
 *
 * The fake LMS keeps its data in sessionStorage on every call, so a reload
 * finds it again, as Schoology would.
 */
'use strict';
var http = require('http'), fs = require('fs'), path = require('path');

var ROOT = path.join(__dirname, '..');
var TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.xml': 'text/xml' };

var HARNESS = '<!doctype html><html><head><meta charset="utf-8"><title>LMS</title>' +
  '<style>html,body{margin:0;height:100%}iframe{border:0;width:100%;height:100%}</style><script>' +
  'window.lmsLog=[];window.lmsData=JSON.parse(sessionStorage.getItem("fake-lms")||"{}");' +
  'function keep(){sessionStorage.setItem("fake-lms",JSON.stringify(lmsData));}' +
  'window.API={LMSInitialize:function(){lmsLog.push(["init"]);return "true";},' +
  'LMSGetValue:function(k){lmsData=JSON.parse(sessionStorage.getItem("fake-lms")||"{}");return lmsData[k]||"";},' +
  'LMSSetValue:function(k,v){lmsLog.push(["set",k,v]);lmsData[k]=v;keep();return "true";},' +
  'LMSCommit:function(){return "true";},LMSFinish:function(){lmsLog.push(["finish"]);return "true";},' +
  'LMSGetLastError:function(){return "0";},LMSGetErrorString:function(){return "";},LMSGetDiagnostic:function(){return "";}};' +
  '</script></head><body><iframe id="sco" src="SRC"></iframe></body></html>';

function serve(srcDir) {
  return new Promise(function (resolve) {
    var server = http.createServer(function (req, res) {
      var url = decodeURIComponent(req.url.split('?')[0]);
      if (url === '/harness.html') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        return res.end(HARNESS.replace('SRC', '/' + srcDir + '/index.html'));
      }
      var file = path.join(ROOT, url);
      if (file.indexOf(ROOT) !== 0 || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    });
    server.listen(0, '127.0.0.1', function () { resolve({ server: server, base: 'http://127.0.0.1:' + server.address().port }); });
  });
}

function Driver(page, frameGetter, opts) {
  this.page = page;
  this.f = frameGetter;
  this.opts = opts || {};
  this.onView = this.opts.onView || function () { return Promise.resolve(); };
  this.wrongFirst = this.opts.wrongFirst || function () { return false; };
  this.expectWrong = 0;
  this.graded = 0;
}

Driver.prototype.sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

Driver.prototype.click = async function (sel) {
  var f = this.f();
  await f.waitForSelector(sel, { state: 'visible', timeout: 5000 });
  await f.click(sel);
};

Driver.prototype.clickText = async function (sel, text) {
  var f = this.f();
  var loc = f.locator(sel, { hasText: text });
  var n = await loc.count();
  for (var i = 0; i < n; i++) {
    var t = (await loc.nth(i).innerText()).trim();
    if (t === text) { await loc.nth(i).click(); return; }
  }
  throw new Error('No ' + sel + ' with text "' + text + '"');
};

/* a choice of a problem's question, by its id */
Driver.prototype.clickOpt = async function (id) {
  await this.f().locator('.work .opt').and(this.f().locator('[data-opt=' + JSON.stringify(String(id)) + ']')).first().click();
};

/* practice options: try each until one turns right */
Driver.prototype.untilRight = async function (scope) {
  var f = this.f();
  for (var k = 0; k < 6; k++) {
    if (await f.locator(scope + ' .opt.right').count()) return;
    var opt = f.locator(scope + ' .opt:not([disabled])').first();
    await opt.click();
  }
  if (!(await f.locator(scope + ' .opt.right').count())) throw new Error('never right in ' + scope);
};

Driver.prototype.stage = function () { return this.f().evaluate(function () { return Game.state().stage; }); };

Driver.prototype.current = function () {
  return this.f().evaluate(function () {
    var st = Game.state(), cur = Game.cur(), it = st.it;
    if (!cur || !it || st.stage !== 'item') return null;
    var q = cur.qs[it.q] || null;
    return {
      level: st.level, index: st.index, q: it.q, done: it.done, kind: q && q.kind, graded: q && q.graded,
      right: q && q.options ? q.options.filter(function (o) { return o.right; }).map(function (o) { return o.id; }) : null,
      wrong: q && q.options ? q.options.filter(function (o) { return !o.right; }).map(function (o) { return o.id; }) : null,
      cands: cur.cands, answer: cur.c.id, tiles: cur.c.tiles,
      ir: cur.irSpec.bands.filter(function (b) { return b.t; }).map(function (b) { return [b.g, IR_GROUPS[b.g].family]; }),
      nmr: cur.c.signals.map(function (s) { return [s.num, s.letter]; })
    };
  });
};

Driver.prototype.cont = async function () {
  await this.click('.work .primary');
};

Driver.prototype.item = async function () {
  var c;
  while ((c = await this.current()) && !c.done) {
    await this.onView('L' + c.level + '-' + (c.index + 1) + '-' + c.q + '-' + c.kind);
    var wrong = c.graded && this.wrongFirst(c);
    if (c.graded) { this.graded++; if (wrong) this.expectWrong++; this.log = (this.log || []).concat([c.level + '.' + c.index + '.' + c.q + ':' + c.kind + (wrong ? 'x' : '')]); }
    if (c.kind === 'label-ir') {
      for (var i = 0; i < c.ir.length; i++) {
        await this.click('.work .tile[data-tile="' + c.ir[i][1] + '"]');
        await this.click('[data-target="i:' + c.ir[i][0] + '"]');
      }
      await this.cont();
    } else if (c.kind === 'label-nmr') {
      for (var j = 0; j < c.nmr.length; j++) {
        await this.click('.work .tile[data-tile="' + c.nmr[j][1] + '"]');
        await this.click('[data-target="n:' + c.nmr[j][0] + '"]');
      }
      await this.cont();
    } else if (c.kind === 'pick') {
      var ri = c.cands.indexOf(c.answer);
      if (wrong) {
        await this.f().locator('.cand').nth(ri === 0 ? 1 : 0).click();
        await this.click('.submit-answer');
        await this.onView('L' + c.level + '-' + (c.index + 1) + '-pick-wrong');
        if (this.opts.afterWrong) await this.opts.afterWrong(this);
      }
      await this.f().locator('.cand').nth(ri).click();
      await this.click('.submit-answer');
      await this.cont();
    } else if (c.kind === 'build') {
      if (wrong) {
        var swapped = c.tiles.slice();
        for (var p = 1; p + 1 < swapped.length - 1 || p === 1; p++) {
          if (swapped[p] !== swapped[p + 1]) { var t = swapped[p]; swapped[p] = swapped[p + 1]; swapped[p + 1] = t; break; }
        }
        await this.fill(swapped);
        await this.clickText('.assembly button', 'Check');
        var still = await this.current();
        if (still && !still.done) await this.onView('L4-build-wrong');
        else { this.expectWrong--; continue; }
      }
      await this.fill(c.tiles);
      await this.clickText('.assembly button', 'Check');
    } else {
      if (wrong) {
        await this.clickOpt(c.wrong[0]);
        if (c.graded) await this.click('.submit-answer');
        await this.onView('L' + c.level + '-' + (c.index + 1) + '-' + c.kind + '-wrong');
        if (this.opts.afterWrong) await this.opts.afterWrong(this);
      }
      await this.clickOpt(c.right[0]);
      if (c.graded) await this.click('.submit-answer');
      await this.cont();
    }
  }
  await this.onView('item-done');
  await this.click('#nextBtn');
};

/* put tiles in the row: empty it, then tap each tile and its slot */
Driver.prototype.fill = async function (tiles) {
  var f = this.f();
  for (var i = 0; i < tiles.length; i++) {
    var filled = await f.locator('[data-target="s:' + i + '"].filled').count();
    if (filled) await f.click('[data-target="s:' + i + '"]');
  }
  for (var k = 0; k < tiles.length; k++) {
    await f.locator('.assembly .tile[data-tile="' + tiles[k] + '"]:not([disabled])').first().click();
    await f.click('[data-target="s:' + k + '"]');
  }
};

Driver.prototype.screens = async function () {
  var st;
  for (var guard = 0; guard < 400; guard++) {
    st = await this.stage();
    if (st === 'results') return;
    if (st === 'item') { await this.item(); continue; }
    var f = this.f();
    await this.onView('screen-' + st + '-' + guard);
    if (st === 'intro') { await this.click('.screen .actions .primary'); continue; }
    if (st === 'warm') { await this.untilRight('.screen'); await this.click('.screen .actions .primary'); continue; }
    if (st === 'worked') { await this.untilRight('.work'); await this.click('.work .primary'); continue; }
    if (st === 'card') { await this.untilRight('.screen'); await this.click('.screen .actions .primary'); continue; }
    if (st === 'level') {
      if (await f.locator('.screen .keyterms').isVisible()) throw new Error('the meanings are on screen during the term check');
      for (var k = 0; k < 3; k++) {
        await this.untilRight('.screen');
        var next = f.locator('.screen button', { hasText: 'Next term' });
        if (await next.count()) await next.last().click();
      }
      if (!(await f.locator('.screen .keyterms').isVisible())) throw new Error('the key terms do not appear after the term check');
      await this.onView('screen-level-terms-' + guard);
      await this.click('.screen .actions .primary');
      continue;
    }
    throw new Error('Unknown stage ' + st);
  }
  throw new Error('Never reached the results');
};

module.exports = { serve: serve, Driver: Driver, ROOT: ROOT };
