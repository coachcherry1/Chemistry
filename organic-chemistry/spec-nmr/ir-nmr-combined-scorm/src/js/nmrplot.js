/* nmrplot.js: a compound's ¹H NMR spectrum, drawn the way an instrument
 * prints it: one continuous trace over a ppm axis that is always 12 to 0,
 * with a tick every 0.1 ppm, TMS at 0 and the integration value of each
 * signal under the axis: its measured area in arbitrary units (model.js), not
 * a number of H.
 *
 * Each kind of proton is one signal: n neighbouring H split it into n + 1
 * lines with Pascal's-triangle heights (J = 7 Hz at 100 MHz, model.js), and
 * its area is the one printed under it. Lines are Lorentzians, so heights follow
 * from areas. At this splitting a singlet, doublet, triplet or quartet is
 * read straight off the trace. Only a signal with five or more lines gets an
 * enlarged copy, drawn above it (or in the nearest empty part of the spectrum)
 * and joined to it by a dashed line. In a septet or wider, the enlarged outer lines are drawn a
 * little taller than they are, so they can be counted.
 *
 * Nothing on the trace is numbered or labelled with its shift: students read
 * the axis. A signal is picked by clicking the peak itself (the `columns`
 * that draw() returns).
 */

var NMRPlot = (function () {
  'use strict';

  var HI = 12, LO = -0.5;
  var SPACING = Model.J / Model.FIELD;
  var BROAD = { acid: 0.16, alcohol: 0.05, amine: 0.05 };
  var ZOOM_FROM = 4;                       /* n of the smallest multiplet enlarged (a quintet) */

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  /* The drawable spectrum of compound c (model.js). */
  function build(c, seed) {
    var signals = c.signals.map(function (s) {
      var row = Model.pascal(s.n), total = Math.pow(2, s.n);
      return {
        set: s, num: s.num, d: s.d, n: s.n, nH: s.nH, half: Model.halfWidth(s),
        w: s.labile ? BROAD[s.kind] : 0, area: s.area, zoom: s.n >= ZOOM_FROM,
        lines: row.map(function (cc, k) { return { d: s.d + (s.n / 2 - k) * SPACING, a: s.area / c.areaPerH * cc / total }; })
      };
    });
    return { c: c, signals: signals, hi: HI, lo: LO, seed: seed };
  }

  function tone(name, fallback) {
    var c = getComputedStyle(document.documentElement).getPropertyValue(name);
    return c && c.trim() ? c.trim() : fallback;
  }

  /* Draw the spectrum; returns the geometry the overlay needs.
   *   opts.focus   the number of a signal to light up, or several
   *   opts.strip   the smaller plot of the stage: no enlarged copies
   *   opts.integ   false hides the areas */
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

    var low = !!opts.strip;                            /* the smaller of the two plots: no enlarged copies */
    var lit = [].concat(opts.focus || []);
    var integ = opts.integ !== false;
    /* the integration values, each centred under its signal unless two would
       touch: then they are pushed apart and each keeps a line to its bracket */
    var tags = [], moved = false;
    if (integ) {
      ctx.font = '600 12px system-ui, sans-serif';
      var ppm = Math.max(40, cssW - 24) / (spec.hi - spec.lo);
      tags = spec.signals.map(function (sig, n) {
        var before = spec.signals[n - 1], after = spec.signals[n + 1], l = 12 + (spec.hi - sig.d - sig.half) * ppm - 3, rr = 12 + (spec.hi - sig.d + sig.half) * ppm + 3;
        /* brackets of close neighbours stop short of each other */
        if (before) l = Math.max(l, (12 + (spec.hi - before.d + before.half) * ppm + l + 3) / 2 + 2);
        if (after) rr = Math.min(rr, (12 + (spec.hi - after.d - after.half) * ppm + rr - 3) / 2 - 2);
        return { l: l, r: rr, at: (l + rr) / 2, x: (l + rr) / 2, w: ctx.measureText(sig.area.toFixed(2)).width };
      });
      for (var turn = 0; turn < 200; turn++) {
        tags.forEach(function (t, n) {
          t.x = Math.max(t.w / 2 + 2, Math.min(cssW - 2 - t.w / 2, t.x));
          var next = tags[n + 1], need = next ? (t.w + next.w) / 2 + 9 - (next.x - t.x) : 0;
          if (need > 0) { t.x -= need / 2; next.x += need / 2; }
        });
      }
      /* the lower row, clear of "ppm" */
      moved = tags.some(function (t) { return Math.abs(t.x - t.at) > 4 || t.x + t.w / 2 > cssW - 38; });
    }
    var foot = integ ? (moved ? 50 : 40) : 24;
    var rect = { x: 12, y: 6, w: Math.max(40, cssW - 24), h: Math.max(40, cssH - 6 - foot) };
    var span = spec.hi - spec.lo, ppx = rect.w / span, axis = rect.y + rect.h, base = axis - 3;
    function xOf(d) { return rect.x + (spec.hi - d) * ppx; }

    var trace = tone('--trace', '#111111'), muted = tone('--muted', '#5d7283'), axisInk = tone('--axis', '#33485a');
    var orange = tone('--integral', '#b45309'), accent = tone('--accent', '#0f5d8f');
    var sharp = 1.5 / ppx;                             /* lines about a pixel and a half wide */

    function height(lines, w, x, scale) {
      var hw = w / 2, v = 0;
      for (var i = 0; i < lines.length; i++) { var u = (x - lines[i].d) / hw; v += lines[i].a * scale / (1 + u * u); }
      return v;
    }
    /* a broad signal has the same area spread over more ppm, so it is lower */
    function signalAt(sig, d) { return height(sig.lines, sig.w || sharp, d, sig.w ? Math.max(0.12, sharp / sig.w) : 1); }

    ctx.fillStyle = tone('--paper', '#ffffff');
    ctx.fillRect(0, 0, cssW, cssH);

    /* the lit signal */
    if (lit.length) {
      spec.signals.forEach(function (sig) {
        if (lit.indexOf(sig.num) < 0) return;
        var x0 = xOf(sig.d + sig.half) - 8, x1 = xOf(sig.d - sig.half) + 8;
        ctx.fillStyle = tone('--focus', 'rgba(15,93,143,0.12)');
        ctx.fillRect(x0, rect.y - 4, x1 - x0, axis - rect.y + 4);
      });
    }

    /* the trace, with TMS and a little noise */
    var N = Math.max(1200, Math.ceil(rect.w * dpr * 2)), vals = new Float64Array(N + 1), peak = 0, i, d;
    var minA = Math.min.apply(null, spec.signals.map(function (s) { return s.nH; }));
    var tms = [{ d: 0, a: minA * 0.4 }], noise = rng(spec.seed || 1);
    for (i = 0; i <= N; i++) {
      d = spec.hi - span * i / N;
      var v = height(tms, sharp, d, 1);
      for (var s = 0; s < spec.signals.length; s++) v += signalAt(spec.signals[s], d);
      vals[i] = v;
      if (v > peak) peak = v;
    }
    var full = (base - rect.y - (low ? 2 : 8)) / (peak || 1), k = full;
    function topOf(x0, x1) {                          /* highest point of the trace between two x */
      var a = Math.max(0, Math.floor((x0 - rect.x) / rect.w * N)), b = Math.min(N, Math.ceil((x1 - rect.x) / rect.w * N)), m = 0;
      for (var q = a; q <= b; q++) if (vals[q] > m) m = vals[q];
      return base - m * k;
    }
    /* Where the enlarged copies go: straight above their signals if the trace
       is drawn a little lower, otherwise in the nearest empty stretch. */
    var zooms = low ? [] : spec.signals.filter(function (sig) { return sig.zoom; }), insets = [];
    function place(scale) {
      k = full * scale;
      var list = [], far = 0;
      zooms.forEach(function (sig) {
        var W = 24 + (sig.n + 2) * 15, H = Math.min(104, (base - rect.y) * 0.42), y0 = rect.y + 2, best = null;
        for (var off = 0; off <= rect.w && !best; off += 4) {
          [1, -1].forEach(function (dir) {
            var cx = xOf(sig.d) - dir * off, l = cx - W / 2, rr = cx + W / 2;
            if (best || l < rect.x || rr > rect.x + rect.w) return;
            if (topOf(l - 4, rr + 4) < y0 + H + 20) return;
            if (list.some(function (q) { return l < q.x + q.w + 12 && rr > q.x - 12; })) return;
            best = { x: l, y: y0, w: W, h: H, cx: cx, sig: sig, num: sig.num };
          });
        }
        if (best) { list.push(best); far = Math.max(far, Math.abs(best.cx - xOf(sig.d))); }
        else far = 1e6;
      });
      return { list: list, far: far, scale: scale };
    }
    if (zooms.length) {
      var tries = [1, 0.85, 0.7, 0.6, 0.5].map(place), pickOne = tries.filter(function (t) { return t.far <= 24; })[0];
      if (!pickOne) pickOne = tries.slice().sort(function (a, b) { return a.far - b.far; })[0];
      insets = pickOne.list;
      k = full * pickOne.scale;
    }
    ctx.beginPath();
    for (i = 0; i <= N; i++) {
      var x = rect.x + rect.w * i / N, y = base - vals[i] * k - (noise() - 0.5) * 0.5;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = trace;
    ctx.lineWidth = 1.25;
    ctx.lineJoin = 'round';
    ctx.stroke();

    /* the axis: a tick every 0.1 ppm, longer at each half and whole */
    ctx.strokeStyle = axisInk;
    ctx.fillStyle = axisInk;
    ctx.lineWidth = 1;
    ctx.font = '11.5px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.beginPath(); ctx.moveTo(rect.x, axis + 0.5); ctx.lineTo(rect.x + rect.w, axis + 0.5); ctx.stroke();
    for (var t = spec.hi * 10; t >= spec.lo * 10; t--) {
      var whole = t % 10 === 0, gx = Math.round(xOf(t / 10)) + 0.5;
      ctx.beginPath(); ctx.moveTo(gx, axis); ctx.lineTo(gx, axis + (whole ? 8 : t % 5 === 0 ? 6 : 3.5)); ctx.stroke();
      if (whole) ctx.fillText(String(t / 10), gx, axis + 10);
    }
    ctx.textBaseline = 'alphabetic';
    /* "ppm" at the right end, or at the left where a value needs the room */
    var last = tags[tags.length - 1], left = last && last.x + last.w / 2 > cssW - 38 && tags[0].x - tags[0].w / 2 > 40;
    ctx.textAlign = left ? 'left' : 'right';
    ctx.fillText('ppm', left ? rect.x - 4 : rect.x + rect.w, axis + 34);
    ctx.textAlign = 'center';
    ctx.fillStyle = muted;
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText('TMS', xOf(0), topOf(xOf(0.1), xOf(-0.1)) - 4);

    /* the integration values, each under its signal */
    if (integ) {
      ctx.font = '600 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      spec.signals.forEach(function (sig, n) {
        var tag = tags[n], a = tag.l, b = tag.r, yy = axis + 23;
        ctx.strokeStyle = orange; ctx.fillStyle = orange; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(a, yy); ctx.lineTo(a, yy + 4); ctx.lineTo(b, yy + 4); ctx.lineTo(b, yy); ctx.stroke();
        if (moved) { ctx.beginPath(); ctx.moveTo(tag.at, yy + 4); ctx.lineTo(tag.x, yy + 14); ctx.stroke(); }
        ctx.fillText(sig.area.toFixed(2), tag.x, yy + (moved ? 25 : 15.5));
      });
    }

    /* the enlarged copies */
    insets.forEach(function (best) {
      var sig = best.sig, W = best.w, H = best.h, y0 = best.y;
      var on = lit.indexOf(sig.num) >= 0;
      var row = Model.pascal(sig.n), mx = Math.max.apply(null, row), M = 360, gap = W / (sig.n + 2);
      /* true heights up to a sextet; wider, the outer lines are lifted to 8% */
      var pw = Math.min(1, Math.log(0.08) / Math.log(row[0] / mx || 1));
      var lines = row.map(function (a, q) { return { d: (q - sig.n / 2) * gap, a: Math.pow(a / mx, pw) }; });
      ctx.beginPath();
      for (var q = 0; q <= M; q++) {
        var u = -W / 2 + W * q / M, hy = y0 + H - height(lines, 2.4, u, 1) * H * 0.94;
        if (q === 0) ctx.moveTo(best.cx + u, hy); else ctx.lineTo(best.cx + u, hy);
      }
      ctx.strokeStyle = on ? accent : trace;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = on ? accent : muted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(best.cx, y0 + H + 17);
      ctx.lineTo(xOf(sig.d), topOf(xOf(sig.d + sig.half), xOf(sig.d - sig.half)) - 4);
      ctx.stroke();
      ctx.restore();
      ctx.font = '11px system-ui, sans-serif';
      ctx.fillStyle = on ? accent : muted;
      ctx.fillText('enlarged', best.cx, y0 + H + 13);
    });

    /* where each signal can be clicked or a letter dropped: its own stretch of
       the trace, at least 26 px wide, never over its neighbour */
    var cols = spec.signals.map(function (sig) {
      var c0 = xOf(sig.d), hw = Math.max(13, sig.half * ppx + 4);
      return { num: sig.num, sig: sig, cx: c0, x0: c0 - hw, x1: c0 + hw, y: topOf(c0 - hw, c0 + hw) };
    });
    for (i = 0; i + 1 < cols.length; i++) {
      if (cols[i].x1 > cols[i + 1].x0) {
        var edgeL = xOf(cols[i].sig.d - cols[i].sig.half), edgeR = xOf(cols[i + 1].sig.d + cols[i + 1].sig.half);
        cols[i].x1 = cols[i + 1].x0 = (edgeL + edgeR) / 2;
      }
    }
    return { rect: rect, base: base, axis: axis, xOf: xOf, columns: cols, insets: insets, tags: tags };
  }

  return { HI: HI, LO: LO, SPACING: SPACING, ZOOM_FROM: ZOOM_FROM, build: build, draw: draw, rng: rng };
})();

if (typeof module !== 'undefined') module.exports = NMRPlot;
