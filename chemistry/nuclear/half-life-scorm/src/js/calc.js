/* calc.js: one half-life problem, lesson or graded.
 *
 * The prompt, the arrows (the teacher's method) and, beside them, a graph that
 * plots every box as it is typed (one point per half-life) so the words and
 * the picture change together. Two answer boxes: how many half-lives (the
 * arrows), and the answer. A graph problem has the decay curve and one box,
 * the half-life read from it. The atoms problem goes on: grams to moles to
 * atoms (the molar mass of one isotope is its mass number), then the nuclear
 * equation on package 1's builder.
 *
 * First Check of each part counts (graded: Submit answer); a box left empty is
 * not an answer. An answer that follows from the student's own count of
 * half-lives counts, so a miscount is charged once. Any reasonable rounding
 * counts (sig figs are not judged). Show me after three misses.
 *
 *   Calc.create(host, p, work, opts)
 *     opts { graded, auto (lesson: the arrows fill in after two right boxes; always in graded work), onSave, onItem(item, right, typed, want), onDone, next: { label, onClick } }
 *     items: 'n', 'a' (the answer), 'mm' (molar mass), 'at' (atoms), then the equation's A, Z, S
 *   Calc.items(p)   the graded items of a problem
 */
var Calc = (function () {
  'use strict';
  var h = UI.h;

  function items(p) {
    if (p.kind === 'graph') return ['a'];
    if (p.kind === 'atoms') return ['n', 'a', 'mm', 'at', 'A', 'Z', 'S'];
    if (p.kind === 'fromAtoms') return ['mm', 'g0', 'n', 'a'];
    if (p.kind === 'daughter') return ['n', 'a', 'mm', 'dg'];
    return ['n', 'a'];
  }
  /* how many items a saved piece of work got right the first time, and whether it is finished */
  function rightOf(p, w) {
    if (!w) return 0;
    if (p.kind === 'fromAtoms') return (w.f && w.f.g ? (w.f.g.mm || 0) + (w.f.g.g0 || 0) : 0) + rightOf(p.inner, w.in);
    var n = 0;
    if (w.g) n += (w.g.n || 0) + (w.g.a || 0);
    if (w.b && w.b.g) n += (w.b.g.mm || 0) + (w.b.g.at || 0) + (w.b.g.dg || 0);
    if (w.e && w.e.g) n += (w.e.g.A || 0) + (w.e.g.Z || 0) + (w.e.g.S || 0);
    return n;
  }
  function solved(p, w) {
    if (!w) return false;
    if (p.kind === 'fromAtoms') return !!(w.f && w.f.r) && solved(p.inner, w.in);
    if (p.kind === 'atoms') return !!w.r && !!(w.e && w.e.r);
    if (p.kind === 'daughter') return !!w.r && !!(w.b && w.b.r);
    return !!w.r;
  }
  function chainSpec(p) {
    var lbl = p.kind === 'hl' ? null : Gen.hlText(p);
    var U = { g: 'g', atoms: 'atoms', mol: 'mol' }[p.q || 'g'], fmt = function (x) { return Gen.qty(x, p.q); };
    if (p.kind === 'orig') return { dir: 'up', given: p.end, label: lbl, unit: U, fmt: fmt, n: p.n, pre: p.pre ? 1 : 0, worked: !!p.worked };
    var pctChain = p.kind === 'pct' && p.sub !== 'fracDecayed';
    return { dir: 'down', given: p.m0, label: lbl, unit: pctChain ? '%' : U, fmt: fmt, n: p.n, pre: p.pre ? 1 : 0, worked: !!p.worked,
             target: p.kind === 'time' || p.kind === 'hl' || p.sub === 'fracDecayed' || p.sub === 'pctAge' ? p.end : null };
  }

  /* the messages: the slip named, then the next move */
  function slipN(p, n) {
    if (n === p.n + 1) return p.kind === 'time' || p.kind === 'hl' || p.sub === 'fracDecayed' ? 'Count the arrows, not the masses: each arrow is one half-life.' : 'One too many: each arrow is one half-life.';
    if (p.kind === 'hl' || p.sub === 'fracDecayed' || p.kind === 'time') return 'Halve until you reach ' + Gen.amt(p, p.end) + ', then count the arrows.';
    if (p.sub === 'pctAge') return 'Halve 100% until you reach ' + p.end + '%, then count the arrows.';
    return 'Half-lives = time ÷ half-life: ' + p.time + ' ÷ ' + p.h.s + '.';
  }
  function slipA(p, a, nUsed) {
    var w = Gen.want(p).v, k = nUsed;
    /* the right number in the half-life's own unit, when a smaller unit is asked */
    if (p.conv && HL.near(a, w / p.conv.f)) return 'That is in ' + HL.unitWord(p.h.unit, 2) + '. The question asks for ' + p.conv.word + ': there are ' + p.conv.f + ' ' + p.conv.word + ' in one ' + HL.unitWord(p.h.unit, 1) + '.';
    switch (p.kind) {
      case 'graph':
        if (HL.near(a, 2 * p.h.v, 0.04)) return 'That is where a quarter is left: two half-lives. Read the time where HALF of the start is left.';
        return 'Find half of ' + p.m0 + (p.pct ? '%' : ' g') + ' on the side axis, go across to the curve, then straight down to the time axis.';
      case 'left': case 'atoms':
        if (HL.near(a, +p.m0 / k)) return 'You divided by the number of half-lives. Halve once for each arrow instead.';
        if (HL.near(a, +p.m0 - w)) return 'That is how much DECAYED. The question asks what is left: the last box.';
        if (HL.near(a, +p.m0 / Math.pow(2, k - 1)) || HL.near(a, +p.m0 / Math.pow(2, k + 1))) return 'One halving too few or too many: one halving per arrow.';
        return 'Halve once for each arrow, starting from ' + Gen.amt(p, p.m0) + '.';
      case 'orig':
        if (HL.near(a, +p.end / Math.pow(2, k))) return 'Going back in time the sample was BIGGER: double for each arrow, do not halve.';
        if (HL.near(a, +p.end * k)) return 'Double once for each arrow, rather than multiplying by the number of half-lives.';
        return 'Start from ' + Gen.amt(p, p.end) + ' and double once for each arrow.';
      case 'time':
        if (a === k) return 'That is the number of half-lives. Multiply it by the half-life, ' + Gen.hlText(p) + '.';
        if (HL.near(a, +p.h.v * (k + 1) * (p.conv ? p.conv.f : 1))) return 'Count the arrows, not the masses.';
        return 'Time = half-lives × the half-life: ' + k + ' × ' + p.h.s + '.';
      case 'hl':
        if (HL.near(a, +p.time * k * (p.conv ? p.conv.f : 1))) return 'Divide, do not multiply: the half-life is the time ÷ the number of half-lives.';
        if (HL.near(a, +p.time * (p.conv ? p.conv.f : 1))) return 'That is the whole time. It took ' + k + ' half-lives: share the time between them.';
        return 'Half-life = time ÷ half-lives: ' + p.time + ' ÷ ' + k + '.';
      case 'daughter':
        if (HL.near(a, +p.m0 / Math.pow(2, k))) return 'That is what is LEFT. The daughter forms from what decayed: the start minus what is left.';
        return 'Decayed = the start − the last box: ' + p.m0 + ' mol − what is left.';
    }
    var left = 100 / Math.pow(2, k);
    if (p.sub === 'fracLeft') {
      if (HL.near(a, 1 - left / 100)) return 'That is the fraction that DECAYED. The question asks what is left.';
      if (HL.near(a, 1 / k) || HL.near(a, 1 / (2 * k))) return 'Left after ' + k + ' half-lives is ' + HL.halves(k) + '.';
      return 'Multiply 1/2 once for each arrow. Type it as a fraction such as 1/8.';
    }
    if (p.sub === 'pctAge') {
      if (a === k) return 'That is the number of half-lives. Multiply it by the half-life, ' + Gen.hlText(p) + '.';
      return 'Halve 100% until you reach ' + p.end + '%, count the arrows, then multiply by the half-life.';
    }
    if (p.sub === 'pctLeft') {
      if (HL.near(a, 100 - left)) return 'That is the percent that decayed. The question asks what is left.';
      if (HL.near(a, 100 / k)) return 'Halve once for each arrow: 100% → 50% → 25% ..., not 100 ÷ ' + k + '.';
      return 'Start at 100% and halve once for each arrow.';
    }
    if (p.sub === 'pctDecayed') {
      if (HL.near(a, left)) return 'That is the percent that is LEFT. Decayed = 100% − left.';
      return 'Find what is left (halve 100% once per arrow), then decayed = 100% − left.';
    }
    if (HL.near(a, 1 / Math.pow(2, k))) return 'That fraction is what is LEFT. Decayed = 1 − left.';
    if (HL.near(a, 1 / k)) return 'Left after ' + k + ' half-lives is ' + HL.halves(k) + ', not 1/' + k + '.';
    return 'Left: ' + HL.halves(k) + '. Decayed: 1 − left. Type it as a fraction such as 7/8.';
  }

  /* a part-of-a-whole picture: the whole sample cut into 2^n equal parts, the part left in colour */
  function bar(p) {
    var s = Nucleus.svgEl, parts = Math.pow(2, p.n), W = 320, x0 = 10, w = W - 20, y = 34, hgt = 34;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' 96', class: 'bar-svg', role: 'img',
      'aria-label': 'The whole sample cut into ' + parts + ' equal parts: 1 part left, ' + (parts - 1) + ' parts decayed' });
    svg.appendChild(s('text', { x: x0, y: 18, class: 'bar-label left' }, ['left: 1/' + parts + ' = ' + HL.mass(100 / parts) + '%']));
    svg.appendChild(s('text', { x: W - 10, y: 18, 'text-anchor': 'end', class: 'bar-label' }, ['decayed: ' + (parts - 1) + '/' + parts + ' = ' + HL.mass(100 - 100 / parts) + '%']));
    for (var i = 0; i < parts; i++) {
      svg.appendChild(s('rect', { x: x0 + i * w / parts, y: y, width: w / parts, height: hgt, class: i === 0 ? 'bar-left' : 'bar-gone' }));
    }
    svg.appendChild(s('rect', { x: x0, y: y, width: w, height: hgt, class: 'bar-frame' }));
    svg.appendChild(s('text', { x: W / 2, y: 88, 'text-anchor': 'middle', class: 'bar-note' }, [HL.halves(p.n)]));
    return svg;
  }

  /* atoms given: first atoms to grams (the mole conversion), then the arrows on those grams */
  function fromAtoms(host, p, work, opts) {
    var graded = !!opts.graded, N = Nuc.get(p.key), iso = N.sym + '-' + N.A, gText = HL.sig(p.g, 3);
    work.f = work.f || {};
    work.in = work.in || {};
    var root = h('div', { class: 'calc' });
    root.__prob = p;
    host.appendChild(root);
    root.appendChild(h('p', { class: 'prompt calc-prompt' }, Nuc.rich(Gen.prompt(p))));
    var mm = h('input', { class: 'ans-in in-mm', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'molar mass in grams per mole', value: work.f.mm || '' });
    var g0 = h('input', { class: 'ans-in in-g0', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'grams', value: work.f.g0 || '' });
    var fb = h('p', { class: 'fb', role: 'status' });
    var cb = h('button', { type: 'button', class: 'primary f-check' + (graded ? ' submit-answer' : ''), text: graded ? 'Submit answer' : 'Check', onclick: function () { chk(); } });
    var sb = h('button', { type: 'button', class: 'ghostbtn', hidden: true, text: 'Show me', onclick: function () { show(); } });
    [['mm', mm], ['g0', g0]].forEach(function (x) {
      x[1].addEventListener('input', function () { work.f[x[0]] = x[1].value.trim(); if (opts.onSave) opts.onSave(); });
      x[1].addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); chk(); } });
    });
    var frac = function (top, bot) { return h('span', { class: 'da-frac' }, [h('span', { class: 'da-top' }, top), h('span', { class: 'da-bot' }, bot)]); };
    var sci = h('span', { class: 'da-given' }, Nuc.rich(Gen.sciText(p.ac, p.ae) + ' atoms ' + iso));
    root.appendChild(h('div', { class: 'part' }, [
      h('p', { class: 'prompt' }, [h('b', { text: 'First: ' }), 'atoms to grams (the mole conversions).']),
      h('p', { class: 'note', text: 'One isotope: its molar mass is its mass number, in grams per mole.' }),
      h('div', { class: 'da' }, [sci, h('span', { class: 'da-x', text: '×' }), frac(['1 mol ' + iso], ['6.02 × 10', h('sup', { text: '23' }), ' atoms ' + iso]),
        h('span', { class: 'da-x', text: '×' }), frac([mm, ' g ' + iso], ['1 mol ' + iso]), h('span', { class: 'da-x', text: '=' }), h('span', { class: 'da-ans' }, [g0, ' g ' + iso])]),
      h('div', { class: 'btnrow' }, [cb, sb]), fb]));
    var rest = h('div', { class: 'calc-rest' });
    root.appendChild(rest);
    var inner = null;
    function say(t, k) { Nuc.setRich(fb, t); fb.className = 'fb show ' + k; }
    function why() { return Gen.sciText(p.ac, p.ae) + ' ÷ 6.02 × 10²³ × ' + N.A + ' g/mol = ' + gText + ' g. ' + (p.sub === 'left' ? 'That is the start: now halve it.' : 'That is what must ARRIVE: now go back in time.'); }
    function go(msg, kind) {
      mm.readOnly = g0.readOnly = true; cb.hidden = sb.hidden = true; say(msg, kind);
      rest.innerHTML = '';
      rest.appendChild(h('p', { class: 'prompt' }, [h('b', { text: 'Then: ' }), p.sub === 'left' ? 'the arrows from ' + gText + ' g.' : 'the arrows back from ' + gText + ' g.']));
      inner = create(rest, p.inner, work.in, { graded: graded, auto: opts.auto, onSave: opts.onSave, noPrompt: true, onItem: opts.onItem, onDone: opts.onDone, next: opts.next });
    }
    function chk() {
      if (work.f.r) return;
      if (!mm.value.trim() || !g0.value.trim()) { say('Fill in the molar mass and the grams. An empty box is not an answer.', 'tip'); return; }
      var m = HL.num(mm.value), g = HL.num(g0.value);
      var okM = m != null && Math.abs(m - N.A) < 0.51;
      var okG = g != null && (HL.near(g, p.g) || (!okM && m && HL.near(g, +p.ac * Math.pow(10, p.ae) / HL.AVOGADRO * m)));
      var first = !work.f.g;
      if (first) {
        work.f.g = { mm: okM ? 1 : 0, g0: okG ? 1 : 0 };
        if (opts.onItem) { opts.onItem('mm', okM, mm.value, String(N.A)); opts.onItem('g0', okG, g0.value, gText); }
      }
      if (okM && okG) { work.f.r = 1; go((first ? 'Right. ' : 'Now it is right. ') + why(), 'good'); }
      else {
        work.f.m = (work.f.m || 0) + 1;
        var atoms = +p.ac * Math.pow(10, p.ae);
        var msg = !okM ? 'One isotope: its molar mass is its mass number, the top number of ' + N.name + '.'
          : g != null && HL.near(g, atoms * HL.AVOGADRO * N.A) ? 'Divide by 6.02 × 10²³: the atoms go on the bottom so they cancel.'
          : g != null && HL.near(g, atoms / HL.AVOGADRO) ? 'That is the number of moles. Multiply by the molar mass to get grams.'
          : 'Atoms ÷ 6.02 × 10²³ gives moles; moles × the mass number gives grams. Check the power of ten.';
        say((first && graded ? 'Not this time (that first answer counts). ' : '') + msg + ' Fix it and ' + (graded ? 'submit' : 'check') + ' again.', 'bad');
        cb.textContent = 'Check';
        if (work.f.m >= 3) sb.hidden = false;
      }
      if (opts.onSave) opts.onSave();
    }
    function show() {
      mm.value = String(N.A); g0.value = gText; work.f.mm = mm.value; work.f.g0 = gText;
      if (!work.f.g) work.f.g = { mm: 0, g0: 0 };
      work.f.r = 1; work.f.shown = 1; go('Here it is: ' + why(), 'tip');
      if (opts.onSave) opts.onSave();
    }
    if (work.f.r) go('Done: ' + why(), 'good');
    return { root: root, problem: p, destroy: function () { if (inner) inner.destroy(); } };
  }

  function create(host, p, work, opts) {
    opts = opts || {};
    if (p.kind === 'fromAtoms') return fromAtoms(host, p, work, opts);
    var graded = !!opts.graded, W = Gen.want(p);
    work.a = work.a || {};
    var root = h('div', { class: 'calc' });
    root.__prob = p;
    host.appendChild(root);
    if (!opts.noPrompt) root.appendChild(h('p', { class: 'prompt calc-prompt' }, Nuc.rich(Gen.prompt(p))));
    else root.classList.add('inner');

    var chain = null, gHost = h('div', { class: 'calc-graph' });
    var main = h('div', { class: 'calc-main' });
    if (p.kind !== 'graph') {
      work.ch = work.ch || {};
      var spec = chainSpec(p);
      spec.auto = graded || !!opts.auto;
      chain = Arrows.create(main, spec, work.ch, {
        marked: function () { return !graded || !!work.g; },
        onChange: function () { drawGraph(); if (opts.onSave) opts.onSave(); }
      });
      if (p.worked) main.appendChild(h('p', { class: 'note' }, Nuc.rich('Worked for you: the arrows are done. Read them to answer. ' + (p.kind === 'left' || p.kind === 'atoms' || p.kind === 'orig' ? Gen.timeText(p) + ' ÷ ' + Gen.hlText(p) + ' = ' + p.n + ' half-lives.' : ''))));
    }
    var grid = h('div', { class: 'calc-grid' }, [main, gHost]);
    root.appendChild(grid);

    /* ---- the graph beside the work */
    function drawGraph(done) {
      gHost.innerHTML = '';
      if (p.kind === 'graph') {
        var ax = Graph.forDecay(+p.m0, p.h, p.pct);
        var guides = [];
        if (work.r || work.guides) guides.push({ level: +p.m0 / 2, t: p.h.v, mlabel: HL.mass(+p.m0 / 2) + (p.pct ? '%' : ' g') });
        gHost.appendChild(Graph.draw({ x: ax.x, y: ax.y, pct: p.pct, curve: { m0: +p.m0, h: p.h }, guides: guides,
          xlabel: 'time (' + HL.unitWord(p.h.unit, 2) + ')', ylabel: p.pct ? 'percent left' : 'mass left (g)', title: Nuc.get(p.key).name,
          aria: 'Decay graph of ' + Nuc.get(p.key).name + ': ' + (p.pct ? 'percent' : 'grams') + ' left against time in ' + HL.unitWord(p.h.unit, 2) }));
        return;
      }
      var vals = chain.values(), k = vals.length - 1;
      var maxV = Math.max.apply(null, vals.filter(function (v) { return v != null && isFinite(v); }).concat([+(chainSpec(p).given)]));
      var y = Graph.axis(maxV * 1.04, 10, [1, 2, 5]);
      var x = { max: Math.max(4, k), minor: 1, major: 1 };
      var pts = vals.map(function (v, i) { return [i, v]; });
      if (done && p.kind === 'pct') gHost.appendChild(bar(p));
      gHost.appendChild(Graph.draw({ x: x, y: y, points: pts, width: 330, height: 240, pct: chainSpec(p).unit === '%',
        curve: done ? { m0: vals[0], h: { v: 1 } } : null,
        xlabel: 'half-lives (one per arrow)', ylabel: { '%': 'percent left', g: 'mass left (g)', atoms: 'atoms left', mol: 'moles left' }[chainSpec(p).unit],
        aria: 'Your arrows as a graph: ' + vals.map(function (v, i) { return 'after ' + i + ': ' + (v == null ? 'blank' : v); }).join(', ') }));
    }

    /* ---- the answer boxes */
    var fb = h('p', { class: 'fb', role: 'status' });
    function box(key, label, unit, ph) {
      var i = h('input', { class: 'ans-in in-' + key, inputmode: 'decimal', autocomplete: 'off', 'aria-label': label, value: work.a[key] || '', placeholder: ph || '' });
      i.addEventListener('input', function () { work.a[key] = i.value.trim(); if (opts.onSave) opts.onSave(); });
      i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); check(); } });
      return { i: i, el: h('label', { class: 'ans-field' }, [h('span', { class: 'ans-label', text: label }), h('span', { class: 'ans-row' }, [i, unit ? h('span', { class: 'ans-unit', text: unit }) : null])]) };
    }
    var bN = p.kind === 'graph' ? null : box('n', 'Half-lives (arrows)', '');
    var bA = box('a', W.label, W.unit, W.frac ? (p.sub === 'fracLeft' ? 'e.g. 1/8' : 'e.g. 3/4') : '');
    var checkBtn = h('button', { type: 'button', class: 'primary c-check' + (graded ? ' submit-answer' : ''), text: graded ? 'Submit answer' : 'Check', onclick: function () { check(); } });
    var showBtn = h('button', { type: 'button', class: 'ghostbtn c-show', hidden: true, text: 'Show me', onclick: function () { showMe(); } });
    var hintBtn = p.kind === 'graph' && !graded ? h('button', { type: 'button', class: 'ghostbtn c-guide', text: 'Show the guide lines', onclick: function () { work.guides = 1; drawGraph(); hintBtn.hidden = true; } }) : null;
    var answers = h('div', { class: 'answers' }, [h('div', { class: 'ans-fields' }, [bN ? bN.el : null, bA.el]), h('div', { class: 'btnrow' }, [checkBtn, showBtn, hintBtn]), fb]);
    main.appendChild(answers);
    var more = h('div', { class: 'calc-more' });
    main.appendChild(more);
    var nextBtn = opts.next ? h('button', { type: 'button', class: 'primary c-next', hidden: true, text: opts.next.label, onclick: opts.next.onClick }) : null;
    if (nextBtn) main.appendChild(h('div', { class: 'btnrow' }, [nextBtn]));
    if (p.kind === 'graph' && hintBtn && work.guides) hintBtn.hidden = true;

    function say(el, text, kind) { Nuc.setRich(el, text); el.className = 'fb show ' + kind; }
    function rec(k, ok, typed, want) { if (opts.onItem) opts.onItem(k, ok, typed, want); }

    function judgeMain() {
      var n = bN ? (HL.isInt(bN.i.value) ? +bN.i.value : null) : p.n;
      var a = HL.num(bA.i.value);
      var okN = !bN || n === p.n;
      var okA;
      if (p.kind === 'graph') okA = a != null && Math.abs(a - p.h.v) <= Graph.tol(p.h) + 1e-9;
      else {
        var nUse = n != null && n > 0 && n <= 12 ? n : p.n;
        okA = a != null && (HL.near(a, W.v) || (nUse !== p.n && HL.near(a, Gen.wantFor(p, nUse))));
      }
      return { n: n, a: a, okN: okN, okA: okA };
    }

    function check() {
      if (work.r) return;
      if ((bN && !bN.i.value.trim()) || !bA.i.value.trim()) { say(fb, (bN ? 'Fill in the half-lives and the answer' : 'Fill in the answer') + ', then ' + (graded ? 'submit' : 'check') + '. An empty box is not an answer.', 'tip'); return; }
      var j = judgeMain();
      if (bN && j.n == null) { say(fb, 'The number of half-lives is a whole number: count the arrows.', 'tip'); return; }
      var first = !work.g;
      if (first) {
        work.g = { n: bN ? (j.okN ? 1 : 0) : undefined, a: j.okA ? 1 : 0 };
        if (bN) rec('n', j.okN, bN.i.value, String(p.n));
        rec('a', j.okA, bA.i.value, W.text);
        if (chain) chain.refresh();
      }
      if (j.okN && j.okA) {
        work.r = 1;
        say(fb, (first ? 'Right. ' : 'Now it is right. ') + Gen.explain(p), 'good');
        lockMain();
        after();
      } else {
        work.m = (work.m || 0) + 1;
        var msg = !j.okN ? slipN(p, j.n) : slipA(p, j.a, j.n || p.n);
        say(fb, (first && graded ? 'Not this time (that first answer counts). ' : '') + msg + ' Fix it and ' + (graded ? 'submit' : 'check') + ' again.', 'bad');
        checkBtn.textContent = 'Check';
        if (work.m >= 3) showBtn.hidden = false;
      }
      if (opts.onSave) opts.onSave();
    }
    function lockMain() {
      [bN, bA].forEach(function (b) { if (b) b.i.readOnly = true; });
      checkBtn.hidden = true; showBtn.hidden = true; if (hintBtn) hintBtn.hidden = true;
      /* once right, the arrows show the right chain, so the picture matches the answer */
      if (chain) {
        var vals = chain.values();
        if (vals.length - 1 !== p.n || vals.some(function (v, i) { return v == null || !HL.near(v, Arrows.exact(chainSpec(p), i, p.n)); })) chain.fillRight(p.n);
        chain.lock();
      }
      answers.classList.add('done');
      drawGraph(true);
    }
    function showMe() {
      if (bN) bN.i.value = String(p.n);
      bA.i.value = W.text;
      work.a.n = bN ? String(p.n) : undefined; work.a.a = W.text;
      if (!work.g) work.g = { n: 0, a: 0 };
      if (chain) chain.fillRight(p.n);
      work.r = 1; work.shown = 1;
      say(fb, 'Here it is. ' + Gen.explain(p), 'tip');
      lockMain();
      after();
      if (opts.onSave) opts.onSave();
    }

    /* ---- the atoms problem goes on: grams to atoms, then the equation */
    var built = null;
    function after() {
      if (p.kind === 'daughter') return daughterPart();
      if (p.kind !== 'atoms') return finish();
      atomsPart();
    }
    /* the daughter formed: every atom that decayed became the daughter; moles × its mass number */
    function daughterPart() {
      var D = Gen.daughterOf(p), dn = Nuc.el(D.d.Z).name + '-' + D.A, iso = Nuc.symOf(D.d.Z) + '-' + D.A;
      var dec = HL.num(bA.i.value);
      work.b = work.b || {};
      var mm = h('input', { class: 'ans-in in-mm', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'molar mass of the daughter in grams per mole', value: work.b.mm || '' });
      var dg = h('input', { class: 'ans-in in-dg', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'grams of the daughter', value: work.b.dg || '' });
      [['mm', mm], ['dg', dg]].forEach(function (x) {
        x[1].addEventListener('input', function () { work.b[x[0]] = x[1].value.trim(); if (opts.onSave) opts.onSave(); });
        x[1].addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); chk(); } });
      });
      var fb2 = h('p', { class: 'fb', role: 'status' });
      var cb = h('button', { type: 'button', class: 'primary d2-check' + (graded ? ' submit-answer' : ''), text: graded ? 'Submit answer' : 'Check', onclick: function () { chk(); } });
      var sb = h('button', { type: 'button', class: 'ghostbtn', hidden: true, text: 'Show me', onclick: function () { show(); } });
      var frac = function (top, bot) { return h('span', { class: 'da-frac' }, [h('span', { class: 'da-top' }, top), h('span', { class: 'da-bot' }, bot)]); };
      more.appendChild(h('div', { class: 'part' }, [
        h('p', { class: 'prompt' }, [h('b', { text: 'Next: ' }), 'how many grams of ' + dn + ' formed?']),
        h('p', { class: 'note', text: 'Every atom that decayed became ' + dn + ', so its moles are the moles decayed. One isotope: its molar mass is its mass number.' }),
        h('div', { class: 'da' }, [h('span', { class: 'da-given', text: HL.mass(dec) + ' mol ' + iso }), h('span', { class: 'da-x', text: '×' }),
          frac([mm, ' g ' + iso], ['1 mol ' + iso]), h('span', { class: 'da-x', text: '=' }), h('span', { class: 'da-ans' }, [dg, ' g ' + iso])]),
        h('div', { class: 'btnrow' }, [cb, sb]), fb2]));
      function why() { return HL.mass(dec) + ' mol × ' + D.A + ' g/mol = ' + HL.mass(dec * D.A) + ' g of ' + dn + '.'; }
      function done(msg, kind) { mm.readOnly = dg.readOnly = true; cb.hidden = sb.hidden = true; say(fb2, msg, kind); finish(); }
      function chk() {
        if (work.b.r) return;
        if (!mm.value.trim() || !dg.value.trim()) { say(fb2, 'Fill in the molar mass and the grams. An empty box is not an answer.', 'tip'); return; }
        var m = HL.num(mm.value), g = HL.num(dg.value);
        var okM = m != null && Math.abs(m - D.A) < 0.51;
        var okG = g != null && (HL.near(g, dec * D.A) || (!okM && m && HL.near(g, dec * m)));
        var first = !work.b.g;
        if (first) { work.b.g = { mm: okM ? 1 : 0, dg: okG ? 1 : 0 }; rec('mm', okM, mm.value, String(D.A)); rec('dg', okG, dg.value, HL.mass(dec * D.A)); }
        if (okM && okG) { work.b.r = 1; done((first ? 'Right. ' : 'Now it is right. ') + why(), 'good'); }
        else {
          work.b.m = (work.b.m || 0) + 1;
          var P = Nuc.get(p.key);
          var msg = !okM ? (m === P.A ? 'That is the parent\'s mass number. The grams asked for are of the daughter, ' + dn + ': its mass number.' : 'One isotope: its molar mass is its mass number, the top number of ' + dn + '.')
            : HL.near(g, (+p.m0 - dec) * D.A) ? 'That used what is LEFT. The daughter formed from what decayed.' : 'Moles × grams per mole: ' + HL.mass(dec) + ' × ' + D.A + '.';
          say(fb2, (first && graded ? 'Not this time (that first answer counts). ' : '') + msg + ' Fix it and ' + (graded ? 'submit' : 'check') + ' again.', 'bad');
          cb.textContent = 'Check';
          if (work.b.m >= 3) sb.hidden = false;
        }
        if (opts.onSave) opts.onSave();
      }
      function show() {
        mm.value = String(D.A); dg.value = HL.mass(dec * D.A); work.b.mm = mm.value; work.b.dg = dg.value;
        if (!work.b.g) work.b.g = { mm: 0, dg: 0 };
        work.b.r = 1; work.b.shown = 1; done('Here it is: ' + why(), 'tip');
        if (opts.onSave) opts.onSave();
      }
      if (work.b.r) { mm.value = work.b.mm || String(D.A); dg.value = work.b.dg || HL.mass(dec * D.A); done('Done: ' + why(), 'good'); }
    }
    function atomsPart() {
      var N = Nuc.get(p.key), g = HL.num(bA.i.value), gText = bA.i.value.trim();
      work.b = work.b || {};
      var mm = h('input', { class: 'ans-in in-mm', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'molar mass in grams per mole', value: work.b.mm || '' });
      var co = h('input', { class: 'ans-in in-co', inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'atoms: the number before times ten to the', value: work.b.co || '' });
      var ex = h('input', { class: 'ans-in in-ex', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'atoms: the power of ten', value: work.b.ex || '' });
      [['mm', mm], ['co', co], ['ex', ex]].forEach(function (x) {
        x[1].addEventListener('input', function () { work.b[x[0]] = x[1].value.trim(); if (opts.onSave) opts.onSave(); });
        x[1].addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); checkB(); } });
      });
      var fb2 = h('p', { class: 'fb', role: 'status' });
      var cb = h('button', { type: 'button', class: 'primary b2-check' + (graded ? ' submit-answer' : ''), text: graded ? 'Submit answer' : 'Check', onclick: function () { checkB(); } });
      var sb = h('button', { type: 'button', class: 'ghostbtn', hidden: true, text: 'Show me', onclick: function () { showB(); } });
      var iso = N.sym + '-' + N.A;
      var frac = function (top, bot) { return h('span', { class: 'da-frac' }, [h('span', { class: 'da-top' }, top), h('span', { class: 'da-bot' }, bot)]); };
      var setup = h('div', { class: 'da' }, [
        h('span', { class: 'da-given', text: gText + ' g ' + iso }), h('span', { class: 'da-x', text: '×' }),
        frac(['1 mol ' + iso], [mm, ' g ' + iso]), h('span', { class: 'da-x', text: '×' }),
        frac(['6.02 × 10', h('sup', { text: '23' }), ' atoms'], ['1 mol ' + iso]), h('span', { class: 'da-x', text: '=' }),
        h('span', { class: 'da-ans' }, [co, ' × 10', h('sup', null, [ex]), ' atoms'])
      ]);
      more.appendChild(h('div', { class: 'part' }, [
        h('p', { class: 'prompt' }, [h('b', { text: 'Next: ' }), 'how many atoms of ' + N.name + ' is that?']),
        h('p', { class: 'note', text: 'One isotope: its molar mass is its mass number, in grams per mole (not the average mass on a periodic table).' }),
        setup, h('div', { class: 'btnrow' }, [cb, sb]), fb2
      ]));
      function wantAtoms(gs, ms) { return HL.atoms(gs, ms); }
      function checkB() {
        if (work.b.r) return;
        if (!mm.value.trim() || !co.value.trim() || !ex.value.trim()) { say(fb2, 'Fill in the molar mass and both parts of the number of atoms. An empty box is not an answer.', 'tip'); return; }
        var m = HL.num(mm.value), c = HL.num(co.value), e = /^\s*[-−]?\d+\s*$/.test(ex.value) ? +ex.value.replace('−', '-') : null;
        var okM = m != null && Math.abs(m - N.A) < 0.51;
        var at = c != null && e != null ? c * Math.pow(10, e) : null;
        var okAt = at != null && (HL.near(at, wantAtoms(g, N.A)) || (m && !okM && HL.near(at, wantAtoms(g, m))));
        var first = !work.b.g;
        if (first) {
          work.b.g = { mm: okM ? 1 : 0, at: okAt ? 1 : 0 };
          rec('mm', okM, mm.value, String(N.A));
          var sc = HL.sci(wantAtoms(g, N.A));
          rec('at', okAt, co.value + 'e' + ex.value, sc[0] + 'e' + sc[1]);
        }
        if (okM && okAt) {
          work.b.r = 1;
          var s2 = HL.sci(wantAtoms(g, N.A));
          say(fb2, (first ? 'Right. ' : 'Now it is right. ') + gText + ' g ÷ ' + N.A + ' g/mol × 6.02 × 10²³ = ' + s2[0] + ' × 10' + Nuc.sup(s2[1]) + ' atoms.', 'good');
          [mm, co, ex].forEach(function (x) { x.readOnly = true; }); cb.hidden = true; sb.hidden = true;
          equationPart();
        } else {
          work.b.m = (work.b.m || 0) + 1;
          var msg = !okM ? 'This sample is one isotope, ' + N.name + ': its molar mass is its mass number, ' + 'the top number of its symbol.'
            : at != null && HL.near(at, g * N.A * HL.AVOGADRO) ? 'Grams to moles: divide by the molar mass (the grams go on the bottom so they cancel).'
            : at != null && HL.near(at, g / N.A) ? 'That is the number of moles. Multiply by 6.02 × 10²³ atoms per mole.'
            : 'Grams ÷ molar mass gives moles; moles × 6.02 × 10²³ gives atoms. Check the power of ten.';
          say(fb2, (first && graded ? 'Not this time (that first answer counts). ' : '') + msg + ' Fix it and ' + (graded ? 'submit' : 'check') + ' again.', 'bad');
          cb.textContent = 'Check';
          if (work.b.m >= 3) sb.hidden = false;
        }
        if (opts.onSave) opts.onSave();
      }
      function showB() {
        var s2 = HL.sci(wantAtoms(g, N.A));
        mm.value = String(N.A); co.value = s2[0]; ex.value = String(s2[1]);
        work.b.mm = mm.value; work.b.co = co.value; work.b.ex = ex.value;
        if (!work.b.g) work.b.g = { mm: 0, at: 0 };
        work.b.r = 1; work.b.shown = 1;
        say(fb2, 'Here it is: ' + gText + ' g ÷ ' + N.A + ' g/mol × 6.02 × 10²³ = ' + s2[0] + ' × 10' + Nuc.sup(s2[1]) + ' atoms.', 'tip');
        [mm, co, ex].forEach(function (x) { x.readOnly = true; }); cb.hidden = true; sb.hidden = true;
        equationPart();
        if (opts.onSave) opts.onSave();
      }
      if (work.b.r) {
        var s3 = HL.sci(wantAtoms(g, N.A));
        [mm, co, ex].forEach(function (x) { x.readOnly = true; }); cb.hidden = true;
        say(fb2, 'Done: ' + s3[0] + ' × 10' + Nuc.sup(s3[1]) + ' atoms.', 'good');
        equationPart();
      }
    }
    function equationPart() {
      if (built) return;
      var N = Nuc.get(p.key);
      work.e = work.e || {};
      var wrap = h('div', { class: 'part' }, [h('p', { class: 'prompt' }, [h('b', { text: 'Last: ' }), N.name + ' gives off ' + (N.mode === 'a' ? 'an alpha particle' : 'a beta particle') + '. Write the nuclear equation: the daughter.'])]);
      more.appendChild(wrap);
      built = Builder.create(wrap, { parent: p.key, mode: N.mode, unknown: 'd' }, work.e, {
        graded: graded, compact: true, scene: false, onSave: opts.onSave,
        onItem: function (k, ok, typed, want) { rec(k, ok, typed, want); },
        onDone: function () { finish(); }
      });
    }

    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      if (nextBtn) nextBtn.hidden = false;
      if (opts.onDone) opts.onDone();
    }

    drawGraph(!!work.r);
    if (p.worked && !work.r) say(fb, 'Read the arrows: count them, and read the last box.', 'tip');
    if (work.r) {
      if (bN) bN.i.value = String(p.n);
      bA.i.value = work.a.a || W.text;
      say(fb, (work.shown ? 'Shown. ' : 'Right. ') + Gen.explain(p), work.shown ? 'tip' : 'good');
      lockMain();
      after();
    } else if (work.g) {
      say(fb, 'Your first answer has been counted. Fix it and check again.', 'bad');
      checkBtn.textContent = 'Check';
      if (work.m >= 3) showBtn.hidden = false;
    }
    return { root: root, problem: p, check: check, destroy: function () { if (built) built.destroy(); } };
  }

  return { create: create, items: items, rightOf: rightOf, solved: solved, chainSpec: chainSpec, slipN: slipN, slipA: slipA };
})();
