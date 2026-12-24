/* layout.js: does everything a student works with fit a school Chromebook?
 *
 * Plays a whole run at 1366x520 (the Chromebook in an LMS frame) and 1366x650,
 * and checks every view: no page scrolling sideways; on a problem, the side
 * column (formula, case file, question, feedback) needs no scrolling and
 * the spectrum being read is the large one, and both are tall enough to
 * read; every place a letter is dropped sits inside the NMR plot; the Level 4 row of pieces is on screen; a full-page screen (the
 * warm-up, a Which spectrum? card, a level's end) fits without scrolling.
 * A wrong answer is given on every pick, build and piece, so the longest feedback
 * is checked too. Then every drawable compound is opened at Levels 3 and 4 and
 * every wrong answer given in turn, so no feedback is missed by the draw.
 * Last, every spectrum is drawn at five widths, a phone's
 * included: no two integration values touch and none is cut off.
 *
 *   node tools/layout.js       SIZES=1366x520,1280x720 to choose sizes
 */
'use strict';
var chromium = require('playwright').chromium;
var D = require('./drive.js');

var SIZES = (process.env.SIZES || '1366x520,1366x650').split(',').map(function (s) { return s.split('x').map(Number); });
var problems = [];

(async function () {
  var srv = await D.serve('src');
  var browser = await chromium.launch();
  for (var k = 0; k < SIZES.length; k++) {
    var W = SIZES[k][0], H = SIZES[k][1];
    var page = await browser.newPage({ viewport: { width: W, height: H } });
    var seen = 0, bad = 0;
    await page.goto(srv.base + '/src/index.html');
    await page.waitForTimeout(250);
    var drv = new D.Driver(page, function () { return page.mainFrame(); }, {
      wrongFirst: function (c) { return c.kind === 'pick' || c.kind === 'build' || c.kind === 'piece' || c.kind === 'hcount'; },
      onView: async function (tag) {
        await page.waitForTimeout(30);
        var r = await page.evaluate(function () {
          var out = [], vw = window.innerWidth, vh = window.innerHeight;
          var de = document.documentElement;
          if (de.scrollWidth > vw + 1) out.push('page scrolls sideways (' + de.scrollWidth + ' > ' + vw + ')');
          var stage = document.getElementById('stage'), scr = document.getElementById('screen');
          if (!stage.hidden) {
            var side = document.getElementById('side');
            if (side.scrollHeight > side.clientHeight + 2) out.push('side column needs scrolling (' + side.scrollHeight + ' > ' + side.clientHeight + ')');
            var ir = document.getElementById('irCanvas').getBoundingClientRect();
            var nmr = document.getElementById('nmrCanvas').getBoundingClientRect();
            var picking = stage.classList.contains('mode-pick'), building = stage.classList.contains('mode-build');
            if (picking) {
              var cp = document.getElementById('candPanel').getBoundingClientRect();
              if (cp.height < 120) out.push('candidates only ' + Math.round(cp.height) + ' px tall');
              document.querySelectorAll('#candPanel .cand').forEach(function (c) {
                if (c.scrollHeight > c.clientHeight + 2) out.push('a candidate card overflows (' + c.scrollHeight + ' > ' + c.clientHeight + ')');
              });
            } else {
              var big = document.getElementById('spectra').classList.contains('big-ir');
              var need = building ? [70, 140] : big ? [200, 150] : [100, 240];
              if (ir.height < need[0]) out.push('IR plot only ' + Math.round(ir.height) + ' px tall');
              if (nmr.height < need[1]) out.push('NMR plot only ' + Math.round(nmr.height) + ' px tall');
            }
            if (picking && nmr.height < 200) out.push('NMR plot only ' + Math.round(nmr.height) + ' px tall');
            if (nmr.bottom > vh + 1 || ir.bottom > vh + 1) out.push('a plot runs off the bottom');
            var asm = document.getElementById('assembly');
            if (!asm.hidden && asm.getBoundingClientRect().bottom > vh + 1) out.push('the row of pieces runs off the bottom');
            document.querySelectorAll('#nmrOverlay .target.peak').forEach(function (t) {
              var b = t.getBoundingClientRect();
              if (b.left < nmr.left - 1 || b.right > nmr.right + 1) out.push('an NMR drop place sits outside its plot');
            });
          } else if (!scr.hidden) {
            if (scr.scrollHeight > scr.clientHeight + 2) out.push('the screen needs scrolling (' + scr.scrollHeight + ' > ' + scr.clientHeight + ')');
          }
          return out;
        });
        seen++;
        if (r.length) { bad++; problems.push(W + 'x' + H + ' ' + tag + ': ' + r.join('; ')); }
      }
    });
    await drv.screens();
    var ids = await page.evaluate(function () { return Model.all().filter(function (c) { return c.clear && !c.worked; }).map(function (c) { return c.id; }); });
    var tried = 0;
    for (var n = 0; n < ids.length; n++) {
      for (var lv = 3; lv <= 4; lv++) {
        await page.goto(srv.base + '/src/index.html?compound=' + ids[n] + '&level=' + lv);
        var over = await page.evaluate(function () {
          var out = [], seen = 0, side = document.getElementById('side');
          function measure(what) { seen++; if (side.scrollHeight > side.clientHeight + 2) out.push(what + ' (' + side.scrollHeight + ' > ' + side.clientHeight + ')'); }
          function press(id) {
            Array.prototype.forEach.call(document.querySelectorAll('.work .opt'), function (b) { if (b.getAttribute('data-opt') === String(id)) b.click(); });
            document.querySelector('.submit-answer').click();
          }
          for (var q; (q = Game.cur().qs[Game.state().it.q]) && q.options;) {
            q.options.filter(function (o) { return !o.right; }).forEach(function (o) { press(o.id); measure(q.kind + ' ' + o.id); });
            press(q.options.filter(function (o) { return o.right; })[0].id);
            measure(q.kind + ' right');
            document.querySelector('.work .primary').click();
          }
          return { seen: seen, out: out };
        });
        tried += over.seen;
        over.out.forEach(function (o) { problems.push(W + 'x' + H + ' ' + ids[n] + ' Level ' + lv + ': side column needs scrolling after ' + o); });
      }
    }
    console.log(W + 'x' + H + ': ' + tried + ' answers to ' + ids.length + ' compounds checked');
    console.log(W + 'x' + H + ': ' + seen + ' views checked, ' + bad + ' with a problem');
    await page.close();
  }
  var small = await browser.newPage({ viewport: { width: 1200, height: 700 } });
  await small.goto(srv.base + '/src/index.html');
  var tags = await small.evaluate(function () {
    var out = [], n = 0, cv = document.createElement('canvas');
    document.body.appendChild(cv);
    [330, 370, 420, 700, 860].forEach(function (w) {
      cv.style.cssText = 'display:block;width:' + w + 'px;height:290px';
      Model.all().filter(function (c) { return c.clear; }).forEach(function (c) {
        var t = NMRPlot.draw(cv, NMRPlot.build(c, 5), {}).tags;
        n++;
        t.forEach(function (x, k) {
          if (x.x - x.w / 2 < 0 || x.x + x.w / 2 > w) out.push(c.id + ' at ' + w + ': an integration value is cut off');
          if (k && x.x - x.w / 2 - (t[k - 1].x + t[k - 1].w / 2) < 4) out.push(c.id + ' at ' + w + ': two integration values touch');
        });
      });
    });
    return { n: n, out: out };
  });
  console.log('Integration values: ' + tags.n + ' spectra drawn, ' + tags.out.length + ' with a problem');
  problems = problems.concat(tags.out);
  await browser.close();
  srv.server.close();
  if (problems.length) { console.log(problems.slice(0, 40).join('\n')); console.log(problems.length + ' problem(s)'); process.exit(1); }
  console.log('Layout passed.');
})().catch(function (e) { console.error(e); process.exit(1); });
