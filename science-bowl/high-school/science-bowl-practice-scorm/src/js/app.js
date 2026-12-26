/* app.js: the screens. Home (category, clock, how to hear it, length), the question, the results.
 *
 * One question goes through these phases:
 *
 *   read    the question is being read; the buzzer works (a clock was chosen)
 *   think   the reading is over and the clock runs
 *   recog   a toss-up only: the student has buzzed and is called on, "A1"
 *   begin   a toss-up only: the natural pause, counted down from 2. It ends by itself, or with the first letter or choice
 *   answer  say it, then type or choose it, with no clock. In Learn a question starts here
 *   own     a close call: the student compares the two answers
 *   fix     the first answer was not right: what that answer really is, a clue, another try with no clock
 *   done    the answer, why, the working, the picture, and Next
 *
 * Nothing is copied from the screen: a missed idea is tested when it comes back, as another question if it has a family.
 *
 * The first answer is recorded and saved the moment it is judged. Everything after it is for learning only.
 */
var App = (function () {
  'use strict';

  var h = UI.h;
  var S = null, Q = null, view = '', rand = Math.random, timer = null, solo = false, notice = '';
  var CAT = {};
  DATA.cats.forEach(function (c) { CAT[c[0]] = c[1]; });
  var KIND = { mc: 'Multiple choice', sa: 'Short answer', all: 'Short answer', rank: 'Short answer' };
  var DEMO = 'demo';

  function $(id) { return document.getElementById(id); }
  /* a line is html, or [html, how it is spoken] */
  function T(x) { return typeof x === 'string' ? x : x[0]; }
  function spoken(x) { return typeof x === 'string' ? x.replace(/<[^>]+>/g, '').replace(/&amp;/g, 'and').replace(/&lt;/g, 'less than').replace(/&gt;/g, 'greater than') : x[1]; }
  function rich(tag, cls, html) { var n = h(tag, { 'class': cls }); n.innerHTML = html; return n; }
  function say(text) { $('live').textContent = ''; setTimeout(function () { $('live').textContent = text; }, 30); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function isToss(it) { return /T$/.test(it.id); }
  /* the phases between a buzz and the end of the answer */
  function buzzedNow() { return Q.timed && (Q.phase === 'recog' || Q.phase === 'begin' || Q.phase === 'answer'); }
  /* interrupted before every choice was read to its end. What was not read stays hidden until the answer is in (the teacher, zip v13) */
  function cutOff() { return !!Q.it.o && buzzedNow() && Q.buzzWord < Q.words - 1; }
  /* rule 3-3: a multiple-choice question can be answered with the words of the choice, too */
  function inWords() { return Q.it.k === 'mc' && cutOff(); }
  /* the box to type in is ready at the buzz: always for a short answer, and here when no choice was read that could be chosen */
  function boxFirst() { return Q.it.k === 'sa' || (inWords() && Q.word < Q.it.w.length); }

  function save() { if (!solo) SCORM.saveState(Sched.pack(S)); }

  /* ------------------------------------------------------------------ home */

  function opts() { return S.opt; }

  function home() {
    halt(); view = 'home'; Q = null;
    var o = opts(), stage = $('stage');
    stage.innerHTML = '';
    top();

    if (S.cur) stage.appendChild(resumeCard());
    if (Sched.rut(S)) stage.appendChild(h('div', { 'class': 'note rut' }, [
      h('span', { text: 'Two sets in a row from one category. A round mixes all six, and choosing the method yourself is part of the skill.' }),
      h('button', { type: 'button', 'class': 'mini', id: 'mixnow', text: 'Pick all six', onclick: function () { o.cats = Sched.CATS.slice(); save(); home(); } })
    ]));

    var tiles = h('div', { 'class': 'tiles' });
    DATA.cats.forEach(function (c) {
      var n = Sched.counts(S, c[0]), t = S.tot[c[0]], on = o.cats.indexOf(c[0]) >= 0;
      tiles.appendChild(h('button', { type: 'button', 'class': 'tile' + (on ? ' on' : ''), 'data-cat': c[0], 'aria-pressed': String(on), onclick: function () {
        var k = o.cats.indexOf(c[0]);
        if (k >= 0) o.cats.splice(k, 1); else o.cats.push(c[0]);
        o.cats = Sched.CATS.filter(function (x) { return o.cats.indexOf(x) >= 0; });
        save(); home(); focusOn('.tile[data-cat="' + c[0] + '"]');
      } }, [
        h('b', { text: c[1] }),
        h('span', { 'class': 'tleft', text: n.left === n.all ? n.all + ' questions' : n.left ? n.left + ' of ' + n.all + ' new' : 'all ' + n.all + ' seen' }),
        n.due ? h('span', { 'class': 'due', text: n.due + ' to review' }) : null,
        t[0] ? h('span', { 'class': 'tpct', text: Math.round(100 * t[1] / t[0]) + '% right first time' }) : null
      ]));
    });
    var allOn = o.cats.length === Sched.CATS.length;
    tiles.appendChild(h('button', { type: 'button', 'class': 'tile all' + (allOn ? ' on' : ''), id: 'allsix', 'aria-pressed': String(allOn), onclick: function () {
      o.cats = allOn ? [] : Sched.CATS.slice(); save(); home(); focusOn('#allsix');
    } }, [h('b', { text: 'All six, mixed' }), h('span', { 'class': 'tleft', text: 'As in a real round' })]));

    var left = h('section', { 'class': 'panel' }, [
      h('h2', {}, [num(1), 'Pick a category, or several']), tiles,
      h('p', { 'class': 'src', text: 'Questions: U.S. Department of Energy, National Science Bowl sample questions, 2018 to 2022. The feedback was written for this activity.' })
    ]);

    var right = h('section', { 'class': 'panel setup' }, [
      h('h2', {}, [num(2), 'Pick a clock']), radios('clock', CONFIG.clocks),
      h('h2', {}, [num(3), 'Pick how to hear it']), radios('hear', CONFIG.hear), voiceRow(),
      h('h2', {}, [num(4), 'How many?']),
      h('div', { 'class': 'startrow' }, [
        h('div', { 'class': 'seg', role: 'group', 'aria-label': 'Number of questions' }, CONFIG.lengths.map(function (n) {
          return h('button', { type: 'button', 'class': 'segb' + (o.len === n ? ' on' : ''), 'data-len': n, 'aria-pressed': String(o.len === n), text: String(n), onclick: function () { o.len = n; save(); home(); focusOn('[data-len="' + n + '"]'); } });
        })),
        h('span', { 'class': 'hint', text: 'Toss-up and bonus in turn' }),
        h('button', { type: 'button', id: 'start', 'class': 'primary big', disabled: !o.cats.length, text: o.cats.length ? 'Start' : 'Pick a category first', onclick: start })
      ])
    ]);
    stage.appendChild(h('div', { 'class': 'home' }, [left, right]));
    var report = buzPanel();
    if (report) stage.appendChild(report);
  }

  function num(n) { return h('span', { 'class': 'num', text: String(n) }); }
  function focusOn(sel) { var n = document.querySelector(sel); if (n) n.focus(); }

  function radios(key, set) {
    return h('div', { 'class': 'cards', role: 'radiogroup' }, Object.keys(set).map(function (k) {
      var on = opts()[key] === k;
      return h('label', { 'class': 'card' + (on ? ' on' : '') }, [
        h('input', { type: 'radio', name: key, value: k, checked: on, onchange: function () { opts()[key] = k; save(); home(); focusOn('input[name=' + key + '][value=' + k + ']'); } }),
        h('b', { text: set[k].name }), h('span', { text: set[k].line })
      ]);
    }));
  }

  function voiceRow() {
    var o = opts();
    if (o.hear === 'eye') return h('p', { 'class': 'hint voice', text: o.clock === 'learn' ? 'No sound. The question is on screen from the start, and the choices follow one at a time.' : 'No sound. The words appear at reading pace, so you can still buzz early.' });
    if (!Voice.ok()) return h('p', { 'class': 'hint voice', id: 'novoice', text: 'This browser has no English voice yet. The words will appear at reading pace instead, and the clocks still work.' });
    var pick = h('select', { id: 'voice', 'aria-label': 'Voice', onchange: function () { o.voice = this.value; Voice.use(o.voice); save(); } }, Voice.list().map(function (v) {
      return h('option', { value: v.name, selected: v.name === Voice.current(), text: v.name.replace(/ \(.*\)$/, '').replace(/^Microsoft /, '') + (/en[-_]US/i.test(v.lang) ? '' : ' (' + v.lang + ')') });
    }));
    var speed = h('select', { id: 'speed', 'aria-label': 'Speed', onchange: function () { o.rate = +this.value; Voice.rate(o.rate); save(); } }, [[0.8, 'Slower'], [1, 'Normal speed'], [1.2, 'Faster']].map(function (r) {
      return h('option', { value: r[0], selected: r[0] === o.rate, text: r[1] });
    }));
    return h('div', { 'class': 'voice' }, [pick, speed, h('button', { type: 'button', 'class': 'mini', id: 'testvoice', text: 'Test the voice', onclick: function () { Voice.say('Toss-up. Chemistry. Short answer. Can you hear this clearly?'); } }),
      window.matchMedia && matchMedia('(pointer: coarse)').matches ? h('p', { 'class': 'hint', id: 'ringer', text: 'No sound? Turn the volume up. On an iPhone, turn the ringer on: silent mode silences the voice.' }) : null]);
  }

  function resumeCard() {
    var C = S.cur, done = C.res.filter(Boolean).length;
    return h('div', { 'class': 'note resume' }, [
      h('span', { text: 'You have a set open: ' + names(C.cats) + ', ' + CONFIG.clocks[C.clock].name + ', ' + (done ? plural(done, 'question', 'questions') + ' answered.' : 'not started.') }),
      h('button', { type: 'button', 'class': 'primary', id: 'resume', text: 'Go on with it', onclick: function () { go(); } })
    ]);
  }

  function names(cats) {
    if (cats.length === Sched.CATS.length) return 'All six categories';
    return cats.map(function (c) { return CAT[c]; }).join(', ');
  }

  /* ---------------------------------------------------------------- a set */

  function start() {
    if (!opts().cats.length) return;
    /* a set left open counts with what was answered in it */
    if (S.cur) { if (S.cur.res.some(Boolean)) Sched.finish(S); S.cur = null; }
    /* the first time, one guided question. It counts as seen, so that it does not come again as a new one */
    var first = S.demo ? null : Sched.guided(S, opts().cats, rand);
    if (first && first.n >= 0) S.seen[first.n] = 1;
    S.cur = Sched.build(S, opts(), rand);
    notice = S.cur.again.length ? 'You have seen every question in ' + S.cur.again.map(function (c) { return CAT[c]; }).join(' and ') + ', so ' + (S.cur.again.length > 1 ? 'those start' : 'it starts') + ' again.' : '';
    delete S.cur.again;
    save();
    if (first) ask(first, DEMO); else go();
  }

  function go() {
    var C = S.cur;
    if (!C) { home(); return; }
    if (C.i >= C.seq.length) { results(); return; }
    var q = C.seq[C.i];
    ask(Sched.BY[q[0]], q[1], q);
  }

  function next() {
    if (!Q || Q.phase !== 'done') return;
    if (Q.kind === DEMO) { S.demo = 1; save(); go(); return; }
    if (solo) { ask(Q.it, 0); return; }
    S.cur.i++;
    save();
    go();
  }

  /* ----------------------------------------------------------- the top bar */

  function top() {
    var on = view === 'set' && !solo;
    $('leave').hidden = !on;
    var t = $('track');
    t.innerHTML = '';
    if (!on || !S.cur || Q.kind === DEMO) return;
    var C = S.cur, n = 0, total = C.seq.filter(function (q) { return q[1] !== 2; }).length, here = 0;
    var dots = h('span', { 'class': 'dots', 'aria-hidden': 'true' });
    C.seq.forEach(function (q, k) {
      if (q[1] !== 2) n++;
      if (k === C.i) here = n;
      var r = C.res[k];
      dots.appendChild(h('i', { 'class': 'dot' + (q[1] === 2 ? ' ret' : '') + (r ? r.v === 'right' ? ' ok' : ' no' : '') + (k === C.i ? ' cur' : '') }));
    });
    t.appendChild(h('span', { 'class': 'where', text: C.seq[C.i] && C.seq[C.i][1] === 2 ? 'Back again' : 'Question ' + here + ' of ' + total }));
    t.appendChild(dots);
  }

  /* --------------------------------------------------------- one question */

  function script(it) {
    var out = [], i = 0, buf = '', marks = [];
    out.push({ text: (isToss(it) ? 'Toss-up. ' : 'Bonus. ') + CAT[it.cat] + '. ' + KIND[it.k] + '.', marks: [], intro: true });
    function flush(o) { if (buf) out.push({ text: buf, marks: marks, choice: !!o }); buf = ''; marks = []; }
    function word(t, lead) {
      var s = (lead || '') + spoken(t);
      if (buf) buf += ' ';
      marks.push([buf.length, i++]);
      buf += s;
      if ((/[.?!:;]["”)]*$/.test(s) && buf.length > 40) || (/,$/.test(s) && buf.length > 130) || buf.length > 200) flush(i > it.w.length);
    }
    it.w.forEach(function (t) { word(t); });
    flush();
    (it.o || []).forEach(function (o, k) {
      o.forEach(function (t, x) { word(t, x ? '' : (it.k === 'mc' ? 'WXYZ'[k] : k + 1) + ': '); });
      if (buf && !/[.?!:;,]$/.test(buf)) buf += '.';
      flush(true);
    });
    return out;
  }

  function ask(it, kind, q) {
    halt();
    view = 'set';
    var set = kind === DEMO || solo ? { clock: solo ? 'learn' : opts().clock, hear: solo ? 'eye' : opts().hear } : S.cur;
    var clock = CONFIG.clocks[set.clock], hear = set.hear;
    if (hear === 'ear' && !Voice.ok()) hear = 'both';
    Q = { it: it, kind: kind, clock: clock, clockId: set.clock, hear: hear, timed: !!clock.tossup, phase: '', word: -1, buzz: null, buzzWord: null,
      parent: q ? q[2] : it.n, known: !!q && Sched.known(S, q),
      sel: null, picks: [], struck: {}, said: '', asked: 0, clue: false, tries: 0, first: null, why: '', line: null, covered: it.k === 'mc' && !it.open && !clock.tossup, own: 0, t0: 0, limit: 0, called: false };
    var words = it.w.length + (it.o || []).reduce(function (a, o) { return a + o.length; }, 0);
    Q.words = words;

    var stage = $('stage');
    stage.innerHTML = '';
    top();
    if (kind === DEMO) stage.appendChild(h('div', { 'class': 'note coach', id: 'coach' }));
    else if (notice) { stage.appendChild(h('div', { 'class': 'note', text: notice })); notice = ''; }
    stage.appendChild(h('div', { 'class': 'play' }, [question(), h('section', { 'class': 'panel side', id: 'side' })]));

    var old = kind !== DEMO && !solo && S.cur.res[S.cur.i];
    if (old) {
      /* the page was closed after this one was answered: show the answer, and go on */
      Q.first = old.v; Q.own = old.own; Q.buzz = old.b; Q.reopened = true;
      done();
      return;
    }
    if (Q.timed) phase('read'); else phase('answer');
    /* read by the student, with no clock: the question is there from the start, and the choices follow one at a time */
    if (hear === 'eye' && !Q.timed) Q.word = it.o ? it.w.length - 1 : words;
    tell(Q.covered ? 'question' : 'all');
    paint();
  }

  /* reads the question, the choices, or both, aloud or at reading pace, and brings the words and the choices in as it goes.
     Covered choices are not read either: they come one at a time once the student has thought of an answer */
  function tell(part, again) {
    var end = part === 'question' ? Q.it.w.length : Q.words, silent = Q.hear === 'eye';
    if (silent && Q.word >= end - 1) { Q.reading = false; return; }
    Q.reading = true;
    Voice.read(script(Q.it).filter(function (c) { return part === 'all' ? !again || !c.intro : part === 'choices' ? c.choice : !c.choice && (!again || !c.intro); }),
      { silent: silent, onword: heard, onend: function () { Q.reading = false; heard(end === Q.words ? end : end - 1); if (end === Q.words) readDone(); paint(); } });
  }

  /* the last word that can be on screen now: covered choices come later */
  function last() { return Q.covered ? Q.it.w.length - 1 : Q.words - 1; }

  function uncover() {
    Q.covered = false;
    Q.word = Math.max(Q.word, Q.it.w.length - 1);
    tell('choices');
    paint();
  }

  /* for a student who does not want to wait. The voice goes on */
  function showAll() {
    if (Q.hear === 'eye') { Voice.stop(); Q.reading = false; }
    Q.word = last();
    paint();
  }

  /* one button at a time: all of it now while it is coming, read it again when it is there */
  function slots() {
    var all = $('allnow'), again = $('again');
    if (!all) return;
    /* in silence a choice comes whole, with its first word */
    var end = Q.hear === 'eye' && Q.it.o && !Q.covered ? Q.words - Q.it.o[Q.it.o.length - 1].length : last();
    var coming = Q.hear !== 'ear' && Q.reading && Q.word < end;
    all.hidden = !coming;
    if (again) again.hidden = coming;
  }

  function heard(w) {
    if (!Q || w <= Q.word) return;
    Q.word = w;
    /* the voice failed while the words were hidden: show them */
    if (Q.hear === 'ear' && !Voice.ok()) { Q.hear = 'both'; paint(); }
    else reveal_words();
  }

  function readDone() {
    if (Q.phase !== 'read') return;
    Q.t0 = Date.now();
    Q.limit = isToss(Q.it) ? Q.clock.tossup : Q.clock.bonus;
    phase('think');
    tick();
  }

  function halt() { Voice.stop(); clearInterval(timer); timer = null; }

  /* the clocks: the thinking clock, the moment before the buzz is recognized, and the pause after that */
  function tick() {
    clearInterval(timer);
    timer = setInterval(run, 100);
    run();
  }
  function run() {
    if (!Q || !Q.limit) { clearInterval(timer); return; }
    var left = Q.limit - (Date.now() - Q.t0) / 1000;
    var ring = $('ring'), sec = $('sec');
    if (ring && Q.phase !== 'recog') ring.style.strokeDashoffset = String((1 - Math.max(0, left) / Q.limit) * 339.3);
    if (sec) sec.textContent = String(Math.max(0, Math.ceil(left)));
    if (Q.phase === 'think' && !isToss(Q.it) && left <= 5 && !Q.called) {
      Q.called = true;
      $('side').classList.add('hurry');
      var c = $('clockline'); if (c) c.textContent = 'seconds left. Begin your answer.';
      if (Q.hear !== 'eye') Voice.say('5 seconds');
    }
    if (left > 0) return;
    clearInterval(timer);
    Q.limit = 0;
    if (Q.phase === 'think') { miss('time'); if (Q.hear !== 'eye') Voice.say('Time.'); }
    else if (Q.phase === 'recog') {
      Q.t0 = Date.now(); Q.limit = CONFIG.pause;
      phase('begin');
      if ($('typed') && $('typed').value.trim()) begin(); else tick();
    } else if (Q.phase === 'begin') begin();
  }

  function buzz() {
    if (!Q || (Q.phase !== 'read' && Q.phase !== 'think')) return;
    clearInterval(timer);
    var z = Q.it.z, asked = Q;
    Q.buzzWord = Q.phase === 'read' ? Q.word : Q.words;
    /* seconds after the reading; or -3 before the deciding words, -2 during them, -1 after them and before the end */
    Q.buzz = Q.phase === 'think' ? Math.round((Date.now() - Q.t0) / 100) / 10 : Q.buzzWord < z[0] ? -3 : Q.buzzWord < z[1] ? -2 : -1;
    Voice.stop();
    /* a bonus has no buzzer: the captain begins to answer, and the clock stops */
    if (!isToss(Q.it)) { Q.limit = 0; phase('answer'); return; }
    Q.t0 = Date.now(); Q.limit = CONFIG.recognize;
    /* called on as in a round: "A1", at normal speed whatever the reading speed. The pause starts when it has been said */
    if (Q.hear !== 'eye') {
      Voice.buzz();
      if (Voice.ok()) Q.limit = CONFIG.recognizeMost;
      setTimeout(function () {
        if (Q !== asked || Q.phase !== 'recog') return;
        Voice.say(CONFIG.player, function () { if (Q === asked && Q.phase === 'recog') Q.limit = CONFIG.recognize; }, 1);
      }, 350);
    }
    phase('recog');
    say(CONFIG.player);
    tick();
  }

  /* the pause is over, or the student did not need all of it: typing the answer has no limit */
  function begin() {
    if (!Q || Q.phase !== 'begin') return;
    Q.limit = 0; clearInterval(timer);
    phase('answer');
  }

  /* ------------------------------------------------------------- answering */

  function submit() {
    if (!Q || (Q.phase !== 'answer' && Q.phase !== 'fix')) return;
    var it = Q.it, r;
    Q.msg = '';
    if (Q.phase === 'answer') Q.at = Q.timed ? Q.buzzWord : Q.word;
    Q.free = false;
    if (inWords() && $('typed').value.trim()) {
      /* the words of a choice: judged as that choice. Words that are in none of them are a wrong answer */
      Q.said = $('typed').value.trim();
      r = Judge.choice(it, Q.said);
      if (r.k >= 0) { Q.sel = r.k; Q.said = 'WXYZ'[r.k] + ') ' + strip(option(it, r.k)); if (r.v === 'wrong') r.line = it.no[r.k]; }
      else Q.free = true;
    } else if (it.k === 'mc') {
      if (Q.sel === null) return;
      Q.said = 'WXYZ'[Q.sel] + ') ' + strip(option(it, Q.sel));
      r = Q.sel === it.a ? { v: 'right' } : { v: 'wrong', line: it.no[Q.sel] };
    } else if (it.k === 'sa') {
      Q.said = ($('typed').value || '').trim();
      r = Judge.check(it, Q.said);
      if (r.fb !== undefined) r.line = it.fb[r.fb]; else if (r.msg) r.line = Judge.say(r);
      if (r.first && r.v === 'wrong' && !r.line) r.line = Judge.SAY.first;
    } else {
      r = Judge.pick(it, Q.picks);
      if (it.k === 'all' && !Q.picks.length) r = Q.none ? (it.a.length ? { v: 'wrong', msg: 'none' } : { v: 'right' }) : { v: 'empty' };
      Q.said = Q.none ? 'none of them' : Q.picks.join(', ');
      if (r.msg) r.line = r.msg === 'none' ? 'At least one of them belongs.' : Judge.say(r);
    }
    if (r.v === 'empty') { Q.msg = it.k === 'sa' ? 'Type an answer first.' : 'Choose an answer first.'; message(); focusAnswer(); return; }
    if (r.v === 'form') {
      /* the right idea in the wrong form is asked for again once; a second time it counts as a wrong answer */
      if (Q.phase === 'fix' || !Q.asked) { Q.asked++; Q.msg = r.line || 'Say it another way.'; message(); focusAnswer(true); return; }
      r = { v: 'wrong', line: r.line };
    }
    Q.line = r.line || null;
    Q.spell = r.spell;
    if (it.k === 'all' || it.k === 'rank') Q.tried = Q.picks.slice();
    if (r.v === 'close') { closeCall(); return; }
    if (Q.phase === 'answer') { if (r.v === 'right') hit(); else miss('wrong'); }
    else second(r.v === 'right');
  }

  function hit() {
    record('right');
    Q.first = 'right';
    done();
  }

  /* the first answer was wrong, or there was none */
  function miss(v) {
    record(v);
    Q.first = v;
    Voice.stop();
    if (Q.it.k === 'mc' && v === 'wrong' && Q.sel !== null) Q.struck[Q.sel] = 1;
    Q.sel = null; Q.covered = false;
    Q.clue = v !== 'time';
    phase('fix');
    say(v === 'time' ? 'Time.' : v === 'pass' ? 'Here is a clue.' : Q.why === 'stall' ? 'A buzz with no answer counts as a wrong answer.' : 'Not that one. ' + (Q.line ? spoken(Q.line) : ''));
  }

  function second(right) {
    Q.tries++;
    if (right) { Q.late = true; done(); return; }
    if (Q.it.k === 'mc') {
      Q.struck[Q.sel] = 1; Q.sel = null; Q.clue = true;
      /* one choice is left: there is nothing more to decide */
      if (Object.keys(Q.struck).length < 3) { phase('fix'); return; }
    } else if (!Q.clue) { Q.clue = true; phase('fix'); return; }
    Q.twice = true;
    done();
  }

  function closeCall() {
    Q.from = Q.phase;
    /* recorded as a miss until the student has decided, so that closing the page gains nothing */
    if (Q.phase === 'answer') record('wrong', true);
    phase('own');
  }

  function decide(same) {
    var first = Q.from === 'answer';
    if (same) {
      if (first) { if (Q.kind !== DEMO && !solo) { Sched.overrule(S); save(); report(true); } Q.first = 'right'; Q.own = 1; }
      else Q.late = true;
      done();
      return;
    }
    Q.line = null;
    if (first) { Q.first = 'wrong'; if (Q.kind !== DEMO && !solo) { Sched.comeBack(S, rand); save(); report(false); top(); } }
    done();
  }

  /* the student is sure that the computer misread a first answer */
  function claim() {
    Q.said = Q.firstSaid; Q.free = Q.firstFree;
    if (Q.kind !== DEMO && !solo) { Sched.overrule(S); Sched.stay(S.cur); save(); report(true); }
    Q.first = 'right'; Q.own = 1; Q.claimed = true;
    done();
  }
  function canClaim() { return (Q.it.k === 'sa' || Q.firstFree) && Q.first === 'wrong' && !Q.reopened && !Q.why && !Q.claimed && Q.firstLine === null && !!Q.firstSaid; }

  function record(v, quiet) {
    Q.firstSaid = v === 'wrong' ? Q.said : ''; Q.firstLine = Q.line; Q.firstFree = !!Q.free;
    if (Q.kind === DEMO || solo) return;
    var C = S.cur, graded = C.seq[C.i][1] !== 2;
    /* a question met before, answered right ahead of the words that settle it: the question was remembered, not the idea */
    Q.memory = v === 'right' && Q.known && Q.at < Q.it.z[0];
    Sched.record(S, { v: v, own: 0, b: Q.timed ? Q.buzz : null, stall: Q.why === 'stall' ? 1 : 0, memory: Q.memory });
    if (v !== 'right' && !quiet && graded) Sched.comeBack(S, rand);
    save();
    if (!quiet) report(v === 'right', v);
    top();
  }

  function report(right, v) {
    var C = S.cur;
    if (C.seq[C.i][1] === 2) return;
    var it = Q.it, ans = it.k === 'mc' ? 'WXYZ'[it.a] : strip(T(it.ans));
    var said = v === 'time' ? 'no answer: time' : v === 'pass' ? 'no answer: did not know' : it.k === 'mc' && Q.said && !Q.free ? Q.said[0] : Q.said || 'no answer';
    if (!v) said += ' (own call)';   /* only decide() and claim() report without a verdict: the student compared the answers */
    SCORM.recordAnswer('SB-' + it.id.replace(/\./g, '-') + '-set' + (S.sets + 1), said, ans, right, it.k === 'mc' && !Q.free ? 'choice' : 'fill-in');
  }

  function strip(html) { return html.replace(/<sup>/g, '^').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'); }
  function option(it, k) { return it.o[k].map(T).join(' '); }

  function done() {
    Voice.stop();
    clearInterval(timer);
    Q.limit = 0; Q.covered = false; Q.word = Q.words; Q.msg = '';
    if (Q.it.k === 'mc') Q.sel = Q.it.a;
    if (Q.it.k === 'all' || Q.it.k === 'rank') Q.picks = Q.it.a.slice();
    phase('done');
  }

  /* ------------------------------------------------------------- the left */

  function question() {
    var it = Q.it, i = 0;
    function token(t) { return rich('span', 'w', T(t)); }
    function run(ts) {
      var n = h('span', { 'class': 'run' });
      ts.forEach(function (t, k) { if (k) n.appendChild(document.createTextNode(' ')); var w = token(t); w.setAttribute('data-i', i++); n.appendChild(w); });
      return n;
    }
    var tags = h('div', { 'class': 'tags' }, [
      h('span', { 'class': 'tag ' + (isToss(it) ? 'toss' : 'bonus'), text: isToss(it) ? 'Toss-up' : 'Bonus' }),
      h('span', { 'class': 'tag', text: CAT[it.cat] }), h('span', { 'class': 'tag', text: KIND[it.k] }),
      Q.kind === DEMO ? h('span', { 'class': 'tag back', text: 'Try one first: not counted' }) : Q.kind === 2 ? h('span', { 'class': 'tag back', text: (it.n === Q.parent ? 'Back again' : 'Same idea again') + ': not counted' }) : Q.kind === 1 ? h('span', { 'class': 'tag back', text: it.n === Q.parent ? 'Review' : 'Review: same idea' }) : null,
      it.va === 2 ? h('span', { 'class': 'tag', id: 'variation', text: 'Variation', title: 'Written for this activity. It is not a question of the Department of Energy.' }) : null
    ]);
    var text = h('p', { 'class': 'qtext', id: 'qtext' }, [run(it.w)]);
    var box = h('section', { 'class': 'panel qpanel', id: 'qpanel' }, [tags,
      h('div', { 'class': 'listen', id: 'listen', hidden: true }, [h('span', { 'class': 'bars', 'aria-hidden': 'true' }, [h('i'), h('i'), h('i'), h('i')]), h('span', { id: 'listentext' })]), text]);
    if (it.o) {
      /* a question that asks for the odd one out: a true statement is never struck through, and what is asked for stays in view */
      if (it.x) box.appendChild(h('p', { 'class': 'askline', id: 'askline', hidden: true }, [h('b', { text: 'Asked for: ' }), rich('span', '', T(it.x[0]) + '.')]));
      var list = h('ul', { 'class': 'choices ' + it.k + (it.x ? ' odd' : ''), id: 'choices' });
      it.o.forEach(function (o, k) {
        var btn = h('button', { type: 'button', 'class': 'choice', 'data-k': k, onclick: function () { choose(k); } }, [h('b', { 'class': 'key', text: it.k === 'mc' ? 'WXYZ'[k] : String(k + 1) }), h('span', { 'class': 'ctext' }, [run(o), h('span', { 'class': 'notread', text: 'not read' })]), h('span', { 'class': 'mark', 'aria-hidden': 'true' })]);
        list.appendChild(h('li', { 'data-k': k }, [btn, h('p', { 'class': 'line' })]));
      });
      box.appendChild(list);
      box.appendChild(h('p', { 'class': 'coverline', id: 'coverline', hidden: true }, [
        h('span', { text: 'Four choices are covered. Think of an answer first. ' }),
        h('button', { type: 'button', 'class': 'mini', id: 'uncover', text: 'Show the choices', onclick: uncover })
      ]));
    }
    box.appendChild(h('p', { 'class': 'buzzline', id: 'buzzline', hidden: true }));
    box.appendChild(h('div', { id: 'pic' }));
    return box;
  }

  function choose(k) {
    var it = Q.it;
    if ($('choices').children[k].classList.contains('off')) return;
    if (Q.phase === 'begin') begin();
    if (Q.phase !== 'answer' && Q.phase !== 'fix') return;
    if (it.k === 'mc') { if (Q.struck[k]) return; Q.sel = k; if ($('typed')) $('typed').value = ''; }
    else {
      Q.none = false;
      var at = Q.picks.indexOf(k + 1);
      if (at >= 0) Q.picks.splice(at, 1); else Q.picks.push(k + 1);
    }
    Q.msg = '';
    paint();
  }

  /* where the student buzzed, and whether that was the place to do it */
  function buzzNote() {
    var it = Q.it, end = it.z[1], early = Q.buzz !== null && Q.buzz < 0, last = end >= it.w.length - 1 && !(it.o && it.o.length);
    var key = 'The marked words settle it';
    if (Q.memory) return 'You answered before the marked words, the ones that settle it. You remembered the question, so this one comes back ' + later() + '.';
    if (!Q.timed || Q.reopened || Q.kind === 2 && Q.buzz === null) return key + (last ? ', and they come last.' : '.');
    if (Q.first === 'time') return key + '. Have an answer ready when you hear them.';
    if (Q.first === 'pass') return key + '.';
    if (Q.first === 'right') {
      if (Q.buzz === -1) return 'You buzzed as soon as the question was settled. Good buzz.';
      if (early) return 'You buzzed before the marked words were over, and it paid off this time. They are what settles it.';
      return last ? key + ', and they come last: this one has to be heard to the end.' : key + '. You could have ' + (isToss(it) ? 'buzzed' : 'begun') + ' there' + (Q.buzz > 0.5 ? ', and you took ' + Q.buzz.toFixed(1) + ' s after the end.' : '.');
    }
    if (early) return (Q.buzz < -1 ? 'You buzzed before the marked words were over. They settle it, so wait for them.' : key + ', and you had heard them.') + (isToss(it) ? ' In a round, a wrong interruption gives the other team 4 points and a chance at 14 more.' : '');
    return key + '.';
  }

  /* the words and the choices that have been read so far */
  function reveal_words() {
    var P = Q.phase, buzzed = buzzedNow(), coming = P === 'read' || P === 'think' || P === 'answer' || buzzed;
    var hide = coming && (Q.timed || Q.hear !== 'eye');
    var ws = $('qpanel').querySelectorAll('.w');
    /* after a buzz nothing more is shown: the rest was never read */
    for (var k = 0; k < ws.length; k++) ws[k].classList.toggle('off', hide && k > Q.word);
    slots();
    if (!Q.it.o) return;
    /* a choice comes, box and letter too, when its first word is read. After a buzz the letters are there without the words: a letter
       can be given for a choice that was not read, as in a round */
    var waiting = P !== 'answer' && P !== 'begin' && P !== 'fix';
    [].forEach.call($('choices').children, function (li, k) {
      var unread = coming && +li.querySelector('.w').getAttribute('data-i') > Q.word, off = unread && !buzzed;
      li.classList.toggle('off', off);
      li.classList.toggle('unread', unread && buzzed);
      li.firstChild.disabled = off || waiting || !!Q.struck[k];
    });
  }

  function paint() {
    if (!Q) return;
    var it = Q.it, P = Q.phase, box = $('qpanel'), judged = P === 'fix' || P === 'own' || P === 'done', shown = P === 'done';
    var hidden = Q.hear === 'ear' && !judged && !Q.peek;
    $('qtext').hidden = hidden;
    box.parentNode.classList.toggle('told', judged);
    $('listen').hidden = !hidden;
    if (hidden) {
      $('listentext').textContent = P === 'read' || (P === 'answer' && Q.reading && !Q.timed) ? 'Listen. The words stay hidden until you answer.' : 'The words appear after your answer.';
      $('listen').classList.toggle('on', P === 'read' || (!Q.timed && !!Q.reading));
    }
    reveal_words();
    var ws = box.querySelectorAll('.w');
    for (var k = 0; k < ws.length; k++) {
      ws[k].classList.toggle('key', shown && k >= it.z[0] && k <= it.z[1]);
      ws[k].classList.toggle('unheard', judged && Q.timed && Q.buzz !== null && Q.buzz < 0 && !Q.reopened && k > Q.buzzWord);
      ws[k].classList.toggle('stop', shown && Q.timed && Q.buzz !== null && Q.buzz < 0 && !Q.reopened && k === Q.buzzWord);
    }
    var b = $('buzzline');
    b.hidden = !shown;
    if (shown) b.textContent = buzzNote();

    if (it.o) {
      var list = $('choices'), lines = it.k === 'mc' ? it.no : it.why;
      list.hidden = Q.covered;
      $('coverline').hidden = !Q.covered;
      list.classList.toggle('blind', hidden);
      var fold = shown && it.f && it.k === 'mc' && !Q.unfold;
      if (it.x) { $('askline').hidden = !(shown || Object.keys(Q.struck).length); lines = lines.slice(); lines[it.a] = it.x[1]; }
      it.o.forEach(function (o, k) {
        var li = list.children[k], btn = li.firstChild, line = li.lastChild, mark = btn.lastChild, on, right, cls = '';
        if (it.k === 'mc') {
          on = Q.sel === k; right = shown && k === it.a;
          if (Q.struck[k]) cls = 'struck'; else if (right) cls = 'right'; else if (on) cls = 'selected';
          mark.textContent = Q.struck[k] ? '✗' : right ? '✓' : '';
          line.hidden = !(lines[k] && (Q.struck[k] || (shown && (Q.unfold || right))));
          li.hidden = !!fold && !Q.struck[k] && k !== it.a;
        } else {
          var at = Q.picks.indexOf(k + 1);
          on = at >= 0; right = it.a.indexOf(k + 1) >= 0;
          cls = shown ? (it.k === 'rank' || right ? 'right' : 'plainout') : on ? 'selected' : '';
          mark.textContent = it.k === 'rank' ? (shown ? ord(it.a.indexOf(k + 1)) : on ? ord(at) : '') : shown ? (right ? '✓' : '✗') : on ? '✓' : '';
          line.hidden = !shown;
        }
        if (lines[k] && !line.hidden && !line.innerHTML) line.innerHTML = T(lines[k]);
        btn.className = 'choice' + (cls ? ' ' + cls : '');
        btn.setAttribute('aria-pressed', String(!!on));
      });
    }
    if ($('pic').parentNode !== box) box.appendChild($('pic'));
    picture(shown && (Q.first !== 'right' || Q.late || Q.more || Q.own));
    side();
    coach();
    fit();
  }

  function ord(n) { return ['1st', '2nd', '3rd', '4th', '5th', '6th'][n] || ''; }

  function picture(show) {
    var box = $('pic'), f = Q.it.f;
    if (!show || !f || !Figs.has(f[0])) { box.innerHTML = ''; return; }
    if (box.firstChild) return;
    var fig = h('figure', { 'class': 'fig' });
    fig.innerHTML = Figs.draw(f[0], f[1], 'Picture. ' + spoken(Q.it.fc));
    fig.appendChild(rich('figcaption', '', T(Q.it.fc)));
    box.appendChild(fig);
  }

  /* the picture goes under the question, or beside it under the explanation when there is more room there, and takes the room
     that is left, so that nothing has to be scrolled to */
  var LOW = 190;
  function fit() {
    var LEAST = window.innerHeight < 560 ? 110 : 140, pic = $('pic'), svg = document.querySelector('#pic svg'), left = $('qpanel'), right = $('side');
    if (!svg) return;
    if (pic.parentNode !== left) left.appendChild(pic);
    pic.hidden = false;
    svg.style.height = '';
    if (window.innerWidth < 900) return;
    var vb = svg.viewBox.baseVal, room = function (n) { return window.innerHeight - 8 - n.getBoundingClientRect().bottom - window.scrollY; };
    pic.hidden = true;
    var under = room(left), beside = room(right);
    pic.hidden = false;
    var text = pic.getBoundingClientRect().height - svg.getBoundingClientRect().height + 8;
    if (under - text < LOW && beside > under) { right.appendChild(pic); under = beside; }
    var full = Math.min(pic.clientWidth * vb.height / vb.width, vb.height * 1.45);
    svg.style.height = Math.round(Math.max(Math.min(full, under - text), Math.min(LEAST, full))) + 'px';
  }

  /* ------------------------------------------------------------ the right */

  function phase(p) { Q.phase = p; Q.typed = ''; if (view === 'set') paint(); }

  function side() {
    /* one panel from the call to the end of the answer: a phone keeps its keyboard up only while the box that was tapped open stays */
    var box = $('side'), P = Q.phase, key = (P === 'recog' || P === 'begin' ? 'answer' : P) + Q.tries + (Q.clue ? 'c' : '');
    if (box.getAttribute('data-phase') === key && P !== 'done') {
      refresh();
      if (P === 'answer' && !$('side').contains(document.activeElement) && !$('qpanel').contains(document.activeElement)) focusAnswer();
      return;
    }
    box.setAttribute('data-phase', key);
    box.className = 'panel side';
    box.innerHTML = '';
    ({ read: buzzer, think: buzzer, recog: answering, begin: answering, answer: answering, own: owning, fix: fixing, done: finished })[P](box);
    if (P === 'read') { var bz = $('buzz'); if (bz) bz.focus({ preventScroll: true }); }
    if (P === 'answer' || P === 'fix') focusAnswer();
    if (P === 'recog' && boxFirst()) focusAnswer();
    if (P === 'done') $('next').focus({ preventScroll: true });
  }

  function refresh() {
    var s = $('submit'), none = $('pass'), wait = Q.phase === 'recog' || Q.phase === 'begin';
    called();
    if (none) none.disabled = Q.phase === 'recog';
    if (s) s.disabled = inWords() ? wait || (Q.sel === null && !$('typed').value.trim()) : wait || Q.it.k === 'mc' ? Q.sel === null : Q.it.k === 'sa' ? false : Q.it.k === 'rank' ? Q.picks.length < Q.it.o.length : !Q.picks.length && !Q.none;
    var p = $('picked');
    if (p) p.textContent = pickedText();
    var n = $('none');
    if (n) n.setAttribute('aria-pressed', String(!!Q.none));
    message();
    if (Q.phase === 'think' || Q.phase === 'read') clockText();
  }

  function pickedText() {
    var it = Q.it;
    if (inWords() && $('typed') && $('typed').value.trim()) return 'Your answer, in words.';
    if (it.k === 'mc') return Q.sel === null ? inWords() ? 'No answer yet.' : 'No choice yet.' : 'Your choice: ' + 'WXYZ'[Q.sel];
    if (Q.none) return 'Your answer: none of them';
    return Q.picks.length ? (it.k === 'rank' ? 'Your order: ' : 'Your answer: ') + (it.k === 'rank' ? Q.picks : Q.picks.slice().sort()).join(', ') : 'Nothing chosen yet.';
  }

  function message() { var m = $('msg'); if (m) { m.innerHTML = Q.msg ? T(Q.msg) : ''; m.hidden = !Q.msg; if (Q.msg) say(spoken(Q.msg)); } }

  function buzzer(box) {
    var it = Q.it, toss = isToss(it);
    var b = h('button', { type: 'button', id: 'buzz', 'class': 'buzzer', 'aria-label': toss ? 'Buzz' : 'Answer', onclick: buzz });
    b.innerHTML = '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="rail" cx="60" cy="60" r="54"/><circle class="ring" id="ring" cx="60" cy="60" r="54" stroke-dasharray="339.3" stroke-dashoffset="0"/></svg>' +
      '<span class="bword">' + (toss ? 'Buzz' : 'Answer') + '</span><span class="bkey">space bar</span>';
    box.appendChild(h('div', { 'class': 'buzzbox' }, [b, h('div', { 'class': 'clock' }, [h('span', { id: 'sec', 'class': 'sec' }), h('span', { id: 'clockline', 'class': 'clockline' })]),
      h('button', { type: 'button', 'class': 'ghostbtn', id: 'pass', text: 'I do not know', onclick: pass })]));
    clockText();
  }

  /* a toss-up after the buzz: the call, the pause counted down, and then only the words. The ring is no button: nothing has to be pressed */
  function called() {
    var c = $('call'), P = Q.phase, words = inWords(), mc = Q.it.k === 'mc' && !words, sa = Q.it.k === 'sa';
    if (!c || c.getAttribute('data-p') === P) return;
    c.setAttribute('data-p', P);
    c.className = 'callrow p-' + P;
    c.innerHTML = '<div class="callring" aria-hidden="true"><svg viewBox="0 0 120 120"><circle class="rail" cx="60" cy="60" r="54"/><circle class="ring" id="ring" cx="60" cy="60" r="54" stroke-dasharray="339.3" stroke-dashoffset="0"/></svg>' +
      (P === 'begin' ? '<b id="sec">' + CONFIG.pause + '</b>' : '<b>' + CONFIG.player + '</b>') + '</div>';
    var line = P === 'recog' ? ['You buzzed.', 'That is you: team A, player 1.'] :
      P === 'begin' ? ['Say your ' + (mc ? 'choice' : 'answer') + ' out loud.', 'A round gives you ' + CONFIG.pause + ' seconds.'] :
      [sa ? 'Now type what you said.' : words ? 'Now give the letter, or type the words.' : mc ? 'Now click your choice, and submit.' : Q.it.k === 'all' ? 'Now click every one that belongs, and submit.' : 'Now click them in your order, and submit.', 'No clock from here.'];
    c.appendChild(h('div', {}, [h('h2', { 'class': 'lead', text: line[0] }), h('p', { 'class': 'begin', text: line[1] })]));
    if (P === 'begin') say(line[0]);
  }

  function clockText() {
    var c = $('clockline'), s = $('sec'), lim = isToss(Q.it) ? Q.clock.tossup : Q.clock.bonus;
    if (!c) return;
    if (Q.phase === 'read') { s.textContent = String(lim); c.textContent = 'seconds, from the end of the reading'; }
    else if (!Q.called) c.textContent = 'seconds left';
  }

  function pass() {
    if (!Q) return;
    var buzzed = Q.timed && (Q.phase === 'begin' || Q.phase === 'answer');
    if (Q.phase === 'answer' || buzzed) Q.line = null;
    else if (Q.phase !== 'read' && Q.phase !== 'think') return;
    clearInterval(timer); Q.limit = 0; Q.said = ''; Q.free = false; Q.sel = null; Q.picks = []; Q.none = false;
    /* a buzz with no answer behind it is a wrong answer, as in a round. On a bonus nobody was cut off: it is no answer */
    if (buzzed && isToss(Q.it)) { Q.why = 'stall'; miss('wrong'); return; }
    if (buzzed) Q.buzz = null;
    miss('pass');
  }

  /* the box to type in, with a few keys that a keyboard does not have */
  function entry(label) {
    var it = Q.it, out = [], words = inWords();
    if (it.k === 'sa' || words) {
      var input = h('input', { id: 'typed', type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', maxlength: '120', 'aria-label': words ? 'The words of your answer' : 'Your answer', placeholder: words ? 'or type the words' : null, oninput: typing });
      out.push(h('div', { 'class': 'typerow' }, [input, h('button', { type: 'button', id: 'submit', 'class': 'primary submit-answer', text: label, onclick: submit })]));
      if (it.cat === 'math' || it.cat === 'phys') out.push(h('div', { 'class': 'keys' }, ['√', 'π', '²', '³', '^', '/', '−'].map(function (c) {
        return h('button', { type: 'button', 'class': 'kbd', text: c, 'aria-label': { '√': 'square root', 'π': 'pi', '²': 'squared', '³': 'cubed', '^': 'to the power', '/': 'divided by', '−': 'minus' }[c], onclick: function () { insert(input, c); } });
      }).concat([h('span', { id: 'preview', 'class': 'preview', 'aria-hidden': 'true' })])));
      if (words) out.push(h('p', { 'class': 'picked', id: 'picked', text: pickedText() }));
    } else {
      out.push(h('div', { 'class': 'btnrow pickrow' }, [
        h('p', { 'class': 'picked', id: 'picked', text: pickedText() }),
        h('button', { type: 'button', id: 'submit', 'class': 'primary submit-answer', text: label, onclick: submit }),
        it.k === 'all' ? h('button', { type: 'button', id: 'none', 'class': 'ghostbtn', 'aria-pressed': String(!!Q.none), text: 'None of them', onclick: function () { if (Q.phase === 'recog') return; begin(); Q.none = !Q.none; Q.picks = []; paint(); } }) : null,
        it.k === 'rank' ? h('button', { type: 'button', 'class': 'ghostbtn', id: 'clear', text: 'Clear', onclick: function () { Q.picks = []; paint(); } }) : null
      ]));
    }
    out.push(h('p', { id: 'msg', 'class': 'msg', hidden: true, role: 'status' }));
    return out;
  }

  /* the first letter ends the pause. Words take the place of a choice that was clicked */
  function typing() {
    preview();
    begin();
    if (Q.msg) { Q.msg = ''; message(); }
    if (inWords()) { if ($('typed').value.trim()) Q.sel = null; paint(); }
  }

  function insert(input, c) {
    var a = input.selectionStart, b = input.selectionEnd, v = input.value;
    if (a === null) a = b = v.length;
    input.value = v.slice(0, a) + c + v.slice(b);
    input.focus();
    input.setSelectionRange(a + c.length, a + c.length);
    typing();
  }

  /* what was typed, as it is read: x^2 becomes a power, sqrt(3) a root */
  function preview() {
    var p = $('preview'), t = $('typed');
    if (!p || !t) return;
    var s = t.value.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    var out = s.replace(/sqrt/gi, '√').replace(/\bpi\b/gi, 'π').replace(/\^\(([^()]*)\)/g, '<sup>$1</sup>').replace(/\^([-−]?[\w.]+)/g, '<sup>$1</sup>').replace(/\*/g, '×').replace(/-/g, '−');
    p.innerHTML = out !== s ? 'Reads as: <b>' + out + '</b>' : '';
  }

  function focusAnswer(keep) {
    if (boxFirst()) { var t = $('typed'); if (t) { t.focus({ preventScroll: true }); if (keep) t.select(); } }
    else { var b = document.querySelector('.choice:not(:disabled)'); if (b && !Q.covered) b.focus({ preventScroll: true }); }
  }

  function howTo() {
    var it = Q.it;
    if (inWords()) return 'Say it out loud. Then give the letter, or type the words.';
    if (it.k === 'mc') return 'Say your choice out loud. Then click it, and submit.';
    if (it.k === 'all') return 'Say the numbers out loud. Then click every one that belongs, and submit.';
    if (it.k === 'rank') return 'Say the order out loud. Then click them in that order, and submit.';
    return Q.timed ? 'Now type what you said.' : 'Say it out loud. Then type it.';
  }
  var HELP = 'Spelling does not count. Units are optional. For an answer with several parts, use commas.';

  function answering(box) {
    var it = Q.it, toss = Q.timed && isToss(it);
    if (toss) box.appendChild(h('div', { id: 'call' }));
    else box.appendChild(h('h2', { 'class': 'lead', text: howTo() }));
    if (Q.timed && !toss) box.appendChild(h('p', { 'class': 'begin', id: 'beginline', text: 'You began in time. Take as long as you need from here.' }));
    entry('Submit answer').forEach(function (n) { box.appendChild(n); });
    if (it.k === 'sa') box.appendChild(h('p', { 'class': 'hint', text: HELP }));
    if (cutOff()) box.appendChild(h('p', { 'class': 'hint', id: 'cutline', text: 'What was not read stays hidden until you have answered.' }));
    if (Q.timed) box.appendChild(h('div', { 'class': 'btnrow low' }, [h('button', { type: 'button', 'class': 'ghostbtn', id: 'pass', text: toss ? 'I have no answer' : 'I do not know', onclick: pass })]));
    else box.appendChild(h('div', { 'class': 'btnrow low' }, [
      h('button', { type: 'button', 'class': 'ghostbtn', id: 'pass', text: 'I do not know', onclick: pass }),
      h('button', { type: 'button', 'class': 'ghostbtn', id: 'allnow', hidden: true, text: 'Show it all now', onclick: showAll }),
      Q.hear !== 'eye' ? h('button', { type: 'button', 'class': 'ghostbtn', id: 'again', text: 'Read it again', onclick: function () { tell(Q.covered ? 'question' : 'all', true); paint(); } }) : null,
      Q.hear === 'ear' ? h('button', { type: 'button', 'class': 'ghostbtn', id: 'peek', text: 'Show the words', onclick: function () { Q.peek = true; this.hidden = true; paint(); } }) : null
    ]));
    slots();
    refresh();
  }

  /* when a missed question comes back, and as what. Never more than the scheduler will do: when more wait than half a set
     holds, some of them come in the set after */
  function later() {
    var one = S.cur.cats.length === 1 ? CAT[S.cur.cats[0]] + ' set' : 'set like this one';
    return Sched.coming(S, S.cur.cats, opts().len).later ? 'in one of your next ' + one.replace('set', 'sets') : 'in your next ' + one;
  }
  function returns() {
    if (solo || Q.kind === DEMO || !S || !S.cur || Q.first === 'right') return '';
    var C = S.cur, soon = C.seq.some(function (q, k) { return k > C.i && q[2] === Q.parent; });
    var next = Sched.coming(S, C.cats, opts().len).later ? 'one of your next ones' : 'your next one';
    return (Q.it.g ? 'Another question on this idea comes ' : 'This question comes back ') + (soon ? 'later in this set and in ' + next + ' like it.' : later() + '.');
  }

  /* what the student answered, and what that answer really is */
  function verdict(box) {
    var head, body = null, cls = 'bad';
    if (Q.first === 'right') {
      cls = 'good';
      head = Q.own ? 'Right, by your own call.' : 'Right.';
      if (Q.spell && !Q.own) body = 'Spelled: ' + T(Q.it.ans) + '.';
    } else if (Q.late) { cls = 'good'; head = Q.first === 'time' ? 'Right. You knew it, and the clock ran out. Next time, trust it and buzz.' : 'Right this time.'; if (Q.spell) body = 'Spelled: ' + T(Q.it.ans) + '.'; }
    else if (Q.reopened) { head = Q.first === 'time' ? 'The clock ran out on this one.' : Q.first === 'pass' ? 'You passed on this one.' : 'Your first answer here was not right.'; }
    else if (Q.phase === 'fix' && Q.first === 'time' && !Q.clue) { cls = 'warn'; head = 'Time.'; body = 'No clock now. If you know it, answer it.'; }
    else if (Q.why === 'stall' && !Q.tries && Q.phase === 'fix') { head = 'A buzz with no answer counts as a wrong answer.'; body = 'Buzz when you have the words ready.' + (Q.buzz < 0 ? ' You had interrupted, so the other team gets 4 points.' : ''); }
    else if (Q.first === 'pass' && !Q.tries && Q.phase === 'fix') { cls = 'warn'; head = 'Here is a clue.'; }
    else if (Q.phase === 'fix' && Q.free) { head = 'Not that one.'; body = 'No choice has those words. A round wants the letter, or the words of the choice.' + (Q.it.x ? ' Look for ' + T(Q.it.x[0]) + '.' : ''); }
    else if (Q.phase === 'fix' || Q.twice) { head = Q.it.k === 'mc' ? 'Not ' + (Q.said || '')[0] + '.' : 'Not that one.'; body = Q.it.x ? 'Look for ' + T(Q.it.x[0]) + '. The line under ' + (Q.said || '')[0] + ' says why it is not the one.' : Q.it.k === 'mc' ? 'The line under it says why.' : Q.line ? T(Q.line) : null; }
    else { cls = 'warn'; head = 'Here is the answer.'; }
    var v = h('div', { 'class': 'verdict ' + cls }, [rich('b', 'vhead', head)]);
    if ((Q.it.k !== 'mc' || Q.free) && cls === 'bad' && Q.said && !Q.reopened && (Q.phase === 'fix' || Q.twice)) v.appendChild(h('span', { 'class': 'yours', text: 'You said: ' + Q.said }));
    if (body) v.appendChild(rich('p', 'vbody', body));
    box.appendChild(v);
    return head + ' ' + (Q.line && Q.phase === 'fix' ? (Q.it.x ? 'Look for ' + spoken(Q.it.x[0]) + '. ' : '') + spoken(Q.line) : '');
  }

  function fixing(box) {
    var heard = verdict(box), it = Q.it;
    if (Q.clue) box.appendChild(h('div', { 'class': 'clue' }, [h('b', { text: 'Clue ' }), rich('span', '', T(it.c))]));
    entry('Submit answer').forEach(function (n) { box.appendChild(n); });
    box.appendChild(h('div', { 'class': 'btnrow low' }, [
      Q.clue ? null : h('button', { type: 'button', 'class': 'ghostbtn', id: 'giveclue', text: 'Give me a clue', onclick: function () { Q.clue = true; Q.said = ''; Q.free = false; phase('fix'); } }),
      h('button', { type: 'button', 'class': 'ghostbtn', id: 'showme', text: 'Show me the answer', onclick: done }),
      listen(function () { return heard + ' ' + (Q.clue ? spoken(it.c) : ''); }),
      h('span', { 'class': 'hint', text: 'No clock, and no credit: this try is for learning.' })
    ]));
    refresh();
  }

  function listen(text) {
    if (!Voice.ok()) return null;
    return h('button', { type: 'button', 'class': 'ghostbtn hear', text: 'Read it to me', onclick: function () { Voice.say(text()); } });
  }

  function owning(box) {
    box.appendChild(h('h2', { 'class': 'lead', text: 'Close. You decide.' }));
    box.appendChild(h('div', { 'class': 'compare' }, [
      h('div', {}, [h('span', { 'class': 'lab', text: 'You said' }), h('b', { text: Q.said })]),
      h('div', {}, [h('span', { 'class': 'lab', text: 'Official answer' }), rich('b', '', T(Q.it.ans))])
    ]));
    if (Q.line) box.appendChild(rich('p', 'ownline', T(Q.line)));
    box.appendChild(h('p', { text: 'Do these mean the same thing?' }));
    box.appendChild(h('div', { 'class': 'btnrow' }, [
      h('button', { type: 'button', 'class': 'ghostbtn', id: 'ownyes', text: 'Yes, the same', onclick: function () { decide(true); } }),
      h('button', { type: 'button', 'class': 'ghostbtn', id: 'ownno', text: 'No, not the same', onclick: function () { decide(false); } })
    ]));
    box.appendChild(h('p', { 'class': 'hint', text: (Q.it.k === 'mc' ? 'A round wants the words of the choice, or its letter. ' : 'Be as strict as a judge would be. ') + 'Your coach can see which answers were your own call.' }));
  }

  function answerLine() {
    var it = Q.it, a = (it.k === 'mc' ? 'WXYZ'[it.a] + ') ' : '') + T(it.ans);
    var names = it.k === 'rank' ? it.a.map(function (n) { return option(it, n - 1); }).join(', ') : '';
    if (names && names.replace(/<[^>]+>/g, '').length < 62) a += ' <span class="names">(' + names + ')</span>';
    return h('div', { 'class': 'answer', id: 'answer' }, [rich('span', 'lab', 'Answer' + (it.x ? ': ' + T(it.x[0]) : '')), rich('b', 'atext', a)]);
  }

  function explain(box, brief) {
    var it = Q.it;
    box.appendChild(rich('p', 'why', T(it.y)));
    if (brief) return;
    if (it.s) box.appendChild(h('div', { 'class': 'steps' }, it.s.map(function (s) { return rich('div', 'step', s); })));
    if (it.say) box.appendChild(h('p', { 'class': 'sayit' }, [h('b', { text: 'Say it: ' }), it.say.map(function (s) { return s[0] + ' (' + s[1] + ')'; }).join(', ')]));
  }

  function whole() { return 'The answer' + (Q.it.x ? ', ' + spoken(Q.it.x[0]) : '') + ': ' + spoken(Q.it.ans) + '. ' + spoken(Q.it.y); }

  function claimer() {
    return canClaim() ? h('button', { type: 'button', 'class': 'ghostbtn', id: 'claim', text: Q.firstFree ? 'My first answer was this choice' : 'My first answer means the same', onclick: claim }) : null;
  }

  function others() {
    if (Q.it.k !== 'mc' || Q.unfold) return null;
    return h('button', { type: 'button', 'class': 'ghostbtn', id: 'others', text: 'Why not the others?', onclick: function () { Q.unfold = true; this.hidden = true; paint(); } });
  }

  function finished(box) {
    var it = Q.it, brief = Q.first === 'right' && !Q.more && !Q.own;
    verdict(box);
    box.appendChild(answerLine());
    explain(box, brief);
    var back = returns();
    if (back) box.appendChild(h('p', { 'class': 'backline', id: 'backline', text: back }));
    box.appendChild(h('div', { 'class': 'btnrow' }, [
      h('button', { type: 'button', 'class': 'primary', id: 'next', text: Q.kind === DEMO ? 'Start the set' : solo ? 'Again' : S.cur.i + 1 >= S.cur.seq.length ? 'See the results' : 'Next question', onclick: next }),
      brief && (it.s || it.f || it.say) ? h('button', { type: 'button', 'class': 'ghostbtn', id: 'more', text: it.s && it.f ? 'Show the working and the picture' : it.s ? 'Show the working' : it.f ? 'Show the picture' : 'How to say it', onclick: function () { Q.more = true; paint(); } }) : null,
      others(), listen(whole), Q.first === 'wrong' ? claimer() : null
    ]));
  }

  /* the guide beside the first question */
  function coach() {
    var c = $('coach');
    if (!c) return;
    var P = Q.phase, toss = isToss(Q.it);
    c.textContent = P === 'read' ? 'Buzz with the space bar or the button as soon as you know the answer, even before the question ends. The clock starts when the reading is over.' :
      P === 'think' ? 'The clock is running. Buzz if you know it. If you do not, let it run out or say so.' :
      /* one text from the buzz to the answer, so that nothing below it moves */
      P === 'recog' || P === 'begin' || (P === 'answer' && Q.timed && toss) ? 'You buzzed. When you are called on, say your answer out loud, then ' + (Q.it.k === 'sa' ? 'type' : 'choose') + ' it. There is no clock on that. Only the first answer counts.' :
      P === 'answer' ? 'Say the answer first, as you would in a round, then type it. Only the first answer counts.' :
      P === 'own' ? 'The computer is not sure about this one. Compare the two answers yourself.' :
      P === 'fix' ? 'A miss is where the learning is: read what your answer really is, use the clue, and try once more.' :
      'The marked words are where the question is settled. A question that you miss comes back, often as another question on the same idea: later in the set, and again in the next one.';
  }

  /* --------------------------------------------------------------- results */

  function td(v) { return h('td', { text: String(v) }); }
  function heads(list) { return h('thead', {}, [h('tr', {}, list.filter(Boolean).map(function (x) { return h('th', { scope: 'col', text: x }); }))]); }
  function mean(sum, n) { return n ? (sum / n).toFixed(1) + ' s' : ''; }

  /* what comes back, and when: the number that the next set really holds */
  function comingBack(cats, len) {
    var B = Sched.coming(S, cats, len), all = B.now + B.later, out = [];
    var from = Sched.CATS.filter(function (c) { return B.by[c]; }).map(function (c) { return B.by[c] + ' ' + CAT[c]; }).join(', ');
    if (all) out.push(plural(all, 'missed question comes', 'missed questions come') + ' back: ' + from + '. ' +
      (B.later ? B.now + ' in your next set like this one, and the rest after that.' : all === 1 ? 'It is in your next set like this one.' : 'They are all in your next set like this one.') + (!B.fam ? '' : all === 1 ? ' It comes as another question on the same idea.' : ' ' + (B.fam === all ? 'All' : B.fam) + ' of them ' + (B.fam === 1 ? 'comes' : 'come') + ' as another question on the same idea.'));
    var other = Sched.CATS.filter(function (c) { return cats.indexOf(c) < 0; }), O = Sched.coming(S, other, len);
    if (O.now) out.push(plural(O.now + O.later, 'more waits', 'more wait') + ' in ' + Sched.CATS.filter(function (c) { return O.by[c]; }).map(function (c) { return CAT[c]; }).join(', ') + '.');
    return out;
  }

  function results() {
    halt();
    var C = S.cur, seq = C.seq.slice(), res = C.res.slice(), clock = C.clock, cats = C.cats;
    var before = S.done, R = Sched.finish(S), t = R.t;
    save();
    if (R.full) {
      SCORM.setScore(S.best);
      if (!before) SCORM.markComplete();
    }
    view = 'results'; Q = null; top();
    var stage = $('stage'); stage.innerHTML = '';
    var timed = !!CONFIG.clocks[clock].tossup, z = Sched.sum(t.buz);

    var tips = [];
    if (t.right === t.asked) tips.push('Every one right the first time. ' + (clock === 'learn' ? 'Try the next set with a clock.' : clock === 'extra' ? 'Try the next set by the regional rules.' : 'Try a mixed set, or one without the words on screen.'));
    if (timed && z[3] >= 2) tips.push(z[3] + ' toss-ups were lost before the end of the question. Wait for the words that settle it.');
    if (z[7] > 1) tips.push('You buzzed ' + z[7] + ' times with no answer. Have the words ready before you buzz.');
    if (timed && t.time > t.wrong && t.time > 1) tips.push('The clock ran out ' + t.time + ' times. If you have an idea, buzz: no answer never scores.');
    if (t.right / Math.max(1, t.asked) < 0.5 && clock !== 'learn') tips.push('Less than half right the first time. The Learn clock gives you time to work with the clues.');
    var back = comingBack(cats, opts().len);

    var rows = Sched.CATS.filter(function (c) { return t.cats[c]; }).map(function (c) {
      var x = t.cats[c], bon = x.asked - x.toss;
      return h('tr', {}, [h('th', { scope: 'row', text: CAT[c] }), td(x.right + ' of ' + x.asked), td(x.toss ? x.tossRight + ' of ' + x.toss : ''), td(bon ? x.right - x.tossRight + ' of ' + bon : ''), td(x.wrong), timed ? td(x.time) : null, td(x.pass), td(x.own || '')]);
    });
    var table = h('table', { 'class': 'rtable' }, [heads(['Category', 'Right first time', 'Toss-ups', 'Bonuses', 'Wrong', timed ? 'Clock ran out' : null, 'Did not know', 'Own calls']), h('tbody', {}, rows)]);

    var list = h('div', { 'class': 'rlist' });
    seq.forEach(function (q, k) {
      if (q[1] === 2 || !res[k]) return;
      var it = Sched.BY[q[0]], r = res[k];
      var d = h('details', { 'class': 'ritem ' + (r.v === 'right' ? 'ok' : 'no') }, [
        h('summary', {}, [h('span', { 'class': 'rmark', text: r.v === 'right' ? '✓' : '✗' }), h('span', { 'class': 'rtopic', text: CAT[it.cat] + ': ' + it.t }), rich('span', 'rans', T(it.ans)),
          h('span', { 'class': 'rwhy', text: r.own ? 'own call' : r.stall ? 'no answer after the buzz' : r.v === 'time' ? 'clock ran out' : r.v === 'pass' ? 'did not know' : '' })]),
        rich('p', 'rq', it.w.map(T).join(' ') + (it.o ? ' ' + it.o.map(function (o, x) { return '<b>' + (it.k === 'mc' ? 'WXYZ'[x] : x + 1) + ')</b> ' + o.map(T).join(' '); }).join('; ') : '')),
        rich('p', 'ry', T(it.y))
      ]);
      list.appendChild(d);
    });

    stage.appendChild(h('div', { 'class': 'results' }, [
      h('section', { 'class': 'panel' }, [
        h('div', { 'class': 'bigrow' }, [h('span', { 'class': 'bigpct', id: 'pct', text: R.pct + '%' }), h('div', {}, [
          h('h2', { text: t.right + ' of ' + t.asked + ' right the first time' }),
          h('p', { 'class': 'hint', text: 'Set ' + S.sets + ', ' + names(cats) + ', ' + CONFIG.clocks[clock].name + '. Best finished set so far: ' + S.best + '%.' })
        ])]),
        back.length ? h('p', { 'class': 'backline', id: 'comeback', text: back.join(' ') }) : null,
        tips.length ? h('ul', { 'class': 'tips' }, tips.map(function (x) { return h('li', { text: x }); })) : null,
        h('div', { 'class': 'btnrow' }, [
          h('button', { type: 'button', 'class': 'primary', id: 'another', text: 'Another set like this', onclick: function () { opts().cats = cats.slice(); start(); } }),
          cats.length < 6 ? h('button', { type: 'button', 'class': Sched.rut(S) ? 'primary' : 'ghostbtn', id: 'mix', text: 'Mix all six categories', onclick: function () { opts().cats = Sched.CATS.slice(); start(); } }) : null,
          h('button', { type: 'button', 'class': 'ghostbtn', id: 'home', text: 'Change the settings', onclick: home })
        ]),
        z[0] + z[9] ? h('div', { id: 'buzreport' }, [h('h2', { 'class': 'sub', text: 'Buzzer report' }), buzCards(z, clock)]) : null,
        h('div', { 'class': 'tablewrap' }, [table]),
        h('p', { 'class': 'hint points', text: 'In a round this would be ' + t.points + ' of ' + t.possible + ' points. A bonus counts there only after a right toss-up.' })
      ]),
      h('section', { 'class': 'panel' }, [h('h2', { text: 'The questions in this set' }), h('p', { 'class': 'hint', text: 'Open one to read it again. Before you do, try to say the answer.' }), list])
    ]));
    focusOn('#another');
  }

  /* ---------------------------------------------------------- buzzer report */

  /* a toss-up is a race and a bonus is not, so they are never added together. z: the numbers of Sched, see NONE there */
  function buzCards(z, clock) {
    var K = CONFIG.clocks[clock], late = z[1] - z[2], wrongEnd = z[0] - z[1] - z[3] - z[8];
    function mixture(parts) {
      var some = parts.filter(function (p) { return p[1]; });
      return h('div', { 'class': 'mixbox' }, [
        h('div', { 'class': 'mix', 'aria-hidden': 'true' }, some.map(function (p) { return h('span', { 'class': 'm' + p[2], style: 'flex-grow:' + p[1], text: String(p[1]) }); })),
        h('ul', { 'class': 'mixkey' }, some.map(function (p) { return h('li', {}, [h('i', { 'class': 'm' + p[2] }), h('span', { text: p[1] + ' ' + p[0] })]); }))]);
    }
    function rows(list) { return h('dl', { 'class': 'facts' }, list.filter(Boolean).reduce(function (a, r) { return a.concat([h('dt', { text: r[0] }), h('dd', { text: r[1] })]); }, [])); }
    var toss = !z[0] ? null : h('section', { 'class': 'buzcard', 'data-card': 'toss' }, [
      h('h3', { text: 'Toss-ups' }), h('p', { 'class': 'big', text: z[1] + ' of ' + z[0] + ' right' }),
      mixture([['right, buzzed before the end', z[2], 1], ['right, buzzed after the end', late, 2], ['wrong after the end', wrongEnd, 3], [z[3] === 1 ? 'wrong interruption' : 'wrong interruptions', z[3], 4], ['no buzz', z[8], 5]]),
      rows([z[4] ? ['Buzzed before the deciding words', String(z[4])] : null,
        z[5] ? ['Buzz after the end, on average', mean(z[6], z[5])] : null,
        z[7] ? ['Buzzed with no answer', String(z[7])] : null,
        ['Points earned', String(4 * z[1])],
        ['Points given away', String(4 * z[3])]]),
      z[3] ? h('p', { 'class': 'hint', text: 'Each wrong interruption gives the other team 4 points. They then hear the whole question and can earn 14 more: 4 for the toss-up and 10 for its bonus.' }) : null
    ]);
    var bonus = !z[9] ? null : h('section', { 'class': 'buzcard', 'data-card': 'bonus' }, [
      h('h3', { text: 'Bonuses' }), h('p', { 'class': 'big', text: z[10] + ' of ' + z[9] + ' right' }),
      mixture([['right', z[10], 2], ['wrong', z[9] - z[10] - z[14], 3], ['no answer', z[14], 5]]),
      rows([z[12] ? ['Answer begun, on average', mean(z[13], z[12])] : null, ['Time allowed', K.bonus + ' s'], ['Points earned', String(10 * z[11])]]),
      z[10] > z[11] ? h('p', { 'class': 'hint', text: 'A right bonus earns its 10 points only after its own toss-up was right.' }) : null
    ]);
    return h('div', { 'class': 'buzcards' }, [toss, bonus]);
  }

  /* all sets so far, on the home screen */
  function buzPanel() {
    var L = Object.keys(CONFIG.clocks).filter(function (k) { return S.buz[k]; }).reverse();
    if (!L.length) return null;
    return h('details', { 'class': 'panel buzall', id: 'buzall' }, [h('summary', {}, [h('b', { text: 'Buzzer report' }), h('span', { 'class': 'hint', text: ' Toss-ups and bonuses, all sets with a clock' })])].concat(L.map(function (k) {
      var rows = Sched.CATS.filter(function (c) { return S.buz[k][c]; }).map(function (c) {
        var z = S.buz[k][c];
        return h('tr', {}, [h('th', { scope: 'row', text: CAT[c] }), td(z[0] ? z[1] + ' of ' + z[0] : ''), td(z[2] || ''), td(z[3] || ''), td(mean(z[6], z[5])), td(z[7] || ''), td(z[9] ? z[10] + ' of ' + z[9] : ''), td(mean(z[13], z[12])), td(z[14] || '')]);
      });
      return h('div', { 'class': 'buzclock' }, [h('h2', { text: CONFIG.clocks[k].name }), buzCards(Sched.sum(S.buz[k]), k),
        h('div', { 'class': 'tablewrap' }, [h('table', { 'class': 'rtable' }, [heads(['Category', 'Toss-ups right', 'Right, before the end', 'Wrong interruptions', 'Buzz after the end', 'Buzzed, no answer', 'Bonuses right', 'Answer begun', 'No bonus answer']), h('tbody', {}, rows)])])]);
    })));
  }

  /* ----------------------------------------------------------------- rules */

  function rules() {
    var p = $('rulesPanel');
    p.innerHTML = '';
    var col = function (title, items) { return h('div', {}, [h('h3', { text: title }), h('ul', {}, items.map(function (x) { return rich('li', '', x); }))]); };
    p.appendChild(h('div', { 'class': 'rulecols' }, [
      col('In a round', ['A <b>toss-up</b> is worth 4 points. After it is read, both teams have 5 seconds to buzz.', 'After a buzz the moderator recognizes the player ("A1": team A, player 1). The answer has to begin within 2 seconds of that. A longer pause is a stall, and it counts as a wrong answer.', 'You may buzz before the end. If that answer is wrong, the other team gets 4 points, hears the whole question again, and can earn 14 more.', 'A right toss-up earns a <b>bonus</b>, worth 10 points. The team has 20 seconds to begin its answer, with a call at 5 seconds left.', 'A question is read once, and only the first answer counts.', 'For multiple choice, give the letter or the exact words of the choice.']),
      col('Short answers', ['Numbers are exact and in simplest form: 3/4, not 6/8; 2√3, not 3.46; 9π, not 28.3.', 'No square root stays under a fraction line: √2/2, not 1/√2.', 'A unit is optional. If you give one, it has to be right.', 'Say which law or effect it is by name. A description is not enough.', 'For a list, give the numbers, "all" or "none".']),
      col('In this activity', ['Spelling does not count, because in a round you speak. A word that is really another word is still wrong.', 'If your answer is close, you compare it with the official one and decide. Your coach sees that it was your own call.', 'The computer cannot hear you. After a buzz you are called on, and a countdown shows the 2 seconds in which to begin out loud. Then type your answer or choose it, with no time limit.', 'If you buzz before every choice has been read, the rest stays hidden until you have answered.', 'A missed question comes back: later in the set, in the next set, and once more after that. For 60 ideas it comes as another question on the same idea. One that is tagged "Variation" was written for this activity.', 'If you know a question again and answer before the words that settle it, it stays on the list.'])
    ]));
    p.appendChild(h('p', { 'class': 'hint', text: 'From the 2027 National Science Bowl rules. This is a practice activity and is not run or endorsed by the Department of Energy.' }));
  }

  /* -------------------------------------------------------------- keyboard */

  /* every key that is used here is taken (preventDefault): the focus moves on at once, and Enter would press what it lands on */
  function keys(e) {
    if (view !== 'set' || !Q || e.ctrlKey || e.metaKey || e.altKey) return;
    var typing = /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName), P = Q.phase, k = e.key;
    var bar = k === ' ' || k === 'Spacebar';
    /* the space bar held down since the buzz never chooses anything */
    if (bar && e.repeat && !(typing && e.target.value)) { e.preventDefault(); return; }
    if (P === 'recog' || P === 'begin') {
      /* nothing has to be pressed here. A space inside an answer that is being typed goes in, and a key on a button that the student went to works */
      if (bar || k === 'Enter') { if (!(bar && typing && e.target.value) && !(P === 'begin' && e.target.tagName === 'BUTTON' && !e.repeat)) e.preventDefault(); return; }
      /* the first letter lands in the box, wherever the focus is */
      if (Q.it.k === 'sa' && !typing && k.length === 1) { focusAnswer(); return; }
      if (P === 'recog') return;
    }
    if (bar && (P === 'read' || P === 'think')) { e.preventDefault(); if (!e.repeat) { if (e.target.id === 'pass') pass(); else buzz(); } return; }
    if (k === 'Enter' && e.target.id === 'typed') { e.preventDefault(); if (e.repeat) return; submit(); return; }
    if (typing) return;
    if (Q.it.o && !Q.covered && (P === 'begin' || P === 'answer' || P === 'fix')) {
      var n = Q.it.k === 'mc' ? 'wxyz'.indexOf(k.toLowerCase()) : '123456789'.indexOf(k);
      if (k.length === 1 && n >= 0 && n < Q.it.o.length) { e.preventDefault(); choose(n); return; }
      if (k === 'Enter' && !e.repeat && e.target.tagName !== 'BUTTON') { e.preventDefault(); submit(); return; }
      /* Enter on a choice that is already selected submits it */
      if (k === 'Enter' && !e.repeat && e.target.classList.contains('choice') && e.target.getAttribute('aria-pressed') === 'true' && Q.it.k === 'mc') { e.preventDefault(); submit(); return; }
    }
    if (k === 'Enter' && !e.repeat && P === 'done' && e.target.tagName !== 'BUTTON') { e.preventDefault(); next(); }
  }

  /* ------------------------------------------------------------------ start */

  function query(k) { var m = new RegExp('[?&]' + k + '(?:=([^&]*))?(?:&|$)').exec(location.search); return m ? decodeURIComponent(m[1] || '1') : ''; }

  function init() {
    var on = SCORM.init();
    var badge = $('lms');
    badge.textContent = on ? 'Schoology: connected' : 'Saved on this computer';
    badge.className = 'lms ' + (on ? 'on' : 'off');
    S = Sched.unpack(SCORM.loadState());
    if (query('seed')) rand = UI.rng(+query('seed') || 1);
    Voice.use(S.opt.voice); Voice.rate(S.opt.rate);
    Voice.onchange(function () { if (view === 'home') { var v = document.querySelector('.setup .voice'); if (v) v.parentNode.replaceChild(voiceRow(), v); } });
    rules();
    $('rules').onclick = function () { var p = $('rulesPanel'); p.hidden = !p.hidden; this.setAttribute('aria-expanded', String(!p.hidden)); };
    $('leave').onclick = function () { home(); };
    document.addEventListener('keydown', keys);
    window.addEventListener('resize', function () { if (view === 'set') fit(); });
    /* a teacher's link to one question, with nothing saved: ?q=17.1.1T, and &show for the answer at once */
    var q = query('q'), it = q && (q === 'first' ? DATA.demo : DATA.items.filter(function (x) { return x.id.toLowerCase() === q.toLowerCase(); })[0]);
    if (it) { open(it, query('show')); return; }
    home();
  }

  /* one question by itself. how: '' to answer it, '1' with the answer shown, 'all' with every line of the feedback */
  function open(it, how) {
    solo = true;
    ask(it, 0);
    if (!how) return;
    Q.first = 'pass';
    if (how === 'all') Q.unfold = true;
    done();
  }

  document.addEventListener('DOMContentLoaded', init);

  return { state: function () { return S; }, q: function () { return Q; }, view: function () { return view; }, home: home, buzz: buzz, script: script, next: next, open: open };
})();
