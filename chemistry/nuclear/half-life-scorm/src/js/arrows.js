/* arrows.js: the teacher's method. One box per mass, one arrow per
 * half-life, each arrow labelled with the half-life:
 *     64.0 g --8.02 days--> 32.0 g --8.02 days--> 16.0 g
 * Going forward in time a box is half of the one before; going back in time
 * (the original mass) a box is double the one after, so new boxes are added on
 * the left. Count the arrows: that is the number of half-lives.
 *
 *   Arrows.create(host, spec, work, opts)
 *     spec { dir: 'down' or 'up', given: '64.0' (the start for down, the end for up), label: '8.02 days' or null,
 *            unit: 'g' or '%', pre: arrows already filled in (fading), worked: true for a worked example,
 *            target: the mass to reach (time and half-life problems), max: 8,
 *            auto: true to fill the rest once the student's first two boxes are right }
 *     work (saved) { v: [the boxes in time order, as typed], k: arrows, auto: 1 once the rest fill themselves }
 *     opts { marked: function () { return show the marks yet }, onChange }
 *   In the lesson each box is marked as it is typed (half of the box before, or double the box after);
 *   in graded work the marks appear once the first answer has been checked.
 *   With spec.auto (the later problems of a lesson step, and graded work), once the first two boxes the
 *   student types are right, every other box fills itself, now and for each arrow added: the halving has
 *   been shown twice, so the effort goes into counting the arrows and reading the answer.
 */
var Arrows = (function () {
  'use strict';
  var h = UI.h;

  function exact(spec, i, k) {
    var g = +spec.given;
    return spec.dir === 'down' ? g / Math.pow(2, i) : g * Math.pow(2, k - i);
  }

  function create(host, spec, work, opts) {
    opts = opts || {};
    var max = spec.max || 8;
    if (!work.v) {
      var k0 = spec.worked ? spec.n : (spec.pre || 0);
      work.k = k0;
      work.v = [];
      for (var i = 0; i <= k0; i++) {
        var giv = spec.worked || (spec.dir === 'down' ? i <= (spec.pre || 0) : i >= k0 - (spec.pre || 0));
        work.v.push(giv ? (spec.fmt || HL.mass)(exact(spec, i, k0)) : '');
      }
    }
    var root = h('div', { class: 'arrows' + (spec.worked ? ' worked' : ''), role: 'group', 'aria-label': 'The arrows: one arrow per half-life' });
    var row = h('div', { class: 'arrow-row' });
    var foot = h('p', { class: 'arrow-count', 'aria-live': 'polite' });
    var addBtn = h('button', { type: 'button', class: 'mini add-arrow', text: spec.dir === 'down' ? '+ arrow' : '+ arrow (back in time)', onclick: function () { add(); } });
    var remBtn = h('button', { type: 'button', class: 'mini rem-arrow', text: '− arrow', onclick: function () { remove(); } });
    var locked = !!spec.worked;
    root.appendChild(row);
    root.appendChild(h('div', { class: 'arrow-foot' }, [foot, locked ? null : h('span', { class: 'arrow-btns' }, [addBtn, remBtn])]));
    host.appendChild(root);

    function isGiven(i) {
      if (spec.worked) return true;
      if (spec.dir === 'down') return i === 0 || i <= (spec.pre || 0);
      return i === work.k || (spec.pre && i >= work.k - spec.pre);
    }
    function val(i) { return HL.num(work.v[i]); }
    /* the boxes the student types, nearest the given box first */
    function own() {
      var out = [];
      for (var j = 0; j <= work.k; j++) {
        var i = spec.dir === 'down' ? j : work.k - j;
        if (!isGiven(i)) out.push(i);
      }
      return out;
    }
    function isAuto(i) { return !!work.auto && !isGiven(i) && own().indexOf(i) > 1; }
    function fillAuto() {
      own().slice(2).forEach(function (i) { work.v[i] = (spec.fmt || HL.mass)(exact(spec, i, work.k)); });
    }
    /* true when the rest have just started filling themselves */
    function tryAuto() {
      if (!spec.auto || work.auto || locked || spec.worked) return false;
      var o = own();
      if (o.length < 2) return false;
      var ok = o.slice(0, 2).every(function (i) { var v = val(i); return v != null && HL.near(v, exact(spec, i, work.k)); });
      if (!ok) return false;
      work.auto = 1;
      fillAuto();
      return true;
    }
    function markOf(i) {
      if (isGiven(i)) return '';
      var me = val(i);
      if (me == null) return '';
      var nb = spec.dir === 'down' ? val(i - 1) : val(i + 1);
      if (nb == null) return '';
      return HL.near(me, spec.dir === 'down' ? nb / 2 : nb * 2) ? 'ok' : 'no';
    }
    var inputs = [];
    function paint() {
      row.innerHTML = '';
      inputs = [];
      var show = !opts.marked || opts.marked();
      for (var i = 0; i <= work.k; i++) (function (i) {
        if (i > 0) row.appendChild(h('span', { class: 'arrow', 'aria-hidden': 'true' }, [
          h('span', { class: 'arrow-label', text: spec.label || '1 half-life' }), h('span', { class: 'arrow-shaft', text: '⟶' })]));
        var given = isGiven(i);
        var inp = h('input', { class: 'abox-in', inputmode: 'decimal', autocomplete: 'off', value: work.v[i] || '',
          'aria-label': (i === 0 ? 'Start' : 'After ' + i + ' half-li' + (i === 1 ? 'fe' : 'ves')) + ', ' + ({ '%': 'percent', g: 'grams', atoms: 'atoms', mol: 'moles' }[spec.unit || 'g']) + ' left' });
        if (given || locked) { inp.readOnly = true; inp.classList.add('given'); }
        else if (isAuto(i)) { inp.readOnly = true; inp.classList.add('auto'); }
        inp.addEventListener('input', function () { work.v[i] = inp.value.trim(); changed(i); });
        inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); if (inputs[i + 1]) inputs[i + 1].focus(); else if (!locked && spec.dir === 'down') { add(); } } });
        inputs.push(inp);
        var m = show ? markOf(i) : '';
        row.appendChild(h('span', { class: 'abox' + (m ? ' ' + m : '') + (given ? ' given' : '') + (isAuto(i) ? ' auto' : '') }, [
          inp, h('span', { class: 'abox-unit', text: spec.unit || 'g' }),
          h('span', { class: 'abox-mark', text: m === 'ok' ? '✓' : m === 'no' ? '✗' : '', 'aria-label': m === 'ok' ? 'right' : m === 'no' ? 'check this box' : null })
        ]));
      })(i);
      count();
    }
    function count() {
      var k = work.k;
      var words = k + ' arrow' + (k === 1 ? '' : 's') + ' = ' + k + ' half-li' + (k === 1 ? 'fe' : 'ves');
      var reached = '';
      if (spec.target != null && (!opts.marked || opts.marked())) {
        var last = spec.dir === 'down' ? val(k) : val(0);
        if (last != null && HL.near(last, +spec.target)) reached = '  ·  reached ' + spec.target + ' ' + (spec.unit || 'g');
      }
      foot.textContent = words + reached + (work.auto && !locked && !spec.worked ? '  ·  your first two boxes are right, so the rest fill in' : '');
      addBtn.disabled = k >= max;
      remBtn.disabled = k <= (spec.pre || 0) || k === 0;
    }
    function changed(i) {
      if (tryAuto()) {
        /* the row is drawn again: keep the student in the box they were typing in, caret at the end */
        var typed = inputs[i] ? inputs[i].value : null;
        paint();
        var f = inputs[i];
        if (f) { if (typed != null && !f.readOnly) f.value = typed; f.focus(); try { f.setSelectionRange(f.value.length, f.value.length); } catch (e) { /* not a text box */ } }
        if (opts.onChange) opts.onChange();
        return;
      }
      if (opts.onChange) opts.onChange(); count(); refreshMarks();
    }
    function refreshMarks() {
      var show = !opts.marked || opts.marked();
      Array.prototype.forEach.call(row.querySelectorAll('.abox'), function (b, i) {
        var m = show ? markOf(i) : '';
        b.classList.remove('ok', 'no'); if (m) b.classList.add(m);
        b.querySelector('.abox-mark').textContent = m === 'ok' ? '✓' : m === 'no' ? '✗' : '';
      });
    }
    function add() {
      if (work.k >= max || locked) return;
      work.k++;
      if (spec.dir === 'down') work.v.push(''); else work.v.unshift('');
      if (work.auto) fillAuto(); else tryAuto();
      paint();
      var f = spec.dir === 'down' ? inputs[inputs.length - 1] : inputs[0];
      if (f) f.focus();
      if (opts.onChange) opts.onChange();
    }
    function remove() {
      if (work.k <= (spec.pre || 0) || work.k === 0 || locked) return;
      work.k--;
      if (spec.dir === 'down') work.v.pop(); else work.v.shift();
      if (work.auto) fillAuto();
      paint();
      if (opts.onChange) opts.onChange();
    }
    paint();
    return {
      el: root, paint: paint, refresh: function () { refreshMarks(); count(); },
      values: function () { return work.v.map(function (x) { return HL.num(x); }); },
      lock: function () { locked = true; root.classList.add('locked'); inputs.forEach(function (i) { i.readOnly = true; }); addBtn.disabled = remBtn.disabled = true; },
      fillRight: function (n) {
        work.k = n; work.v = [];
        for (var i = 0; i <= n; i++) work.v.push((spec.fmt || HL.mass)(exact(spec, i, n)));
        paint();
      }
    };
  }

  return { create: create, exact: exact };
})();
