/* table.js: the BCA table under its equation, beside the two boxes of particles.
 *
 *   Table.create(host, P, work, opts)   the table a student fills, a row at a time
 *   Table.still(P, o)                   a finished (or partly shown) table, nothing to do
 *   Table.boxes(P, o)                   the Before and After boxes, one scale
 *
 * opts: start 'B' | 'R' | 'C' | 'A' (rows before it are given), only (stop after
 * the start row and fill in the rest: Find the mistake), limitOnly (the moles
 * of reaction are given, only the limiting reactant is asked), pics 'live' |
 * 'both' | 'before' | 'none', graded, help (the row's rule is shown), onSave,
 * onFirst(stage, right, typed, want), onResolve, next { label, onClick }.
 *
 * work, the saved state: s the row being filled, t what was typed, g the
 * first Check of each row (1 or 0), l the limiting reactant picked, m misses
 * in this row, w the rows shown by Show me, r 1 when finished.
 */
var Table = (function () {
  'use strict';
  var h = UI.h, S = Bca.STAGES;

  /* what to do in each row. rule: shown in the lesson, not in the graded part. */
  var DO = {
    B: { ask: 'Before: how much of each is there at the start?', rule: 'Copy the amounts from the problem. No product has formed yet.' },
    R: { ask: 'Moles of reaction for each reactant. Which one is limiting?', rule: 'Divide each reactant by its coefficient. The smaller answer is the limiting reactant.' },
    C: { ask: 'Change: how much of each is used up or made?', rule: 'Smaller moles of reaction × each coefficient. − for reactants, + for products.' },
    A: { ask: 'After: how much of each is there at the end?', rule: 'Before + Change. The limiting reactant ends at 0.' }
  };
  function words(P, t) {
    if (P.part && t === DO.R.ask) return 'How many times can each reactant run the reaction? Which one is limiting?';
    if (P.part && t === DO.C.rule) return 'The smaller number of runs × each coefficient. − for reactants, + for products.';
    return P.part ? t.replace(/moles of reaction/g, 'times it can run').replace(/Moles of reaction/g, 'Times it can run') : t;
  }
  function limitName(P, k) { return k === 'both' ? 'Both run out' : Bca.show(P, k); }

  /* ------------------------------------------------------------- pictures */

  function svg(label) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    n.setAttribute('class', 'pbox-svg'); n.setAttribute('role', 'img'); n.setAttribute('aria-label', label);
    return n;
  }
  function say(items) {
    var l = items.filter(function (x) { return x.n > 0; }).map(function (x) { return x.n + ' ' + Chem.pretty(x.f); });
    return l.length ? l.join(', ') : 'nothing';
  }
  /* no "each particle is 0.250 mol" (the teacher): the AP exams give a key to the atoms and let the picture show relative amounts */
  function scaleText(P, o) { return P.part || o.count ? '' : o.after === undefined ? 'The box shows relative amounts.' : 'The boxes show relative amounts.'; }
  /* o: { after: items or null (a question mark), w, h, stack, key, count (the particles themselves are counted: no caption) }. A count below 0 is drawn as empty outlines: particles that were never there. */
  function boxes(P, o) {
    var w = o.w || 300, ht = o.h || 118;
    var L = svg('Before: ' + say(P.before)), after = o.after, neg = after && after.filter(function (x) { return x.n < 0; });
    var R = svg('After: ' + (after ? say(after) : 'not known yet'));
    var drawn = after ? after.map(function (x) { return { f: x.f, n: Math.abs(x.n) }; }) : [];
    Particles.pair(L, P.before, R, drawn, { w: w, h: ht, max: 1.5 });
    if (neg) neg.forEach(function (x) { Array.prototype.forEach.call(R.querySelectorAll('.particle[data-f="' + x.f + '"]'), function (g) { g.classList.add('ghost'); }); });
    var figs = [h('figure', { class: 'pbox before' }, [h('figcaption', { text: 'Before' }), L])];
    if (o.after !== undefined) figs.push(h('figure', { class: 'pbox after' + (after ? '' : ' empty') }, [h('figcaption', { text: 'After' }), after ? R : h('div', { class: 'pbox-q', text: '?' })]));
    var els = Chem.elements(P.rx);
    return h('div', { class: 'bca-pics' + (o.stack ? ' stack' : '') }, [h('div', { class: 'bca-boxes' }, figs),
      neg && neg.length ? h('p', { class: 'ghost-note', text: 'Outlined: ' + neg.map(function (x) { return -x.n + ' ' + Chem.pretty(x.f); }).join(', ') + ' that you do not have.' }) : null,
      h('div', { class: 'pic-foot' }, [o.key === false ? null : Particles.key(els), h('span', { class: 'muted', text: scaleText(P, o) })])]);
  }

  /* ---------------------------------------------------------------- table */

  /* the equation is the header: each substance over its own column */
  function headRow(P) {
    var cells = [h('th', { class: 'corner', scope: 'col', text: P.part ? 'particles' : 'mol' })];
    P.sp.forEach(function (f, i) {
      if (i) cells.push(h('td', { class: 'op', text: i === 2 ? '→' : '+' }));
      cells.push(h('th', { scope: 'col', class: 'sp' }, [P.coefs[i] > 1 ? h('span', { class: 'co', text: P.coefs[i] + ' ' }) : null, Chem.pretty(f)]));
    });
    return h('tr', { class: 'eqrow' }, cells);
  }
  function rowOf(P, s, cell, cls) {
    var tds = [h('th', { scope: 'row', text: Bca.rowName(P, s) })];
    P.sp.forEach(function (f, i) {
      if (i) tds.push(h('td', { class: 'op' }));
      var x = s === 'R' && i >= 2 ? null : cell(i);
      tds.push(h('td', { class: 'v' + (s === 'R' && i >= 2 ? ' na' : '') }, [x]));
    });
    return h('tr', { class: 'row-' + s + (cls ? ' ' + cls : ''), 'data-row': s }, tds);
  }
  function limRow(P, node, cls) {
    return h('tr', { class: 'row-L' + (cls ? ' ' + cls : ''), 'data-row': 'L' }, [h('th', { scope: 'row', text: 'Limiting reactant' }), h('td', { colspan: String(2 * P.sp.length - 1), class: 'limcell' }, [node])]);
  }

  /* o: { upto: last row shown, bad: { row: [texts] }, L: limiting reactant to show, now: the row to light up, work: show the division } */
  function still(P, o) {
    o = o || {};
    var last = S.indexOf(o.upto || 'A'), body = [headRow(P)];
    S.forEach(function (s, k) {
      var on = k <= last, vals = (o.bad && o.bad[s]) || P.t[s];
      body.push(rowOf(P, s, function (i) {
        var t = on ? vals[i] : '';
        return s === 'R' && on && o.work ? h('span', null, [h('small', { text: P.t.B[i] + ' ÷ ' + P.coefs[i] + ' = ' }), t]) : t;
      }, (o.now === s ? 'now' : '') + (on ? '' : ' later')));
      if (s === 'R') body.push(limRow(P, h('b', { text: on && !(o.hideL) ? limitName(P, o.L != null ? o.L : P.lim) : '' }), (o.now === 'L' ? 'now' : '') + (on ? '' : ' later')));
    });
    return h('div', { class: 'bca-scroll' }, [h('table', { class: 'bca still' + (P.sp.length > 3 ? ' wide' : '') }, [h('tbody', null, body)])]);
  }

  /* ----------------------------------------------------- the student's table */

  function create(host, P, work, opts) {
    var start = opts.start || 'R';
    if (!work.s) { work.s = start; work.t = {}; work.g = {}; work.m = 0; }
    var root = h('section', { class: 'panel bca-work' });
    host.appendChild(root);
    var inputs = [], signs = [], picHost, msg = null;

    function pics() {
      if (work.r || opts.pics === 'live') return 'both';
      if (opts.pics === 'none') return S.some(function (s) { return work.g[s] === 0; }) ? 'before' : 'none';
      return opts.pics;
    }
    /* the After box: from the finished table, or, while a row is being filled, from what the student has typed */
    function afterItems() {
      var k = S.indexOf(work.s);
      if (work.r || k > 2) return P.after;
      if (opts.pics !== 'live' || work.s !== 'C') return null;
      var out = P.sp.map(function (f, i) {
        var x = Bca.parse(inputs[i] ? inputs[i].value : ''), sg = work.t['s' + i];
        if (isNaN(x) || !sg) return null;
        var n = (sg === '-' ? -1 : 1) * Math.abs(x) / P.u, r = Math.round(n);
        return Math.abs(n - r) > 0.03 * Math.max(1, Math.abs(n)) || Math.abs(r) > 16 ? null : { f: f, n: (i < 2 ? P.before[i].n : 0) + r };
      });
      return out.every(function (x) { return x; }) ? out : null;
    }
    function paintPics() {
      picHost.innerHTML = '';
      var mode = pics();
      if (mode === 'none') { picHost.appendChild(h('p', { class: 'no-pic muted', text: 'No picture this time. It comes back after a miss, and when the table is done.' })); return; }
      picHost.appendChild(boxes(P, { after: mode === 'before' ? (work.r ? P.after : undefined) : afterItems(), stack: true, w: 330, h: 104 }));
    }

    function field(s, i) {
      var id = s + i;
      var inp = h('input', { type: 'text', class: 'cell', inputmode: 'decimal', autocomplete: 'off', maxlength: '9', value: work.t[id] || '',
        'aria-label': Bca.rowName(P, s) + ', ' + Bca.show(P, i) });
      inputs[i] = inp;
      var btn = null;
      if (s === 'C') {
        btn = h('button', { type: 'button', class: 'sign' });
        signs[i] = btn;
        var paint = function () { var g = work.t['s' + i]; btn.textContent = g === '-' ? '−' : g === '+' ? '+' : '±'; btn.classList.toggle('unset', !g); btn.setAttribute('aria-label', Bca.show(P, i) + ': sign, now ' + (g === '-' ? 'minus' : g === '+' ? 'plus' : 'not chosen')); };
        var put = function (g) { work.t['s' + i] = g; paint(); opts.onSave(); if (opts.pics === 'live') paintPics(); };
        btn.addEventListener('click', function () { btn.classList.remove('wrong'); put(work.t['s' + i] === '-' ? '+' : '-'); });
        paint();
        inp.addEventListener('input', function () {
          var m = /^\s*([+\-−])/.exec(inp.value);
          if (m) { inp.value = inp.value.replace(/^\s*[+\-−]\s*/, ''); put(m[1] === '+' ? '+' : '-'); }
        });
      }
      inp.addEventListener('input', function () { work.t[id] = inp.value.trim(); inp.classList.remove('ok', 'wrong'); opts.onSave(); if (s === 'C' && opts.pics === 'live') paintPics(); });
      inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') check(); });
      return h('span', { class: 'fieldwrap' }, [s === 'R' && opts.help ? h('small', { text: P.t.B[i] + ' ÷ ' + P.coefs[i] + ' = ' }) : null, btn, inp]);
    }
    /* the boxes a row asks for */
    function asked(s) {
      return P.sp.map(function (f, i) { return i; }).filter(function (i) {
        if (s === 'R') return i < 2 && !opts.limitOnly;
        return true;
      });
    }

    function render(focus) {
      root.innerHTML = '';
      inputs = []; signs = [];
      var at = work.r ? 4 : S.indexOf(work.s), ask = work.r ? [] : asked(work.s), body = [headRow(P)];
      S.forEach(function (s, k) {
        body.push(rowOf(P, s, function (i) {
          if (k > at) return null;
          if (k === at && ask.indexOf(i) >= 0) return field(s, i);
          return s === 'R' && opts.help ? h('span', null, [h('small', { text: P.t.B[i] + ' ÷ ' + P.coefs[i] + ' = ' }), P.t.R[i]]) : P.t[s][i];
        }, k === at ? 'now' : k > at ? 'later' : k < S.indexOf(start) ? 'given' : 'done'));
        if (s === 'R') {
          var node = null;
          if (k < at) node = h('b', { text: limitName(P, P.lim) });
          else if (k === at) {
            node = h('span', { class: 'limits', role: 'group', 'aria-label': 'Limiting reactant' }, [0, 1, 'both'].map(function (v) {
              var b = h('button', { type: 'button', class: 'lim' + (work.l === v ? ' selected' : ''), 'aria-pressed': work.l === v ? 'true' : 'false', 'data-lim': String(v), text: limitName(P, v), onclick: function () {
                work.l = v; opts.onSave();
                Array.prototype.forEach.call(node.children, function (x) { var on = x === b; x.classList.remove('wrong'); x.classList.toggle('selected', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
              } });
              return b;
            }));
          }
          body.push(limRow(P, node, k === at ? 'now' : k > at ? 'later' : ''));
        }
      });
      picHost = h('div', { class: 'pic-host' });
      var checkBtn = h('button', { type: 'button', class: 'primary bca-check', hidden: !!work.r, text: 'Check', onclick: check });
      var showBtn = h('button', { type: 'button', class: 'ghostbtn show-me', hidden: !!work.r || work.m < 3, text: 'Show me', onclick: showMe });
      var nextBtn = opts.next ? h('button', { type: 'button', class: 'primary bca-next', hidden: !work.r, text: opts.next.label, onclick: opts.next.onClick }) : null;
      var todo = work.r ? null : h('p', { class: 'todo' }, [h('b', { text: words(P, DO[work.s].ask) }), opts.help ? ' ' + words(P, opts.limitOnly && work.s === 'R' ? 'The numbers are right. Pick the smaller one.' : DO[work.s].rule) : null]);
      var fb = h('p', { class: 'fb' + (msg ? ' show ' + msg.k : ''), role: 'status' }, msg ? [msg.t, msg.n ? h('span', { class: 'sf', text: msg.n }) : null] : []);
      root.appendChild(h('p', { class: 'given-line', text: Bca.prompt(P) }));
      root.appendChild(h('div', { class: 'bca-grid' }, [
        h('div', { class: 'bca-left' }, [h('div', { class: 'bca-scroll' }, [h('table', { class: 'bca' + (work.r ? ' finished' : '') + (P.sp.length > 3 ? ' wide' : '') }, [h('tbody', null, body)])]), todo,
          h('div', { class: 'btnrow' }, [checkBtn, showBtn, nextBtn]), fb]),
        picHost]));
      paintPics();
      if (focus) { var f = root.querySelector('input.cell') || root.querySelector('.lim') || (nextBtn && !nextBtn.hidden ? nextBtn : null); if (f) f.focus({ preventScroll: true }); }
    }

    function note(t, k, n) {
      msg = { t: t, k: k, n: n };
      var fb = root.querySelector('.fb');
      fb.className = 'fb show ' + k; fb.textContent = t;
      if (n) fb.appendChild(h('span', { class: 'sf', text: n }));
    }
    function typed(s) {
      var t = asked(s).map(function (i) { return Bca.show(P, i) + ' ' + (s === 'C' ? work.t['s' + i] || '' : '') + (work.t[s + i] || ''); });
      if (s === 'R') t.push('limiting ' + limitName(P, work.l));
      return t.join('; ');
    }
    function want(s) {
      var t = asked(s).map(function (i) { return Bca.show(P, i) + ' ' + P.t[s][i].replace('−', '-'); });
      if (s === 'R') t.push('limiting ' + limitName(P, P.lim));
      return t.join('; ');
    }

    function check() {
      if (work.r) return;
      var s = work.s, ask = asked(s);
      var res = ask.map(function (i) { return Bca.judge(P, s, i, inputs[i].value, work.t['s' + i]); });
      /* not an answer yet: nothing is counted */
      if (res.some(function (r) { return r.kind === 'blank'; })) { note('Fill in every box in this row with a number, then Check.', 'tip'); return; }
      if (res.some(function (r) { return r.kind === 'sign'; })) { note('Choose + or − for every change: tap ±.', 'tip'); return; }
      if (s === 'R' && work.l == null) { note('Now pick the limiting reactant, then Check.', 'tip'); return; }
      var bad = res.filter(function (r) { return r.kind === 'wrong'; });
      if (!bad.length && res.some(function (r) { return r.kind === 'round'; })) { note('Rounded too far. Keep 3 significant figures, then Check. (Not counted.)', 'tip'); return; }
      var lim = s === 'R' && !bad.length ? Bca.judgeLimit(P, work.l) : null;
      var ok = !bad.length && (!lim || lim.ok);
      if (work.g[s] == null) { work.g[s] = ok ? 1 : 0; if (opts.onFirst) opts.onFirst(s, ok, typed(s), want(s)); }
      if (!ok) {
        work.m++;
        opts.onSave();
        var text = [];
        bad.forEach(function (r) { if (text.indexOf(r.msg) < 0) text.push(r.msg); });
        if (lim && !lim.ok) text.push(lim.msg);
        if (work.m >= 3) root.querySelector('.show-me').hidden = false;
        if (opts.pics === 'none') paintPics();
        ask.forEach(function (i, j) {
          var w = res[j].kind === 'wrong', sg = w && /its change is/.test(res[j].msg);
          inputs[i].classList.toggle('wrong', w && !sg); inputs[i].classList.toggle('ok', res[j].kind === 'right');
          if (signs[i]) signs[i].classList.toggle('wrong', !!sg);
        });
        if (lim && !lim.ok) root.querySelector('.lim.selected').classList.add('wrong');
        note(text.slice(0, 2).join(' '), 'bad');
        return;
      }
      var n = res.map(function (r) { return r.note; }).filter(Boolean)[0] || '';
      advance(good(s), n);
    }
    function good(s) {
      if (s === 'B') return 'Right.';
      if (s === 'R') {
        if (P.lim === 'both') return 'Right. Both allow ' + P.kt + ', so both run out together.';
        var l = Bca.show(P, P.lim);
        return 'Right. ' + l + ' is limiting: ' + P.kt + ' is the smaller' + (P.part ? ' number of runs.' : ' moles of reaction.');
      }
      if (s === 'C') return 'Right. The changes follow the coefficients.';
      if (P.lim === 'both') return 'Right. Nothing is left over.';
      var e = Bca.other(P.lim);
      return 'Right. ' + P.t.A[e] + Bca.unit(P) + ' ' + Bca.show(P, e) + ' is left over.';
    }
    function advance(text, n) {
      var k = S.indexOf(work.s);
      work.m = 0;
      if (opts.only || k === 3) { work.r = 1; work.s = 'A'; } else work.s = S[k + 1];
      msg = { t: text, k: 'good', n: n };
      opts.onSave();
      render(true);
      if (work.r && opts.onResolve) opts.onResolve();
    }
    function showMe() {
      var s = work.s;
      (work.w = work.w || {})[s] = 1;
      var how = s === 'B' ? 'These are the amounts in the problem.'
        : s === 'R' ? asked(s).map(function (i) { return P.t.B[i] + ' ÷ ' + P.coefs[i] + ' = ' + P.t.R[i]; }).join(', ') + '. ' + (P.lim === 'both' ? 'They match.' : Bca.show(P, P.lim) + ' is limiting.')
        : s === 'C' ? 'Each change is ' + P.kt + ' × the coefficient.' : 'Each After is Before + Change.';
      advance('Shown for you. ' + how);
    }
    render(false);
    return { check: check, P: P, work: work, paint: function () { render(false); } };
  }

  return { create: create, still: still, boxes: boxes, limitName: limitName, DO: DO, say: say, words: words };
})();
