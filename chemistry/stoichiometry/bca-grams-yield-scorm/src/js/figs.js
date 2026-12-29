/* figs.js: the pictures in grams, all drawn from the problem's own numbers.
 *
 *   Figs.amounts(P)        the two starting masses as two bars, one scale
 *   Figs.mass(P, o)        before and after as two stacked bars of the same length
 *   Figs.yield(P, o)       the theoretical yield as the whole bar, the part collected filled in
 *   Figs.molar(f)          one particle of f with its atomic masses added up
 *   Figs.gas(L, known)     1 mol of any gas at STP as a whole box, the liters in the question filled in
 *
 * Colours come from css/grams.css (light and dark). A label too long for its
 * piece of the bar goes underneath, with a line to it.
 */
var Figs = (function () {
  'use strict';
  var h = UI.h, W = 560, LEFT = 62;
  /* a phone gets a shorter bar, so the words on it stay readable */
  function size() { W = Math.max(320, Math.min(560, (window.innerWidth || 700) - 70)); }

  function s(tag, a, kids) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(a || {}).forEach(function (k) { n.setAttribute(k, a[k]); });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function wide(t, px) { return t.length * px * 0.56; }
  function svg(ht, label, kids, w) { return s('svg', { viewBox: '0 0 ' + (w || W) + ' ' + ht, class: 'fig-svg', role: 'img', 'aria-label': label }, kids); }

  /* one stacked bar at height y: segs [{ t: label, v: size, c: class }]; returns nodes and the height used below it */
  function bar(name, segs, y, ht, scale) {
    var out = [s('text', { x: 0, y: y + ht / 2 + 5, class: 'fig-n' }, [name])], x = LEFT, small = [];
    segs.forEach(function (g) {
      var w = g.v * scale;
      out.push(s('rect', { x: x, y: y, width: w, height: ht, class: 'seg ' + g.c }));
      if (wide(g.t, 15) + 10 <= w) out.push(s('text', { x: x + w / 2, y: y + ht / 2 + 5, class: 'fig-t on-' + g.c, 'text-anchor': 'middle' }, [g.t]));
      else small.push({ t: g.t, x: x + w / 2 });
      x += w;
    });
    /* the labels that do not fit, from the right, never on top of each other */
    var edge = W;
    small.reverse().forEach(function (l) {
      var half = wide(l.t, 14) / 2, c = Math.min(l.x, edge - half);
      edge = c - half - 10;
      out.push(s('path', { d: 'M' + l.x + ' ' + (y + ht) + ' L' + l.x + ' ' + (y + ht + 4) + ' L' + c + ' ' + (y + ht + 8), class: 'fig-l' }));
      out.push(s('text', { x: c, y: y + ht + 21, class: 'fig-t', 'text-anchor': 'middle', 'font-size': 14 }, [l.t]));
    });
    return { n: out, h: ht + (small.length ? 26 : 4) };
  }
  function seg(P, i, g) { return { t: g + ' g ' + Bca.show(P, i), v: Gram.val(g), c: 's' + i }; }

  function amounts(P) {
    size();
    var scale = (W - LEFT - 4) / Math.max(Gram.val(P.g[0]), Gram.val(P.g[1])), kids = [];
    [0, 1].forEach(function (i) { kids = kids.concat(bar(Bca.show(P, i), [seg(P, i, P.g[i])], i * 40, 30, scale).n); });
    return h('div', { class: 'fig' }, [svg(72, 'Starting masses: ' + P.g[0] + ' g of ' + Bca.show(P, 0) + ' and ' + P.g[1] + ' g of ' + Bca.show(P, 1), kids)]);
  }
  /* a gas given or asked for in liters: its mass, so the bars can be read. "8.96 L of O₂ is 12.8 g. " */
  function liters(P) {
    var i = P.uo === 'L' ? P.want : P.o.inL;
    return i == null ? '' : (P.uo === 'L' ? P.gt : P.q[i]) + ' L of ' + Bca.show(P, i) + ' is ' + (P.uo === 'L' ? P.ga[i] : P.g[i]) + ' g. ';
  }
  function total(P) { return Gram.sf(P.v.B[0] * P.M[0] + P.v.B[1] * P.M[1], 3); }
  /* o.before: only the first bar */
  function mass(P, o) {
    size();
    o = o || {};
    var before = [0, 1].map(function (i) { return seg(P, i, P.g[i]); });
    var after = P.sp.map(function (f, i) { return i; }).filter(function (i) { return P.ga[i] !== '0'; }).sort(function (a, b) { return (b > 1) - (a > 1) || a - b; }).map(function (i) { return seg(P, i, P.ga[i]); });
    function sum(l) { return l.reduce(function (a, x) { return a + x.v; }, 0); }
    var A = bar('Before', before, 0, 28, (W - LEFT - 2) / sum(before)), kids = A.n, ht = A.h;
    if (!o.before) { var B = bar('After', after, A.h + 4, 28, (W - LEFT - 2) / sum(after)); kids = kids.concat(B.n); ht += 4 + B.h; }
    function words(l) { return l.map(function (x) { return x.t; }).join(', '); }
    return h('div', { class: 'fig mass' }, [svg(ht, 'Mass before: ' + words(before) + '. ' + (o.before ? '' : 'Mass after: ' + words(after) + '.'), kids),
      o.before ? null : h('p', { class: 'fig-cap', text: liters(P) + 'Mass check: about ' + total(P) + ' g before and after. Nothing is lost.' })]);
  }

  /* o: { pct: number to show or null for a question mark, act, th: texts, f: product } */
  function yields(o) {
    size();
    var brief = W < 440;
    var x = o.p, most = Math.max(100, x) * 1.0, full = (W - 4) * 100 / most, part = (W - 4) * x / most, over = x > 100;
    var kids = [
      s('path', { d: 'M2 24 L2 18 L' + (full + 2) + ' 18 L' + (full + 2) + ' 24', class: 'fig-l' }),
      s('text', { x: 2 + full / 2, y: 13, class: 'fig-t', 'text-anchor': 'middle' }, [brief ? 'theoretical: ' + o.th + ' g ' + o.f : 'theoretical yield: ' + o.th + ' g ' + o.f + ' could form']),
      s('rect', { x: 2, y: 26, width: full, height: 32, class: 'seg whole' }),
      s('rect', { x: 2, y: 26, width: part, height: 32, class: 'seg ' + (over ? 'over' : 'got') }),
      over ? s('path', { d: 'M' + (full + 2) + ' 22 L' + (full + 2) + ' 62', class: 'fig-l strong' }) : null,
      s('text', { x: 2 + part / 2, y: 47, class: 'fig-t on-got', 'text-anchor': 'middle' }, [(brief ? 'actual: ' : 'actual yield: ') + o.act + ' g']),
      s('text', { x: Math.max(20, Math.min(W - 30, 2 + part)), y: 76, class: 'fig-t fig-pct', 'text-anchor': part > W - 60 ? 'end' : 'middle' }, [o.pct == null ? '? %' : o.pct + '%'])
    ];
    return h('div', { class: 'fig yield' }, [svg(80, 'Theoretical yield ' + o.th + ' g, actual yield ' + o.act + ' g' + (o.pct == null ? '' : ', ' + o.pct + ' percent'), kids)]);
  }
  function yieldOf(P, known) { return yields({ p: 100 * Gram.val(P.act) / Gram.val(P.gt), pct: known ? P.pt : null, act: P.act, th: P.gt, f: Bca.show(P, P.T) }); }

  function molar(f) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    n.setAttribute('class', 'pbox-svg'); n.setAttribute('role', 'img'); n.setAttribute('aria-label', 'One particle of ' + Chem.pretty(f));
    Particles.fill(n, [{ f: f, n: 1 }], { w: 150, h: 74, max: 2 });
    return h('figure', { class: 'pbox molar' }, [n]);
  }

  /* L: a line in liters, below 1 mol. known: show the 22.4 (not while it is being recalled) */
  function gas(L, known) {
    var v = Gram.val(Gram.toMol(L) ? L.from : L.to), w = 200, x = 2, y = 22, ht = 74, part = (w - 4) * v / Gram.STP, F = Chem.pretty(L.f), t = (Gram.toMol(L) ? L.from : L.to) + ' L';
    return h('div', { class: 'fig gas' }, [svg(116, 'A box of 1 mol of gas at STP, ' + (known ? '22.4' : 'an unknown number of') + ' liters. ' + t + ' of ' + F + ' is ' + (known ? 'filled in: ' + Gram.sf(v / Gram.STP, 3) + ' of the box.' : 'part of it.'), [
      s('text', { x: w / 2, y: 14, class: 'fig-t', 'text-anchor': 'middle', 'font-size': 13 }, ['1 mol of any gas: ' + (known ? '22.4' : '?') + ' L']),
      s('rect', { x: x, y: y, width: w - 4, height: ht, class: 'seg whole' }),
      s('rect', { x: x, y: y, width: part, height: ht, class: 'seg s0' }),
      s('text', { x: x + part / 2, y: y + ht + 15, class: 'fig-t', 'text-anchor': part < 60 ? 'start' : 'middle', dx: part < 60 ? -part / 2 : 0 }, [t + ' ' + F])
    ], w)]);
  }

  return { gas: gas, amounts: amounts, mass: mass, yields: yields, yieldOf: yieldOf, molar: molar, total: total };
})();
