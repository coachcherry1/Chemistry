/* irplot.js: turns a band table into a drawn IR spectrum, on a grid with a
 * line every 100 cm⁻¹ (heavier every 500) and every 10 % T, as printed.
 *
 *     T(v) = baseline(v) × PRODUCT over bands of (1 − depth × profile(v))
 *
 * Lorentzian profiles give the sharp bands, Gaussians the broad hydrogen-
 * bonded O–H envelopes. Seeded jitter and a little detector noise mean a
 * compound never draws pixel-identical twice, so students read the
 * chemistry rather than remember a picture.
 */

var IRPlot = (function () {
  'use strict';
  var V_MAX = 4000, V_MIN = 400;

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function lorentz(v, c, w) { var x = (v - c) / (w / 2); return 1 / (1 + x * x); }
  function gauss(v, c, w) { var x = (v - c) / w; return Math.exp(-2.7725887 * x * x); }

  /* jitter band centres a little, keeping a scored band inside its window */
  function jitter(bands, seed) {
    var r = rng(seed);
    return bands.map(function (b) {
      var span = b.s === 'g' ? 18 : 5;
      var c = b.c + (r() - 0.5) * 2 * span;
      if (b.t && b.tol) {
        var pad = Math.min(10, (b.tol[1] - b.tol[0]) * 0.18);
        c = Math.max(b.tol[0] + pad, Math.min(b.tol[1] - pad, c));
      }
      return { g: b.g, c: c, w: b.w * (0.93 + r() * 0.14), d: Math.min(0.97, b.d * (0.94 + r() * 0.12)),
               s: b.s, tol: b.tol, t: b.t, nominal: b.c };
    });
  }

  function transmittance(bands, v) {
    var t = 1;
    for (var i = 0; i < bands.length; i++) {
      var b = bands[i];
      var p = b.s === 'g' ? gauss(v, b.c, b.w) : lorentz(v, b.c, b.w);
      if (p < 0.0004) continue;
      t *= (1 - b.d * p);
    }
    return t * 100;
  }

  function build(c, seed) {
    var bands = jitter(c.bands, seed);
    var r = rng(seed ^ 0x9e3779b9);
    var N = 1800, pts = new Float64Array(N);
    var drift = 0.6 + r() * 1.4, phase = r() * 6.283;
    for (var i = 0; i < N; i++) {
      var v = V_MAX - (V_MAX - V_MIN) * (i / (N - 1));
      var base = 98.4 - drift * Math.sin(phase + 3.1 * i / N);
      var noise = (r() - 0.5) * 0.5;
      pts[i] = Math.max(0.6, Math.min(100, transmittance(bands, v) * base / 100 + noise));
    }
    return { c: c, bands: bands, curve: pts, n: N, seed: seed };
  }

  function vAt(i, n) { return V_MAX - (V_MAX - V_MIN) * (i / (n - 1)); }

  function plotRect(w, h) {
    return { x: 36, y: 6, w: Math.max(40, w - 36 - 12), h: Math.max(30, h - 6 - 32) };
  }
  function xOfV(v, rect) { return rect.x + rect.w * (V_MAX - v) / (V_MAX - V_MIN); }
  function vOfX(px, rect) { return V_MAX - (px - rect.x) / rect.w * (V_MAX - V_MIN); }
  function yOfT(t, rect) { return rect.y + rect.h * (100 - t) / 100; }

  function tAt(spec, v) {
    var i = Math.round((V_MAX - v) / (V_MAX - V_MIN) * (spec.n - 1));
    return spec.curve[Math.max(0, Math.min(spec.n - 1, i))];
  }

  /* the lowest point inside a window: where a band's marker sits */
  function depthAt(spec, v0, v1) {
    var lo = Math.min(v0, v1), hi = Math.max(v0, v1), best = 100, bestV = (lo + hi) / 2;
    for (var i = 0; i < spec.n; i++) {
      var v = vAt(i, spec.n);
      if (v < lo || v > hi) continue;
      if (spec.curve[i] < best) { best = spec.curve[i]; bestV = v; }
    }
    return { t: best, v: bestV };
  }

  function tone(name, fallback) {
    var c = getComputedStyle(document.documentElement).getPropertyValue(name);
    return c && c.trim() ? c.trim() : fallback;
  }

  /* opts.focus: windows to light up, [[v0, v1], ...] */
  function draw(canvas, spec, opts) {
    opts = opts || {};
    var dpr = window.devicePixelRatio || 1;
    var cssW = canvas.clientWidth, cssH = canvas.clientHeight;
    if (!cssW || !cssH) return null;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    var rect = plotRect(cssW, cssH), low = rect.h < 100;
    var minor = tone('--grid', '#e6edf3'), major = tone('--grid-major', '#b9c7d3'), ink = tone('--axis', '#33485a');

    ctx.fillStyle = tone('--paper', '#ffffff');
    ctx.fillRect(0, 0, cssW, cssH);

    (opts.focus || []).forEach(function (f) {
      var fx0 = xOfV(Math.max(f[0], f[1]), rect), fx1 = xOfV(Math.min(f[0], f[1]), rect);
      ctx.fillStyle = tone('--focus', 'rgba(15,93,143,0.12)');
      ctx.fillRect(fx0, rect.y, Math.max(4, fx1 - fx0), rect.h);
    });

    ctx.lineWidth = 1;
    ctx.font = '11.5px system-ui, sans-serif';
    ctx.fillStyle = ink;
    function line(x0, y0, x1, y1, col) { ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
    /* the light lines first, so the heavy ones cross over them */
    [false, true].forEach(function (heavy) {
      for (var t = 0; t <= 100; t += low ? 25 : 10) {
        if ((t % 50 === 0) !== heavy) continue;
        var y = Math.round(yOfT(t, rect)) + 0.5;
        line(rect.x, y, rect.x + rect.w, y, heavy ? major : minor);
      }
      for (var v = V_MAX; v >= V_MIN; v -= 100) {
        if ((v % 500 === 0) !== heavy) continue;
        var x = Math.round(xOfV(v, rect)) + 0.5;
        line(x, rect.y, x, rect.y + rect.h + (heavy ? 6 : 3), heavy ? major : minor);
      }
    });
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';
    for (var tt = 0; tt <= 100; tt += low ? 50 : 20) ctx.fillText(String(tt), rect.x - 5, yOfT(tt, rect));
    ctx.textBaseline = 'top';
    ctx.textAlign = 'center';
    for (var vv = V_MAX; vv >= 500; vv -= 500) ctx.fillText(String(vv), xOfV(vv, rect), rect.y + rect.h + 7);
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('Wavenumber (cm⁻¹)', rect.x + rect.w / 2, cssH - 2);
    ctx.textAlign = 'left';
    ctx.fillText('% T', 2, cssH - 2);

    ctx.beginPath();
    for (var i = 0; i < spec.n; i++) {
      var px = xOfV(vAt(i, spec.n), rect), py = yOfT(spec.curve[i], rect);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = tone('--trace', '#111111');
    ctx.lineWidth = 1.4;
    ctx.lineJoin = 'round';
    ctx.stroke();
    return rect;
  }

  return { V_MAX: V_MAX, V_MIN: V_MIN, build: build, draw: draw, plotRect: plotRect,
           xOfV: xOfV, vOfX: vOfX, yOfT: yOfT, depthAt: depthAt, tAt: tAt, rng: rng };
})();
