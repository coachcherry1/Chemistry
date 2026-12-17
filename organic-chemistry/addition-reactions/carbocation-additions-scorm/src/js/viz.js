/* viz.js: the pictures that move, besides the mechanisms (play.js).
 *
 *   race(o)        two energy hills from one alkene: molecules race over
 *                  them and nearly all take the lower hill, to the more
 *                  stable carbocation
 *   eqBox(o)       a box of alkene, water and alcohol molecules with a water
 *                  slider: lots of water (dilute acid) makes the alcohol,
 *                  little water (concentrated acid) the alkene
 *   eqMini(spec)   the same box, still, at one amount of water
 *   cycle()        the catalyst's H⁺ going in and coming back out
 *   faces(an)      the flat carbocation in 3D, attacked from the top face or
 *                  the bottom face, and the product each face gives
 *
 * Every count, label and product comes from the model (add.js); with
 * reduced motion each shows its end state instead of moving.
 */

var Viz = (function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var G = GEOM;
  function svg(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] != null) n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function h(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function smooth(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  var reduce = (typeof Viewer3D !== 'undefined') && Viewer3D.reduceMotion;

  /* ------------------------------------------------------------ race */

  /* o: { low: '3° carbocation', high: '1° carbocation', n: 20, share: 0.9 } */
  function race(o) {
    o = o || {};
    var W = 380, H = 230, x0 = 40, x1 = W - 14, y0 = 18, y1 = H - 34;
    var root = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'race', role: 'img',
      'aria-label': 'Energy diagram with two paths from the alkene: a high hill to the ' + o.high + ' and a lower hill to the ' + o.low + '. Most molecules cross the lower hill.' });
    svg('line', { x1: x0, y1: y1, x2: x1, y2: y1, class: 'en-axis' }, root);
    svg('line', { x1: x0, y1: y1, x2: x0, y2: y0, class: 'en-axis' }, root);
    svg('text', { x: 14, y: (y0 + y1) / 2, class: 'en-axis-text', transform: 'rotate(-90 14 ' + (y0 + y1) / 2 + ')', 'text-anchor': 'middle' }, root, 'Energy');
    svg('text', { x: (x0 + x1) / 2, y: H - 10, class: 'en-axis-text', 'text-anchor': 'middle' }, root, 'Reaction coordinate (step 1)');
    function X(f) { return x0 + 14 + f * (x1 - x0 - 120); }
    function Y(e) { return y1 - 12 - e * (y1 - y0 - 34); }
    var start = 0.18;
    var paths = [{ ts: 0.62, end: 0.38, cls: 'low', label: o.low + ' (more stable)' }, { ts: 1, end: 0.78, cls: 'high', label: o.high }];
    function E(p, f) {
      if (f < 0.5) return start + (p.ts - start) * (1 - Math.cos(Math.PI * f / 0.5)) / 2;
      return p.ts + (p.end - p.ts) * (1 - Math.cos(Math.PI * (f - 0.5) / 0.5)) / 2;
    }
    paths.forEach(function (p) {
      var d = '';
      for (var k = 0; k <= 60; k++) { var f = k / 60; d += (k ? ' L' : 'M') + X(f).toFixed(1) + ' ' + Y(E(p, f)).toFixed(1); }
      svg('path', { d: d, class: 'race-path ' + p.cls }, root);
      svg('text', { x: X(1) + 6, y: Y(p.end) + 4, class: 'race-label ' + p.cls }, root, p.label);
    });
    svg('text', { x: X(0) - 4, y: Y(start) + 18, class: 'race-label', 'text-anchor': 'start' }, root, 'alkene + H⁺');
    var hill = svg('text', { x: X(0.5), y: Y(0.62) - 8, class: 'race-note low', 'text-anchor': 'middle' }, root, 'lower hill');
    void hill;
    var n = o.n || 20, share = o.share == null ? 0.9 : o.share;
    var dots = [];
    for (var i = 0; i < n; i++) dots.push({ p: (i % Math.round(1 / (1 - share))) === Math.round(1 / (1 - share)) - 1 ? 1 : 0, delay: i * 0.08 });
    var g = svg('g', { class: 'race-dots' }, root);
    var count = svg('text', { x: X(1) + 6, y: Y(0.38) + 20, class: 'race-count low' }, root, '');
    var count2 = svg('text', { x: X(1) + 6, y: Y(0.78) + 20, class: 'race-count high' }, root, '');
    var anim = null;
    function draw(t) {
      g.innerHTML = '';
      var done = [0, 0];
      dots.forEach(function (d, k) {
        var f = smooth((t - d.delay) / 1.2);
        if (t - d.delay < 0) f = 0;
        var p = paths[d.p];
        var x, y;
        if (f >= 1) {
          done[d.p]++;
          x = X(1) - 10 - (done[d.p] - 1) % 6 * 9; y = Y(p.end) - 10 - Math.floor((done[d.p] - 1) / 6) * 9;
        } else { x = X(f); y = Y(E(p, f)) - 6; }
        svg('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 3.6, class: 'race-dot ' + p.cls }, g);
        void k;
      });
      count.textContent = done[0] ? done[0] + ' molecules' : '';
      count2.textContent = done[1] ? done[1] + ' molecule' + (done[1] > 1 ? 's' : '') : '';
      return done[0] + done[1] === n;
    }
    function play(onDone) {
      stop();
      if (reduce) { draw(99); if (onDone) onDone(); return; }
      var t0 = null;
      function step(ts) {
        if (t0 == null) t0 = ts;
        var finished = draw((ts - t0) / 1000);
        if (!finished) anim = requestAnimationFrame(step); else { anim = null; if (onDone) onDone(); }
      }
      anim = requestAnimationFrame(step);
    }
    function stop() { if (anim) cancelAnimationFrame(anim); anim = null; }
    draw(0);
    return { node: root, play: play, stop: stop, end: function () { draw(99); } };
  }

  /* ---------------------------------------------------- equilibrium box */

  /* An icon of a molecule: its bond-line drawing, small, as an SVG group. */
  function icon(m, opts) {
    var s = Draw.mol(m, Object.assign({ scale: 15, pad: 2, label: '' }, opts || {}));
    var g = svg('g', { class: 'eq-icon' });
    var vb = s.getAttribute('viewBox').split(' ').map(Number);
    while (s.firstChild) g.appendChild(s.firstChild);
    return { g: g, w: vb[2], h: vb[3], x0: vb[0], y0: vb[1] };
  }

  /* o: { left: alkene, right: alcohol, value (0 to 1), still } */
  function eqBox(o) {
    o = o || {};
    var W = o.w || 420, H = o.h || 200;
    var root = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'eqbox', role: 'img' });
    svg('rect', { x: 2, y: 2, width: W - 4, height: H - 4, rx: 10, class: 'eq-frame' }, root);
    var A = icon(o.left), B = icon(o.right), Wt = waterIcon();
    var layer = svg('g', null, root);
    /* a grid of cells, shuffled, each item jiggling a little in its own cell */
    var rand = rngLocal(7), cols = 8, rows = 5, cells = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) cells.push({ x: (c + 0.5) / cols, y: (r + 0.5) / rows, ph: rand() * 6.28 });
    for (var i = cells.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = cells[i]; cells[i] = cells[j]; cells[j] = t; }
    var v = o.value == null ? 0.5 : o.value, anim = null, t0 = null;
    function counts(val) {
      var c = 0.12 * Math.pow(70, val);
      var alc = Math.round(10 * c / (1 + c));
      return { alcohol: alc, alkene: 10 - alc, water: 3 + Math.round(val * (o.maxWater || 24)) };
    }
    function draw(t) {
      layer.innerHTML = '';
      var k = counts(v);
      var list = [];
      for (var i = 0; i < k.alkene; i++) list.push(A);
      for (i = 0; i < k.alcohol; i++) list.push(B);
      var mols = list.length;
      for (i = 0; i < k.water && list.length < cells.length; i++) list.push(Wt);
      list.forEach(function (ic, n) {
        var s = cells[n];
        var wob = t ? Math.sin(t * 1.3 + s.ph) : 0, wob2 = t ? Math.cos(t * 1.1 + s.ph) : 0;
        var x = (s.x + 0.012 * wob) * W, y = (s.y + 0.02 * wob2) * H;
        var cw = W / cols * 0.9, ch = H / rows * 0.9;
        var sc = Math.min(1, cw / ic.w, ch / ic.h) * (n < mols ? 1 : 0.75);
        var g = ic.g.cloneNode(true);
        g.setAttribute('transform', 'translate(' + (x - (ic.x0 + ic.w / 2) * sc).toFixed(1) + ',' + (y - (ic.y0 + ic.h / 2) * sc).toFixed(1) + ') scale(' + sc.toFixed(3) + ')');
        g.setAttribute('class', n < mols ? (ic === A ? 'eq-icon alkene' : 'eq-icon alcohol') : 'eq-icon water');
        layer.appendChild(g);
      });
      root.setAttribute('aria-label', 'A flask with ' + k.alkene + ' alkene molecules, ' + k.alcohol + ' alcohol molecules and ' + k.water + ' water molecules.');
      return k;
    }
    function set(val) { v = val; var k = draw(0); if (o.onChange) o.onChange(k); return k; }
    function go() {
      if (o.still || reduce) return;
      function step(ts) { if (t0 == null) t0 = ts; draw((ts - t0) / 1000); anim = requestAnimationFrame(step); }
      anim = requestAnimationFrame(step);
    }
    draw(0);
    go();
    return { node: root, set: set, counts: function () { return counts(v); }, destroy: function () { if (anim) cancelAnimationFrame(anim); } };
  }
  /* water written as chemists write it, H₂O, small and blue */
  function waterIcon() {
    var g = svg('g', { class: 'eq-icon water' });
    svg('text', { x: 0, y: 5, 'text-anchor': 'middle', class: 'eq-water' }, g, 'H₂O');
    return { g: g, w: 30, h: 14, x0: -15, y0: -7 };
  }
  function rngLocal(seed) { var a = seed; return function () { a = (a * 16807) % 2147483647; return a / 2147483647; }; }

  function eqMini(spec) {
    var b = eqBox({ left: alk('mb2'), right: Mol.parse('CCC(C)(C)O'), value: spec.water, still: true, w: 260, h: 150, maxWater: 12 });
    return b.node;
  }

  /* --------------------------------------------------- catalyst cycle */

  function cycle() {
    var W = 320, H = 190;
    var s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'cycle', role: 'img',
      'aria-label': 'H₃O⁺ gives its H⁺ to the alkene in step 1, making the carbocation; water attacks it in step 2, making the oxonium ion; in step 3 water takes the H⁺ back, making H₃O⁺ again.' });
    var defs = svg('defs', null, s);
    var mk = svg('marker', { id: 'cycHead', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    svg('path', { d: 'M0 0 L10 5 L0 10 z', class: 'cyc-head' }, mk);
    var N = [[160, 28, 'H₃O⁺', true], [262, 150, 'carbocation'], [58, 150, 'oxonium ion']];
    var E = [[0, 1, 'step 1: H⁺ onto the alkene', 238, 76, 'start'], [1, 2, 'step 2: water attacks', 160, 176, 'middle'], [2, 0, 'step 3: H⁺ taken back', 82, 76, 'end']];
    E.forEach(function (e) {
      var a = N[e[0]], b = N[e[1]];
      var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
      svg('line', { x1: (a[0] + ux * 46).toFixed(1), y1: (a[1] + uy * 22).toFixed(1), x2: (b[0] - ux * 46).toFixed(1), y2: (b[1] - uy * 22).toFixed(1),
        class: 'cyc-arrow' + (e[0] !== 1 ? ' hot' : ''), 'marker-end': 'url(#cycHead)' }, s);
      svg('text', { x: e[3], y: e[4], 'text-anchor': e[5], class: 'cyc-sub' }, s, e[2]);
    });
    N.forEach(function (p) {
      svg('rect', { x: p[0] - 46, y: p[1] - 14, width: 92, height: 27, rx: 13, class: 'cyc-node' + (p[3] ? ' hot' : '') }, s);
      svg('text', { x: p[0], y: p[1] + 5, 'text-anchor': 'middle', class: 'cyc-text' }, s, p[2]);
    });
    svg('text', { x: 160, y: 112, 'text-anchor': 'middle', class: 'cyc-h' }, s, 'H⁺ in, H⁺ out');
    return s;
  }

  /* ------------------------------------------------- either face, 3D */

  /* The flat carbocation of analysis `an`, attacked from face +1 (top) or
     -1 (bottom). Returns { frame(p, face), product(face) }. */
  function faces(an) {
    var fin = an.final, at = an.at;
    var md = Build3D.build(fin, { root: at });
    var root = md.of[at];
    var water = an.reagent.acid === 'H3O';
    var X = water ? 'O' : an.reagent.X;
    var L = bondLength('C', X, 1);
    var groups = [];
    md.bonds.forEach(function (b) {
      var j = b.a === root ? b.b : b.b === root ? b.a : -1;
      if (j < 0) return;
      groups.push({ head: j, atoms: Build3D.sideOf(md, j, root), d0: G.unit(md.atoms[j].p) });
    });
    function turnOnto(u, v) {
      var ax = G.cross(u, v), s = G.len(ax), c = G.dot(u, v);
      if (s < 1e-9) return G.ident();
      return G.rot(G.mul(ax, 1 / s), Math.atan2(s, c) * 180 / Math.PI);
    }
    function frame(p, face) {
      var atoms = md.atoms.map(function (a) { return { el: a.el, p: a.p.slice() }; });
      var bend = -face / 3 * smooth((p - 0.45) / 0.4);
      groups.forEach(function (g) {
        var d = G.unit(G.add(G.mul(g.d0, Math.sqrt(1 - bend * bend)), [0, 0, bend]));
        var R = turnOnto(g.d0, d);
        g.atoms.forEach(function (i) { atoms[i].p = G.mvec(R, md.atoms[i].p); });
      });
      var bonds = md.bonds.map(function (b) { return { a: b.a, b: b.b, order: b.order }; });
      var dist = lerp(3.7, L, smooth((p - 0.05) / 0.7));
      var nu = atoms.length;
      atoms.push({ el: X, p: [0, 0, face * dist], glow: p > 0.8 ? 'good' : null });
      if (water) {
        var hAway = smooth((p - 0.8) / 0.18);
        atoms.push({ el: 'H', p: [0.75, 0.3, face * (dist + 0.55)] });
        atoms.push({ el: 'H', p: [-0.75 - hAway * 2.4, 0.3 + hAway * 0.8, face * (dist + 0.55 + hAway * 1.4)], alpha: 1 - hAway });
        bonds.push({ a: nu, b: nu + 1, order: 1 });
        if (hAway < 0.6) bonds.push({ a: nu, b: nu + 2, order: 1, partial: hAway > 0.05 });
      }
      if (p > 0.55) bonds.push({ a: root, b: nu, order: 1, partial: p < 0.8 });
      var lobes = [];
      var la = 1 - smooth((p - 0.4) / 0.35);
      /* drawn far larger than to scale, on purpose (the teacher): students must see it */
      if (la > 0.02) lobes.push({ p: [0, 0, 0], dir: [0, 0, 1], len: 2.3, alpha: 0.55 * la, w: 0.85 });
      var tags = [];
      if (p < 0.55) tags.push({ p: [0.95, 0.95, 0.4], text: '+' });
      if (p < 0.3) tags.push({ p: [1.5, 0, face * 1.9], text: 'empty p orbital', cls: 'accent' });
      return { atoms: atoms, bonds: bonds, lobes: lobes, tags: tags };
    }
    /* the product of each face, its configuration read off the model */
    function product(face) {
      var prod = React.capture(fin, at, an.reagent.nuc, 0);
      var nuIdx = fin.atoms.length + (water ? 0 : 0);
      if (!Mol.isCentre(prod, at)) return prod;
      var f = frame(1, face);
      var pos = {};
      md.bonds.forEach(function (b) {
        var j = b.a === root ? b.b : b.b === root ? b.a : -1;
        if (j < 0) return;
        var a = md.atoms[j];
        pos[a.h ? -1 : a.g] = f.atoms[j].p;
      });
      pos[nuIdx] = f.atoms[md.atoms.length].p;
      var nb = prod.nb(at).map(function (x) { return x.j; });
      if (prod.atoms[at].h === 1) nb.push(-1);
      var v = nb.map(function (j) { return pos[j]; });
      var det = G.det3(G.sub(v[1], v[0]), G.sub(v[2], v[0]), G.sub(v[3], v[0]));
      prod.atoms[at].parity = { nb: nb, sign: det > 0 ? 1 : -1 };
      return prod;
    }
    return { frame: frame, product: product, centre: Mol.isCentre(React.capture(fin, at, an.reagent.nuc, 0), at) };
  }

  return { race: race, eqBox: eqBox, eqMini: eqMini, cycle: cycle, faces: faces, icon: icon };
})();
