/* game.js: the activity. Opening screen, a warm-up from memory, a worked
 * example, then four levels that take the help away a piece at a time:
 *
 *   1  Read both spectra       named and drawn; label the IR bands and the
 *                              NMR signals; the case file fills itself in
 *   2  Which isomer?           the case file (practice), then pick from three
 *   3  Build the case          the case file from memory, then pick from four
 *   4  Deduce the structure    the case file, then put the pieces together
 *
 * Graded (the first try counts): the pick in Level 2, every answer in
 * Levels 3 and 4. A wrong answer is struck out with its own reason and the
 * student answers again, so every problem ends right. Score = first-try
 * right / graded, 0 to 100, to cmi.core.score.raw; the best is kept.
 *
 * The spectrum being read is large and the other one small (setBig); a line
 * of the case file lights the band or the peak it came from.
 */

var Game = (function () {
  'use strict';

  var SCHEMA = 3;
  var PER = { 1: 2, 2: 3, 3: 3, 4: 2 };
  var NAMES = { 1: 'Read both spectra', 2: 'Which isomer?', 3: 'Build the case', 4: 'Deduce the structure' };
  var STEP = { 'label-ir': 2, 'label-nmr': 4, read: 2, hcount: 3, pattern: 3, piece: 4, build: 5, pick: 6 };
  var CAT = { read: 'ir', hcount: 'h', piece: 'piece', pick: 'pick', build: 'build' };
  var CAT_NAMES = { ir: 'IR: the bonds it shows', h: 'Integration: the H in each signal',
                    piece: 'The piece each signal gives', pick: 'Choosing the compound', build: 'Putting the pieces together' };
  var DISTRACT = { ester: ['oh', 'cho'], acid: ['o', 'cho'], ketone: ['cho', 'oh'], aldehyde: ['co', 'oh'],
                   alcohol: ['o', 'co'], ether: ['oh', 'co'], amine1: ['nh', 'oh'], amine2: ['nh2', 'o'],
                   amine3: ['nh', 'nh2'], nitrile: ['nh2', 'co'], halide: ['oh', 'o'], arene: ['ch2', 'o'] };

  var el = {}, state = null, cur = null, sel = null, drag = null, ro = null, lastGeo = {};

  /* ---------------------------------------------------------------- helpers */
  function $(id) { return document.getElementById(id); }
  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rngFor(tag) { return NMRPlot.rng((state.seed ^ hashStr(tag)) >>> 0); }
  function shuffle(a, r) { return Model.shuffle(a, r); }
  function pick(a, r) { return a[Math.floor(r() * a.length)]; }
  function C(id) { return Model.get(id); }
  function lower(name) { return Model.lower(name); }
  function lettersIndex(letter) { return 'abcdefghij'.indexOf(letter); }

  /* ------------------------------------------------------------- saving */
  function fresh(seed, best) {
    return { v: SCHEMA, seed: seed, plan: Model.plan(seed), stage: 'intro', level: 0, index: 0, step: 0,
             it: null, tally: {}, best: best == null ? null : best, levelsDone: [], hints: 0, done: false };
  }
  function persist() { SCORM.saveState(state); }

  /* ------------------------------------------------------------ the tally */
  function record(cat, right) {
    var t = state.tally[cat] || (state.tally[cat] = [0, 0]);
    t[1]++; if (right) t[0]++;
  }
  function totals() {
    var r = 0, t = 0;
    Object.keys(state.tally).forEach(function (k) { r += state.tally[k][0]; t += state.tally[k][1]; });
    return { right: r, total: t, pct: t ? Math.round(100 * r / t) : 0 };
  }

  /* ---------------------------------------------------------- header bits */
  function paintTabs() {
    el.tabs.innerHTML = '';
    var items = [['warm', 'Warm-up'], ['worked', 'Worked example'], [1, '1. ' + NAMES[1]], [2, '2. ' + NAMES[2]],
                 [3, '3. ' + NAMES[3]], [4, '4. ' + NAMES[4]], ['results', 'Results']];
    var order = ['intro', 'warm', 'worked', 1, 2, 3, 4, 'results'];
    var now = state.stage === 'warm' ? 'warm' : state.stage === 'worked' ? 'worked'
            : state.stage === 'results' ? 'results' : state.stage === 'intro' ? 'intro' : state.level;
    items.forEach(function (it) {
      var t = make('span', 'tab', it[1]);
      if (it[0] === now) t.className += ' now';
      else if (order.indexOf(it[0]) < order.indexOf(now)) t.className += ' done';
      el.tabs.appendChild(t);
    });
  }
  function paintRoutine(step, doneUpTo) {
    Array.prototype.forEach.call(el.routine.children, function (li) {
      var s = +li.getAttribute('data-step');
      li.className = s === step ? 'now' : s < (doneUpTo || step || 0) ? 'done' : '';
    });
  }
  function paintTally() {
    var t = totals();
    el.tally.textContent = t.total ? 'First try: ' + t.right + ' of ' + t.total : '';
  }
  function setWhere(text) { el.where.textContent = text; }

  function showNext(label, fn) {
    [el.nextBtn, el.nextTop].forEach(function (b) {
      b.hidden = false; b.textContent = label || 'Next';
      b.onclick = fn;
    });
  }
  function hideNext() { el.nextBtn.hidden = true; el.nextTop.hidden = true; }

  function say(text, kind, list) {
    el.feedback.className = 'feedback' + (kind ? ' ' + kind : '');
    el.feedback.innerHTML = '';
    if (!text && !list) return;
    if (text) el.feedback.appendChild(make('div', null, text));
    if (list && list.length) {
      var ul = make('ul');
      list.forEach(function (x) { ul.appendChild(make('li', null, x)); });
      el.feedback.appendChild(ul);
    }
  }

  /* ---------------------------------------------------------- the stage */
  function showStage(on) {
    el.stage.hidden = !on;
    el.screen.hidden = on;
    document.body.classList.toggle('on-stage', on);
  }

  /* the spectrum being read is large; the other stays in view, smaller */
  function setBig(which) {
    el.spectra.classList.toggle('big-ir', which === 'ir');
    el.spectra.classList.toggle('big-nmr', which !== 'ir');
    el.irBig.hidden = which === 'ir';
    el.nmrBig.hidden = which !== 'ir';
  }
  function bigNow() { return el.spectra.classList.contains('big-ir') ? 'ir' : 'nmr'; }

  function hdiText(c) {
    var h = c.hdi;
    return 'HDI ' + h + ': ' + (h === 0 ? 'no rings or π bonds' : h === 1 ? 'one ring or one π bond (a C=O counts as one)'
      : h === 2 ? 'two rings or π bonds (a C≡N counts as two)' : h + ' rings and π bonds (a benzene ring counts as four)');
  }

  function paintCard(c, named) {
    el.card.innerHTML = '';
    var top = make('div');
    top.appendChild(make('span', 'formula', c.formula));
    top.appendChild(make('span', 'hdi', '  ' + c.H + ' H · HDI ' + c.hdi + (c.hdi === 0 ? ': no rings or π bonds' : c.hdi === 1 ? ': one ring or π bond' : c.hdi < 4 ? ': ' + c.hdi + ' rings or π bonds' : ': enough for a benzene ring')));
    el.card.appendChild(top);
    if (named) {
      el.card.appendChild(make('div', 'cname', c.name));
      el.card.appendChild(Structure.render(c.mol, {
        pill: function (i, a) {
          return a.s ? { cls: 'c' + lettersIndex(a.s), badge: a.s } : {};
        }
      }));
    }
  }

  /* each line is [label, text, focus]; a line with a focus is a button that
     lights the IR band or the NMR peak it came from (again: off) */
  function caseLines(lines) {
    el.casefile.innerHTML = '';
    if (!lines.length) return;
    var ul = make('ul');
    lines.forEach(function (l) {
      var li = make('li'), host = li;
      if (l[2]) {
        host = make('button', 'caseline');
        host.type = 'button';
        host.title = 'Show it on the spectrum';
        host.setAttribute('aria-pressed', 'false');
        host.addEventListener('click', function () {
          var on = host.getAttribute('aria-pressed') !== 'true';
          Array.prototype.forEach.call(ul.querySelectorAll('.caseline'), function (b) { b.setAttribute('aria-pressed', 'false'); });
          host.setAttribute('aria-pressed', String(on));
          cur.focus = on ? l[2] : cur.own || {};
          /* while candidates stand where the IR was, bring the IR back */
          el.stage.classList.toggle('peek', !!(on && l[2].ir));
          if (on && !el.stage.classList.contains('mode-pick')) setBig(l[2].ir ? 'ir' : 'nmr');
          drawPlots();
        });
        li.appendChild(host);
      }
      var words = make('span');
      words.appendChild(make('b', null, l[0] + ': '));
      words.appendChild(document.createTextNode(l[1]));
      host.appendChild(words);
      ul.appendChild(li);
    });
    el.casefile.appendChild(ul);
  }

  function drawPlots() {
    if (!cur) return;
    var focus = cur.focus || {};
    lastGeo.ir = IRPlot.draw(el.irCanvas, cur.irSpec, { focus: focus.ir });
    lastGeo.nmr = NMRPlot.draw(el.nmrCanvas, cur.nmrSpec, { focus: focus.nmr, strip: bigNow() === 'ir' });
    placeTargets();
  }

  /* -------------------------------------------------- item construction */
  function levelList(lv) { return state.plan['l' + lv]; }

  function buildItem() {
    var lv = state.level, entry = levelList(lv)[state.index], c = C(entry.a);
    var r = rngFor('q' + lv + ':' + c.id);
    var wrongs = (entry.w || []).map(C);
    var qs = [];
    if (lv === 1) qs = [{ kind: 'label-ir' }, { kind: 'label-nmr' }];
    else {
      qs.push(Object.assign(Model.readQuestion(c), { graded: lv >= 3 }));
      qs.push(Object.assign(Model.hQuestion(c, r), { graded: lv >= 3 }));
      if (lv === 2) qs.push(Object.assign(Model.patternQuestion(c), { graded: false }));
      else c.signals.forEach(function (s) { if (!s.labile) qs.push(Object.assign(Model.pieceQuestion(c, s, r), { graded: true })); });
      qs.push(lv === 4 ? { kind: 'build', graded: true } : { kind: 'pick', graded: true });
    }
    var seed = (state.seed ^ hashStr(c.id + lv)) >>> 0;
    cur = {
      level: lv, c: c, wrongs: wrongs, qs: qs, cands: shuffle([c].concat(wrongs), r).map(function (x) { return x.id; }),
      irSpec: IRPlot.build(c, seed), nmrSpec: NMRPlot.build(c, seed ^ 0x5bd1e995), focus: {}
    };
    if (!state.it) state.it = { q: 0, first: {}, struck: [], placed: [], row: [], checks: 0, done: false };
  }

  function startItem() {
    state.stage = 'item';
    buildItem();
    showStage(true);
    el.stage.classList.toggle('mode-build', false);
    el.assembly.hidden = true;
    el.assembly.innerHTML = '';
    paintTabs(); paintTally();
    setWhere('Level ' + state.level + ' of 4: ' + NAMES[state.level] + ' · problem ' + (state.index + 1) + ' of ' + PER[state.level]);
    paintCard(cur.c, state.level === 1);
    el.hintBtn.hidden = state.level < 3;
    el.refBtn.disabled = state.level >= 3;
    el.refBtn.title = state.level >= 3 ? 'The reference is closed in Levels 3 and 4: use Hint' : '';
    renderQuestion();
    persist();
  }

  /* the stretches of the IR a reading came from */
  function irFocus(c) {
    var w = c.read.bonds.map(function (b) { return BONDS[b].win; });
    return w.length ? { ir: w } : null;
  }

  /* the case file so far: what the questions answered have established */
  function caseSoFar() {
    var c = cur.c, it = state.it, lines = [];
    var upto = it.done ? cur.qs.length : it.q;
    for (var k = 0; k < upto; k++) {
      var q = cur.qs[k];
      if (q.kind === 'label-ir' || q.kind === 'read') lines.push(['IR', Model.readLine(c), irFocus(c)]);
      if (q.kind === 'hcount') lines.push(['H, left to right', c.signals.map(function (s) { return s.nH + 'H'; }).join(', ')]);
      if (q.kind === 'pattern') {
        lines.push(['Pattern', c.patterns.length ? c.patterns.map(Model.patternText).join('; ') : 'none of the three',
          c.patterns.length ? { nmr: c.patterns.reduce(function (t, p) { return t.concat(p.sets.map(function (s) { return s.num; })); }, []) } : null]);
      }
      if (q.kind === 'piece') {
        var s = c.signals[q.signal - 1];
        lines.push([Model.near(s), Model.pieceText({ kind: s.kind, label: s.label, count: s.atoms.length, n: s.n, r: s.r }), { nmr: s.num }]);
        /* an O–H or N–H splits nothing and wanders, so it is found last, by elimination */
        if (!cur.qs[k + 1] || cur.qs[k + 1].kind !== 'piece') {
          c.signals.forEach(function (x) { if (x.labile) lines.push([Model.near(x), (x.kind === 'amine' ? 'the N–H' : 'the O–H') + ': broad, no neighbours', { nmr: x.num }]); });
          var head = lines.filter(function (l) { return !(l[2] && typeof l[2].nmr === 'number'); });
          lines = head.concat(lines.filter(function (l) { return head.indexOf(l) < 0; }).sort(function (x, y) { return x[2].nmr - y[2].nmr; }));
        }
      }
      if (q.kind === 'label-nmr') {
        c.signals.forEach(function (s) { lines.push([Model.near(s), s.letter + ', ' + s.env + ' (' + s.nH + 'H ' + s.mult + ')', { nmr: s.num }]); });
      }
    }
    return lines;
  }

  function renderQuestion() {
    var it = state.it, q = cur.qs[it.q];
    el.work.innerHTML = '';
    say('');
    hideNext();
    caseLines(caseSoFar());
    cur.focus = {};
    el.stage.classList.toggle('mode-pick', !it.done && q.kind === 'pick');
    el.stage.classList.remove('peek');
    el.candPanel.hidden = true;
    el.candPanel.innerHTML = '';
    if (it.done) return finishedView();
    paintRoutine(STEP[q.kind]);
    if (q.kind === 'piece') cur.focus.nmr = q.signal;
    cur.own = Object.assign({}, cur.focus);
    setBig(q.kind === 'read' || q.kind === 'label-ir' ? 'ir' : 'nmr');
    clearTargets();
    if (q.kind === 'label-ir' || q.kind === 'label-nmr') renderLabelling(q);
    else if (q.kind === 'pick') renderPick(q);
    else if (q.kind === 'build') renderBuild(q);
    else renderChoice(q);
    drawPlots();
  }

  function gradedTag(q) {
    return q.graded ? make('span', 'graded', 'Graded: your first answer counts') : make('span', 'graded', 'Practice');
  }

  /* a question with text options: graded ones select then Submit answer;
     practice ones answer on the click */
  function renderChoice(q) {
    var it = state.it;
    var head = make('div', 'prompt', q.prompt);
    head.appendChild(make('small', null, ''));
    head.lastChild.appendChild(gradedTag(q));
    el.work.appendChild(head);
    var box = make('div', q.kind === 'piece' ? 'opts pieces' : 'opts'), chosen = null, submit = null;
    q.options.forEach(function (o) {
      var b = make('button', 'opt', o.piece ? null : o.text);
      b.type = 'button';
      b.setAttribute('data-opt', o.id);
      b.setAttribute('aria-pressed', 'false');
      if (o.piece) { b.classList.add('withpic'); b.appendChild(pieceFigure(o.piece)); b.appendChild(make('span', null, o.text)); }
      if (it.struck.indexOf(o.id) >= 0) { b.classList.add('struck'); b.disabled = true; }
      b.addEventListener('click', function () {
        if (b.disabled) return;
        if (!q.graded) return judge(o, b);
        Array.prototype.forEach.call(box.children, function (x) { x.classList.remove('selected'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('selected'); b.setAttribute('aria-pressed', 'true');
        chosen = { o: o, b: b };
        submit.disabled = false;
      });
      box.appendChild(b);
    });
    el.work.appendChild(box);
    if (q.graded) {
      submit = make('button', 'submit-answer', 'Submit answer');
      submit.type = 'button';
      submit.disabled = true;
      submit.addEventListener('click', function () { if (chosen) judge(chosen.o, chosen.b); });
      el.work.appendChild(submit);
    }
    function judge(o, b) {
      var first = !(it.q in it.first);
      if (first) {
        it.first[it.q] = o.right ? 1 : 0;
        if (q.graded) record(CAT[q.kind], o.right);
      }
      if (o.right) {
        b.classList.add('right');
        Array.prototype.forEach.call(box.children, function (x) { x.disabled = true; });
        if (submit) submit.remove();
        say(o.why, 'good');
        advanceButton();
      } else {
        b.classList.remove('selected');
        b.classList.add('struck'); b.disabled = true;
        it.struck.push(o.id);
        chosen = null;
        if (submit) submit.disabled = true;
        say(o.why + ' Choose again.', 'bad');
      }
      paintTally();
      persist();
    }
  }

  /* a piece drawn as its words say it: the H next door, the group itself, and
     what the group is bonded to */
  function pieceFigure(p) {
    var NS = 'http://www.w3.org/2000/svg', W = 164, H = 34, y = 17;
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('class', 'piecefig');
    svg.setAttribute('aria-hidden', 'true');
    function add(tag, at, text) {
      var n = document.createElementNS(NS, tag);
      Object.keys(at).forEach(function (k) { n.setAttribute(k, at[k]); });
      if (text != null) n.textContent = text;
      svg.appendChild(n);
    }
    function bond(x0, x1, dy) { add('line', { x1: x0, x2: x1, y1: y + (dy || 0), y2: y + (dy || 0), 'class': 'pf-bond' }); }
    add('rect', { x: 1, y: 5, width: 40, height: 24, rx: 5, 'class': 'pf-next' });
    add('text', { x: 21, y: y + 4.5, 'class': 'pf-nexttext' }, p.n + ' H');
    bond(41, 53);
    var label = p.kind === 'ald' ? 'CHO' : p.kind === 'ring' ? p.count + ' H' : p.label;
    add('rect', { x: 53, y: 3, width: 46, height: 28, rx: 14, 'class': 'pf-group' });
    add('text', { x: 76, y: y + 5, 'class': 'pf-grouptext' }, label);
    if (p.kind === 'ald') return svg;
    if (p.count > 1 && p.kind !== 'ring') add('text', { x: 101, y: 10, 'class': 'pf-count' }, '×' + p.count);
    bond(99, 117);
    var cx = 134;
    if (p.r === 'benzylic' || p.r === 'aromatic') {
      var pts = [0, 1, 2, 3, 4, 5].map(function (k) { var a = Math.PI / 3 * k; return (cx + 15 * Math.cos(a)).toFixed(1) + ',' + (y + 15 * Math.sin(a)).toFixed(1); });
      add('polygon', { points: pts.join(' '), 'class': 'pf-ring' });
      add('circle', { cx: cx, cy: y, r: 8, 'class': 'pf-ring' });
    } else {
      add('text', { x: 120, y: y + 5.5, 'class': 'pf-place' }, { oxygen: 'O', carbonyl: 'C=O', nitrile: 'C≡N', nitrogen: 'N', halide: 'Br', alkyl: 'C' }[p.r]);
    }
    return svg;
  }

  function advanceButton() {
    var it = state.it;
    var more = it.q + 1 < cur.qs.length;
    var b = make('button', 'primary', more ? 'Continue' : 'Finish this problem');
    b.type = 'button';
    b.addEventListener('click', function () {
      it.q++; it.struck = [];
      if (it.q >= cur.qs.length) it.done = true;
      persist();
      renderQuestion();
    });
    el.work.appendChild(b);
    b.focus({ preventScroll: true });
  }

  /* ------------------------------------------------ picking the compound */
  function renderPick(q) {
    var it = state.it, c = cur.c;
    var head = make('div', 'prompt', cur.level === 2 ? 'Which isomer is it?' : 'The candidates: which one is it?');
    head.appendChild(make('small', null, 'All are ' + c.formula + '. They are on the left, above the NMR; press show in the case file to see the IR again. Choose one, then Submit answer. '));
    head.lastChild.appendChild(gradedTag(q));
    el.work.appendChild(head);
    var grid = make('div', 'cands'), chosen = null;
    function reasonOf(w) {
      var v = Model.verdict(c, w);
      return v.ir || 'NMR: ' + v.nmr.charAt(0).toLowerCase() + v.nmr.slice(1);
    }
    var submit = make('button', 'submit-answer', 'Submit answer');
    submit.type = 'button'; submit.disabled = true;
    cur.cands.forEach(function (id) {
      var x = C(id), card = make('button', 'cand');
      card.type = 'button';
      card.setAttribute('aria-pressed', 'false');
      card.setAttribute('aria-label', 'Candidate structure ' + (cur.cands.indexOf(id) + 1));
      card.appendChild(Structure.render(x.mol, { alt: 'candidate ' + (cur.cands.indexOf(id) + 1) }));
      card.appendChild(make('span', 'cn', it.struck.indexOf(id) >= 0 ? x.name : ''));
      card.appendChild(make('span', 'why', it.struck.indexOf(id) >= 0 ? reasonOf(x) : ''));
      if (it.struck.indexOf(id) >= 0) { card.classList.add('struck'); card.disabled = true; }
      card.addEventListener('click', function () {
        if (card.disabled) return;
        Array.prototype.forEach.call(grid.children, function (b) { b.classList.remove('selected'); b.setAttribute('aria-pressed', 'false'); });
        card.classList.add('selected'); card.setAttribute('aria-pressed', 'true');
        chosen = { id: id, card: card };
        submit.disabled = false;
      });
      grid.appendChild(card);
    });
    el.candPanel.innerHTML = '';
    el.candPanel.appendChild(grid);
    el.candPanel.hidden = false;
    el.work.appendChild(submit);
    submit.addEventListener('click', function () {
      if (!chosen) return;
      var right = chosen.id === c.id, first = !(it.q in it.first);
      if (first) { it.first[it.q] = right ? 1 : 0; record('pick', right); }
      if (right) {
        chosen.card.classList.add('right');
        chosen.card.querySelector('.cn').textContent = c.name;
        Array.prototype.forEach.call(grid.children, function (b) {
          b.disabled = true;
          var id = cur.cands[Array.prototype.indexOf.call(grid.children, b)];
          if (id === c.id) return;
          b.querySelector('.cn').textContent = C(id).name;
          b.querySelector('.why').textContent = reasonOf(C(id));
        });
        submit.remove();
        var needNmr = cur.wrongs.filter(function (w) { return !Model.irDiffers(c, w); }).map(function (w) { return lower(w.name); });
        say('Yes: ' + lower(c.name) + '. Each other card says how you could tell.' +
            (needNmr.length ? ' The IR alone could not rule out ' + needNmr.join(' or ') + ': the NMR did.' : ''), 'good');
        advanceButton();
      } else {
        var w = C(chosen.id), v = Model.verdict(c, w);
        chosen.card.classList.remove('selected');
        chosen.card.classList.add('struck'); chosen.card.disabled = true;
        chosen.card.querySelector('.cn').textContent = w.name;
        chosen.card.querySelector('.why').textContent = reasonOf(w);
        it.struck.push(chosen.id);
        chosen = null; submit.disabled = true;
        say('Not ' + lower(w.name) + ': ' + (v.ir ? 'the IR rules it out.' : 'the IR cannot tell them apart, but the NMR can.') + ' The reason is on its card. Choose again.', 'bad');
      }
      paintTally();
      persist();
    });
  }

  /* --------------------------------------------- Level 1: labelling both */
  var placedKey = function (kind, n) { return kind + n; };

  function irTargets() {
    return cur.irSpec.bands.filter(function (b) { return b.t; });
  }

  function renderLabelling(q) {
    var it = state.it, c = cur.c;
    var irMode = q.kind === 'label-ir';
    var head = make('div', 'prompt', irMode ? 'Label each marked IR band with the bond that made it.' :
      'Put each lettered group of protons on the signal it gives.');
    head.appendChild(make('small', null, irMode ? 'Drag a label onto a ringed band, or tap the label and then the band. Practice.' :
      'The letters are on the structure above. Drag a letter onto its peak, or tap the letter and then the peak. Practice.'));
    el.work.appendChild(head);
    var tray = make('div', 'tray');
    tray.id = 'tray';
    if (irMode) {
      Object.keys(IR_FAMILIES).forEach(function (f) {
        var t = make('button', 'tile', IR_FAMILIES[f].label);
        t.type = 'button';
        t.appendChild(make('small', null, IR_FAMILIES[f].at));
        t.setAttribute('data-tile', f);
        tray.appendChild(t);
      });
    } else {
      c.sets.slice().sort(function (a, b) { return a.letter < b.letter ? -1 : 1; }).forEach(function (s) {
        var t = make('button', 'tile c' + lettersIndex(s.letter), s.letter + '  ' + s.label);
        t.type = 'button';
        t.setAttribute('data-tile', s.letter);
        if (it.placed.indexOf(placedKey('n', s.letter)) >= 0) t.classList.add('used');
        tray.appendChild(t);
      });
    }
    el.work.appendChild(tray);
    bindTray(tray);
  }

  function clearTargets() { el.irOverlay.innerHTML = ''; el.nmrOverlay.innerHTML = ''; }

  function placeTargets() {
    clearTargets();
    if (!cur || state.stage !== 'item') return;
    var it = state.it, q = cur.qs[it.q];
    if (!q) return;
    if (q.kind === 'label-ir' && lastGeo.ir) {
      var rect = lastGeo.ir, prev = [];
      irTargets().slice().sort(function (a, b) { return b.c - a.c; }).forEach(function (b) {
        var x = IRPlot.xOfV(b.c, rect), y = rect.y + 14;
        prev.forEach(function (p) { if (Math.abs(p.x - x) < 30 && Math.abs(p.y - y) < 20) y = p.y + 28; });
        prev.push({ x: x, y: y });
        var key = placedKey('i', b.g), done = it.placed.indexOf(key) >= 0;
        var t = make('button', 'target' + (done ? ' placed' : ''), done ? IR_FAMILIES[IR_GROUPS[b.g].family].label : '');
        t.type = 'button';
        t.style.left = x + 'px'; t.style.top = y + 'px';
        t.setAttribute('data-target', 'i:' + b.g);
        t.setAttribute('aria-label', 'IR band near ' + Math.round(b.c / 100) * 100 + ' cm⁻¹' + (done ? ', labelled ' + IR_GROUPS[b.g].label : ''));
        el.irOverlay.appendChild(t);
      });
    }
    if (q.kind === 'label-nmr' && lastGeo.nmr) {
      lastGeo.nmr.columns.forEach(function (col) {
        var s = col.sig.set, done = it.placed.indexOf(placedKey('n', s.letter)) >= 0;
        var t = make('button', 'target peak' + (done ? ' placed' : ''));
        var y0 = Math.max(16, Math.min(col.y - 8, lastGeo.nmr.axis - 60));
        t.type = 'button';
        t.style.left = col.x0 + 'px'; t.style.width = (col.x1 - col.x0) + 'px';
        t.style.top = y0 + 'px'; t.style.height = (lastGeo.nmr.axis - y0) + 'px';
        t.setAttribute('data-target', 'n:' + col.num);
        t.setAttribute('aria-label', 'The signal ' + Model.near(s) + (done ? ', labelled ' + s.letter : ''));
        if (done) { var l = make('span', 'lbl c' + lettersIndex(s.letter), s.letter); l.style.background = 'var(--c)'; t.appendChild(l); }
        el.nmrOverlay.appendChild(t);
      });
    }
  }

  function dropOn(target, tile) {
    var it = state.it, c = cur.c, parts = target.split(':');
    if (parts[0] === 'i') {
      var gid = parts[1], fam = IR_GROUPS[gid].family, key = placedKey('i', gid);
      if (it.placed.indexOf(key) >= 0) return;
      if (tile === fam) {
        it.placed.push(key);
        say('Yes: ' + IR_GROUPS[gid].label + '. ' + IR_GROUPS[gid].hint, 'good');
      } else {
        say('Not ' + IR_FAMILIES[tile].label + ': ' + IR_LOOK[tile] + '. Look at where this band sits and at its shape.', 'bad');
        shakeTarget(target);
      }
    } else {
      var num = +parts[1], s = c.signals[num - 1];
      if (it.placed.indexOf(placedKey('n', s.letter)) >= 0) return;
      if (tile === s.letter) {
        it.placed.push(placedKey('n', s.letter));
        say('Yes: the signal ' + Model.near(s) + ' is ' + s.letter + ', ' + s.env + '. ' + s.nH + 'H; a ' + s.mult +
            (s.labile ? ' (labile, so not split)' : s.kind === 'ald' ? ' (an aldehyde H)' : ': ' + Model.neighbourPhrase(s.n) + ', n + 1 = ' + (s.n + 1)) +
            '. ' + (s.zone ? 'It is ' + Model.zoneText(s) : sentenceCase(Model.zoneText(s))) + '.', 'good');
      } else {
        var t = c.sets.filter(function (x) { return x.letter === tile; })[0];
        say('Not ' + tile + ' (' + t.env + '): it holds ' + t.nH + ' H and would be a ' + t.mult + (t.zone ? ', ' + Model.zoneName(t.zone) : '') +
            '. The signal ' + Model.near(s) + ' stands for ' + s.nH + ' H and is a ' + s.mult + '.', 'bad');
        shakeTarget(target);
      }
    }
    var q = cur.qs[it.q];
    var need = q.kind === 'label-ir' ? irTargets().length : c.sets.length;
    var have = it.placed.filter(function (k) { return k.charAt(0) === (q.kind === 'label-ir' ? 'i' : 'n'); }).length;
    persist();
    placeTargets();
    if (q.kind === 'label-nmr') {
      var tray = $('tray');
      if (tray) Array.prototype.forEach.call(tray.children, function (t) {
        if (it.placed.indexOf(placedKey('n', t.getAttribute('data-tile'))) >= 0) t.classList.add('used');
      });
    }
    if (have === need) {
      it.first[it.q] = 1;
      var done = make('div', 'prompt', q.kind === 'label-ir' ? 'Every band labelled.' : 'Every signal labelled.');
      el.work.appendChild(done);
      advanceButton();
    }
  }

  function lowerFirst(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function sentenceCase(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  function shakeTarget(target) {
    var n = document.querySelector('[data-target="' + target + '"]');
    if (!n) return;
    n.classList.add('wrong');
    setTimeout(function () { n.classList.remove('wrong'); }, 320);
  }

  /* ----------------------------------------- Level 4: building from pieces */
  function tileCounts(type) {
    var g = Mol.parse(Mol.TILES[type].smiles), n = Mol.counts(g);
    n.H -= Mol.TILES[type].ends;
    return n;
  }
  function formulaOf(counts) {
    var out = '';
    ['C', 'H', 'Br', 'Cl', 'N', 'O'].forEach(function (e) { if (counts[e]) out += e + (counts[e] > 1 ? Mol.sub(counts[e]) : ''); });
    return out || 'nothing yet';
  }

  function renderBuild(q) {
    var it = state.it, c = cur.c;
    el.stage.classList.add('mode-build');
    el.assembly.hidden = false;
    var head = make('div', 'prompt', 'Put the pieces together.');
    head.appendChild(make('small', null, 'Fill the row below the spectra (tap a piece, then a slot; tap a placed piece to take it back), then Check. '));
    head.lastChild.appendChild(gradedTag(q));
    el.work.appendChild(head);
    if (!cur.pool) {
      var r = rngFor('pool' + c.id);
      var extra = (DISTRACT[c.cls] || ['oh', 'o']).filter(function (x) { return c.tiles.indexOf(x) < 0; }).slice(0, 2);
      cur.pool = shuffle(c.tiles.concat(extra), r);
    }
    if (it.row.length !== c.tiles.length) it.row = c.tiles.map(function () { return null; });
    paintAssembly();
  }

  function paintAssembly() {
    var it = state.it, c = cur.c;
    el.assembly.innerHTML = '';
    var top = make('div', 'asmrow');
    top.appendChild(make('b', null, 'Pieces'));
    var tray = make('div', 'tray');
    tray.id = 'tray';
    var usedCount = {};
    it.row.forEach(function (t) { if (t) usedCount[t] = (usedCount[t] || 0) + 1; });
    var seen = {};
    cur.pool.forEach(function (t, i) {
      seen[t] = (seen[t] || 0) + 1;
      var b = make('button', 'tile', Mol.TILES[t].text);
      b.type = 'button';
      b.setAttribute('data-tile', t);
      b.setAttribute('data-n', i);
      if (seen[t] <= (usedCount[t] || 0)) { b.classList.add('used'); b.disabled = true; }
      tray.appendChild(b);
    });
    top.appendChild(tray);
    el.assembly.appendChild(top);
    var row = make('div', 'slots');
    it.row.forEach(function (t, i) {
      var s = make('button', 'slot' + (t ? ' filled' : ''), t ? Mol.TILES[t].text : String(i + 1));
      s.type = 'button';
      s.setAttribute('data-target', 's:' + i);
      s.setAttribute('aria-label', 'Slot ' + (i + 1) + (t ? ', ' + Mol.TILES[t].text : ', empty'));
      row.appendChild(s);
    });
    el.assembly.appendChild(row);
    var counts = { C: 0, H: 0, N: 0, O: 0, Br: 0, Cl: 0 };
    it.row.forEach(function (t) { if (!t) return; var n = tileCounts(t); Object.keys(n).forEach(function (k) { counts[k] += n[k]; }); });
    var f = formulaOf(counts), match = f === c.formula;
    var meter = make('div', 'asmrow meter');
    meter.appendChild(document.createTextNode('Your pieces add up to '));
    meter.appendChild(make('b', match ? 'ok' : 'no', f));
    meter.appendChild(document.createTextNode('; the formula is ' + c.formula + (match ? ' ✓' : '') + '.'));
    if (!it.done) {
      var check = make('button', 'primary', 'Check');
      check.type = 'button';
      check.addEventListener('click', checkBuild);
      meter.appendChild(check);
    }
    if (it.checks >= 3 && !it.done) {
      var show = make('button', 'ghost', 'Show me');
      show.type = 'button';
      show.addEventListener('click', function () { it.row = c.tiles.slice(); paintAssembly(); say('Here is the answer. Read why each piece sits where it does, then press Check.', null); });
      meter.appendChild(show);
    }
    el.assembly.appendChild(meter);
    bindTray(tray);
    row.addEventListener('click', function (ev) {
      var s = ev.target.closest('.slot');
      if (!s || sel) return;
      var i = +s.getAttribute('data-target').split(':')[1];
      if (it.row[i]) { it.row[i] = null; paintAssembly(); persist(); }
    });
  }

  function checkBuild() {
    var it = state.it, c = cur.c;
    if (it.done) return;
    if (it.row.some(function (t) { return !t; })) { say('Fill every slot first; an unfinished row is not counted.', 'bad'); return; }
    var reason = Model.assemblyReason(c, it.row), right = !reason, first = !(it.q in it.first);
    if (first) { it.first[it.q] = right ? 1 : 0; record('build', right); }
    if (right) {
      it.done = true; it.q = cur.qs.length;
      persist(); paintTally();
      finishedView();
    } else {
      it.checks++;
      say(reason.text + (it.checks >= 3 ? ' (Show me is now available.)' : ''), 'bad');
      paintAssembly();
      persist(); paintTally();
    }
  }

  /* ---------------------------------------------------- a finished problem */
  function finishedView() {
    var c = cur.c, it = state.it;
    el.stage.classList.remove('mode-pick', 'peek');
    paintRoutine(6, 7);
    el.work.innerHTML = '';
    el.candPanel.hidden = true;
    caseLines([]);
    paintCard(c, true);
    setBig('nmr');
    var list = ['IR: ' + Model.readLine(c)];
    c.signals.forEach(function (s) {
      list.push(Model.near(s) + ' · ' + s.nH + 'H ' + s.mult + ' · ' + s.letter + ': ' + s.env);
    });
    say(c.name + ': the IR and every signal explained.', 'good done', list);
    if (state.level === 4) { el.assembly.hidden = false; paintAssembly(); }
    showNext(state.index + 1 < PER[state.level] ? 'Next problem' : 'Finish Level ' + state.level, nextItem);
    if (it) it.done = true;
    cur.focus = {};
    drawPlots();
    persist();
  }

  function nextItem() {
    state.it = null;
    if (state.index + 1 < PER[state.level]) { state.index++; persist(); startItem(); return; }
    if (state.levelsDone.indexOf(state.level) < 0) state.levelsDone.push(state.level);
    state.stage = 'level';
    persist();
    showLevelDone();
  }

  /* --------------------------------------------------------- drag and drop */
  function bindTray(tray) {
    tray.addEventListener('click', function (ev) {
      var t = ev.target.closest('.tile');
      if (!t || t.disabled || drag) return;
      Array.prototype.forEach.call(tray.querySelectorAll('.tile'), function (x) { x.classList.remove('selected'); });
      if (sel && sel.node === t) { sel = null; return; }
      sel = { tile: t.getAttribute('data-tile'), node: t };
      t.classList.add('selected');
    });
    tray.addEventListener('pointerdown', function (ev) {
      var t = ev.target.closest('.tile');
      if (!t || t.disabled) return;
      drag = { tile: t.getAttribute('data-tile'), node: t, x0: ev.clientX, y0: ev.clientY, moved: false, id: ev.pointerId };
    });
  }

  function targetAt(x, y) {
    var n = document.elementFromPoint(x, y);
    while (n && n !== document.body) {
      if (n.getAttribute && n.getAttribute('data-target')) return n;
      n = n.parentNode;
    }
    return null;
  }

  function onPointerMove(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    if (!drag.moved && Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0) < 6) return;
    drag.moved = true;
    el.ghost.hidden = false;
    el.ghost.textContent = drag.node.firstChild.textContent;
    el.ghost.style.left = (ev.clientX + 8) + 'px';
    el.ghost.style.top = (ev.clientY + 8) + 'px';
    document.querySelectorAll('.hover').forEach(function (n) { n.classList.remove('hover'); });
    var t = targetAt(ev.clientX, ev.clientY);
    if (t) t.classList.add('hover');
  }

  function onPointerUp(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    var d = drag;
    drag = null;
    el.ghost.hidden = true;
    document.querySelectorAll('.hover').forEach(function (n) { n.classList.remove('hover'); });
    if (!d.moved) return;
    var t = targetAt(ev.clientX, ev.clientY);
    if (t) deliver(t.getAttribute('data-target'), d.tile);
    suppressNextClick();
  }

  function suppressNextClick() {
    var stop = function (e) { e.stopPropagation(); e.preventDefault(); window.removeEventListener('click', stop, true); };
    window.addEventListener('click', stop, true);
    setTimeout(function () { window.removeEventListener('click', stop, true); }, 0);
  }

  function deliver(target, tile) {
    sel = null;
    if (target.charAt(0) === 's') {
      var i = +target.split(':')[1];
      state.it.row[i] = tile;
      paintAssembly();
      persist();
      return;
    }
    dropOn(target, tile);
  }

  function onTargetClick(ev) {
    var t = ev.target.closest('[data-target]');
    if (!t || !sel) return;
    ev.stopPropagation();
    deliver(t.getAttribute('data-target'), sel.tile);
  }

  /* ------------------------------------------------------------- screens */
  function screen(build) {
    showStage(false);
    el.screen.innerHTML = '';
    hideNext();
    build(el.screen);
    el.screen.scrollTop = 0;
    paintTabs();
  }

  function button(text, fn, cls) {
    var b = make('button', cls || 'primary', text);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }

  function showIntro(welcome) {
    if (!welcome) state.stage = 'intro';
    paintRoutine(0);
    setWhere('');
    screen(function (s) {
      s.appendChild(make('h2', null, 'Identify the compound from its IR and ¹H NMR spectra'));
      if (welcome) s.appendChild(make('p', 'keyterms', welcome));
      s.appendChild(make('p', null, 'In each problem you get a molecular formula, an IR spectrum and an ¹H NMR spectrum of the same compound. The IR shows which bonds are there (a carbonyl, an O–H ...); the NMR shows how the carbons and hydrogens are put together; the answer must explain both.'));
      var row = make('div', 'row'), a = make('div', 'col'), b = make('div', 'col');
      a.appendChild(make('b', null, 'You need (from the IR and NMR activities):'));
      var ul = make('ul');
      ['reading an IR spectrum for an O–H, an N–H, a C≡N and a carbonyl (C=O)',
       'equivalent protons, chemical shift (δ), integration (I) and multiplicity (m)',
       'the n + 1 rule',
       'reading a molecular formula'].forEach(function (t) { ul.appendChild(make('li', null, t)); });
      a.appendChild(ul);
      b.appendChild(make('b', null, 'The routine, in every problem:'));
      var ol = make('ol');
      Array.prototype.forEach.call(el.routine.children, function (li) { ol.appendChild(make('li', null, li.getAttribute('data-long'))); });
      b.appendChild(ol);
      row.appendChild(a); row.appendChild(b);
      s.appendChild(row);
      s.appendChild(make('p', null, 'A warm-up and a worked example come first, then four levels (ten problems, about 35 minutes). From Level 2 on, your first answer to each graded question counts; a wrong answer is crossed out with the reason, and you answer again.'));
      var act = make('div', 'actions');
      act.appendChild(button(welcome ? 'Carry on' : 'Start the warm-up', function () { resume(); }));
      if (welcome) act.appendChild(button('Start again from the beginning', function () { var best = state.best; state = fresh(Date.now() >>> 0, best); persist(); showIntro(); }, 'ghost'));
      s.appendChild(act);
    });
  }

  function resume() {
    if (state.stage === 'intro' || state.stage === 'warm') return showWarm();
    if (state.stage === 'worked') return showWorked();
    if (state.stage === 'card') return showCard();
    if (state.stage === 'item') return startItem();
    if (state.stage === 'level') return showLevelDone();
    if (state.stage === 'results') return showResults();
    showWarm();
  }

  /* --------------------------------------------- warm-up: from memory */
  function warmCards() {
    var ethyl = C('diethylether'), tbu = C('tbutylbromide');
    var q = ethyl.signals.filter(function (s) { return s.n === 3; })[0], tb = tbu.signals[0];
    var ask = 'Which bond made the band in the shaded window?';
    return [
      { ir: C('ethanol'), focus: [BONDS.oh.win], q: ask, opts: [['O–H (alcohol)', 1], ['O–H (carboxylic acid)', 0], ['N–H', 0], ['C–H', 0]],
        why: 'Broad and rounded near 3300: an alcohol O–H. An acid O–H runs all the way from 3300 to 2500, and an N–H is one or two small spikes.' },
      { ir: C('acetone'), focus: [BONDS.co.win], q: ask, opts: [['C=O', 1], ['C=C (ring)', 0], ['C≡N', 0], ['O–H', 0]],
        why: 'Strong and sharp near 1700: a C=O, a carbonyl.' },
      { ir: C('propanenitrile'), focus: [BONDS.cn.win], q: ask, opts: [['C≡N', 1], ['C=O', 0], ['N–H', 0], ['C–H', 0]],
        why: 'Sharp, near 2250, where almost nothing else absorbs: a C≡N.' },
      { nmr: ethyl, focusN: q.num, q: 'The shaded signal is a quartet. How many neighbouring H does its group have?', opts: [['3', 1], ['4', 0], ['2', 0], ['1', 0]],
        why: 'n + 1 = 4 peaks, so n = 3: the CH₂ sits next to a CH₃.' },
      { nmr: ethyl, focusN: q.num, q: 'The shaded signal is a CH₂ near ' + q.d.toFixed(1) + '. What is its carbon bonded to?', opts: [['an O', 1], ['a C=O', 0], ['only plain carbons', 0]],
        why: 'It is ' + Model.zoneName('on') + ': C–H on a carbon bonded to an O (or a Br). On a C=O it would be between 2 and 3, and on a plain carbon below 2.' },
      { nmr: tbu, focusN: tb.num, q: 'This spectrum is one 9H singlet. Which group is it?', opts: [['a tert-butyl group', 1], ['an isopropyl group', 0], ['an isolated ethyl group', 0], ['three separate CH₃ on different carbons', 0]],
        why: 'Nine equivalent H with no neighbouring H: three CH₃ on one carbon that has no H, a tert-butyl group.' }
    ];
  }

  function showWarm() {
    state.stage = 'warm';
    var cards = warmCards(), k = Math.min(state.step || 0, cards.length - 1);
    setWhere('Warm-up from memory · card ' + (k + 1) + ' of ' + cards.length);
    paintRoutine(cards[k].ir ? 2 : 4);
    screen(function (s) {
      var card = cards[k];
      s.appendChild(make('h2', null, 'Warm-up: from memory'));
      s.appendChild(make('p', null, 'Six quick cards, before you see the reference. Practice: nothing here is graded.'));
      var thumb = make('div', 'thumb tall'), cv = make('canvas');
      thumb.appendChild(cv);
      s.appendChild(thumb);
      s.appendChild(make('p', 'prompt', card.q));
      var box = make('div', 'opts');
      shuffle(card.opts, rngFor('warm' + k)).forEach(function (o) {
        var b = make('button', 'opt', o[0]);
        b.type = 'button';
        b.addEventListener('click', function () {
          if (o[1]) {
            b.classList.add('right');
            Array.prototype.forEach.call(box.children, function (x) { x.disabled = true; });
            fb.className = 'feedback good'; fb.textContent = 'Yes. ' + card.why;
            act.appendChild(button(k + 1 < cards.length ? 'Next card' : 'On to the worked example', function () {
              state.step = k + 1;
              if (state.step >= cards.length) { state.step = 0; state.stage = 'worked'; persist(); showWorked(); }
              else { persist(); showWarm(); }
            }));
          } else {
            b.classList.add('struck'); b.disabled = true;
            fb.className = 'feedback bad'; fb.textContent = 'Not ' + o[0] + '. ' + card.why;
          }
        });
        box.appendChild(b);
      });
      s.appendChild(box);
      var fb = make('div', 'feedback');
      fb.setAttribute('aria-live', 'polite');
      s.appendChild(fb);
      var act = make('div', 'actions');
      s.appendChild(act);
      requestAnimationFrame(function () {
        if (card.ir) IRPlot.draw(cv, IRPlot.build(card.ir, 11), { focus: card.focus });
        else NMRPlot.draw(cv, NMRPlot.build(card.nmr, 13), { focus: card.focusN });
      });
    });
    persist();
  }

  /* ------------------------------------------------ the worked example */
  function workedSteps(c) {
    var s = c.signals, near = Model.near, zone = Model.zoneName;
    return [
      { step: 1, big: 'nmr', q: 'The formula is ' + c.formula + '. How many H will the NMR signals share between them?',
        opts: [['8', 1], ['4', 0, 'That is the carbons.'], ['2', 0, 'That is the oxygens.'], ['10', 0, 'Read the number after the H in the formula.']],
        show: c.H + ' H. ' + hdiText(c) + '.', brief: c.formula + ', ' + c.H + ' H, HDI ' + c.hdi },
      { step: 2, big: 'ir', q: 'What does the IR show?', ir: [BONDS.co.win],
        opts: [['An O–H', 0, 'An O–H is ' + BONDS.oh.look + ', and there is none.'], ['A carbonyl (C=O)', 1], ['A carbonyl and an O–H', 0, 'There is a carbonyl, but an acid O–H is ' + BONDS.acid.look + ', and there is none.'], ['None of these: only C–H', 0, 'Look near 1700.']],
        show: 'The strong, sharp band near 1700 is a carbonyl, and nothing broad sits near 3300. The formula has a second O; it is not an O–H, so it sits between two carbons. That is all you need from the IR.', brief: Model.readLine(c) },
      { step: 3, big: 'nmr', q: 'How many signals are there (not counting TMS at 0)?', opts: [['3', 1], ['4', 0, 'TMS, at 0, is not from the compound.'], ['2', 0, 'Count each group of peaks once, along the whole axis.'], ['8', 0, 'That counts every peak. The peaks of a quartet or triplet are one signal.']],
        show: 'Three signals: one ' + near(s[0]) + ', one ' + near(s[1]) + ' and one ' + near(s[2]) + '.', brief: '3 signals' },
      { step: 3, big: 'nmr', q: 'The orange numbers are integration values: measured areas, not numbers of H. Which numbers of H fit ' + s.map(function (x) { return x.area.toFixed(2); }).join(', ') + '?',
        opts: [['3H, 2H, 3H', 1], ['3H, 3H, 2H', 0, 'Those add up to 8, but the smallest area belongs to the signal in the middle.'],
               ['2H, 1H, 2H', 0, 'The smallest area is about two thirds of the others, not half, and these add up to 5.'],
               ['3H, 1H, 4H', 0, 'Those add up to 8, but the first and last areas are almost the same.']],
        show: 'Divide each by the smallest, ' + s[1].area.toFixed(2) + ': ' + s.map(function (x) { return (x.area / s[1].area).toFixed(2); }).join(', ') + '. Measured areas are never exact, so round: 1.5 : 1 : 1.5. That adds up to 4 and the formula has 8 H, so multiply by 2: 3H, 2H, 3H.',
        brief: s.map(function (x) { return x.nH + 'H'; }).join(', ') },
      { step: 4, big: 'nmr', nmr: 1, q: 'The signal ' + near(s[0]) + ' is a 3H singlet. What is that CH₃ on?',
        opts: [['an O', 1], ['the C=O', 0, 'On the C=O it would be between 2 and 3.'], ['a plain carbon', 0, 'On a plain carbon it would be below 2.']],
        show: sentenceCase(near(s[0])) + ', ' + zone('on') + ': a CH₃ on the O; a singlet, so no neighbouring H. ' + sentenceCase(near(s[1])) + ', ' + zone('next') + ': a CH₂ on the C=O; a quartet, so 3 neighbouring H. ' + sentenceCase(near(s[2])) + ', ' + zone('plain') + ': a CH₃ on a plain carbon; a triplet, so 2 neighbouring H. The last two together are an isolated ethyl group.',
        brief: 'CH₃ on the O; CH₂ on the C=O, next to 3 H; CH₃ next to 2 H' },
      { step: 5, big: 'nmr', q: 'Two ways to join CH₃–, CH₃CH₂– and –C(=O)–O–. Which fits the shifts?',
        opts: [['CH₃CH₂–C(=O)–O–CH₃', 1], ['CH₃–C(=O)–O–CH₂CH₃', 0, 'Here the CH₂ is on the O, so its quartet would be between 3 and 5.']],
        show: 'The quartet is between 2 and 3, so the CH₂ is on the C=O; the singlet is between 3 and 5, so the CH₃ is on the O: CH₃CH₂–C(=O)–O–CH₃, ' + lower(c.name) + '.', brief: 'CH₃CH₂–C(=O)–O–CH₃' },
      { step: 6, big: 'nmr', q: 'Last step: does the structure explain both spectra?',
        opts: [['Yes, every bond in the IR and every signal', 1], ['No, one signal is left over', 0, 'Match them up: CH₃ on the O, CH₂ on the C=O, CH₃ next to the CH₂. That is all three.']],
        show: 'A carbonyl and no O–H ✓. Three signals, 3H, 2H and 3H ✓. Singlet, quartet and triplet ✓. One on the O, one on the C=O, one on a plain carbon ✓.', brief: 'checked' }
    ];
  }

  function showWorked() {
    state.stage = 'worked';
    var c = C('methylpropanoate'), steps = workedSteps(c), k = Math.min(state.step || 0, steps.length - 1), st = steps[k];
    var seed = 424242;
    cur = { level: 0, c: c, qs: [], irSpec: IRPlot.build(c, seed), nmrSpec: NMRPlot.build(c, seed), focus: { nmr: st.nmr } };
    showStage(true);
    setBig(st.big);
    el.stage.classList.remove('mode-build');
    el.assembly.hidden = true;
    el.hintBtn.hidden = true;
    el.refBtn.disabled = false;
    paintTabs();
    setWhere('Worked example · step ' + (k + 1) + ' of ' + steps.length);
    paintRoutine(st.step);
    paintCard(c, k === steps.length - 1);
    caseLines(steps.slice(0, k).map(function (x, i) { return ['Step ' + (i + 1), x.brief]; }));
    el.work.innerHTML = '';
    say('');
    hideNext();
    el.work.appendChild(make('div', 'prompt', 'Predict first, then see the step. Practice.'));
    el.work.appendChild(make('div', 'prompt', st.q));
    var box = make('div', 'opts');
    st.opts.forEach(function (o) {
      var b = make('button', 'opt', o[0]);
      b.type = 'button';
      b.addEventListener('click', function () {
        if (!o[1]) { b.classList.add('struck'); b.disabled = true; say('Not ' + (/^(An?|The) /.test(o[0]) ? lowerFirst(o[0]) : o[0].replace(/^(Yes|No), /, '')) + '. ' + o[2] + ' Choose again.', 'bad'); return; }
        b.classList.add('right');
        Array.prototype.forEach.call(box.children, function (x) { x.disabled = true; });
        say(st.show, 'good');
        cur.focus = { ir: st.ir, nmr: st.nmr };
        drawPlots();
        el.work.appendChild(button(k + 1 < steps.length ? 'Show the next step' : 'Start Level 1', function () {
          state.step = k + 1;
          if (state.step >= steps.length) { state.step = 0; state.level = 1; state.index = 0; state.it = null; persist(); startItem(); }
          else { persist(); showWorked(); }
        }));
      });
      box.appendChild(b);
    });
    el.work.appendChild(box);
    clearTargets();
    drawPlots();
    persist();
  }

  /* -------------------------------------------- Which spectrum? (both ways) */
  function showCard() {
    state.stage = 'card';
    var lv = state.level, spec = state.plan.cards[lv], x = C(spec[0]), y = C(spec[1]);
    var order = spec[2] ? [y, x] : [x, y];
    setWhere('Level ' + lv + ': ' + NAMES[lv] + ' · first, the other way round');
    paintRoutine(6);
    screen(function (s) {
      s.appendChild(make('h2', null, 'Which spectrum? Structure to spectrum'));
      s.appendChild(make('p', null, 'The other way round: here is the structure. Which ¹H NMR spectrum does it give? Practice.'));
      var row = make('div', 'row'), left = make('div', 'col');
      left.style.flex = '0 0 290px';
      left.appendChild(make('b', null, x.name + ' (' + x.formula + ')'));
      left.appendChild(Structure.render(x.mol, {}));
      row.appendChild(left);
      var right = make('div', 'col wide'), pair = make('div', 'pair');
      var canv = [];
      order.forEach(function (comp, i) {
        var cell = make('div');
        cell.appendChild(make('div', 'lab', 'Spectrum ' + 'AB'.charAt(i)));
        var th = make('div', 'thumb tall'), cv = make('canvas');
        th.appendChild(cv); cell.appendChild(th); pair.appendChild(cell);
        canv.push([cv, comp]);
      });
      right.appendChild(pair);
      var box = make('div', 'opts');
      order.forEach(function (comp, i) {
        var b = make('button', 'opt', 'Spectrum ' + 'AB'.charAt(i));
        b.type = 'button';
        b.addEventListener('click', function () {
          if (comp === x) {
            b.classList.add('right');
            Array.prototype.forEach.call(box.children, function (n) { n.disabled = true; });
            fb.className = 'feedback good';
            fb.textContent = 'Yes. ' + x.name + ' gives ' + x.signals.length + ' signals: ' + x.signals.map(function (q) { return q.nH + 'H ' + q.mult; }).join(', ') + '. The other spectrum is ' + y.name + '.';
            act.appendChild(button('Start Level ' + lv, function () { state.index = 0; state.it = null; persist(); startItem(); }));
          } else {
            b.classList.add('struck'); b.disabled = true;
            fb.className = 'feedback bad';
            fb.textContent = 'Not that one. ' + (Model.nmrReason(y, x) || '').replace('This spectrum has', 'The one you chose has').replace('this spectrum’s signals stand', 'the signals of the one you chose stand') + ' Choose again.';
          }
        });
        box.appendChild(b);
      });
      left.appendChild(box);
      var fb = make('div', 'feedback');
      fb.setAttribute('aria-live', 'polite');
      left.appendChild(fb);
      var act = make('div', 'actions');
      left.appendChild(act);
      row.appendChild(right);
      s.appendChild(row);
      requestAnimationFrame(function () {
        canv.forEach(function (p, i) { NMRPlot.draw(p[0], NMRPlot.build(p[1], 900 + i), {}); });
      });
    });
    persist();
  }

  /* ------------------------------------------- level done and term check */
  function showLevelDone() {
    var lv = state.level;
    setWhere('Level ' + lv + ' complete');
    paintRoutine(0);
    var rounds = Model.termRounds(lv, rngFor('terms' + lv)), k = 0;
    screen(function (s) {
      s.appendChild(make('h2', null, 'Level ' + lv + ' complete: ' + NAMES[lv]));
      var t = totals();
      if (t.total) s.appendChild(make('p', null, 'First try so far: ' + t.right + ' of ' + t.total + '.'));
      var dl = make('dl', 'keyterms');
      dl.appendChild(make('dt', null, 'Key terms of this level'));
      TERMS[lv].forEach(function (x) { dl.appendChild(make('dt', null, x[0])); dl.appendChild(make('dd', null, x[1])); });
      var host = make('div');
      var row = make('div', 'row'), left = make('div', 'col'), right = make('div', 'col');
      left.appendChild(make('h2', null, 'Quick term check (practice)'));
      left.appendChild(host);
      var act = make('div', 'actions');
      left.appendChild(act);
      /* from memory: the meanings appear once the check is done */
      right.appendChild(dl);
      dl.hidden = true;
      left.insertBefore(make('p', 'small', 'From memory. The level’s key terms and their meanings appear when you finish.'), host);
      row.appendChild(left); row.appendChild(right);
      s.appendChild(row);
      function round() {
        host.innerHTML = '';
        var rd = rounds[k];
        host.appendChild(make('p', 'prompt', (k + 1) + ' of ' + rounds.length + '. Which term means: ' + rd.means));
        var box = make('div', 'opts');
        rd.opts.forEach(function (o) {
          var b = make('button', 'opt', o);
          b.type = 'button';
          b.addEventListener('click', function () {
            if (o !== rd.name) { b.classList.add('struck'); b.disabled = true; fb.className = 'feedback bad'; fb.textContent = '“' + o + '” means: ' + Model.meaning(o) + ' Choose again.'; return; }
            b.classList.add('right');
            Array.prototype.forEach.call(box.children, function (n) { n.disabled = true; });
            fb.className = 'feedback good'; fb.textContent = 'Yes: ' + o + '.';
            k++;
            if (k < rounds.length) host.appendChild(button('Next term', round));
            else finish();
          });
          box.appendChild(b);
        });
        host.appendChild(box);
        var fb = make('div', 'feedback');
        host.appendChild(fb);
      }
      function finish() {
        dl.hidden = false;
        act.innerHTML = '';
        if (lv < 4) act.appendChild(button('On to Level ' + (lv + 1) + ': ' + NAMES[lv + 1], function () {
          state.level = lv + 1; state.index = 0; state.it = null; state.stage = 'card'; persist(); showCard();
        }));
        else act.appendChild(button('See my results', function () { state.stage = 'results'; persist(); showResults(); }));
      }
      round();
    });
  }

  function showResults() {
    state.stage = 'results';
    el.refBtn.disabled = false;
    el.refBtn.title = '';
    var t = totals();
    state.best = state.best == null ? t.pct : Math.max(state.best, t.pct);
    SCORM.report(t.pct);
    SCORM.markComplete();
    state.done = true;
    persist();
    setWhere('Results');
    paintRoutine(0);
    screen(function (s) {
      s.appendChild(make('h2', null, 'Results'));
      s.appendChild(make('div', 'score-big', t.pct + '%'));
      s.appendChild(make('p', null, t.right + ' of ' + t.total + ' graded answers right the first time.' +
        (state.best != null && state.best > t.pct ? ' Your best score, ' + state.best + '%, is the one kept.' : '')));
      var tb = make('table', 'ref'), hr = make('tr');
      ['Step', 'First try', 'Where to go back to'].forEach(function (h) { hr.appendChild(make('th', null, h)); });
      tb.appendChild(hr);
      var back = { ir: 'the IR activity', h: 'the NMR activity: integration', piece: 'the NMR activity: chemical shift and multiplicity',
                   pick: 'this activity, Level 2', build: 'the worked example of this activity' };
      Object.keys(CAT_NAMES).forEach(function (k) {
        var v = state.tally[k];
        if (!v) return;
        var tr = make('tr');
        tr.appendChild(make('td', null, CAT_NAMES[k]));
        tr.appendChild(make('td', null, v[0] + ' of ' + v[1]));
        tr.appendChild(make('td', null, v[0] === v[1] ? 'nothing: well done' : back[k]));
        tb.appendChild(tr);
      });
      s.appendChild(tb);
      s.appendChild(make('p', null, SCORM.isConnected() ? 'Your score has been sent to Schoology.' : 'Standalone: nothing is reported; your progress is kept in this browser.'));
      var act = make('div', 'actions');
      act.appendChild(button('Try a new set of problems', function () {
        var best = state.best;
        state = fresh(Date.now() >>> 0, best);
        state.stage = 'card'; state.level = 1;
        persist();
        state.it = null; state.index = 0; startItem();
      }));
      s.appendChild(act);
    });
  }

  /* --------------------------------------------- reference and glossary */
  function table(heads, rows) {
    var t = make('table', 'ref'), tr = make('tr');
    heads.forEach(function (h) { tr.appendChild(make('th', null, h)); });
    t.appendChild(tr);
    rows.forEach(function (r) {
      var row = make('tr');
      r.forEach(function (cell) { row.appendChild(make('td', null, cell)); });
      t.appendChild(row);
    });
    return t;
  }

  /* the two axes as pictures: which stretch belongs to which bond or proton */
  function chart(hi, lo, step, rows, unit) {
    var NS = 'http://www.w3.org/2000/svg', W = 480, L = 8, R = 472, RH = 21, H = rows.length * RH + 30;
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('class', 'refchart');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', rows.map(function (r) { return r.label + ' ' + r.bars.map(function (b) { return b.join(' to '); }).join(' and '); }).join('; '));
    function add(tag, at, text) {
      var n = document.createElementNS(NS, tag);
      Object.keys(at).forEach(function (k) { n.setAttribute(k, at[k]); });
      if (text != null) n.textContent = text;
      svg.appendChild(n);
    }
    function x(v) { return L + (R - L) * (hi - v) / (hi - lo); }
    for (var v = hi; v >= lo; v -= step) {
      add('line', { x1: x(v), x2: x(v), y1: 2, y2: H - 26, 'class': 'rc-grid' });
      add('text', { x: Math.max(L + 8, Math.min(R - 8, x(v))), y: H - 14, 'class': 'rc-tick' }, String(v));
    }
    rows.forEach(function (r, i) {
      var y = 4 + i * RH;
      r.bars.forEach(function (b) { add('rect', { x: x(b[0]), y: y, width: Math.max(4, x(b[1]) - x(b[0])), height: RH - 6, rx: 3, 'class': 'rc-bar' }); });
      var right = x(r.bars[r.bars.length - 1][1]) + 6, roomRight = R - right > r.label.length * 6.6;
      add('text', { x: roomRight ? right : x(r.bars[0][0]) - 6, y: y + 11.5, 'text-anchor': roomRight ? 'start' : 'end', 'class': 'rc-label' }, r.label);
    });
    add('text', { x: W / 2, y: H - 2, 'class': 'rc-tick' }, unit);
    return svg;
  }
  function irChart() {
    return chart(4000, 500, 500, [
      { label: 'O–H (broad), N–H (spikes)', bars: [[3550, 3200]] }, { label: 'acid O–H (enormously broad)', bars: [[3300, 2500]] },
      { label: 'C–H', bars: [[3100, 2850]] }, { label: 'C≡N', bars: [[2280, 2220]] }, { label: 'carbonyl, C=O', bars: [[1760, 1680]] },
      { label: 'benzene ring', bars: [[1615, 1585], [1515, 1485]] }, { label: 'fingerprint region', bars: [[1500, 500]] }], 'cm⁻¹');
  }
  function shiftChart() {
    return chart(12, 0, 1, Object.keys(ZONES).map(function (k) { return { label: ZONES[k].chart, bars: [[ZONES[k].bar[1], ZONES[k].bar[0]]] }; }), 'ppm');
  }

  function openDrawer(kind) {
    var body = el.drawerBody;
    body.innerHTML = '';
    el.drawer.hidden = false;
    el.drawerTitle.textContent = kind === 'ref' ? 'Reference' : 'Glossary';
    el.refBtn.setAttribute('aria-expanded', kind === 'ref');
    el.glossBtn.setAttribute('aria-expanded', kind === 'gloss');
    if (kind === 'ref') {
      body.appendChild(make('h3', null, 'Reading an IR spectrum'));
      body.appendChild(irChart());
      body.appendChild(table(['Bond', 'Where (cm⁻¹)', 'Looks like'], ['oh_alcohol', 'oh_acid', 'nh_amine1', 'nh_amine2', 'cn_nitrile', 'co_carbonyl', 'ch_sp3', 'ch_sp2', 'ch_aldehyde', 'cc_arene'].map(function (g) {
        return [IR_GROUPS[g].label, IR_GROUPS[g].at, IR_GROUPS[g].hint];
      })));
      body.appendChild(make('p', null, 'Every C=O is a carbonyl: the IR does not have to tell you which kind. The formula and the NMR do that.'));
      body.appendChild(make('h3', null, 'Typical chemical shifts'));
      body.appendChild(shiftChart());
      body.appendChild(table(['δ (ppm)', 'Which H'], Object.keys(ZONES).map(function (k) { return [ZONES[k].show, sentenceCase(ZONES[k].what)]; }).concat([['1 to 5', 'The O–H of an alcohol or an N–H: it wanders, so find it last']])));
      body.appendChild(make('h3', null, 'Integration values'));
      body.appendChild(make('p', null, 'The orange number under a signal is its measured area, not a number of H. Divide every value by the smallest one and round to the nearest half. Add the ratio up, then multiply it so the total is the H of the formula. Example: 7.46, 5.02 and 7.53 give about 1.5 : 1 : 1.5, which adds up to 4; for C₄H₈O₂, with 8 H, multiply by 2: 3H, 2H and 3H.'));
      body.appendChild(make('h3', null, 'Multiplicity: the n + 1 rule'));
      body.appendChild(table(['Neighbouring H (n)', 'Peaks (n + 1)', 'Name'], MULTIPLICITY.slice(0, 9).map(function (m, i) { return [String(i), String(i + 1), m]; })));
      body.appendChild(make('p', null, 'An O–H or N–H is labile: a broad singlet that neither splits nor is split. An aldehyde H is a singlet and does not split its neighbours. Equivalent H do not split each other.'));
      body.appendChild(make('h3', null, 'Patterns to know'));
      body.appendChild(table(['Pattern', 'Signals'], [['Isolated ethyl group', '3H triplet + 2H quartet'], ['Isopropyl group', '6H doublet + 1H septet'], ['tert-Butyl group', '9H singlet']]));
      body.appendChild(make('h3', null, 'HDI'));
      body.appendChild(make('p', null, 'HDI = (2C + 2 + N − H − X) ÷ 2. Each ring or π bond is one: a C=O is 1, a C≡N 2, a benzene ring 4.'));
    } else {
      var top = state.level || 1;
      for (var lv = 1; lv <= Math.max(1, top); lv++) {
        body.appendChild(make('h3', null, 'Level ' + lv + ': ' + NAMES[lv]));
        var dl = make('dl', 'keyterms');
        TERMS[lv].forEach(function (x) { dl.appendChild(make('dt', null, x[0])); dl.appendChild(make('dd', null, x[1])); });
        body.appendChild(dl);
      }
    }
    el.drawerClose.focus({ preventScroll: true });
  }

  function closeDrawer() {
    el.drawer.hidden = true;
    el.refBtn.setAttribute('aria-expanded', 'false');
    el.glossBtn.setAttribute('aria-expanded', 'false');
  }

  /* ---------------------------------------------------------------- hints */
  function hint() {
    if (!cur || !state.it) return;
    var q = cur.qs[state.it.q], c = cur.c;
    if (!q) return;
    state.hints++;
    var text = {
      read: 'Go left to right. Near 3300: something broad, or one or two small spikes? Near 2250: a sharp band? Near 1700: a strong, sharp band? If none of these, the IR shows only C–H.',
      hcount: 'Divide each orange number by the smallest one and round to the nearest half. Then multiply them all by the same number, so that they add up to the ' + c.H + ' H of ' + c.formula + '.',
      piece: 'Three readings: the area gives the H in the group; the number of peaks is n + 1, so take away one for the neighbouring H (a signal with five or more peaks is enlarged); the chemical shift says what the group is on: below 2, 2 to 3, or 3 to 5.',
      pick: 'Work down the case file. Which candidates show what the IR shows? Of those, which gives this many signals with these H in each? Then check the chemical shifts.',
      build: 'Start with what the IR shows. A piece with one open bond goes at an end. Then check the chemical shifts: a group on an O is between 3 and 5, on a C=O between 2 and 3, on a plain carbon below 2.'
    }[q.kind];
    say('Hint: ' + text, null);
    persist();
  }

  /* ------------------------------------------------------------------ boot */
  function cacheDom() {
    ['tabs', 'routine', 'where', 'tally', 'stage', 'spectra', 'irBig', 'nmrBig', 'candPanel', 'irCanvas', 'nmrCanvas', 'irOverlay', 'nmrOverlay', 'assembly',
     'side', 'card', 'casefile', 'work', 'feedback', 'hintBtn', 'nextBtn', 'nextTop', 'screen', 'drawer', 'drawerTitle',
     'drawerBody', 'drawerClose', 'refBtn', 'glossBtn', 'lms'].forEach(function (id) { el[id] = $(id); });
    el.ghost = $('ghostTile');
  }

  function valid(saved) {
    if (!saved || saved.v !== SCHEMA || !saved.plan) return false;
    try {
      ['l1', 'l2', 'l3', 'l4'].forEach(function (k) { saved.plan[k].forEach(function (e) { Model.get(e.a); (e.w || []).forEach(Model.get); }); });
      return true;
    } catch (e) { return false; }
  }

  function start() {
    cacheDom();
    var connected = SCORM.init();
    el.lms.textContent = connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    var saved = SCORM.loadState();
    var params = new URLSearchParams(location.search);
    if (valid(saved)) {
      state = saved;
    } else {
      var seedParam = +params.get('seed');
      state = fresh(seedParam ? seedParam >>> 0 : (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0, connected ? SCORM.priorScore() : null);
    }
    el.refBtn.addEventListener('click', function () { if (el.drawer.hidden) openDrawer('ref'); else closeDrawer(); });
    el.glossBtn.addEventListener('click', function () { if (el.drawer.hidden) openDrawer('gloss'); else closeDrawer(); });
    el.drawerClose.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !el.drawer.hidden) closeDrawer(); });
    el.hintBtn.addEventListener('click', hint);
    el.irBig.addEventListener('click', function () { setBig('ir'); drawPlots(); el.nmrBig.focus({ preventScroll: true }); });
    el.nmrBig.addEventListener('click', function () { setBig('nmr'); drawPlots(); el.irBig.focus({ preventScroll: true }); });
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointercancel', function () { drag = null; el.ghost.hidden = true; });
    el.irOverlay.addEventListener('click', onTargetClick);
    el.nmrOverlay.addEventListener('click', onTargetClick);
    el.assembly.addEventListener('click', onTargetClick, true);
    window.addEventListener('resize', function () {
      clearTimeout(ro);
      ro = setTimeout(function () { if (!el.stage.hidden) drawPlots(); }, 120);
    });

    /* teacher links: ?compound=<id>&level=<1-4> puts one problem on the board (nothing saved) */
    var pin = params.get('compound');
    if (pin) {
      try {
        if (!C(pin).clear) throw new Error('not drawn');
        var lv = Math.max(1, Math.min(4, +params.get('level') || 2));
        SCORM.saveState = function () { return false; };
        var w = Model.isomers(C(pin)).slice(1, lv === 3 ? 4 : 3).map(function (x) { return x.id; });
        state.plan['l' + lv] = [{ a: pin, w: w }];
        state.level = lv; state.index = 0; state.it = null;
        PER[lv] = 1;
        startItem();
        return;
      } catch (e) { /* unknown id: carry on normally */ }
    }
    if (saved && valid(saved) && state.stage !== 'intro') {
      var where = state.stage === 'item' ? 'Level ' + state.level + ', problem ' + (state.index + 1) + ' of ' + PER[state.level]
                : state.stage === 'results' ? 'the results' : state.stage === 'worked' ? 'the worked example' : 'where you left off';
      showIntro('Welcome back: your progress was saved. You are on ' + where + '.');
    } else {
      showIntro();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  return { state: function () { return state; }, cur: function () { return cur; } };
})();
