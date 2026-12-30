/* map.js: the mole map for two substances. A is on the left, B on the right,
 * each with liters, moles and grams in a column; the one road across joins the
 * moles, and it is the mole ratio.
 *
 * The start is blue, the target yellow, the unit reached so far is ringed, and
 * every road a placed card uses is lit. Liters are greyed for a substance that
 * is not a gas, and for hydrogen chloride, which is dissolved in water here.
 */
var MoleMap = (function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', W = 340, H = 214, RX = 52, RY = 22;
  var POS = { L0: [62, 26], mol0: [62, 107], g0: [62, 188], L1: [278, 26], mol1: [278, 107], g1: [278, 188] };
  var ROADS = [['s0', 'L0', 'mol0', '22.4 L = 1 mol'], ['m0', 'mol0', 'g0', 'molar mass'], ['r', 'mol0', 'mol1', 'mole ratio'], ['s1', 'L1', 'mol1', '22.4 L = 1 mol'], ['m1', 'mol1', 'g1', 'molar mass']];
  var NAME = { L: 'L of gas', mol: 'mol', g: 'g' };

  function s(tag, attrs, text) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }

  function create(P) {
    var root = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'molemap', role: 'img' }), roads = {}, nodes = {};
    function off(u) { return u[0] === 'L' && Ratio.GASES.indexOf(P.sp[+u.slice(-1)]) < 0; }
    ROADS.forEach(function (r) {
      var a = POS[r[1]], b = POS[r[2]], flat = a[1] === b[1], g = s('g', { class: 'road' + (off(r[1]) ? ' off' : ''), 'data-road': r[0] });
      var e = flat ? [a[0] + RX, a[1], b[0] - RX, b[1]] : [a[0], a[1] + RY, b[0], b[1] - RY];
      g.appendChild(s('line', { x1: e[0], y1: e[1], x2: e[2], y2: e[3], class: 'road-line' }));
      /* the labels of the columns face the middle */
      if (flat) g.appendChild(s('text', { x: (e[0] + e[2]) / 2, y: e[1] - 9, 'text-anchor': 'middle', class: 'road-label ratio' }, r[3]));
      else if (!off(r[1])) g.appendChild(s('text', { x: a[0] + (a[0] < W / 2 ? 9 : -9), y: (e[1] + e[3]) / 2 + 4, 'text-anchor': a[0] < W / 2 ? 'start' : 'end', class: 'road-label' }, r[3]));
      roads[r[0]] = g; root.appendChild(g);
    });
    Object.keys(POS).forEach(function (u) {
      var p = POS[u], g = s('g', { class: 'node' + (off(u) ? ' off' : ''), 'data-node': u });
      g.appendChild(s('ellipse', { cx: p[0], cy: p[1], rx: RX, ry: RY }));
      g.appendChild(s('text', { x: p[0], y: p[1] - 3, 'text-anchor': 'middle', class: 'node-unit' }, NAME[Ratio.name(u)]));
      g.appendChild(s('text', { x: p[0], y: p[1] + 14, 'text-anchor': 'middle', class: 'node-sub' }, off(u) ? (Ratio.sub(P, u) === 'HCl' ? 'in water' : 'not a gas') : Chem.pretty(Ratio.sub(P, u))));
      nodes[u] = g; root.appendChild(g);
    });
    /* tiles: the cards placed */
    function update(tiles) {
      var a = Ratio.cancel(P, tiles), here = a.top.length === 1 && !a.bottom.length ? a.top[0] : null;
      Object.keys(roads).forEach(function (id) { roads[id].classList.toggle('lit', tiles.some(function (t) { return t[0] === id; })); });
      Object.keys(nodes).forEach(function (u) {
        nodes[u].classList.toggle('start', u === P.start);
        nodes[u].classList.toggle('target', u === P.target);
        nodes[u].classList.toggle('here', u === here && u !== P.start);
      });
      root.setAttribute('aria-label', 'Mole map. Start: ' + Ratio.words(P, P.start) + '. Target: ' + Ratio.words(P, P.target) + '.' + (here ? ' You are at ' + Ratio.words(P, here) + '.' : ''));
    }
    update([]);
    var el = document.createElement('div');
    el.className = 'map';
    el.appendChild(root);
    el.appendChild(UI.h('p', { class: 'map-key' }, [UI.h('span', { class: 'key start' }), 'start', UI.h('span', { class: 'key target' }), 'target', UI.h('span', { class: 'key here' }), 'where you are']));
    return { el: el, update: update };
  }
  return { create: create };
})();
