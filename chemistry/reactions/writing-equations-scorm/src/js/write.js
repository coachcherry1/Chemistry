/* write.js: one equation, from the sentence to the balanced equation.
 *
 *   Write.create(host, { s, rev, work, graded, given, start, live, save, count, done, foot })
 *     s      a sentence of sentences.js      rev    use the version with what forms first
 *     work   what is saved about it (below)  graded the first Submit of each step counts
 *     given  the left side is filled in      start  { L, R } formulas already in the boxes
 *     live   draw the particles as they are typed (lessons only)
 *     count  (part 'f' or 'b', ok, code, typed) once for each of the two steps
 *     done   (element for the buttons) when the equation is finished
 *
 *   work: L, R  what is in the boxes      f, c  formulas: 1 or 0 at the first try, and the slip
 *         t     misses on the formulas    F     1 when the formulas are right
 *         n     the numbers, as typed     b, e  balancing: 1 or 0 at the first try, and the slip
 *         u     misses on the balancing   D     1 when it is finished
 *
 * Two steps, in this order, on screen the whole time: the formulas on their
 * sides of the arrow, then the numbers. Wrong formulas are put right before
 * balancing. After three misses Show me gives the answer with the boxes gone;
 * the student then writes it from memory, so nobody copies.
 */
var Write = (function () {
  'use strict';
  var h = UI.h, MAX = 3, SHOWAFTER = 3, MOST = 44;
  var STEP = ['Write each formula, on its side of the arrow', 'Balance'];

  function digits(input) {
    input.addEventListener('input', function (e) {
      if (e.isComposing) return;
      var p = input.selectionStart, v = subs(input.value);
      if (v !== input.value) { input.value = v; try { input.setSelectionRange(p, p); } catch (err) { /* not focused */ } }
    });
  }
  /* a digit after a letter, a bracket or another small digit drops, as it would on paper */
  function subs(v) { var out = ''; v.split('').forEach(function (c) { out += /\d/.test(c) && /[A-Za-z)₀-₉]$/.test(out) ? Ions.sub(c) : c; }); return out; }
  function rxOf(s, l, r) { l = l || s.l; r = r || s.r; return { id: s.id + '|' + l.join('+') + '|' + r.join('+'), l: l, r: r, type: '' }; }
  /* the numbers of the balanced equation, in the student's order */
  function numbers(s, l, r) { return l.map(function (f) { return s.coefs[s.l.indexOf(f)]; }).concat(r.map(function (f) { return s.coefs[s.l.length + s.r.indexOf(f)]; })); }

  /* two boxes of particles under the two sides. items: [{ f, n }] */
  function picture(L, R, o) {
    o = o || {};
    var NS = 'http://www.w3.org/2000/svg', a = document.createElementNS(NS, 'svg'), b = document.createElementNS(NS, 'svg');
    function atoms(list) { return list.reduce(function (t, x) { return t + x.n; }, 0); }
    var big = atoms(L) > MOST || atoms(R) > MOST || L.concat(R).some(function (x) { return Rx.size(x.f) > Rx.MAX; });
    [[a, L], [b, R]].forEach(function (p) {
      p[0].setAttribute('class', 'pbox-svg'); p[0].setAttribute('role', 'img');
      p[0].setAttribute('viewBox', '0 0 ' + (o.w || 600) + ' ' + (o.h || 104));
      p[0].setAttribute('aria-label', p[1].length ? p[1].map(function (x) { return x.n + ' ' + Chem.pretty(x.f); }).join(', ') : 'empty');
    });
    if (!big) Particles.pair(a, L, b, R, { w: o.w || 600, h: o.h || 104, max: o.max || 1.15 });
    var els = [];
    L.concat(R).forEach(function (x) { Object.keys(Chem.parse(x.f)).forEach(function (e) { if (els.indexOf(e) < 0) els.push(e); }); });
    return h('div', { class: 'pics' }, [h('div', { class: 'pics-row' }, [h('div', { class: 'pbox' }, [a]), h('span', { class: 'pics-arrow', 'aria-hidden': 'true', text: '→' }), h('div', { class: 'pbox' }, [b])]),
      big ? h('p', { class: 'muted', text: 'Too many atoms to draw.' }) : o.key === false || !els.length ? null : Particles.key(els)]);
  }
  function finished(s, l, r, o) { var n = numbers(s, l, r); return picture(l.map(function (f, i) { return { f: f, n: n[i] }; }), r.map(function (f, i) { return { f: f, n: n[l.length + i] }; }), o); }
  /* the equation with each name under its formula. nums: numbers, or a function that makes a node for box i */
  function line(s, l, r, nums, cls) {
    function side(list, off) {
      var out = [];
      list.forEach(function (f, i) {
        if (i) out.push(h('span', { class: 'plus', text: '+' }));
        var n = typeof nums === 'function' ? nums(off + i, f) : nums && nums[off + i] > 1 ? h('b', { class: 'num', text: String(nums[off + i]) }) : null;
        out.push(h('span', { class: 'term' }, [h('span', { class: 'term-f' }, [n, Chem.pretty(f)]), h('small', { text: s.name[f] })]));
      });
      return h('div', { class: 'side' }, out);
    }
    return h('div', { class: 'eqline' + (cls ? ' ' + cls : '') }, [side(l, 0), h('span', { class: 'arrow', 'aria-label': 'forms', text: '→' }), side(r, l.length)]);
  }
  function stepbar(on) {
    return h('ol', { class: 'two' }, STEP.map(function (t, i) { return h('li', { class: i < on ? 'done' : i === on ? 'on' : '', 'aria-current': i === on ? 'step' : null }, [h('b', { text: (i + 1) + '. ' }), t]); }));
  }

  function create(host, o) {
    var s = o.s, w = o.work, main = h('div', { class: 'bench-main' }), grid = h('div', { class: 'bench-grid' }, [main]);
    var bar = h('div'), area = h('div', { class: 'eq-area' }), fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }), foot = h('div', { class: 'btnrow' }), pics = h('div', { class: 'pic-area' });
    var go = h('div', { class: 'btnrow go' }), refs = Ref.attach(grid, ['table', 'ions']);
    host.appendChild(h('section', { class: 'panel bench', 'data-id': s.id }, [h('p', { class: 'say', text: Say.plain(o.rev ? s.back : s.say) }), h('div', { class: 'bar-row' }, [bar, s.k === 'split' ? h('span', { class: 'muted gloss', text: 'Decomposes: breaks apart into other substances.' }) : null]), grid]));
    [area, fb, foot, pics].forEach(function (x) { main.appendChild(x); });
    foot.appendChild(go); foot.appendChild(refs);
    if (!w.L) { var st = o.start || { L: [''], R: [''] }; w.L = (o.given ? s.l : st.L).slice(); w.R = st.R.slice(); }
    var inputs = [[], []], nums = [];

    function tell(kind, lines) { fb.className = 'fb show ' + kind; fb.innerHTML = ''; [].concat(lines).forEach(function (t) { if (t) fb.appendChild(h('p', { text: t })); }); }
    function hush() { fb.className = 'fb'; fb.innerHTML = ''; }
    function button(text, fn, cls) { return h('button', { type: 'button', class: cls || 'primary check', text: text, onclick: fn }); }
    function note(r) { return o.graded ? r + ' That did not count.' : r; }

    /* ------------------------------------------------------ 1. the formulas */

    function formulas(marks) {
      bar.innerHTML = ''; bar.appendChild(stepbar(0));
      area.innerHTML = ''; inputs = [[], []];
      var cols = ['What reacts', 'What forms'].map(function (title, n) {
        var row = h('div', { class: 'side' }), box = h('div', { class: 'col', role: 'group', 'aria-label': title }, [h('span', { class: 'col-t', text: title }), row]), list = n ? w.R : w.L;
        if (!n && o.given) { list.forEach(function (f, i) { if (i) row.appendChild(h('span', { class: 'plus', text: '+' })); row.appendChild(h('span', { class: 'term-f given', text: Chem.pretty(f) })); }); return box; }
        list.forEach(function (v, i) { add(n, row, v, marks ? marks[n][i] : ''); });
        row.appendChild(h('button', { type: 'button', class: 'more', 'aria-label': 'Add a substance to ' + title.toLowerCase(), title: 'Add a substance', text: '+', onclick: function () { another(n); } }));
        more(n, row);
        return box;
      });
      area.appendChild(h('div', { class: 'eqline boxes' }, [cols[0], h('span', { class: 'arrow', 'aria-label': 'forms', text: '→' }), cols[1]]));
      go.innerHTML = '';
      go.appendChild(button(o.graded ? 'Submit formulas' : 'Check formulas', checkF));
      if ((w.t || 0) >= SHOWAFTER) go.appendChild(button('Show me', showF, 'ghostbtn show-me'));
      live();
    }
    function add(n, row, v, mark) {
      var i = inputs[n].length, el = h('input', { type: 'text', class: 'ans' + (mark ? ' ' + mark : ''), autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', maxlength: 16,
        'aria-label': (n ? 'What forms' : 'What reacts') + ', formula ' + (i + 1) });
      el.value = subs(v || '');
      digits(el);
      el.addEventListener('input', function () { el.classList.remove('ok', 'bad'); keep(); live(); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); checkF(); }
        else if (e.key === '+') { e.preventDefault(); if (inputs[n][i + 1]) inputs[n][i + 1].focus(); else another(n); }
      });
      var plus = i ? h('span', { class: 'plus', text: '+' }) : null, btn = row.querySelector('.more');
      if (plus) row.insertBefore(plus, btn);
      row.insertBefore(el, btn);
      inputs[n].push(el);
      return el;
    }
    function more(n, row) { var b = row.querySelector('.more'); if (b) b.hidden = inputs[n].length >= MAX; }
    function another(n) {
      if (inputs[n].length >= MAX) return;
      var row = area.querySelectorAll('.col .side')[n], el = add(n, row, '', '');
      more(n, row); keep(); el.focus();
    }
    function keep() {
      if (!o.given) w.L = inputs[0].map(function (x) { return Judge.clean(x.value).slice(0, 16); });
      w.R = inputs[1].map(function (x) { return Judge.clean(x.value).slice(0, 16); });
      o.save();
    }
    function readable(list) { return list.filter(function (t) { return t && !Judge.unreadable(t); }).map(function (f) { return { f: f, n: 1 }; }); }
    function live() {
      if (!o.live) return;
      pics.innerHTML = '';
      pics.appendChild(picture(readable(w.L), readable(w.R), { key: false }));
    }
    function checkF() {
      if (w.F) return;
      keep();
      var r = Judge.equation(s, w.L, w.R, w.t || 0);
      if (r.kind === 'back') { tell('tip', note(r.lines[0])); if (r.at && inputs[r.at[0]][r.at[1]]) inputs[r.at[0]][r.at[1]].focus(); return; }
      var typed = [w.L, w.R].map(function (x) { return x.filter(Boolean).join(' + '); }).join(' -> ');
      if (w.f == null) { w.f = r.kind === 'right' ? 1 : 0; if (!w.f) w.c = r.code; if (o.count) o.count('f', !!w.f, r.code || '', typed); }
      if (r.kind === 'right') { w.F = 1; w.L = r.l; w.R = r.r; o.save(); hush(); balance(); return; }
      w.t = (w.t || 0) + 1; o.save();
      formulas([r.L, r.R]);
      tell('bad', r.lines.concat(r.more ? ['There is more to fix after that.'] : []));
      var bad = area.querySelector('input.bad') || inputs[1][0]; bad.focus(); bad.select();
    }
    /* the answer, with the boxes gone; then the student writes it */
    function showF() {
      area.innerHTML = ''; hush(); pics.innerHTML = '';
      area.appendChild(line(s, s.l, s.r, null, 'shown'));
      area.appendChild(h('p', { class: 'muted', text: 'Say why each formula is right. Then hide them and write them yourself.' }));
      go.innerHTML = '';
      var b = button('Hide them and write', function () { w.L = o.given ? s.l.slice() : ['']; w.R = ['']; o.save(); formulas(); (inputs[0][0] || inputs[1][0]).focus(); }, 'primary hide');
      go.appendChild(b); b.focus({ preventScroll: true });
    }

    /* ------------------------------------------------------- 2. the numbers */

    function rx() { return rxOf(s, w.L, w.R); }
    function balance(bad) {
      bar.innerHTML = ''; bar.appendChild(stepbar(1));
      area.innerHTML = ''; nums = [];
      if (!w.n) w.n = w.L.concat(w.R).map(function () { return ''; });
      area.appendChild(line(s, w.L, w.R, function (i, f) {
        var el = h('input', { type: 'text', inputmode: 'numeric', class: 'num' + (bad ? ' bad' : ''), maxlength: 2, autocomplete: 'off', 'aria-label': 'Number in front of ' + Chem.pretty(f) });
        el.value = w.n[i] || '';
        el.addEventListener('input', function () { el.value = el.value.replace(/\D/g, ''); w.n[i] = el.value; nums.forEach(function (x) { x.classList.remove('bad'); }); o.save(); liveN(); });
        el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); checkB(); } });
        nums.push(el);
        return el;
      }));
      go.innerHTML = '';
      go.appendChild(button(o.graded ? 'Submit numbers' : 'Check numbers', checkB));
      if ((w.u || 0) >= SHOWAFTER) go.appendChild(button('Show me', showB, 'ghostbtn show-me'));
      if (!bad) tell('good', (w.t ? 'Now the formulas are right.' : 'Right formulas.') + ' From here on, change only the numbers in front. A blank box means 1.');
      liveN();
      nums[0].focus({ preventScroll: true });
    }
    function coefs() { return w.n.map(function (v) { return v === '' ? 1 : +v; }); }
    function liveN() {
      pics.innerHTML = '';
      if (!o.live) return;
      var c = coefs();
      pics.appendChild(picture(w.L.map(function (f, i) { return { f: f, n: c[i] }; }), w.R.map(function (f, i) { return { f: f, n: c[w.L.length + i] }; }), { key: false }));
    }
    function checkB() {
      if (w.D) return;
      var c = coefs(), r = Judge.numbers(rx(), c, w.u || 0);
      if (r.kind === 'back') { tell('tip', note(r.line)); nums[r.at].focus(); return; }
      if (w.b == null) { w.b = r.kind === 'right' ? 1 : 0; if (!w.b) w.e = r.code; if (o.count) o.count('b', !!w.b, r.code || '', Chem.equation(rx(), c)); }
      if (r.kind === 'right') { w.D = 1; o.save(); over(true); return; }
      w.u = (w.u || 0) + 1; o.save();
      balance(true); tell('bad', r.line);
    }
    function showB() {
      area.innerHTML = ''; hush(); pics.innerHTML = '';
      area.appendChild(line(s, w.L, w.R, numbers(s, w.L, w.R), 'shown'));
      pics.appendChild(finished(s, w.L, w.R));
      go.innerHTML = '';
      var b = button('Hide them and write', function () { w.n = null; o.save(); balance(); }, 'primary hide');
      go.appendChild(b); b.focus({ preventScroll: true });
    }

    /* -------------------------------------------------------------- the end */

    function over(now) {
      /* the picture needs the room: no strip of steps, and the line sits beside the button */
      bar.innerHTML = ''; hush();
      area.innerHTML = ''; area.appendChild(line(s, w.L, w.R, numbers(s, w.L, w.R), 'final'));
      pics.innerHTML = ''; pics.appendChild(finished(s, w.L, w.R, { h: 124 }));
      go.innerHTML = ''; refs.close(); refs.hidden = true;
      go.appendChild(h('span', { class: 'said-good', role: 'status', text: o.after || 'Balanced. The same atoms are in both boxes.' }));
      o.done(go, now);
    }

    if (w.D) over(false); else if (w.F) balance(); else { formulas(); if (o.focus !== false) { var first = inputs[0].concat(inputs[1]).filter(function (x) { return !x.value; })[0] || inputs[1][0]; first.focus({ preventScroll: true }); } }
    return { s: s, work: w };
  }

  return { create: create, picture: picture, finished: finished, line: line, numbers: numbers, rxOf: rxOf, subs: subs, digits: digits, STEP: STEP, MAX: MAX };
})();
