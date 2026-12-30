/* ref.js: the two references students have on the real thing, one tap away: a
 * periodic table and the list of 20 polyatomic ions. One is open at a time,
 * beside the work, never over it.
 *
 *   Ref.attach(grid, ['table', 'ions'])   -> a row of buttons; grid is a two-column box
 */
var Ref = (function () {
  'use strict';
  var h = UI.h;
  var KIND = { table: 'Periodic table', ions: 'Ion list' };

  function ionNode(x) { return h('span', { class: 'ion-f' }, [Ions.sub(x.f), h('sup', { text: (Math.abs(x.q) > 1 ? Math.abs(x.q) : '') + (x.q > 0 ? '+' : '−') })]); }
  function draw(kind) {
    var box = h('section', { class: 'panel ref', 'data-ref': kind, 'aria-label': KIND[kind] });
    if (kind === 'table') PTable.render(box);
    else box.appendChild(h('ul', { class: 'ion-list' }, Ions.LIST.slice().sort(function (a, b) { return a.n < b.n ? -1 : 1; }).map(function (x) { return h('li', null, [h('span', { text: x.n }), ionNode(x)]); })));
    return box;
  }
  function attach(grid, kinds) {
    var open = null, side = null, btns = kinds.map(function (k) {
      return h('button', { type: 'button', class: 'mini ref-' + k, 'aria-expanded': 'false', text: KIND[k], onclick: function () { show(open === k ? null : k); } });
    });
    function show(k) {
      if (side) { side.remove(); side = null; }
      open = k;
      grid.classList.toggle('open', !!k);
      if (k) { side = draw(k); grid.appendChild(side); }
      btns.forEach(function (b, i) { b.setAttribute('aria-expanded', kinds[i] === k ? 'true' : 'false'); });
    }
    var row = h('span', { class: 'ref-btns' }, btns);
    row.close = function () { show(null); };
    return row;
  }
  return { attach: attach, draw: draw };
})();
