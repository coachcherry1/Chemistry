/* node tools/layout.js: everything a student works with fits a school Chromebook without scrolling or zooming.
 *
 * Every question is opened in the page, at 1366 x 650 (the browser window) and 1366 x 520 (Schoology's frame), and measured
 *   while it is answered, after a wrong answer (the longest feedback), with the answer shown and the line that says when it
 *   comes back, and with every line open.
 * The question, its picture and the button that goes on have to be inside the window. Then the home screen, the rules, the
 * results with the buzzer report, the clocks and a narrow window, light and dark. The four parts run at the same time, in under a minute.
 */
const path = require('path');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const URL = 'file://' + path.join(__dirname, '..', 'src', 'index.html');
const SIZES = [[1366, 650], [1366, 520]];
const LOWEST = [140, 110];
const bad = [];

/* runs inside the page: one question after another, every state */
function measure(args) {
  const [from, step, lowest] = args, out = [], H = window.innerHeight, items = DATA.items.concat(DATA.demo);
  const stat = { n: 0, low: 1e9, beside: 0, pics: 0, sum: 0, small: 0 };
  const inside = (q, state, sel) => { const e = document.querySelector(sel); if (!e || !e.getClientRects().length) { out.push(q.id + ' ' + state + ': no ' + sel); return; } const r = e.getBoundingClientRect(); if (r.bottom > H + 1 || r.top < 0) out.push(q.id + ' ' + state + ': ' + sel + ' ends ' + Math.round(r.bottom - H) + ' px below the window'); };
  const wide = (q, state) => {
    if (document.documentElement.scrollWidth > window.innerWidth) out.push(q.id + ' ' + state + ': the page is wider than the window');
    document.querySelectorAll('#stage .panel, #stage .choice, #stage .step, #stage .answer, #stage .btnrow, #stage .verdict').forEach((e) => { if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') out.push(q.id + ' ' + state + ': ' + e.className + ' is cut off by ' + (e.scrollWidth - e.clientWidth) + ' px'); });
  };
  const pic = (q, state) => { const s = document.querySelector('#pic svg'); if (!q.f) return; if (!s) { out.push(q.id + ' ' + state + ': no picture'); return; } if (document.getElementById('pic').hidden) { out.push(q.id + ' ' + state + ': no room for the picture'); return; } const r = s.getBoundingClientRect(); stat.pics++; stat.sum += r.height; stat.low = Math.min(stat.low, r.height); if (s.closest('#side')) stat.beside++; if (r.height < 140) stat.small++; if (r.height < lowest) out.push(q.id + ' ' + state + ': the picture is ' + Math.round(r.height) + ' px high'); const cap = document.querySelector('#pic figcaption').getBoundingClientRect(); if (cap.bottom > H + 1) out.push(q.id + ' ' + state + ': the picture ends ' + Math.round(cap.bottom - H) + ' px below the window'); };
  const click = (sel) => document.querySelector(sel).click();
  /* a question that asks for the odd one out: what is asked for is in view, the choice has its line, and no true statement is struck through */
  const odd = (q, when, k) => {
    const li = document.querySelector('#choices li[data-k="' + k + '"]'), ask = document.getElementById('askline');
    if (!ask || !ask.offsetParent || !ask.textContent.includes(q.x[0].replace ? q.x[0] : q.x[0][0])) out.push(q.id + ' ' + when + ': what is asked for is not in view');
    if (!li.lastChild.offsetParent || !li.lastChild.textContent) out.push(q.id + ' ' + when + ': choice ' + 'WXYZ'[k] + ' has no line');
    if (/line-through/.test(getComputedStyle(li.querySelector('.ctext')).textDecorationLine)) out.push(q.id + ' ' + when + ': a choice is struck through');
  };
  const type = (v) => { const t = document.getElementById('typed'); t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); };
  for (let i = from; i < items.length; i += step) {
    const q = items[i];
    stat.n++;
    App.open(q, '');
    const un = document.getElementById('uncover'); if (un && un.offsetParent) click('#uncover');
    inside(q, 'answer', '#submit'); inside(q, 'answer', '#qpanel'); inside(q, 'answer', '#pass'); wide(q, 'answer');
    /* the choices come one at a time: all of them now */
    const now = document.getElementById('allnow'); if (now && now.offsetParent) { inside(q, 'answer', '#allnow'); click('#allnow'); }
    /* wrong answers */
    if (q.k === 'mc') {
      for (let k = 0, n = 0; k < 4; k++) if (k !== q.a) { click('.choice[data-k="' + k + '"]'); click('#submit'); n++; if (n < 3) { inside(q, 'after ' + n + ' wrong', '#qpanel'); inside(q, 'after ' + n + ' wrong', '#submit'); wide(q, 'after ' + n + ' wrong'); if (q.x) odd(q, 'after ' + n + ' wrong', k); } }
      inside(q, 'after 3 wrong', '#next'); wide(q, 'after 3 wrong');
      if (q.x) odd(q, 'after 3 wrong', q.a);
      App.open(q, ''); const go = document.getElementById('uncover'); if (go && go.offsetParent) click('#uncover'); const all = document.getElementById('allnow'); if (all && all.offsetParent) click('#allnow');
      [0, 1, 2, 3].filter((k) => k !== q.a).slice(0, 2).concat(q.a).forEach((k) => { click('.choice[data-k="' + k + '"]'); click('#submit'); });
      inside(q, 'right at last', '#next'); wide(q, 'right at last');
      if (q.x) odd(q, 'right at last', q.a);
    } else {
      if (q.k === 'sa') type('zzqx'); else if (q.k === 'rank') q.a.slice().reverse().forEach((n) => click('.choice[data-k="' + (n - 1) + '"]')); else { const only = q.a.length === 1 ? q.a[0] % q.o.length : q.a.length ? q.a[0] - 1 : 0; click('.choice[data-k="' + only + '"]'); }
      click('#submit');
      /* a question that wants a number asks for one before it judges */
      if (App.q().phase === 'answer') { type('987654'); click('#submit'); }
      if (App.q().phase === 'answer') { type('9x + 87y'); click('#submit'); }
      if (App.q().phase === 'fix') {
        /* the longest line that this question can answer with */
        const lines = q.k === 'sa' ? q.fb.map((x) => typeof x === 'string' ? x : x[0]) : [];
        const long = lines.sort((a, b) => b.length - a.length)[0];
        const body = document.querySelector('.verdict .vbody');
        if (long && long.length > (body ? body.innerHTML.length : 0)) { if (body) body.innerHTML = long; else { const p = document.createElement('p'); p.className = 'vbody'; p.innerHTML = long; document.querySelector('.verdict').appendChild(p); } }
        inside(q, 'after a wrong answer', '#submit'); inside(q, 'after a wrong answer', '#showme'); wide(q, 'after a wrong answer');
      } else out.push(q.id + ': a wrong answer led to ' + App.q().phase);
    }
    App.open(q, '1');
    /* in a set it also says when it comes back: the longest of these lines */
    const back = document.createElement('p'); back.className = 'backline'; back.textContent = 'Another question on this idea comes later in this set and in one of your next ones like it.';
    const row = document.querySelector('#side .btnrow'); row.parentNode.insertBefore(back, row); window.dispatchEvent(new Event('resize'));
    if (App.q().phase !== 'done') out.push(q.id + ': the answer is shown, and it goes on to ' + App.q().phase);
    pic(q, 'answer shown'); inside(q, 'answer shown', '#answer'); inside(q, 'answer shown', '#next'); inside(q, 'answer shown', '#qpanel'); wide(q, 'answer shown');
    if (q.k === 'mc') inside(q, 'answer shown', '.choice[data-k="' + q.a + '"]');
    App.open(q, 'all');
    inside(q, 'every line', '#next'); wide(q, 'every line');
  }
  return [out, stat];
}

async function questions(browser, size, part) {
  const p = await browser.newPage({ viewport: { width: size[0], height: size[1] } });
  p.on('pageerror', (e) => bad.push(size + ': ' + e.message));
  await p.goto(URL);
  const [out, stat] = await p.evaluate(measure, [part, 2, LOWEST[SIZES.indexOf(size)]]);
  out.forEach((x) => bad.push(size.join(' x ') + ' ' + x));
  await p.close();
  return stat;
}

async function screens(browser, size, dark) {
  const p = await browser.newPage({ viewport: { width: size[0], height: size[1] }, colorScheme: dark ? 'dark' : 'light' }), at = size.join(' x ');
  p.on('pageerror', (e) => bad.push(at + ': ' + e.message));
  await p.goto(URL + '?seed=5');
  const fits = async (what, sel) => { const r = await p.evaluate((s) => { const e = document.querySelector(s); return [e ? e.getBoundingClientRect().bottom : 1e6, document.documentElement.scrollWidth]; }, sel); if (size[0] > 900 && r[0] > size[1] + 1) bad.push(at + ' ' + what + ': ' + sel + ' ends ' + Math.round(r[0] - size[1]) + ' px below the window'); if (r[1] > size[0]) bad.push(at + ' ' + what + ': wider than the window'); };
  await fits('home', '.home');
  await p.click('.tile[data-cat=earth], .tile[data-cat=es]'); await p.click('input[name=clock][value=regional] + b');
  await fits('home, chosen', '#start');
  await p.click('#rules'); await fits('rules', '#rulesPanel'); await p.click('#rules');
  await p.click('#start');
  await fits('buzzer', '#pass');
  await p.keyboard.press('Space');
  /* the call, the pause and the answer: all in view, and the place to answer never moves */
  const spot = () => p.evaluate(() => Math.round(document.getElementById('submit').getBoundingClientRect().top)), was = await spot();
  for (const at of ['recog', 'begin', 'answer']) { await p.waitForSelector('#call.p-' + at); await fits('after the buzz, ' + at, '#pass'); if (Math.abs(await spot() - was) > 1) bad.push(size.join(' x ') + ' after the buzz, ' + at + ': the place to answer moves by ' + (await spot() - was) + ' px'); }
  /* interrupted before the choices: the box for words, the keys and the letters are all in view, on a toss-up and on a bonus */
  for (const id of ['12.12.5T', 'slant.3B', '15.9.7T']) {
    await p.evaluate((id) => { const S = App.state(), it = DATA.items.find((i) => i.id === id); S.demo = 1; S.cur = { cats: [it.cat], clock: 'regional', hear: 'eye', seq: [[it.n, 0, it.n], [DATA.items[0].n, 0, DATA.items[0].n]], i: 0, res: [] }; App.home(); document.getElementById('resume').click(); App.buzz(); }, id);
    let top = 0;
    for (const f of id.endsWith('T') ? ['recog', 'begin', 'answer'] : ['answer']) { if (id.endsWith('T')) await p.waitForSelector('#call.p-' + f); await fits(id + ' interrupted, ' + f, '#pass'); await fits(id + ' interrupted, ' + f, '#qpanel'); if (top && Math.abs(await spot() - top) > 1) bad.push(at + ' ' + id + ' interrupted, ' + f + ': the place to answer moves'); top = await spot(); }
    if (!await p.locator('#typed').count() || !await p.locator('#choices li.unread').count()) bad.push(at + ' ' + id + ': the interruption is not shown');
    if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, 'cut-' + id + '-' + size.join('x') + (dark ? '-dark' : '') + '.png') });
  }
  await p.evaluate(() => { App.state().cur = null; App.home(); });
  /* a whole set, all passed, to the results */
  await p.evaluate(() => { const S = App.state(); S.demo = 1; });
  await p.reload();
  /* a whole set: a buzz on every other question, and the rest passed */
  for (let n = 0; n < 60 && await p.evaluate(() => !document.getElementById('home')); n++) {
    if (await p.evaluate(() => { const go = document.getElementById('resume') || document.getElementById('start'); if (go) go.click(); return App.view() === 'results'; })) break;
    if (n % 2) { await p.evaluate(() => { const b = document.getElementById('buzz'); if (b) b.click(); }); if (await p.locator('#call').count()) await p.waitForSelector('#call.p-answer'); }
    await p.evaluate((n) => { const pass = document.getElementById('pass'); if (pass) pass.click(); else if (App.q().phase === 'answer') { const q = App.q().it; if (q.k === 'sa') document.getElementById('typed').value = n % 4 ? 'zzqx' : '987654'; else (q.k === 'rank' ? q.a.slice().reverse() : [q.k === 'mc' ? q.a + 1 : 1]).forEach((x) => document.querySelector('.choice[data-k="' + (x - 1) + '"]').click()); for (let k = 0; k < 2 && App.q().phase === 'answer'; k++) document.getElementById('submit').click(); } if (App.q().phase === 'own') document.getElementById('ownno').click(); if (App.q().phase === 'fix') document.getElementById('showme').click(); document.getElementById('next').click(); }, n);
  }
  if (await p.evaluate(() => App.view()) !== 'results') bad.push(at + ': the set did not reach the results');
  await fits('results', '#another');
  if (!await p.locator('#buzreport .buzcard').count()) bad.push(at + ': no buzzer report');
  /* nothing in the report is cut off */
  const cut = async (what) => { (await p.evaluate(() => [...document.querySelectorAll('.buzcard, .mix span, .facts dt, .facts dd, .mixkey li')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.className + ' "' + e.textContent.slice(0, 30) + '"'))).forEach((x) => bad.push(at + ' ' + what + ': cut off: ' + x)); };
  await cut('results'); if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, 'results-' + size.join('x') + (dark ? '-dark' : '') + '.png'), fullPage: true });
  await p.click('#home'); await fits('home, with a report', '#start'); await p.click('#buzall summary'); await fits('home, report open', '#start'); await cut('home'); if (process.env.SHOTS) await p.screenshot({ path: path.join(process.env.SHOTS, 'home-' + size.join('x') + (dark ? '-dark' : '') + '.png'), fullPage: true });
  await p.close();
}

(async () => {
  const browser = await chromium.launch();
  const jobs = [];
  for (const s of SIZES) for (const part of [0, 1]) jobs.push(questions(browser, s, part));
  const stats = await Promise.all(jobs);
  await Promise.all([screens(browser, SIZES[0], false), screens(browser, SIZES[1], false), screens(browser, SIZES[1], true), screens(browser, [412, 860], false)]);
  await browser.close();
  SIZES.forEach((s, k) => { const a = stats[k * 2], b = stats[k * 2 + 1]; console.log(s.join(' x ') + ': ' + (a.n + b.n) + ' questions, ' + (a.pics + b.pics) + ' pictures, ' + (a.beside + b.beside) + ' beside the question, ' + Math.round((a.sum + b.sum) / (a.pics + b.pics)) + ' px high on average, ' + (a.small + b.small) + ' under 140 px, ' + Math.round(Math.min(a.low, b.low)) + ' at least'); });
  if (bad.length) { console.log(bad.slice(0, 80).join('\n')); console.log('LAYOUT: ' + bad.length + ' PROBLEMS'); process.exit(1); }
  console.log('LAYOUT: OK');
})();
