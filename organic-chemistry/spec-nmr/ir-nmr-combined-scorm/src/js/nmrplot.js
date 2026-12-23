/* nmrplot.js: a compound's ¹H NMR spectrum, simulated at 300 MHz.
 *
 * Each kind of proton is one signal: n neighbouring H split it into n + 1
 * lines with Pascal's-triangle heights (J = 7 Hz), and its area is
 * proportional to its H. Lines are Lorentzians, so heights follow from areas
 * as on an instrument. TMS is drawn at 0 ppm.
 *
 * At 300 MHz a multiplet is only about 0.1 ppm wide, so, as in Klein's
 * spectra, every signal has a close-up box above the trace: the signal
 * stretched sideways so its lines can be counted, its chemical shift on top
 * and its integration value underneath (a measured area in arbitrary units,
 * as a modern instrument prints it). In a box with five or more lines the
 * heights are drawn on a square-root scale, so the small outer lines of a
 * septet or nonet stay countable. Each box is numbered, 1 at the left
 * (downfield), and is where a lettered group is dropped.
 */

var NMRPlot = (function () {
  'use strict';

  var FIELD = 300, J = 7.0;
  var SPACING = J / FIELD;
  var BROAD = { acid: 0.16, alcohol: 0.05, amine: 0.05 };

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function pascal(n) {
    var row = [1];
    for (var k = 0; k < n; k++) {
      var next = [1];
      for (var i = 1; i < row.length; i++) next.push(row[i - 1] + row[i]);
      next.push(1);
      row = next;
    }
    return row;
  }

  /* The drawable spectrum of compound c (model.js). */
  function build(c, seed) {
    var r = rng(seed);
    var signals = c.signals.map(function (s) {
      var d = Math.round((s.d + (r() - 0.5) * 0.012) * 1000) / 1000;
      var row = pascal(s.n), total = Math.pow(2, s.n);
      return {
        set: s, num: s.num, d: d, n: s.n, nH: s.nH,
        w: s.labile ? BROAD[s.kind] || 0.05 : 0,
        lines: row.map(function (cc, k) { return { d: d + (s.n / 2 - k) * SPACING, a: s.nH * cc / total }; }),
        half: s.n / 2 * SPACING
      };
    });
    var minH = Math.min.apply(null, signals.map(function (s) { return s.nH; }));
    var scale = 2.37 + r() * 7.46;
    signals.forEach(function (s) {
      var noise = (r() - 0.5) * 0.01;
      s.rel = Math.round(s.nH / minH * scale * (1 + noise) * 100) / 100;
    });
    var top = Math.max.apply(null, signals.map(function (s) { return s.d + s.half + s.w * 3; }));
    return { c: c, signals: signals, hi: Math.max(5, Math.ceil(top + 0.7)), lo: -0.5, seed: seed };
  }

  /* overlap check for the validator: every pair of signals must leave a gap */
  function overlaps(spec, gap) {
    var iv = spec.signals.map(function (s) {
      var pad = s.w ? s.w * 1.4 : 0.02;
      return [s.d - s.half - pad, s.d + s.half + pad, s.num];
    }).sort(function (a, b) { return a[0] - b[0]; });
    var out = [];
    for (var i = 0; i + 1 < iv.length; i++) {
      if (iv[i + 1][0] - iv[i][1] < gap) out.push([iv[i][2], iv[i + 1][2]]);
    }
    return out;
  }

  function tone(name, fallback) {
    var c = getComputedStyle(document.documentElement).getPropertyValue(name);
    return c && c.trim() ? c.trim() : fallback;
  }

  /* Draw the spectrum; returns the geometry the overlay needs.
   *   opts.focus   number of a signal to light up
   *   opts.integ   false hides the integration values
   *   opts.small   a thumbnail: no boxes' text, thinner lines */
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
    var rect = { x: 10, y: 6, w: Math.max(40, cssW - 20), h: Math.max(60, cssH - 6 - (small ? 18 : 34)) };
    var span = spec.hi - spec.lo, ppx = rect.w / span, base = rect.y + rect.h;
    function xOf(d) { return rect.x + (spec.hi - d) * ppx; }

    var sharp = Math.max(0.0045, 1.6 / ppx);
    function widthOf(sig) { return sig.w || sharp; }
    function signalAt(sig, d, w) {
      w = w || widthOf(sig);
      var hw = w / 2, v = 0;
      for (var i = 0; i < sig.lines.length; i++) {
        var x = (d - sig.lines[i].d) / hw;
        v += sig.lines[i].a / (Math.PI * hw) / (1 + x * x);
      }
      return v;
    }

    var paper = tone('--paper', '#ffffff'), grid = tone('--grid', '#e2eaf1'), trace = tone('--trace', '#0f5d8f');
    var muted = tone('--muted', '#5d7283'), ink = tone('--ink', '#12212e'), integ = tone('--integral', '#b45309');
    var accent = tone('--accent', '#0f5d8f'), boxLine = tone('--box', '#9fb3c4');

    ctx.fillStyle = paper;
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

    /* boxes: a band across the top */
    var n = spec.signals.length;
    var BH = small ? Math.max(26, Math.min(40, rect.h * 0.4)) : Math.max(54, Math.min(86, rect.h * 0.42));
    var BW = Math.min(small ? 46 : 84, (rect.w - 8) / n - 6);
    var by = rect.y + (small ? 7 : 2);
    var boxes = spec.signals.map(function (sig) {
      return { sig: sig, num: sig.num, cx: xOf(sig.d), w: BW, h: BH, y: by };
    }).sort(function (a, b) { return a.cx - b.cx; });
    boxes.forEach(function (b, i) {
      b.x = b.cx - BW / 2;
      if (i > 0) b.x = Math.max(b.x, boxes[i - 1].x + BW + 6);
    });
    for (var i = boxes.length - 1; i >= 0; i--) {
      var maxX = i === boxes.length - 1 ? rect.x + rect.w - BW - 2 : boxes[i + 1].x - BW - 6;
      boxes[i].x = Math.min(boxes[i].x, maxX);
    }
    boxes.forEach(function (b, i) { if (i === 0) b.x = Math.max(b.x, rect.x + 2); });

    /* trace scale: the tallest point fits under the boxes */
    var traceTop = by + BH + (small ? 6 : 14);
    var N = Math.max(800, Math.ceil(rect.w * dpr * 2));
    var vals = new Float64Array(N + 1), peak = 0, d;
    for (i = 0; i <= N; i++) {
      d = spec.hi - span * i / N;
      var v = 0;
      for (var s = 0; s < n; s++) v += signalAt(spec.signals[s], d);
      vals[i] = v;
      if (v > peak) peak = v;
    }
    var k = (base - traceTop) * 0.96 / (peak || 1);

    /* grid and ppm labels */
    var step = ppx < 30 ? 2 : 1;
    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    ctx.font = (small ? 9 : 11) + 'px system-ui, sans-serif';
    ctx.fillStyle = muted;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (var t = Math.floor(spec.hi); t >= Math.ceil(spec.lo); t--) {
      if (t % step) continue;
      var gx = Math.round(xOf(t)) + 0.5;
      ctx.beginPath(); ctx.moveTo(gx, traceTop - 4); ctx.lineTo(gx, base); ctx.stroke();
      ctx.fillText(String(t), gx, base + 4);
    }
    ctx.strokeStyle = muted;
    ctx.beginPath(); ctx.moveTo(rect.x, base + 0.5); ctx.lineTo(rect.x + rect.w, base + 0.5); ctx.stroke();

    /* the lit signal */
    if (opts.focus) {
      spec.signals.forEach(function (sig) {
        if (sig.num !== opts.focus) return;
        var x0 = xOf(sig.d + sig.half + widthOf(sig) * 3 + 0.03), x1 = xOf(sig.d - sig.half - widthOf(sig) * 3 - 0.03);
        ctx.fillStyle = tone('--focus', 'rgba(15,93,143,0.12)');
        ctx.fillRect(x0, traceTop - 4, Math.max(6, x1 - x0), base - traceTop + 4);
      });
    }

    /* TMS */
    var tmsH = (base - traceTop) * 0.22;
    ctx.beginPath();
    for (i = 0; i <= 120; i++) {
      d = 0.12 - 0.24 * i / 120;
      var tx = d / (sharp / 2);
      var ty = base - tmsH / (1 + tx * tx);
      if (i === 0) ctx.moveTo(xOf(d), ty); else ctx.lineTo(xOf(d), ty);
    }
    ctx.strokeStyle = trace;
    ctx.lineWidth = small ? 1 : 1.3;
    ctx.stroke();
    if (!small) {
      ctx.font = '10px system-ui, sans-serif';
      ctx.fillStyle = muted;
      ctx.textBaseline = 'bottom';
      ctx.fillText('TMS', xOf(0), base - tmsH - 3);
    }

    /* the trace */
    ctx.beginPath();
    for (i = 0; i <= N; i++) {
      var x = rect.x + rect.w * i / N, y = base - vals[i] * k;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = trace;
    ctx.lineWidth = small ? 1 : 1.3;
    ctx.lineJoin = 'round';
    ctx.stroke();

    /* the close-up boxes, each joined to its signal by a leader */
    boxes.forEach(function (b) {
      var sig = b.sig, lit = opts.focus === sig.num;
      var tall = 0;
      sig.lines.forEach(function (l) { tall = Math.max(tall, signalAt(sig, l.d) * k); });
      var sx = xOf(sig.d), sy = base - tall - 3;
      ctx.save();
      ctx.setLineDash([2, 3]);
      ctx.strokeStyle = lit ? accent : boxLine;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(b.x + BW / 2, b.y + BH); ctx.lineTo(sx, Math.max(sy, b.y + BH + 2)); ctx.stroke();
      ctx.restore();

      ctx.fillStyle = paper;
      ctx.fillRect(b.x, b.y, BW, BH);
      ctx.strokeStyle = lit ? accent : boxLine;
      ctx.lineWidth = lit ? 2 : 1;
      ctx.strokeRect(b.x + 0.5, b.y + 0.5, BW - 1, BH - 1);

      var head = small ? 0 : 16, foot = small || opts.integ === false ? 3 : 13;
      var px0 = b.x + 5, px1 = b.x + BW - 5, py0 = b.y + head + 3, py1 = b.y + BH - foot - 2;
      var pad = sig.w ? sig.w * 2.2 : 0.022;
      var d0 = sig.d + sig.half + pad, d1 = sig.d - sig.half - pad;
      var ww = sig.w || Math.max(0.0035, (d0 - d1) / (px1 - px0) * 1.3);
      var M = 160, prof = [], mx = 0;
      for (var q = 0; q <= M; q++) {
        var val = signalAt(sig, d0 + (d1 - d0) * q / M, ww);
        prof.push(val);
        mx = Math.max(mx, val);
      }
      var pw = sig.n >= 4 ? 0.5 : 1;
      ctx.beginPath();
      prof.forEach(function (val, qq) {
        var xx = px0 + (px1 - px0) * qq / M;
        var yy = py1 - (py1 - py0) * Math.pow(val / (mx || 1), pw);
        if (qq === 0) ctx.moveTo(xx, yy); else ctx.lineTo(xx, yy);
      });
      ctx.strokeStyle = lit ? accent : ink;
      ctx.lineWidth = small ? 1 : 1.2;
      ctx.stroke();

      if (!small) {
        ctx.font = '600 10.5px system-ui, sans-serif';
        ctx.fillStyle = muted;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('δ ' + sig.d.toFixed(2), b.x + 22, b.y + 10);
        ctx.textAlign = 'center';
        if (opts.integ !== false) {
          ctx.fillStyle = integ;
          ctx.textBaseline = 'bottom';
          ctx.fillText(sig.rel.toFixed(2), b.x + BW / 2, b.y + BH - 1);
        }
      }
      /* the number, in a circle in the box's top-left corner */
      var r = small ? 6.5 : 8;
      var nx = small ? b.x + BW / 2 : b.x + 11, ny = small ? b.y : b.y + 10;
      ctx.beginPath(); ctx.arc(nx, ny, r, 0, Math.PI * 2);
      ctx.fillStyle = lit ? accent : paper;
      ctx.fill();
      ctx.strokeStyle = lit ? accent : muted;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.font = '700 ' + (small ? 8.5 : 10.5) + 'px system-ui, sans-serif';
      ctx.fillStyle = lit ? paper : ink;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(sig.num), nx, ny + 0.5);
    });

    if (!small) {
      ctx.font = '11px system-ui, sans-serif';
      ctx.fillStyle = muted;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'center';
      ctx.fillText('Chemical shift, δ (ppm)', rect.x + rect.w / 2, cssH - 4);
      if (cssW >= 520) {
        ctx.textAlign = 'left';
        ctx.fillText('← downfield (deshielded)', rect.x, cssH - 4);
        ctx.textAlign = 'right';
        ctx.fillText('upfield (shielded) →', rect.x + rect.w, cssH - 4);
      }
    }

    return {
      rect: rect, base: base, xOf: xOf,
      boxes: boxes.map(function (b) { return { num: b.num, x: b.x, y: b.y, w: BW, h: BH, sig: b.sig }; })
    };
  }

  return { FIELD: FIELD, J: J, SPACING: SPACING, build: build, draw: draw, overlaps: overlaps, rng: rng, pascal: pascal };
})();

if (typeof module !== 'undefined') module.exports = NMRPlot;
