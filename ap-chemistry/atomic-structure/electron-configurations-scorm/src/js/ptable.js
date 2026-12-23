/* ptable.js: the periodic table students read the subshell sequence from.
 * In the lesson the s, p and d blocks are coloured and labelled and each typed
 * subshell lights up; in the graded set it is plain, like the exam's.
 *
 *   Ptable.create({ blocks, pick }) -> { el, light(counts), select(Z), mark(Z, cls) }
 */
var Ptable = (function () {
  'use strict';
  var h = UI.h;
  /* the elements of one subshell, in order: the cells its electrons run through */
  function run(s) {
    var n = +s[0], l = s[1], row = l === 'd' ? n + 1 : n;
    return El.LIST.filter(function (e) { var p = El.place(e.Z); return p && El.block(e.Z) === l && p.row === row; }).map(function (e) { return e.Z; });
  }
  function create(o) {
    o = o || {};
    var grid = h('div', { class: 'pt-grid' + (o.blocks ? ' blocks' : ''), role: o.pick ? 'group' : 'img', 'aria-label': 'Periodic table, rows 1 to 6' });
    var cell = {};
    for (var r = 1; r <= 6; r++) grid.appendChild(h('span', { class: 'pt-row', style: 'grid-row:' + r + ';grid-column:1', 'aria-hidden': 'true', text: String(r) }));
    El.LIST.forEach(function (e) {
      var p = El.place(e.Z);
      if (!p) return;
      var kids = [h('span', { class: 'pt-z', text: String(e.Z) }), h('b', { class: 'pt-sym', text: e.sym })];
      var at = { class: 'pt-el ' + El.block(e.Z), style: 'grid-row:' + p.row + ';grid-column:' + (p.col + 1), 'data-z': e.Z };
      if (o.pick) { at.type = 'button'; at['aria-label'] = e.name + ', atomic number ' + e.Z; at['aria-pressed'] = 'false'; at.onclick = function () { o.pick(e.Z); }; }
      cell[e.Z] = h(o.pick ? 'button' : 'div', at, kids);
      grid.appendChild(cell[e.Z]);
    });
    grid.appendChild(h('span', { class: 'pt-gap', style: 'grid-row:6;grid-column:4', 'aria-hidden': 'true', text: '*' }));
    if (o.blocks) {
      grid.appendChild(h('span', { class: 'pt-lab s', style: 'grid-row:1;grid-column:3 / span 3', text: '← s block' }));
      grid.appendChild(h('span', { class: 'pt-lab d', style: 'grid-row:3;grid-column:4 / span 10', text: 'd block: shell = row − 1' }));
      grid.appendChild(h('span', { class: 'pt-lab p', style: 'grid-row:1;grid-column:14 / span 5', text: 'p block ↓' }));
    }
    var elx = h('section', { class: 'ptable', 'aria-label': 'Periodic table' }, [
      h('div', { class: 'pic-head' }, [h('b', { text: 'Periodic table' }), h('span', { class: 'hint', text: o.pick ? 'click an element to select it' : o.blocks ? 'read across from H; helium is in the s block' : 'row numbers at the left' })]), grid]);
    return {
      el: elx,
      light: function (c) {
        Object.keys(cell).forEach(function (z) { cell[z].classList.remove('lit'); cell[z].removeAttribute('data-tag'); });
        Object.keys(c).forEach(function (s) {
          run(s).forEach(function (z, i) { if (i < c[s]) cell[z].classList.add('lit'); if (i === 0) cell[z].setAttribute('data-tag', s); });
        });
      },
      select: function (Z) { Object.keys(cell).forEach(function (z) { var on = +z === Z; cell[z].classList.toggle('selected', on); if (o.pick) cell[z].setAttribute('aria-pressed', on ? 'true' : 'false'); }); },
      mark: function (Z, cls) { if (cell[Z]) cell[Z].classList.add(cls); }
    };
  }
  return { create: create, run: run };
})();
