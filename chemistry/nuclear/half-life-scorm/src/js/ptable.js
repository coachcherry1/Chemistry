/* ptable.js: a compact periodic table of atomic numbers and symbols (no
 * masses: a mass number is never read off the table). Shared by both nuclear
 * packages. Tapping an element hands its symbol to onPick, which fills the
 * symbol box being worked on; the symbol can also be typed. One tab stop: the
 * arrow keys move between elements, Enter or Space picks.
 *
 *   Ptable.create({ onPick: function (sym) {}, caption }) -> element
 */
var Ptable = (function () {
  'use strict';
  var h = UI.h;

  function create(opts) {
    opts = opts || {};
    var grid = h('div', { class: 'pt-grid', role: 'grid', 'aria-label': 'Periodic table: atomic number and symbol of every element' });
    var cells = [], at = {};
    for (var z = 1; z <= 118; z++) {
      var e = Nuc.el(z), pl = Nuc.place(z);
      var b = h('button', {
        type: 'button', class: 'pt-el' + (pl.row >= 9 ? ' f' : ''), tabindex: z === 1 ? '0' : '-1', 'data-z': z, 'data-sym': e.sym,
        style: 'grid-row:' + pl.row + ';grid-column:' + pl.col, title: e.name + ', atomic number ' + z,
        'aria-label': e.name + ', ' + e.sym + ', atomic number ' + z
      }, [h('span', { class: 'pt-z', text: String(z) }), h('b', { class: 'pt-sym', text: e.sym })]);
      b.addEventListener('click', pick);
      cells.push(b);
      at[pl.row + ':' + pl.col] = b;
    }
    /* markers where the two rows below belong */
    grid.appendChild(h('span', { class: 'pt-gap', style: 'grid-row:8;grid-column:1 / span 18', 'aria-hidden': 'true' }));
    cells.forEach(function (c) { grid.appendChild(c); });

    function pick(ev) {
      var b = ev.currentTarget;
      if (opts.onPick) opts.onPick(b.getAttribute('data-sym'), +b.getAttribute('data-z'));
    }
    function rc(b) { var st = b.style; return [parseInt(st.gridRow, 10), parseInt(st.gridColumn, 10)]; }
    function moveFrom(b, dr, dc) {
      var p = rc(b), r = p[0], c = p[1];
      for (var k = 0; k < 20; k++) {
        r += dr; c += dc;
        if (r === 8) r += dr;
        if (r < 1 || r > 10 || c < 1 || c > 18) return null;
        if (at[r + ':' + c]) return at[r + ':' + c];
        if (dr) { /* moving up or down into a gap: try the nearest element in that row */
          for (var w = 1; w < 18; w++) { if (at[r + ':' + (c - w)]) return at[r + ':' + (c - w)]; if (at[r + ':' + (c + w)]) return at[r + ':' + (c + w)]; }
        }
      }
      return null;
    }
    grid.addEventListener('keydown', function (ev) {
      var b = ev.target.closest && ev.target.closest('.pt-el');
      if (!b) return;
      var d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[ev.key];
      if (!d) return;
      ev.preventDefault();
      var nb = moveFrom(b, d[0], d[1]);
      if (nb) { b.tabIndex = -1; nb.tabIndex = 0; nb.focus(); }
    });
    return h('section', { class: 'ptable', 'aria-label': 'Periodic table' }, [
      h('div', { class: 'pt-head' }, [h('b', { text: 'Periodic table' }), h('span', { class: 'hint', text: opts.caption || 'atomic number above each symbol; tap one to use it' })]),
      grid
    ]);
  }

  return { create: create };
})();
