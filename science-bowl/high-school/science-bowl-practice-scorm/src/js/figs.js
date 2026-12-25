/* figs.js: the tools that draw the feedback pictures, and the list of them.
 *
 *   Figs.draw('phase', arg, 'what it shows')   -> the picture as svg text
 *   Figs.has('phase')
 *
 * The pictures themselves are in figs-biology.js, figs-chemistry.js and so on: each adds functions to Figs.F that return
 * [width, height, body]. Curves, bars and positions are computed from the numbers given beside them. Every colour is a CSS
 * variable, so one drawing serves light and dark. A picture is about 420 wide and at most about 200 tall, because it stands
 * under the question in a Chromebook window.
 */
var Figs = (function () {
  'use strict';

  var F = {};
  var V = { ink: 'var(--f-ink)', soft: 'var(--f-soft)', grid: 'var(--f-grid)', fill: 'var(--f-fill)', paper: 'var(--f-paper)', none: 'none' };
  for (var i = 1; i < 7; i++) { V['c' + i] = 'var(--c' + i + ')'; V['l' + i] = 'var(--l' + i + ')'; }
  function col(c) { return V[c] || c; }
  function r(x) { return Math.round(x * 100) / 100; }

  function el(name, o, body) {
    var s = '<' + name;
    for (var k in o) if (o[k] !== undefined && o[k] !== null && o[k] !== '') s += ' ' + k + '="' + (typeof o[k] === 'number' ? r(o[k]) : o[k]) + '"';
    return s + (body === undefined ? '/>' : '>' + body + '</' + name + '>');
  }

  /* line, path, circle, ellipse, box */
  function ln(x1, y1, x2, y2, c, w, dash) { return el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: col(c || 'ink'), 'stroke-width': w || 1.5, 'stroke-dasharray': dash, 'stroke-linecap': 'round' }); }
  function pa(d, c, w, fill, dash) { return el('path', { d: d, stroke: c === 'none' ? 'none' : col(c || 'ink'), 'stroke-width': w || 1.5, fill: col(fill || 'none'), 'stroke-dasharray': dash, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); }
  function ci(x, y, rad, fill, c, w, dash) { return el('circle', { cx: x, cy: y, r: rad, fill: col(fill || 'none'), stroke: c ? col(c) : undefined, 'stroke-width': c ? w || 1.5 : undefined, 'stroke-dasharray': dash }); }
  function ov(x, y, rx, ry, fill, c, w, turn, dash) { return el('ellipse', { cx: x, cy: y, rx: rx, ry: ry, fill: col(fill || 'none'), stroke: c ? col(c) : undefined, 'stroke-width': c ? w || 1.5 : undefined, transform: turn ? 'rotate(' + turn + ' ' + r(x) + ' ' + r(y) + ')' : undefined, 'stroke-dasharray': dash }); }
  function bx(x, y, w, h, fill, c, sw, rx, dash) { return el('rect', { x: x, y: y, width: w, height: h, fill: col(fill || 'none'), stroke: c ? col(c) : undefined, 'stroke-width': c ? sw || 1.5 : undefined, rx: rx, 'stroke-dasharray': dash }); }

  /* text. CO_2, x^2, 10^{-3}. o: a (start s, middle m, end e), z size, b bold, i italic, c colour, r turn, h halo, serif (an I that is not a line) */
  function tx(x, y, s, o) {
    o = o || {};
    var z = o.z || 12.5, out = '', back = 0;
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/([_^])(\{[^}]*\}|.)|([^_^]+)/g, function (m, k, b, plain) {
      if (plain) { out += back ? '<tspan dy="' + r(back) + '">' + plain + '</tspan>' : plain; back = 0; return ''; }
      if (b[0] === '{') b = b.slice(1, -1);
      var d = k === '_' ? z * 0.24 : -z * 0.38;
      out += '<tspan dy="' + r(back + d) + '" font-size="' + r(z * 0.74) + '">' + b + '</tspan>';
      back = -d;
      return '';
    });
    var at = { x: x, y: y, fill: col(o.c || 'ink'), 'font-size': z, 'text-anchor': { m: 'middle', e: 'end' }[o.a], 'font-weight': o.b ? 700 : undefined, 'font-style': o.i ? 'italic' : undefined, 'font-family': o.serif ? 'Georgia, Times New Roman, serif' : undefined,
      transform: o.r ? 'rotate(' + o.r + ' ' + r(x) + ' ' + r(y) + ')' : undefined };
    if (o.h) { at.stroke = col(o.h === true ? 'paper' : o.h); at['stroke-width'] = 3.5; at['paint-order'] = 'stroke'; at['stroke-linejoin'] = 'round'; }
    return el('text', at, out);
  }
  /* several lines of text */
  function tl(x, y, lines, o) { var gap = (o && o.gap) || ((o && o.z) || 12.5) * 1.18; return lines.map(function (s, k) { return tx(x, y + k * gap, s, o); }).join(''); }

  /* arrows */
  function head(x, y, ang, c, size) {
    var a = size || 7, p = function (d, t) { return r(x + d * Math.cos(ang + t)) + ' ' + r(y + d * Math.sin(ang + t)); };
    return el('path', { d: 'M' + p(0, 0) + 'L' + p(-a * 1.25, 0.38) + 'L' + p(-a * 1.25, -0.38) + 'Z', fill: col(c || 'ink') });
  }
  function ar(x1, y1, x2, y2, c, w, o) {
    o = o || {};
    var g = Math.atan2(y2 - y1, x2 - x1), a = o.z || 5 + (w || 1.5) * 1.4, k = a * 0.9;
    return ln(x1 + (o.both ? k * Math.cos(g) : 0), y1 + (o.both ? k * Math.sin(g) : 0), x2 - k * Math.cos(g), y2 - k * Math.sin(g), c, w, o.dash) + head(x2, y2, g, c, a) + (o.both ? head(x1, y1, g + Math.PI, c, a) : '');
  }
  /* a curved arrow through one bending point */
  function qa(x1, y1, bx1, by1, x2, y2, c, w, o) {
    o = o || {};
    var g = Math.atan2(y2 - by1, x2 - bx1), a = o.z || 5 + (w || 1.5) * 1.4, k = a * 0.9;
    return pa('M' + r(x1) + ' ' + r(y1) + 'Q' + r(bx1) + ' ' + r(by1) + ' ' + r(x2 - k * Math.cos(g)) + ' ' + r(y2 - k * Math.sin(g)), c, w, 'none', o.dash) + head(x2, y2, g, c, a);
  }
  /* part of a circle, from angle a to angle b in degrees, 0 to the right and counted against the clock */
  function arcd(x, y, rad, a, b) {
    var p = function (t) { t = t * Math.PI / 180; return r(x + rad * Math.cos(t)) + ' ' + r(y - rad * Math.sin(t)); };
    return 'M' + p(a) + 'A' + r(rad) + ' ' + r(rad) + ' 0 ' + (Math.abs(b - a) > 180 ? 1 : 0) + ' ' + (b > a ? 0 : 1) + ' ' + p(b);
  }
  function arc(x, y, rad, a, b, c, w, o) {
    o = o || {};
    var t = b * Math.PI / 180, s = b > a ? -1 : 1;
    return pa(arcd(x, y, rad, a, b), c, w, 'none', o.dash) + (o.head ? head(x + rad * Math.cos(t), y - rad * Math.sin(t), s * Math.PI / 2 - t, c, o.z || 7) : '');
  }

  /* points to a line or a smooth curve */
  function poly(pts) { return 'M' + pts.map(function (p) { return r(p[0]) + ' ' + r(p[1]); }).join('L'); }
  function smooth(pts, closed) {
    var n = pts.length, P = function (i) { return closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]; }, d = 'M' + r(pts[0][0]) + ' ' + r(pts[0][1]);
    for (var i = 0; i < (closed ? n : n - 1); i++) {
      var a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2);
      d += 'C' + r(b[0] + (c[0] - a[0]) / 6) + ' ' + r(b[1] + (c[1] - a[1]) / 6) + ' ' + r(c[0] - (e[0] - b[0]) / 6) + ' ' + r(c[1] - (e[1] - b[1]) / 6) + ' ' + r(c[0]) + ' ' + r(c[1]);
    }
    return d + (closed ? 'Z' : '');
  }
  function wave(x1, x2, y, amp, len, phase) {
    var p = [];
    for (var x = x1; x <= x2 + 0.01; x += Math.max(0.5, len / 24)) p.push([x, y - amp * Math.sin(2 * Math.PI * (x - x1) / len + (phase || 0))]);
    return poly(p);
  }

  /* a graph. o: at [left, top, width, height], x [from, to], y [from, to], xt and yt ticks ([value, label] or value), xl and yl titles, logx, logy, bare */
  function plot(o) {
    var L = o.at[0], T = o.at[1], W = o.at[2], H = o.at[3];
    var fx = o.logx ? Math.log : function (v) { return v; }, fy = o.logy ? Math.log : function (v) { return v; };
    var X = function (v) { return L + W * (fx(v) - fx(o.x[0])) / (fx(o.x[1]) - fx(o.x[0])); };
    var Y = function (v) { return T + H - H * (fy(v) - fy(o.y[0])) / (fy(o.y[1]) - fy(o.y[0])); };
    var s = '';
    (o.xt || []).forEach(function (t) { var v = t.length ? t[0] : t; if (o.grid !== false) s += ln(X(v), T, X(v), T + H, 'grid', 1); s += tx(X(v), T + H + 14, t.length ? t[1] : String(v).replace('-', '−'), { a: 'm', z: 11 }); });
    (o.yt || []).forEach(function (t) { var v = t.length ? t[0] : t; if (o.grid !== false) s += ln(L, Y(v), L + W, Y(v), 'grid', 1); s += tx(L - 5, Y(v) + 4, t.length ? t[1] : String(v).replace('-', '−'), { a: 'e', z: 11 }); });
    if (!o.bare) s += pa('M' + r(L) + ' ' + r(T) + 'V' + r(T + H) + 'H' + r(L + W), 'soft', 1.5);
    if (o.xl) s += tx(L + W / 2, T + H + (o.xt && o.xt.length ? 29 : 15), o.xl, { a: 'm', z: 12 });
    if (o.yl) s += tx(L - (o.yt && o.yt.length ? o.yw || 30 : 9), T + H / 2, o.yl, { a: 'm', z: 12, r: -90 });
    return { s: s, X: X, Y: Y,
      f: function (fn, a, b, c, w, dash, n) { var p = []; n = n || 90; for (var k = 0; k <= n; k++) { var v = o.logx ? Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * k / n) : a + (b - a) * k / n; p.push([X(v), Y(fn(v))]); } return pa(poly(p), c, w || 2.4, 'none', dash); },
      p: function (pts, c, w, dash) { return pa(poly(pts.map(function (q) { return [X(q[0]), Y(q[1])]; })), c, w || 2.4, 'none', dash); },
      dot: function (x, y, c, rad) { return ci(X(x), Y(y), rad || 4, c || 'c1'); } };
  }

  /* bars across: rows [label, value, what to print, colour], the longest fills the width */
  function bars(rows, o) {
    o = o || {};
    var left = o.left || 120, W = o.w || 420, gap = o.gap || 30, top = o.top || 8, hgt = o.h || 19, max = o.max || Math.max.apply(null, rows.map(function (q) { return q[1]; })), room = W - left - (o.right || 70), s = '';
    rows.forEach(function (q, k) {
      var y = top + k * gap, w = Math.max(1.5, room * q[1] / max);
      s += tx(left - 8, y + hgt / 2 + 4.5, q[0], { a: 'e' }) + bx(left, y, w, hgt, q[3] || 'c1', null, 0, 2) + tx(left + w + 6, y + hgt / 2 + 4.5, q[2], { b: q[4] });
    });
    return s;
  }

  /* an energy level */
  function level(x1, x2, y, c, w) { return ln(x1, y, x2, y, c || 'ink', w || 2.4); }

  /* a lattice or a list of things drawn at points */
  function many(n, f) { var s = ''; for (var k = 0; k < n; k++) s += f(k); return s; }

  /* skeleton structures: atoms { name: [x, y, label] }, bonds 'a-b', 'a=b', 'a#b'. A label hides the end of its bonds */
  function mol(atoms, bonds, o) {
    o = o || {};
    var k = o.k || 1, dx = o.x || 0, dy = o.y || 0, z = o.z || 13, s = '', P = {};
    Object.keys(atoms).forEach(function (n) { P[n] = [dx + atoms[n][0] * k, dy + atoms[n][1] * k, atoms[n][2] || '', atoms[n][3], atoms[n][4]]; });
    bonds.split(' ').forEach(function (b) {
      var m = /^(\w+)([-=#])(\w+)(?::(\w+))?$/.exec(b), a = P[m[1]], c = P[m[3]], L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uy = (c[1] - a[1]) / L, colr = m[4] || 'ink';
      var s1 = a[2] ? 8.5 : 0, s2 = c[2] ? 8.5 : 0, g = 2.6;
      var draw = function (off, cut) { s += ln(a[0] + ux * (s1 + cut) - uy * off, a[1] + uy * (s1 + cut) + ux * off, c[0] - ux * (s2 + cut) - uy * off, c[1] - uy * (s2 + cut) + ux * off, colr, 1.8); };
      if (m[2] === '-') draw(0, 0);
      else if (m[2] === '=') { if (o.ring && o.ring.indexOf(b) >= 0) { draw(0, 0); draw(o.side || 4, 3); } else { draw(g, 0); draw(-g, 0); } }
      else { draw(0, 0); draw(3.8, 0); draw(-3.8, 0); }
    });
    Object.keys(P).forEach(function (n) { var p = P[n]; if (p[2]) s += tx(p[0], p[1] + z * 0.35, p[2], { a: 'm', z: z, b: 1, c: p[3] || 'ink', serif: p[4] }); });
    return s;
  }
  /* a benzene ring of radius a, one corner up */
  function ring(x, y, a, c, flat) {
    var p = [], s = '', t;
    for (var k = 0; k < 6; k++) { t = (k * 60 + (flat ? 0 : 30)) * Math.PI / 180; p.push([x + a * Math.cos(t), y + a * Math.sin(t)]); }
    s += pa(poly(p) + 'Z', c || 'ink', 1.8);
    for (k = 0; k < 6; k += 2) { var A = p[k], B = p[k + 1], q = function (P) { return [x + (P[0] - x) * 0.76, y + (P[1] - y) * 0.76]; }; A = q(A); B = q(B); s += ln(A[0] + (B[0] - A[0]) * 0.1, A[1] + (B[1] - A[1]) * 0.1, B[0] - (B[0] - A[0]) * 0.1, B[1] - (B[1] - A[1]) * 0.1, c || 'ink', 1.8); }
    return s;
  }

  /* a nucleus of p protons (+) and n neutrons, packed, each of radius a */
  var PACK = { 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 3: [[0, -1.05], [-1, 0.75], [1, 0.75]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 8: [[-1, -2], [1, -2], [-2, 0], [0, 0], [2, 0], [-1, 2], [1, 2], [3, 2]],
    12: [[-2, -3], [0, -3], [2, -3], [-3, -1], [-1, -1], [1, -1], [3, -1], [-2, 1], [0, 1], [2, 1], [-1, 3], [1, 3]] };
  function nucleus(x, y, p, n, a) {
    var at = PACK[p + n], hot = at.map(function (q, k) { return (k * 7 + Math.floor(k / (p + n === 4 ? 2 : 4))) % 2 === 0; }), left = p - hot.filter(Boolean).length, s = '';
    for (var i = 0; i < hot.length && left; i++) { if (left > 0 && !hot[i]) { hot[i] = true; left--; } else if (left < 0 && hot[i]) { hot[i] = false; left++; } }
    at.forEach(function (q, k) { var cx = x + q[0] * a * 0.92, cy = y + q[1] * a * 0.86; s += ci(cx, cy, a, hot[k] ? 'l2' : 'l1', hot[k] ? 'c2' : 'c1', 1.5) + (hot[k] ? tx(cx, cy + a * 0.42, '+', { a: 'm', b: 1, z: a * 1.25, c: 'c2' }) : ''); });
    return s;
  }

  function draw(name, arg, label) {
    var d = F[name](arg);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + d[0] + ' ' + d[1] + '" role="img" aria-label="' + String(label || name).replace(/<[^>]+>/g, '').replace(/"/g, '&quot;') + '" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif">' + d[2] + '</svg>';
  }

  return { F: F, has: function (n) { return !!F[n]; }, draw: draw,
    k: { col: col, el: el, ln: ln, pa: pa, ci: ci, ov: ov, bx: bx, tx: tx, tl: tl, ar: ar, qa: qa, arc: arc, arcd: arcd, head: head, poly: poly, smooth: smooth, wave: wave, plot: plot, bars: bars, level: level, many: many, mol: mol, ring: ring, nucleus: nucleus, r: r } };
})();
if (typeof module !== 'undefined') module.exports = Figs;
