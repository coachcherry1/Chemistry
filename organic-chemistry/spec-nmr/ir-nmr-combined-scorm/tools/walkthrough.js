/* walkthrough.js: plays the whole activity in Chromium against a fake LMS.
 *
 *   node tools/walkthrough.js            the source (src/)
 *   SHOTS=dir node tools/walkthrough.js  also saves a screenshot of every view
 *   DARK=1                               in dark mode
 *
 * Run 1: the first graded answer of every problem is wrong, then right; a
 * reload in the middle of a Level 3 problem (after a wrong answer) must
 * resume there with the wrong answer still struck and counted. The score
 * sent to the LMS must be first-try right / graded. Run 2: a retake, all
 * right: the best score is kept. Run 3: the web version, with no LMS. Run 4:
 * a teacher link, and the case-file lines that point at the spectra. */
'use strict';
var path = require('path'), fs = require('fs');
var chromium = require('playwright').chromium;
var D = require('./drive.js');

var SRC = process.env.SRC_DIR || 'src';
var SHOTS = process.env.SHOTS || '';
var problems = [];
function check(ok, what) { if (!ok) problems.push(what); console.log((ok ? '  ok   ' : '  FAIL ') + what); }

(async function () {
  var srv = await D.serve(SRC);
  var browser = await chromium.launch();
  var ctx = await browser.newContext({ viewport: { width: 1366, height: 650 }, colorScheme: process.env.DARK ? 'dark' : 'light' });
  var page = await ctx.newPage();
  var errors = [];
  page.on('pageerror', function (e) { errors.push(e.message); });
  page.on('console', function (m) { if (m.type() === 'error') errors.push(m.text()); });
  var frame = function () { return page.frame({ url: /index\.html/ }); };
  var shot = 0;
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  async function onView(tag) {
    if (!SHOTS) return;
    shot++;
    if (shot % 3 && !/wrong|done|screen-(card|level|results)/.test(tag)) return;
    await page.screenshot({ path: path.join(SHOTS, String(shot).padStart(3, '0') + '-' + tag + '.png') });
  }

  /* ---------------- run 1: wrong first answers, a reload mid-problem */
  console.log('Run 1: a student in the LMS, first answers wrong, a reload in Level 3');
  await page.goto(srv.base + '/harness.html');
  await page.waitForTimeout(300);
  var reloaded = false;
  var drv = new D.Driver(page, frame, {
    onView: onView,
    wrongFirst: function (c) { return c.q === 0 || (c.kind === 'pick' && c.level === 2) || c.kind === 'build'; },
    afterWrong: async function (d) {
      var c = await d.current();
      if (reloaded || !c || c.level !== 3) return;
      reloaded = true;
      var before = await frame().evaluate(function () { return JSON.stringify(Game.state().it); });
      await page.reload();
      await page.waitForTimeout(400);
      var welcome = await frame().locator('.screen .keyterms').innerText();
      check(/Welcome back/.test(welcome) && /Level 3/.test(welcome), 'a reload in Level 3 is met with "Welcome back" and the place: ' + welcome.slice(0, 90));
      await frame().click('.screen .actions .primary');
      var after = await frame().evaluate(function () { return JSON.stringify(Game.state().it); });
      check(before === after, 'the problem resumes where it was, the wrong answer still counted');
      var struck = await frame().locator('.opt.struck, .cand.struck').count();
      check(struck >= 1, 'the wrong answer is still struck out after the reload');
    }
  });
  await drv.screens();
  await onView('results');
  var lms = await page.evaluate(function () { return window.lmsData; });
  if (process.env.DEBUG) console.log(JSON.stringify(await frame().evaluate(function () { return Game.state().tally; })), drv.log.join(' '));
  var expect = Math.round(100 * (drv.graded - drv.expectWrong) / drv.graded);
  console.log('  graded answers: ' + drv.graded + ', wrong first: ' + drv.expectWrong + ', expected score ' + expect);
  check(lms['cmi.core.lesson_status'] === 'completed', 'lesson_status is completed at the results');
  check(+lms['cmi.core.score.raw'] === expect, 'score.raw ' + lms['cmi.core.score.raw'] + ' is first-try right / graded (' + expect + ')');
  check((lms['cmi.suspend_data'] || '').length < 4096, 'suspend_data is ' + (lms['cmi.suspend_data'] || '').length + ' characters, under 4096');
  check(reloaded, 'the reload test ran');
  var shown = await frame().locator('.score-big').innerText();
  check(shown === expect + '%', 'the results page shows ' + shown);
  var stored = await frame().evaluate(function () { return localStorage.getItem('irnmr-state'); });
  check(!stored, 'nothing is written to localStorage inside the LMS');

  /* ---------------- run 2: a retake, all right; the best is kept */
  console.log('Run 2: a retake, every answer right');
  await frame().click('.screen .actions .primary');
  var drv2 = new D.Driver(page, frame, { onView: onView });
  await drv2.screens();
  lms = await page.evaluate(function () { return window.lmsData; });
  check(+lms['cmi.core.score.raw'] === 100, 'the retake scores 100 and the LMS keeps it: ' + lms['cmi.core.score.raw']);
  var plan1 = await frame().evaluate(function () { return JSON.stringify(Game.state().plan); });
  check(plan1.length > 20, 'the retake drew its own problems');

  /* ---------------- run 3: the web version, no LMS */
  console.log('Run 3: the web version, no LMS');
  var page3 = await ctx.newPage();
  page3.on('pageerror', function (e) { errors.push(e.message); });
  await page3.goto(srv.base + '/' + SRC + '/index.html');
  await page3.waitForTimeout(300);
  var badge = await page3.locator('#lms').innerText();
  check(/Standalone/.test(badge), 'with no LMS the badge reads "' + badge + '"');
  var drv3 = new D.Driver(page3, function () { return page3.mainFrame(); }, {});
  await drv3.screens();
  var saved = await page3.evaluate(function () { return (localStorage.getItem('irnmr-state') || '').length; });
  check(saved > 0, 'standalone progress is kept in localStorage (' + saved + ' characters)');
  await page3.reload();
  await page3.waitForTimeout(300);
  check(/Welcome back/.test(await page3.locator('.screen').innerText()), 'standalone: a reload says welcome back');

  /* ---------------- a case-file line lights the band or the peak it came from */
  console.log('Run 4: a teacher link, and the case file points at the spectra');
  await page3.goto(srv.base + '/' + SRC + '/index.html?compound=ethylacetate&level=3');
  await page3.waitForTimeout(300);
  var d4 = new D.Driver(page3, function () { return page3.mainFrame(); }, {});
  var lit = {};
  for (var c4; (c4 = await d4.current()) && !c4.done;) {
    if (c4.kind === 'piece' || c4.kind === 'pick') {
      await page3.locator('.caseline').first().click();
      lit[c4.kind] = await page3.evaluate(function () {
        return document.getElementById('irCanvas').getBoundingClientRect().height > 100 && document.querySelector('.caseline').getAttribute('aria-pressed') === 'true';
      });
      await page3.locator('.caseline').first().click();
      if (c4.kind === 'pick') { check(await page3.locator('.cand').first().isVisible(), 'the candidates come back when the IR line is closed'); break; }
    }
    await d4.clickOpt(c4.right[0]);
    await d4.click('.submit-answer');
    await d4.cont();
  }
  check(lit.piece, 'pressing the IR line enlarges the IR while reading a signal');
  check(lit.pick, 'pressing the IR line brings the IR back while the candidates are shown');

  check(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''));
  await browser.close();
  srv.server.close();
  console.log(problems.length ? '\n' + problems.length + ' problem(s)' : '\nWalkthrough passed.');
  process.exit(problems.length ? 1 : 0);
})().catch(function (e) { console.error(e); process.exit(1); });
