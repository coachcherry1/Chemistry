/* draw.js: the pictures, drawn from each ion's formula.
 *
 * Atoms are lettered circles in the balancing packages' colours. A soft
 * outline round the whole group with the charge at its corner says "one piece,
 * one charge". Flat drawings: they show which atoms touch, not real angles.
 *
 *   Draw.ion(i, { scale, charge, ghost })   ghost: the -ate it comes from, with the missing O dashed
 *   Draw.mini('NH3' | 'O')                  what an ion gets mixed up with
 *   Draw.water()                            sodium sulfate, solid and in water
 */
var Draw = (function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var EL = { H: [11, '#ffffff', '#16202a'], C: [15, '#4a4f57', '#ffffff'], N: [15, '#3565c9', '#ffffff'], O: [15, '#d93030', '#ffffff'], S: [19, '#f2d03b', '#16202a'], P: [19, '#f08c2e', '#16202a'],
    Cl: [19, '#46c463', '#16202a'], Br: [21, '#9c4128', '#ffffff'], Mn: [22, '#8d6cc0', '#ffffff'], Cr: [22, '#5d7fa8', '#ffffff'], Na: [23, '#b9a4ea', '#16202a'] };
  var ANGLES = { 1: [0], 2: [215, 325], 3: [90, 210, 330], 4: [45, 135, 225, 315] };

  function s(tag, attrs, kids) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] == null) return; if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function touch(a, b) { return 0.84 * (EL[a][0] + EL[b][0]); }
  function at(el, x, y, el2, ang) { var d = touch(el, el2), r = ang * Math.PI / 180; return { el: el2, x: x + d * Math.cos(r), y: y - d * Math.sin(r) }; }

  /* places of the atoms of one formula: [{ el, x, y }] */
  function atoms(f) {
    var m = /^([A-Z][a-z]?)([A-Z])?(\d?)$/.exec(f), c, out;
    if (f === 'Cr2O7') {
      var d = touch('Cr', 'O'), dx = d * 0.94, dy = d * 0.34;
      out = [{ el: 'Cr', x: -dx, y: 0 }, { el: 'Cr', x: dx, y: 0 }, { el: 'O', x: 0, y: -dy }];
      [105, 180, 255].forEach(function (a) { out.push(at('Cr', -dx, 0, 'O', a)); out.push(at('Cr', dx, 0, 'O', 180 - a)); });
      return out;
    }
    if (f === 'C2H3O2') {
      var h = touch('C', 'C') / 2;
      out = [{ el: 'C', x: -h, y: 0 }, { el: 'C', x: h, y: 0 }];
      [95, 180, 265].forEach(function (a) { out.push(at('C', -h, 0, 'H', a)); });
      [55, 305].forEach(function (a) { out.push(at('C', h, 0, 'O', a)); });
      return out;
    }
    if (!m) throw new Error('no drawing for ' + f);
    if (!m[2]) {                                            /* O2, O, Na */
      out = [{ el: m[1], x: 0, y: 0 }];
      if (m[3]) out.push(at(m[1], 0, 0, m[1], 0));
      return out;
    }
    c = m[1]; out = [{ el: c, x: 0, y: 0 }];
    ANGLES[m[3] || 1].forEach(function (a) { out.push(at(c, 0, 0, m[2], a)); });
    return out;
  }

  function atom(a, g, cls) {
    var e = EL[a.el];
    g.appendChild(s('circle', { cx: a.x.toFixed(1), cy: a.y.toFixed(1), r: e[0], fill: e[1], class: 'atom' + (cls || '') }));
    g.appendChild(s('text', { x: a.x.toFixed(1), y: (a.y + e[0] * 0.36).toFixed(1), 'font-size': (e[0] * (a.el.length > 1 ? 0.92 : 1.1)).toFixed(1), fill: e[2], class: 'atom-t', text: a.el }));
  }
  /* one group at (x, y): outline, atoms, charge, and an O that has left (gone) */
  function group(f, q, x, y, list, gone) {
    list = list || atoms(f);
    var g = s('g', { transform: 'translate(' + x + ' ' + y + ')', 'data-f': f }), halo = s('g', { class: 'halo' });
    list.forEach(function (a) { halo.appendChild(s('circle', { cx: a.x.toFixed(1), cy: a.y.toFixed(1), r: EL[a.el][0] + 5 })); });
    if (list.length > 1) g.appendChild(halo);
    list.slice().sort(function (a, b) { return EL[b.el][0] - EL[a.el][0]; }).forEach(function (a) { atom(a, g); });
    if (gone) g.appendChild(s('circle', { cx: gone.x.toFixed(1), cy: gone.y.toFixed(1), r: EL.O[0], class: 'ghost-o' }));
    if (q) g.appendChild(s('text', { x: (corner(gone ? list.concat([gone]) : list) + 3).toFixed(1), y: (box(gone ? list.concat([gone]) : list)[1] + 12).toFixed(1), class: 'pic-q', text: Math.abs(q) > 1 ? Ions.charge(q) : q > 0 ? '+' : '−' }));
    return g;
  }
  function box(list) {
    var b = [1e9, 1e9, -1e9, -1e9];
    list.forEach(function (a) { var r = EL[a.el][0] + 5; b[0] = Math.min(b[0], a.x - r); b[1] = Math.min(b[1], a.y - r); b[2] = Math.max(b[2], a.x + r); b[3] = Math.max(b[3], a.y + r); });
    return b;
  }
  /* how far right the group reaches beside its top: the charge goes just past it */
  function corner(list) {
    var y = box(list)[1] + 7, x = -1e9;
    list.forEach(function (a) { var r = EL[a.el][0] + 5, dy = Math.max(0, Math.abs(a.y - y) - 8); if (dy < r) x = Math.max(x, a.x + Math.sqrt(r * r - dy * dy)); });
    return x;
  }
  function says(f, q) {
    var c = Ions.count(f), many = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
    return Object.keys(c).map(function (e) { return many[c[e]] + ' ' + Ions.ELEMENT[e]; }).join(' and ') + (q ? ', charge ' + Math.abs(q) + (q > 0 ? ' plus' : ' minus') : ', no charge');
  }
  function picture(f, q, o) {
    o = o || {};
    var list = atoms(f), gone = null;
    if (o.ghost) {                                          /* drawn in the place of the -ate, so the O that left can be seen */
      var from = atoms(o.ghost);
      gone = from[1];
      list = from.slice(0, 1).concat(from.slice(2));
    }
    var all = gone ? list.concat([gone]) : list, b = box(all), sc = o.scale || 1;
    /* as much room on the left as the charge needs on the right, so the group sits in the middle */
    var out = q ? Math.max(0, corner(all) + (Math.abs(q) > 1 ? 26 : 16) - b[2]) : 0;
    var x0 = b[0] - 2 - out, y0 = b[1] - 3, w = b[2] - b[0] + 4 + 2 * out, h = b[3] - b[1] + 5;
    var svg = s('svg', { viewBox: [x0, y0, w, h].map(function (v) { return v.toFixed(1); }).join(' '), width: Math.round(w * sc), height: Math.round(h * sc), class: 'ion-pic', role: 'img', 'aria-label': says(f, q) });
    svg.appendChild(group(f, q, 0, 0, list, gone));
    return svg;
  }

  function ion(i, o) { var x = Ions.LIST[i]; return picture(x.f, x.q, o); }
  function mini(kind) { return kind === 'NH3' ? picture('NH3', 0, { scale: 0.72 }) : picture('O', -2, { scale: 0.72 }); }

  /* sodium sulfate before and after it goes into water */
  function water(show) {
    var W = 330, H = 200, svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'water', role: 'img', 'aria-label': show ? 'In water: four sodium ions and two sulfate ions, each sulfate in one piece' : 'Solid sodium sulfate' });
    svg.appendChild(s('rect', { x: 1.5, y: 1.5, width: W - 3, height: H - 3, rx: 9, class: show ? 'wet' : 'dry' }));
    var na = show ? [[42, 44], [284, 40], [152, 164], [52, 146]] : [[70, 54], [262, 54], [70, 150], [262, 150]], so = show ? [[138, 62], [236, 126]] : [[165, 52], [165, 150]];
    na.forEach(function (p) { svg.appendChild(group('Na', 1, p[0], p[1])); });
    so.forEach(function (p) { svg.appendChild(group('SO4', -2, p[0], p[1])); });
    return svg;
  }

  return { ion: ion, mini: mini, water: water, atoms: atoms, EL: EL, touch: touch, says: says };
})();
