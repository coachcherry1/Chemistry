/* clouds.js: the orbitals themselves, as clouds of dots.
 *
 * Each dot is one place the electron could be found, sampled from the real
 * hydrogen-atom orbital (r in Bohr radii). Every cloud everywhere is drawn at
 * one scale (REACH), so sizes can be compared. Shells 1 to 3.
 *
 *   Clouds.sample('2p', i, n) -> Float32Array of x, y, z
 *   Clouds.view({ label, still }) -> { el, show(list, build), destroy }   list: [{ s: '2p', i: 0 }]
 */
var Clouds = (function () {
  'use strict';
  var h = UI.h;
  var REACH = 25, DOTS = 5000;
  /* radial parts, not normalised */
  var R = {
    '1s': function (r) { return Math.exp(-r); },
    '2s': function (r) { return (2 - r) * Math.exp(-r / 2); },
    '2p': function (r) { return r * Math.exp(-r / 2); },
    '3s': function (r) { return (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3); },
    '3p': function (r) { return (6 - r) * r * Math.exp(-r / 3); },
    '3d': function (r) { return r * r * Math.exp(-r / 3); }
  };
  /* angular parts of a unit vector, each scaled to a greatest value of 1 */
  var ANG = {
    s: [function () { return 1; }],
    p: [function (x) { return x; }, function (x, y) { return y; }, function (x, y, z) { return z; }],
    d: [function (x, y) { return 2 * x * y; }, function (x, y, z) { return 2 * x * z; }, function (x, y, z) { return 2 * y * z; },
        function (x, y) { return x * x - y * y; }, function (x, y, z) { return (3 * y * y - 1) / 2; }]
  };
  var cdf = {}, cache = {};
  function radii(s) {
    if (cdf[s]) return cdf[s];
    var c = [0], t = 0, dr = 0.02;
    for (var r = dr / 2; r < 60; r += dr) { var v = r * R[s](r); t += v * v; c.push(t); }
    return (cdf[s] = { c: c, t: t, dr: dr });
  }
  function sample(s, i, n) {
    n = n || DOTS;
    var key = s + i + ':' + n;
    if (cache[key]) return cache[key];
    var rand = UI.rng(UI.hash(key)), q = radii(s), out = new Float32Array(3 * n), ang = ANG[s[1]][i];
    for (var k = 0; k < n; k++) {
      var u = rand() * q.t, lo = 0, hi = q.c.length - 1;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (q.c[m] < u) lo = m; else hi = m; }
      var r = (lo + rand()) * q.dr, x, y, z, a;
      do { z = 2 * rand() - 1; var f = 2 * Math.PI * rand(), w = Math.sqrt(1 - z * z); x = w * Math.cos(f); y = w * Math.sin(f); a = ang(x, y, z); } while (rand() > a * a);
      out[3 * k] = r * x; out[3 * k + 1] = r * y; out[3 * k + 2] = r * z;
    }
    return (cache[key] = out);
  }

  function still() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  function view(o) {
    o = o || {};
    var SZ = 300, k = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    var cv = h('canvas', { class: 'cloud', width: SZ * k, height: SZ * k, role: 'img', tabindex: o.still ? null : '0' });
    var yaw = -0.5, pitch = 0.35, list = [], part = 1, raf = 0;
    function color(name) { return getComputedStyle(cv).getPropertyValue(name).trim() || '#456'; }
    function paint() {
      var g = cv.getContext('2d'), S = SZ * k, f = S / 2 / REACH, d = Math.max(1, 1.15 * k);
      var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      g.clearRect(0, 0, S, S);
      g.globalAlpha = 0.5;
      /* drawn in turns of 250 dots, so that no orbital covers the others */
      var each = list.length > 1 ? 3000 : DOTS;
      for (var from = 0; from < each * part; from += 250) list.forEach(function (c) {
        var a = sample(c.s, c.i), n = Math.min(from + 250, Math.floor(each * part));
        g.fillStyle = color(c.s[1] === 'p' && c.i ? '--p' + (c.i + 1) : '--' + c.s[1]);
        for (var j = from; j < n; j++) {
          var x = a[3 * j], y = a[3 * j + 1], z = a[3 * j + 2], X = cy * x + sy * z, Z = cy * z - sy * x, Y = cp * y - sp * Z;
          g.fillRect(S / 2 + X * f, S / 2 - Y * f, d, d);
        }
      });
      g.globalAlpha = 1;
      /* a p orbital points along a line: draw it, so that three together still
       * show three directions (not in a still picture, where it would give the shape away) */
      list.forEach(function (c) {
        if (c.s[1] !== 'p' || o.still) return;
        var L = c.s[0] === '2' ? 15 : 24, x = c.i === 0 ? L : 0, y = c.i === 1 ? L : 0, z = c.i === 2 ? L : 0;
        var X = (cy * x + sy * z) * f, Y = (cp * y - sp * (cy * z - sy * x)) * f;
        g.strokeStyle = color(c.i ? '--p' + (c.i + 1) : '--p'); g.lineWidth = 2 * k;
        g.beginPath(); g.moveTo(S / 2 - X, S / 2 + Y); g.lineTo(S / 2 + X, S / 2 - Y); g.stroke();
      });
      g.fillStyle = color('--bad');
      g.beginPath(); g.arc(S / 2, S / 2, 2.4 * k, 0, 7); g.fill();
    }
    function show(l, build) {
      list = l; cancelAnimationFrame(raf); part = 1;
      cv.setAttribute('aria-label', (o.label || 'Dot cloud') + ': ' + (l.length ? l.map(function (c) { return 'one ' + c.s + ' orbital, ' + SHAPE[c.s[1]]; }).join('; ') : 'nothing shown'));
      if (!build || still()) { paint(); return; }
      var t0 = null;
      raf = requestAnimationFrame(function tick(t) {
        if (t0 == null) t0 = t;
        var u = Math.min(1, (t - t0) / 1800); part = u * u; paint();
        if (u < 1 && cv.isConnected) raf = requestAnimationFrame(tick); else { part = 1; paint(); }
      });
    }
    function turn(dx, dy) { yaw += dx; pitch = Math.max(-1.5, Math.min(1.5, pitch + dy)); paint(); }
    if (!o.still) {
      var at = null;
      cv.addEventListener('pointerdown', function (e) { at = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener('pointermove', function (e) { if (!at) return; turn((e.clientX - at[0]) * 0.012, (e.clientY - at[1]) * 0.012); at = [e.clientX, e.clientY]; });
      ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { at = null; }); });
      cv.addEventListener('keydown', function (e) {
        var d = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }[e.key];
        if (d) { e.preventDefault(); turn(d[0], d[1]); }
      });
    }
    return { el: cv, show: show, turn: turn };
  }
  var SHAPE = { s: 'round', p: 'two lobes on opposite sides of the nucleus', d: 'several lobes' };
  return { sample: sample, view: view, R: R, REACH: REACH, SHAPE: SHAPE };
})();
