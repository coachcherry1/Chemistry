/* graph.js: the decay graph, drawn from the model (no equation is ever
 * shown). Mass (or percent) left against time, on a grid a student can read:
 * the minor step is a round number (1, 2, 2.5 or 5 times a power of ten) and
 * the half-life is read to within half a minor step.
 *
 *   Graph.axis(max, target)     a nice axis: { max, minor, major }
 *   Graph.forDecay(m0, h, pct)  the axes for a decay of m0 with half-life h: { x, y }
 *   Graph.draw(opts)            an SVG: { x, y, xlabel, ylabel, curve: { m0, h } , points: [[t, m]],
 *                               guides: [{ level, t }], brackets: n, title, labels: true }
 *   Graph.tol(h, m0)            how close a reading must be: half a minor step of the time axis
 */
var Graph = (function () {
  'use strict';
  var s = Nucleus.svgEl;

  function niceDown(v, mans) {
    var e = Math.pow(10, Math.floor(Math.log10(v)));
    var best = mans[0] * e;
    mans.forEach(function (m) { if (m * e <= v + 1e-12) best = m * e; });
    return best;
  }
  function axis(max, per, mans) {
    var minor = niceDown(max / per, mans);
    var m = +(minor / Math.pow(10, Math.floor(Math.log10(minor)))).toFixed(3);
    var major = minor * (m === 2.5 ? 4 : m === 5 ? 2 : 5);
    var top = Math.ceil(max / minor - 1e-9) * minor;
    return { max: +top.toPrecision(12), minor: minor, major: major };
  }
  function forDecay(m0, h, pct) {
    var x = axis(5.5 * h.v, 20, [1, 2, 2.5, 5]);
    var y = pct ? { max: 100, minor: 5, major: 10 } : axis(m0 * 1.04, 20, [1, 2, 5]);
    return { x: x, y: y };
  }
  function tol(h) { return forDecay(100, h, true).x.minor / 2; }
  function fmt(v) { return String(+v.toFixed(6)); }

  function draw(opts) {
    var W = opts.width || 430, H = opts.height || 300, L = 56, R = 14, T = opts.title ? 26 : 12, B = 44;
    var x = opts.x, y = opts.y;
    var X = function (t) { return L + t / x.max * (W - L - R); };
    var Y = function (m) { return H - B - m / y.max * (H - T - B); };
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'graph-svg', role: 'img', 'aria-label': opts.aria || (opts.title || 'Decay graph') });
    if (opts.title) svg.appendChild(s('text', { x: (L + W - R) / 2, y: 17, 'text-anchor': 'middle', class: 'g-title' }, [opts.title]));
    /* the grid: minor lines faint, major lines with their numbers */
    var k, v;
    for (k = 0; (v = k * x.minor) <= x.max + 1e-9; k++) {
      var maj = Math.abs(v / x.major - Math.round(v / x.major)) < 1e-6;
      svg.appendChild(s('line', { x1: X(v), y1: Y(0), x2: X(v), y2: Y(y.max), class: maj ? 'g-major' : 'g-minor' }));
      if (maj) svg.appendChild(s('text', { x: X(v), y: Y(0) + 15, 'text-anchor': 'middle', class: 'g-tick' }, [fmt(v)]));
    }
    for (k = 0; (v = k * y.minor) <= y.max + 1e-9; k++) {
      var majy = Math.abs(v / y.major - Math.round(v / y.major)) < 1e-6;
      svg.appendChild(s('line', { x1: X(0), y1: Y(v), x2: X(x.max), y2: Y(v), class: majy ? 'g-major' : 'g-minor' }));
      if (majy) svg.appendChild(s('text', { x: X(0) - 5, y: Y(v) + 4, 'text-anchor': 'end', class: 'g-tick' }, [fmt(v) + (opts.pct ? '%' : '')]));
    }
    svg.appendChild(s('line', { x1: X(0), y1: Y(0), x2: X(x.max), y2: Y(0), class: 'g-axis' }));
    svg.appendChild(s('line', { x1: X(0), y1: Y(0), x2: X(0), y2: Y(y.max), class: 'g-axis' }));
    svg.appendChild(s('text', { x: (L + W - R) / 2, y: H - 6, 'text-anchor': 'middle', class: 'g-label' }, [opts.xlabel || 'time']));
    svg.appendChild(s('text', { x: 13, y: (T + H - B) / 2, 'text-anchor': 'middle', class: 'g-label', transform: 'rotate(-90 13 ' + ((T + H - B) / 2) + ')' }, [opts.ylabel || 'mass left (g)']));
    /* brackets under the axis: each half-life the same length */
    if (opts.brackets && opts.curve) {
      for (var b = 0; b < opts.brackets; b++) {
        var a1 = X(b * opts.curve.h.v), a2 = X((b + 1) * opts.curve.h.v), by = Y(0) + 24;
        if (a2 > X(x.max) + 1) break;
        svg.appendChild(s('path', { d: 'M' + (a1 + 2) + ' ' + (by - 5) + 'V' + by + 'H' + (a2 - 2) + 'V' + (by - 5), class: 'g-bracket' }));
      }
    }
    /* another isotope's curve for comparison, grey and dashed, named at its end */
    if (opts.ghost) {
      var gc = opts.ghost, gd = '';
      for (var gi = 0; gi <= 160; gi++) {
        var gt = gi / 160 * x.max, gm = gc.m0 * Math.pow(2, -gt / gc.h.v);
        gd += (gi ? 'L' : 'M') + X(gt).toFixed(1) + ' ' + Y(gm).toFixed(1);
      }
      svg.appendChild(s('path', { d: gd, class: 'g-ghost' }));
      var lt = Math.min(x.max * 0.55, 2 * gc.h.v);
      svg.appendChild(s('text', { x: X(lt) + 6, y: Y(gc.m0 * Math.pow(2, -lt / gc.h.v)) - 6, class: 'g-glabel ghost' }, [gc.label]));
    }
    /* the decay curve: halving every half-life, drawn smoothly */
    if (opts.curve) {
      var c = opts.curve, d = '', steps = 160;
      for (var i = 0; i <= steps; i++) {
        var t = i / steps * x.max, m = c.m0 * Math.pow(2, -t / c.h.v);
        d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(m).toFixed(1);
      }
      svg.appendChild(s('path', { d: d, class: 'g-curve' }));
    }
    /* reading guides: across from a level to the curve, then down to the time */
    (opts.guides || []).forEach(function (g) {
      svg.appendChild(s('path', { d: 'M' + X(0) + ' ' + Y(g.level) + 'H' + X(g.t) + 'V' + Y(0), class: 'g-guide' }));
      svg.appendChild(s('circle', { cx: X(g.t), cy: Y(g.level), r: 4, class: 'g-meet' }));
      if (g.label) svg.appendChild(s('text', { x: X(g.t) + 5, y: Y(0) - 6, class: 'g-glabel' }, [g.label]));
      if (g.mlabel) svg.appendChild(s('text', { x: X(0) + 5, y: Y(g.level) - 5, class: 'g-glabel' }, [g.mlabel]));
    });
    (opts.points || []).forEach(function (p) {
      if (p[0] == null || p[1] == null || !isFinite(p[0]) || !isFinite(p[1])) return;
      if (p[0] > x.max * 1.001 || p[1] > y.max * 1.001 || p[1] < 0 || p[0] < 0) return;
      svg.appendChild(s('circle', { cx: X(p[0]), cy: Y(p[1]), r: 5, class: 'g-point' + (p[2] ? ' ' + p[2] : '') }));
    });
    return svg;
  }

  return { axis: axis, forDecay: forDecay, tol: tol, draw: draw };
})();
