/* irplot.js: turns a band table into a drawn IR spectrum (the IR package's
 * renderer, with a highlight added).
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

  function plotRect(w, h, small) {
    return small ? { x: 6, y: 4, w: Math.max(40, w - 12), h: Math.max(30, h - 4 - 16) }
                 : { x: 40, y: 8, w: Math.max(40, w - 40 - 10), h: Math.max(40, h - 8 - 30) };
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

  /* opts.focus: [v0, v1] a window to light up; opts.small: a thumbnail */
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
    var small = !!opts.small;
    var rect = plotRect(cssW, cssH, small);
    var grid = tone('--grid', '#d8e2ea'), trace = tone('--trace', '#0f5d8f'), muted = tone('--muted', '#5d7283');

    ctx.fillStyle = tone('--paper', '#ffffff');
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

    if (opts.focus) {
      var fx0 = xOfV(Math.max(opts.focus[0], opts.focus[1]), rect), fx1 = xOfV(Math.min(opts.focus[0], opts.focus[1]), rect);
      ctx.fillStyle = tone('--focus', 'rgba(15,93,143,0.12)');
      ctx.fillRect(fx0, rect.y, Math.max(4, fx1 - fx0), rect.h);
    }

    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    ctx.font = (small ? 9 : 11) + 'px system-ui, sans-serif';
    ctx.fillStyle = muted;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (var v = 4000; v >= 500; v -= 500) {
      var x = Math.round(xOfV(v, rect)) + 0.5;
      ctx.beginPath(); ctx.moveTo(x, rect.y); ctx.lineTo(x, rect.y + rect.h); ctx.stroke();
      if (!small || v % 1000 === 0) ctx.fillText(String(v), x, rect.y + rect.h + 4);
    }
    if (!small) {
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (var t = 0; t <= 100; t += 50) {
        var y = Math.round(yOfT(t, rect)) + 0.5;
        ctx.beginPath(); ctx.moveTo(rect.x, y); ctx.lineTo(rect.x + rect.w, y); ctx.stroke();
        ctx.fillText(String(t), rect.x - 5, y);
      }
      ctx.save();
      ctx.translate(10, rect.y + rect.h / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.textAlign = 'center';
      ctx.fillText('% T', 0, 0);
      ctx.restore();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText('Wavenumber (cm⁻¹)', rect.x + rect.w / 2, cssH - 3);
    }
    ctx.strokeStyle = grid;
    ctx.strokeRect(rect.x + 0.5, rect.y + 0.5, rect.w - 1, rect.h - 1);

    ctx.beginPath();
    for (var i = 0; i < spec.n; i++) {
      var px = xOfV(vAt(i, spec.n), rect), py = yOfT(spec.curve[i], rect);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = trace;
    ctx.lineWidth = small ? 1 : 1.4;
    ctx.lineJoin = 'round';
    ctx.stroke();

    if (!small) {
      /* the 3000 line (sp² against sp³ C–H) and the 1500 line (diagnostic
         against fingerprint), captions on chips so they stay readable */
      ctx.font = '10px system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      var divider = function (vv, capY, leftText, rightText) {
        var xd = Math.round(xOfV(vv, rect)) + 0.5;
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = tone('--divider', '#b48ac8');
        ctx.beginPath(); ctx.moveTo(xd, rect.y); ctx.lineTo(xd, rect.y + rect.h); ctx.stroke();
        ctx.restore();
        [[leftText, false], [rightText, true]].forEach(function (pair) {
          var tw = ctx.measureText(pair[0]).width;
          var cx = pair[1] ? xd + 4 : xd - 4 - tw;
          ctx.fillStyle = tone('--paper', '#ffffff');
          ctx.globalAlpha = 0.88;
          ctx.fillRect(cx - 2, capY - 7, tw + 4, 13);
          ctx.globalAlpha = 1;
          ctx.fillStyle = muted;
          ctx.textAlign = 'left';
          ctx.fillText(pair[0], cx, capY);
        });
      };
      divider(3000, rect.y + rect.h * 0.9, '← sp² C–H', 'sp³ C–H →');
      divider(1500, rect.y + rect.h * 0.9, '← diagnostic', 'fingerprint →');
    }
    return rect;
  }

  return { V_MAX: V_MAX, V_MIN: V_MIN, build: build, draw: draw, plotRect: plotRect,
           xOfV: xOfV, vOfX: vOfX, yOfT: yOfT, depthAt: depthAt, tAt: tAt, rng: rng };
})();
