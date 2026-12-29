/* work.js: one whole problem from grams, a stage at a time.
 *
 *   Work.create(host, P, work, opts)
 *   Work.line(L, work, key, o)       one line of dimensional analysis with its blanks
 *
 * Stages: G grams (or liters of a gas) to moles, both reactants, T the BCA
 * table (table.js, shared with package 1), M the amount that answers the
 * question, picked in the finished table and changed to grams or liters, Y
 * percent yield. A stage appears when the one before it is right; finished
 * stages shrink to one line.
 *
 * opts: start 'G' | 'T' | 'M' | 'Y' (the stages before it are given), only
 * (stop after the start stage), help (the rule is shown), pics (as in
 * table.js), onSave, onFirst(stage, right, typed, want), onResolve,
 * next { label, onClick }.
 *
 * work, the saved state: s the stage, t what was typed, tb the table's own
 * state, k the amount picked ('A2' is row After, substance 2), g the first
 * Check of each stage and table row (1 or 0), m misses in this stage, r 1 when
 * finished. What was typed is dropped once a problem is finished: the save
 * stays small, and a finished problem is drawn from the model.
 */
var Work = (function () {
  'use strict';
  var h = UI.h;
  var NAMES = { G: 'Grams to moles', T: 'BCA table', M: 'Moles to grams', Y: 'Percent yield' };
  /* a stage is named after the units of this problem */
  function stageName(P, s) { return s === 'G' && P.o.inL != null ? 'Grams and liters to moles' : s === 'M' && P.uo === 'L' ? 'Moles to liters' : NAMES[s]; }
  function rule(P, s) {
    return s === 'G' ? 'Divide by the molar mass, so the grams cancel.' + (P.o.inL != null ? ' Divide liters of a gas at STP by 22.4 L.' : '')
      : s === 'M' ? 'Multiply by ' + (P.uo === 'L' ? '22.4 L' : 'the molar mass') + ', so the moles cancel. The coefficient was already used in the table.'
      : 'Actual yield ÷ theoretical yield × 100.';
  }

  function math(tex) { var n = h('div', { class: 'eq' }); Tex.render(n, tex, true); return n; }

  /* ------------------------------------------------- a line with blanks */

  /* L: as in Gram.lineG. The first blank is the molar mass, or 22.4 for liters of a gas. o: { onType, onEnter, fixed (that number is already known) } */
  function line(L, t, key, o) {
    var F = Chem.pretty(L.f), gm = Gram.toMol(L), u = Gram.unitOf(L), u1 = gm ? u : 'mol', u2 = gm ? 'mol' : u, K = Gram.per(L);
    function blank(k, label, cls) {
      var inp = h('input', { type: 'text', class: 'cell ' + cls, inputmode: 'decimal', autocomplete: 'off', maxlength: '9', value: t[k + key] || '', 'aria-label': label });
      inp.addEventListener('input', function () { t[k + key] = inp.value.trim(); inp.classList.remove('ok', 'wrong'); o.onType(); });
      inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') o.onEnter(); });
      return inp;
    }
    var mm = o.fixed ? null : blank('m', Gram.inL(L) ? 'Liters in 1 mol of ' + F + ' at STP' : 'Molar mass of ' + F, 'mm'), out = blank('o', (gm ? 'Moles' : u === 'L' ? 'Liters' : 'Grams') + ' of ' + F, 'out');
    var known = h('b', { text: K });
    function unit(u, cut) { return h('span', { class: 'tok' + (cut ? ' cx' : ''), text: u + ' ' + F }); }
    var mass = h('span', null, [mm || known, ' ', unit(u, gm)]), one = h('span', null, ['1 ', unit('mol', !gm)]);
    var node = h('div', { class: 'da', 'data-f': L.f, 'data-u': u }, [
      h('span', { class: 'da-piece' }, [h('b', { text: L.from }), ' ', unit(u1, true)]),
      h('span', { class: 'da-piece' }, [h('span', { class: 'da-op', text: '×' }), h('span', { class: 'da-frac' }, [h('span', { class: 'da-num' }, [gm ? one : mass]), h('span', { class: 'da-den' }, [gm ? mass : one])])]),
      h('span', { class: 'da-piece' }, [h('span', { class: 'da-op', text: '=' }), out, ' ', unit(u2)])
    ]);
    return {
      node: node, mm: mm, out: out,
      judge: function () { return Gram.judgeLine(L, mm ? mm.value : K, out.value); },
      mark: function (r) {
        [['mm', mm], ['out', out]].forEach(function (p) {
          if (!p[1]) return;
          var bad = r.kind === 'wrong' && r.bad.indexOf(p[0]) >= 0;
          /* an answer that only follows from a wrong molar mass is left plain: neither red nor green */
          p[1].classList.toggle('wrong', bad); p[1].classList.toggle('ok', r.kind === 'right' || (r.kind === 'wrong' && !bad && p[0] === 'mm'));
        });
      },
      typed: function () { return (mm ? mm.value + ' ' + u + '/mol, ' : '') + out.value + ' ' + u2 + ' ' + F; },
      want: wanted(L)
    };
  }
  function wanted(L) { var u = Gram.unitOf(L); return Gram.per(L) + ' ' + u + '/mol, ' + L.to + ' ' + (Gram.toMol(L) ? 'mol' : u) + ' ' + Chem.pretty(L.f); }

  function tableBtn() { return h('button', { type: 'button', class: 'ghostbtn pt-btn', text: 'Periodic table', onclick: function (ev) { Ptable.toggle(ev.currentTarget); } }); }

  /* bring everything from top to bottom into view with as little scrolling as possible; if it cannot all fit, the top wins */
  function reveal(top, bottom) {
    var a = top.getBoundingClientRect().top - 4, over = bottom.getBoundingClientRect().bottom + 6 - window.innerHeight;
    var by = a < 0 ? a : over > 0 ? Math.min(a, over) : 0;
    if (!by) return;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: window.scrollY + by, behavior: still ? 'auto' : 'smooth' });
  }

  /* ------------------------------------------------------- the workbench */

  function create(host, P, work, opts) {
    var all = Gram.stages(P), start = opts.start || 'G', last = opts.only ? start : all[all.length - 1];
    if (!work.s) { work.s = start; work.t = {}; work.g = {}; work.tb = {}; work.m = 0; }
    var root = h('section', { class: 'panel gwork' });
    host.appendChild(root);
    var fb, msg = null, tableHost, stageBox, parts = [], tableCtl = null;

    function at(s) { return all.indexOf(s); }
    function past(s) { return at(s) >= 0 && (work.r ? at(s) <= at(last) : at(s) < at(work.s)); }

    function note(t, k, n) {
      msg = { t: t, k: k, n: n };
      fb.className = 'fb show ' + k; fb.textContent = t;
      if (n) fb.appendChild(h('span', { class: 'sf', text: n }));
      if (k !== 'good') reveal(stageBox, fb);
    }
    function save() { opts.onSave(); }

    /* ---- what is already worked out, one short line each */
    function doneLines() {
      var out = [];
      function add(L) { out.push(h('span', { class: 'did' }, [h('b', { text: L.from }), ' ' + (Gram.toMol(L) ? Gram.unitOf(L) : 'mol') + ' ' + Chem.pretty(L.f) + ' = ', h('b', { text: L.to }), ' ' + (Gram.toMol(L) ? 'mol' : Gram.unitOf(L)) + ' ' + Chem.pretty(L.f)])); }
      if (past('G')) [0, 1].forEach(function (i) { add(Gram.lineG(P, i)); });
      if (past('M') && at('M') <= at(last)) add(Gram.lineM(P, 'A', P.want));
      if (past('Y')) out.push(h('span', { class: 'did' }, [P.act + ' ÷ ' + P.gt + ' × 100 = ', h('b', { text: P.pt + '%' })]));
      if (!out.length) return null;
      /* a stage done for the student is shown as a worked line, not only its answer */
      if (opts.help && start === 'T' && work.s === 'T' && !work.r) return h('div', { class: 'given-math' }, [0, 1].map(function (i) { return math(Gram.texLine(Gram.lineG(P, i))); }));
      /* the note on significant figures from the lines just finished: the table is next, so it goes beside them */
      if (work.s === 'T' && msg && msg.n) out.push(h('span', { class: 'sf after-g', role: 'status', text: msg.n }));
      return h('div', { class: 'did-row' }, out);
    }

    /* ---- the table: the student's own, or a finished one when it is given */
    function paintTable() {
      tableHost.innerHTML = '';
      tableCtl = null;
      if (at(work.s) < at('T') || (work.r && at(last) < at('T'))) {
        if (work.r) tableHost.appendChild(h('div', { class: 'bca-grid' }, [Table.still(P), Table.boxes(P, { after: P.after, stack: true, w: 330, h: 88 })]));
        return;
      }
      if (at(start) > at('T')) {
        tableHost.appendChild(h('div', { class: 'bca-grid' }, [Table.still(P), Table.boxes(P, { after: P.after, stack: true, w: 330, h: 88 })]));
      } else {
        tableCtl = Table.create(tableHost, P, work.tb, {
          start: 'R', pics: opts.pics || 'both', help: opts.help, onSave: save,
          onFirst: function (s, ok, typed, want) { work.g[s] = ok ? 1 : 0; if (opts.onFirst) opts.onFirst(s, ok, typed, want); save(); },
          onResolve: function () {
            var f = tableHost.querySelector('.bca-left .fb'), sf = f.querySelector('.sf');
            work.tb.t = {};
            advance(f.firstChild.textContent, sf ? sf.textContent : '');
          }
        });
      }
      if (work.s === 'M' && !work.r) pickable();
      if (past('M') && at(last) >= at('M')) { var c = tableHost.querySelectorAll('tr.row-A td.v')[P.want], sc = tableHost.querySelector('.bca-scroll'); c.classList.add('wanted'); sc.scrollLeft = c.offsetLeft + c.offsetWidth + 6 - sc.clientWidth; }
    }
    /* every amount in the finished table becomes a button: a click selects it */
    function pickable() {
      ['B', 'C', 'A'].forEach(function (s) {
        Array.prototype.forEach.call(tableHost.querySelectorAll('tr.row-' + s + ' td.v'), function (td, i) {
          if (P.t[s][i] === '0') return;
          var id = s + i, b = h('button', { type: 'button', class: 'pick' + (work.k === id ? ' selected' : ''), 'data-k': id, 'aria-pressed': work.k === id ? 'true' : 'false',
            'aria-label': Bca.rowName(P, s) + ', ' + P.t[s][i] + ' mol ' + Bca.show(P, i), text: P.t[s][i], onclick: function () {
              if (work.k !== id) { work.k = id; delete work.t.mx; delete work.t.ox; }
              Array.prototype.forEach.call(tableHost.querySelectorAll('.pick'), function (x) { x.classList.remove('wrong'); x.classList.toggle('selected', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
              save(); paintStage(true);
            } });
          td.innerHTML = ''; td.appendChild(b);
        });
      });
    }

    /* ---- the stage being worked on */
    function paintStage(focus) {
      stageBox.innerHTML = '';
      parts = [];
      if (work.r) {
        var pic = P.ask === 'yield' && at(last) === at('Y') ? Figs.yieldOf(P, true) : at(last) >= at('M') ? Figs.mass(P) : null;
        fb = h('p', { class: 'fb', role: 'status' });
        stageBox.appendChild(h('div', { class: 'end-row' + (pic ? '' : ' one') }, [pic, h('div', null, [fb,
          opts.next ? h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary work-next', text: opts.next.label, onclick: opts.next.onClick })]) : null])]));
        if (msg) note(msg.t, msg.k, msg.n);
        return;
      }
      fb = h('p', { class: 'fb', role: 'status' });
      if (work.s === 'T') { stageBox.appendChild(fb); return; }
      var ask, body = [], o = { onType: save, onEnter: check };
      if (work.s === 'G') {
        ask = 'Change the ' + (P.o.inL != null ? 'amount' : 'grams') + ' of each reactant to moles.';
        body = [h('p', { class: 'pic-eq left', text: Chem.equation(P.rx, P.coefs) })];
        parts = [0, 1].map(function (i) { return line(Gram.lineG(P, i), work.t, String(i), o); });
        body.push(h('div', { class: 'da-rows' }, parts.map(function (x) { return x.node; })));
      } else if (work.s === 'M') {
        ask = opts.help && P.ask === 'yield' ? 'Theoretical yield: tap the moles of ' + Bca.show(P, P.T) + ' that could form, then change them to grams.'
          : P.ask === 'yield' ? 'Which amount in the table do you need next? Tap it, then change it to grams.' : 'Which amount in the table answers the question? Tap it, then change it to ' + (P.uo === 'L' ? 'liters' : 'grams') + '.';
        if (work.k) {
          var i = +work.k.charAt(1);
          parts = [line(Gram.lineM(P, work.k.charAt(0), i), work.t, 'x', { onType: save, onEnter: check, fixed: Gram.known(P, i) })];
          body.push(h('div', { class: 'da-rows' }, [parts[0].node]));
        } else body.push(h('p', { class: 'muted pick-first', text: 'Tap a number in the Before, Change or After row.' }));
      } else {
        ask = 'Work out the percent yield.';
        var ys = [['p', 'Top number, grams'], ['q', 'Bottom number, grams'], ['z', 'Percent yield']].map(function (d) {
          var inp = h('input', { type: 'text', class: 'cell y-' + d[0], inputmode: 'decimal', autocomplete: 'off', maxlength: '9', value: work.t[d[0]] || '', 'aria-label': d[1] });
          inp.addEventListener('input', function () { work.t[d[0]] = inp.value.trim(); inp.classList.remove('ok', 'wrong'); save(); });
          inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') check(); });
          return inp;
        });
        parts = ys;
        body.push(h('div', { class: 'y-row' }, [h('div', { class: 'da y-line' }, [
          h('span', { class: 'da-piece' }, [h('span', { class: 'da-frac' }, [h('span', { class: 'da-num' }, [ys[0], ' g']), h('span', { class: 'da-den' }, [ys[1], ' g'])])]),
          h('span', { class: 'da-piece' }, [h('span', { class: 'da-op', text: '× 100 =' }), ys[2], ' %'])]),
          opts.help || work.g.Y === 0 ? Figs.yieldOf(P, false) : null]));
      }
      var showBtn = h('button', { type: 'button', class: 'ghostbtn show-work', hidden: work.m < 3, text: 'Show me', onclick: showMe });
      stageBox.appendChild(h('p', { class: 'todo' }, [h('b', { text: ask }), opts.help ? ' ' + rule(P, work.s) : null]));
      body.forEach(function (n) { stageBox.appendChild(n); });
      stageBox.appendChild(h('div', { class: 'btnrow' }, [h('button', { type: 'button', class: 'primary work-check', hidden: work.s === 'M' && !work.k, text: 'Check', onclick: check }), showBtn, work.s === 'Y' || (work.s === 'M' && !work.k) ? null : tableBtn()]));
      stageBox.appendChild(fb);
      if (msg) note(msg.t, msg.k, msg.n);
      if (focus) { var f = stageBox.querySelector('input.cell'); if (f) f.focus({ preventScroll: true }); }
    }

    function render(focus) {
      Ptable.hide();
      root.innerHTML = '';
      root.className = 'panel gwork stage-' + (work.r ? 'end' : work.s);
      root.appendChild(h('div', { class: 'panel-head' }, [
        h('ol', { class: 'stages', 'aria-label': 'Steps' }, all.filter(function (s) { return at(s) <= at(last); }).map(function (s) {
          var now = !work.r && s === work.s;
          return h('li', { class: now ? 'now' : past(s) ? 'did-s' : '', 'aria-current': now ? 'step' : null, text: (past(s) ? '✓ ' : '') + stageName(P, s) });
        })), opts.hint ? h('span', { class: 'hint', text: opts.hint }) : null]));
      root.appendChild(h('p', { class: 'given-line', text: Gram.prompt(P) }));
      var d = doneLines();
      if (d) root.appendChild(d);
      tableHost = h('div', { class: 'table-host' });
      stageBox = h('div', { class: 'stage-box' });
      root.appendChild(tableHost); root.appendChild(stageBox);
      paintTable();
      paintStage(false);
      if (!focus) return;
      reveal(root.querySelector('.given-line'), stageBox);
      var f = work.r ? root.querySelector('.work-next') : root.querySelector(work.s === 'M' ? '.pick' : 'input.cell');
      if (f) f.focus({ preventScroll: true });
    }

    /* ------------------------------------------------------------ checking */

    function first(ok, typed, want) {
      if (work.g[work.s] != null) return;
      work.g[work.s] = ok ? 1 : 0;
      if (opts.onFirst) opts.onFirst(work.s, ok, typed, want);
    }
    function missed(text) {
      work.m++;
      save();
      if (work.m >= 3) stageBox.querySelector('.show-work').hidden = false;
      note(text, 'bad');
    }
    var ROUND = 'Rounded too far. Keep 3 significant figures, then Check. (Not counted.)';

    function check() {
      if (work.r || work.s === 'T') return;
      if (work.s === 'Y') return checkYield();
      if (work.s === 'M' && !work.k) return;
      var res = parts.map(function (x) { return x.judge(); });
      if (res.some(function (r) { return r.kind === 'blank'; })) { note('Fill in every box with a number, then Check.', 'tip'); return; }
      var typed = parts.map(function (x) { return x.typed(); }).join('; ');
      var L = work.s === 'M' ? Gram.lineM(P, 'A', P.want) : null, want = L ? wanted(L) : parts.map(function (x) { return x.want; }).join('; ');
      if (work.s === 'M') {
        var why = Gram.judgePick(P, work.k.charAt(0), +work.k.charAt(1));
        if (why) {
          first(false, typed, want);
          tableHost.querySelector('.pick.selected').classList.add('wrong');
          missed(why);
          return;
        }
      }
      var bad = res.filter(function (r) { return r.kind === 'wrong'; });
      if (!bad.length && res.some(function (r) { return r.kind === 'round'; })) { note(ROUND, 'tip'); return; }
      first(!bad.length, typed, want);
      if (bad.length) {
        parts.forEach(function (x, i) { x.mark(res[i]); });
        missed(bad.map(function (r) { return r.msg; }).filter(function (m, i, l) { return l.indexOf(m) === i; }).join(' '));
        return;
      }
      var n = res.map(function (r) { return r.note; }).filter(Boolean)[0] || '';
      advance(good(), n);
    }
    function checkYield() {
      var r = Gram.judgeYield(P, parts[0].value, parts[1].value, parts[2].value);
      if (r.kind === 'blank') { note('Fill in every box with a number, then Check.', 'tip'); return; }
      if (r.kind === 'round') { note(ROUND, 'tip'); return; }
      first(r.kind === 'right', parts[0].value + ' / ' + parts[1].value + ' = ' + parts[2].value + '%', P.act + ' / ' + P.gt + ' = ' + P.pt + '%');
      if (r.kind === 'wrong') {
        var fresh = !stageBox.querySelector('.fig');
        missed(r.msg);
        if (fresh) paintStage(false);
        ['top', 'bot', 'pc'].forEach(function (k, i) { parts[i].classList.toggle('wrong', r.bad.indexOf(k) >= 0); });
        return;
      }
      advance(good(), r.note);
    }
    function good() {
      var w = Bca.show(P, P.want), amt = P.gt + ' ' + P.uo;
      if (work.s === 'G') return 'Right. Now the table can be used: it is always in moles.';
      if (work.s === 'M') return P.ask === 'left' ? 'Right. ' + P.gt + ' g of ' + w + ' is left over.' : P.ask === 'yield' ? 'Right. ' + P.gt + ' g is the theoretical yield: the most ' + w + ' that could form.' : 'Right. ' + amt + ' of ' + w + ' can form.';
      return 'Right. ' + P.act + ' g is ' + P.pt + '% of the ' + P.gt + ' g that could form.';
    }
    function advance(text, n) {
      work.m = 0;
      msg = { t: text, k: 'good', n: n };
      if (work.s === last) { work.r = 1; work.t = {}; work.tb = at(start) <= at('T') && at(last) >= at('T') ? { s: 'A', t: {}, g: {}, m: 0, r: 1 } : {}; delete work.k; }
      else work.s = all[at(work.s) + 1];
      save();
      render(true);
      if (work.r && opts.onResolve) opts.onResolve();
      msg = null;
    }
    function showMe() {
      var how = work.s === 'G' ? (P.o.inL != null ? 'Grams ÷ molar mass, and liters ÷ 22.4.' : 'Each is grams ÷ molar mass.') : work.s === 'M' ? P.mol + ' mol × ' + Gram.per(Gram.lineM(P, 'A', P.want)) + ' ' + P.uo + '/mol = ' + P.gt + ' ' + P.uo + ' of ' + Bca.show(P, P.want) + '.' : P.act + ' ÷ ' + P.gt + ' × 100 = ' + P.pt + '%.';
      advance('Shown for you. ' + how);
    }

    render(false);
    return { P: P, work: work, check: check, table: function () { return tableCtl; }, paint: function () { render(false); } };
  }

  /* the periodic table opens over the bottom of the window: keep the line being worked on above it */
  Ptable.onChange(function (open) {
    var l = open && document.querySelector('.stage-box .da-rows, .conv .da-rows.now');
    if (l) window.scrollTo(0, Math.max(0, l.getBoundingClientRect().top + window.scrollY - 60));
  });

  return { create: create, line: line, math: math, tableBtn: tableBtn, NAMES: NAMES, stageName: stageName, rule: rule, reveal: reveal };
})();
