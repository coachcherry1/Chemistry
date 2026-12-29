/* clouds.js: the orbitals themselves: the 90% boundary, with a soft edge, and dots.
 *
 * The surface is the region with a 90% chance of finding the electron. In each
 * direction it ends where the density of the outermost part of the orbital has
 * fallen to one level; a p lobe then runs straight in to the nucleus (which takes in
 * the small inner lobes of 3p), and a d lobe closes where the density reaches the same
 * level on the inside. That level is solved so that exactly 90% is inside; the validator counts the dots.
 * Each dot is one place the electron could be found, sampled from the real
 * hydrogen-atom orbital (r in Bohr radii). Every cloud everywhere is drawn at
 * one scale (REACH), so sizes can be compared. Shells 1 to 3.
 *
 *   Clouds.sample('2p', i, n) -> Float32Array of x, y, z
 *   Clouds.inside('2p', i, x, y, z) -> is the point inside the 90% boundary?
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

  /* ---- the 90% boundary */
  var EDGE = 0.9, bounds = {}, meshes = {};
  /* { m: least angular density inside, out(a2): how far the surface is where the angular density is a2 } */
  function bound(s, o) {
    /* the fifth d orbital has a shape of its own */
    var key = s + (o === 4 ? 'z' : ''), Y = ANG[s[1]][o === 4 ? 4 : 0];
    if (bounds[key]) return bounds[key];
    var q = radii(s), i;
    if (s[1] === 's') {
      for (i = 0; q.c[i] < EDGE * q.t; i++);
      var R90 = i * q.dr;
      return (bounds[key] = { m: 0, out: function () { return R90; }, from: function () { return 0; } });
    }
    /* outward from the outermost peak the radial density only falls */
    var d = [], n = Math.round(60 / q.dr), k = n;
    for (i = 0; i <= n; i++) { var v = R[s](i * q.dr); d.push(v * v); }
    while (k > 1 && d[k - 1] >= d[k]) k--;
    function out(a2, m) {
      var want = d[k] * m / a2, lo = k, hi = n;
      while (hi - lo > 1) { var c = (lo + hi) >> 1; if (d[c] > want) lo = c; else hi = c; }
      return lo * q.dr;
    }
    /* where a d lobe closes, on the side of the nucleus */
    function from(a2, m) {
      if (s[1] !== 'd') return 0;
      var want = d[k] * m / a2, lo = 0, hi = k;
      while (hi - lo > 1) { var c = (lo + hi) >> 1; if (d[c] > want) hi = c; else lo = c; }
      return hi * q.dr;
    }
    /* the share inside, over directions spread evenly on a sphere */
    var A = [], N = 3000, all = 0;
    for (i = 0; i < N; i++) { var z = 1 - (2 * i + 1) / N, w = Math.sqrt(1 - z * z), f = i * 2.399963, a = Y(w * Math.cos(f), w * Math.sin(f), z); A.push(a * a); all += a * a; }
    function share(m) { return A.reduce(function (t, a) { return a < m ? t : t + a * (q.c[Math.round(out(a, m) / q.dr)] - q.c[Math.round(from(a, m) / q.dr)]) / q.t; }, 0) / all; }
    var lo = 1e-5, hi = 0.9;
    for (i = 0; i < 22; i++) { var mid = (lo + hi) / 2; if (share(mid) > EDGE) lo = mid; else hi = mid; }
    return (bounds[key] = { m: lo, out: function (a2) { return out(a2, lo); }, from: function (a2) { return from(a2, lo); } });
  }
  function inside(s, i, x, y, z) {
    var r = Math.sqrt(x * x + y * y + z * z) || 1e-9, a = ANG[s[1]][i](x / r, y / r, z / r), b = bound(s, i);
    return a * a >= b.m && r <= b.out(a * a) && r >= b.from(a * a);
  }
  /* how bright a surface facing each way is, 32 by 32 over the ball, rows from the bottom up: baked in Blender by build/light.py */
  var LIGHT = 'XmJiX19fX1tbW1hfX1taWVhYWVhYW1lZWVdXV1dXV1peXmJiX19fX1tbWF9fW1pZWFhZWFhbWVlXV1dXV1daWmVeXmJiX19fW1tYXVhVWVlXV1VVWFtZWVdXV1dXWlpaZWVeXmJiX19XVV1gXVhYWVpZWVlYWFhXV1dXV1paWlpmZWVeXmJiYF5dXl5eXVpeX1xZWltYVldZV1daWlpaW2ZmZWVeXmJfZGFiYWFjY2JgXltbW1pYV1hYWlpaWltbZmZmZWViZWJnZ2loZmZnZV9eXV1cXVpXWVpcWlpbW1tvZmZmZ2hoaGhobm9sa2lnY2JgX15fWlhZWltbW1tbW29vZ2dvb29xcG9ycnBvbWtoZ2VkYWBeW1lZWFdXV1tbb29vb3Z4dnZ4eHd3dXJxcm5ra21nY2FeXFpYWlxbW1t0dHR5foB+enx7enp5d3Z3cm1tcGllY19eXVtbW1dXV3Z2dnt/f4CDg4CAgYB8eXh2cG5vaWhmY2BfW1lYW1tYdnZ7foOHhoeHgoGCg4GAf3x4dXJtbmxlX19dXFpZWFh7e4SFiYyKi4yKiouJh4aDfnx6d3FvbGdgYGFeWldYWH9/iomOkI6RkZCPj42KioaBgn98d3Jva2RjYl1bWV1dhISMkpSSkpaXmZiUkpKRjoaGhH15dnJwamdlX1xdXFyHh4yTlZianZ2goJiXmJmVjYqGf3t5dnZvamZgXltXV4yMlpmcoZ+ipKanoJ6foJ2Sj4qEf316eHJrZ2NhX1hYkpKanaClo6SprK2pp6eloJaVk4qDgXx2cW1qZGFhXFyTk5mdoqeoqK2wsbKzsKignJqXjYeDf3hwbGtoYWJbW5OTm6Gnp6qusrW0s7Oxq6Cdm5eTjoR+e3Nub2xiW1tbmJiYmqWkpayytLa0sbCuopydl5OQiYR/dnFybGNfX1+VlZWUoKiqq7S3trSytLapoJ6Zko+Nh352cnRqY19fX5WVlZ6gp6qrsrm4tLOztq+mo5uTkJGIfnl0dG1mX19flZiYmKCsrq+ztLe3trOzsaahnZiWlIiDfnh3bmJiYl+YmJiYmKiytba0tLazrq+tp6Kem5eTiIJ+e3JsYmJiYpiYmJiYm6usrrKwsa2oqKinoJyZk4yGgXl2amxsYmJimJiYmJubqaiqrq2traupp6aemJWOh3t9dW9qamxsYmKYmJibm6mpoaOqraqoqKemn5qYkoqMgnVyb29qamxsYpiYm5upqaGho6SnoqOkoJ6Wko+Sk457dXJyb29qamxsmJubqamhoaGkpKeilZ2cl5iOkpKTjnt7cnJyb29qamybm6mpoaGhpKSkp5WVnZyXmI6SkpKOe3t7cnJyb29qag==', lightMap = null;
  function light(nx, ny) {
    if (!lightMap) lightMap = atob(LIGHT);
    var x = Math.max(0, Math.min(30.99, (nx + 1) * 16 - 0.5)), y = Math.max(0, Math.min(30.99, (ny + 1) * 16 - 0.5)), i = x | 0, j = y | 0, u = x - i, v = y - j, at = j * 32 + i;
    return ((lightMap.charCodeAt(at) * (1 - u) + lightMap.charCodeAt(at + 1) * u) * (1 - v) + (lightMap.charCodeAt(at + 32) * (1 - u) + lightMap.charCodeAt(at + 33) * u) * v) / 128;
  }
  /* the surface as quads: each lobe is swept out from its own axis */
  var H = Math.SQRT1_2;
  var AXES = {
    p: [[[1, 0, 0]], [[0, 1, 0]], [[0, 0, 1]]],
    d: [[[H, H, 0], [H, -H, 0]], [[H, 0, H], [H, 0, -H]], [[0, H, H], [0, H, -H]], [[1, 0, 0], [0, 1, 0]], [[0, 1, 0]]]
  };
  function mesh(s, i) {
    if (meshes[s + i]) return meshes[s + i];
    var b = bound(s, i), ang = ANG[s[1]][i], V = [], Q = [], O, pieces = [], dim = [];
    function grid(rows, cols, at) {
      var base = V.length;
      for (var u = 0; u <= rows; u++) for (var v = 0; v < cols; v++) V.push(at(u / rows, 2 * Math.PI * v / cols));
      for (u = 0; u < rows; u++) for (v = 0; v < cols; v++) { var w = (v + 1) % cols; Q.push([base + u * cols + v, base + u * cols + w, base + (u + 1) * cols + w, base + (u + 1) * cols + v]); }
      return base;
    }
    /* how far from its axis a lobe reaches; the sign keeps the search out of the next lobe */
    function edge(dir) {
      var lo = 0, hi = Math.PI / 2, sign = ang.apply(null, dir(0)) < 0 ? -1 : 1, least = Math.sqrt(b.m);
      for (var k = 0; k < 24; k++) { var m = (lo + hi) / 2; if (sign * ang.apply(null, dir(m)) >= least) lo = m; else hi = m; }
      return lo;
    }
    /* less light reaches the crease where two lobes face each other */
    function put(d, inner) { var a = ang(d[0], d[1], d[2]); dim.push(s[1] === 's' ? 1 : 0.62 + 0.38 * Math.min(1, 1.6 * a * a)); var r = b[inner ? 'from' : 'out'](Math.max(b.m, a * a)); return [d[0] * r, d[1] * r, d[2] * r]; }
    function close(from, cols) { V.push([0, 0, 0]); dim.push(0.62); O = V.length - 1; for (var v = 0; v < cols; v++) Q.push([from + v, from + (v + 1) % cols, O, O]); }
    /* every closed piece wound the same way (its signed volume positive), so faces turned away can be skipped */
    function wind(from) {
      var vol = 0;
      for (var k = from; k < Q.length; k++) for (var t = 1; t < 3; t++) { var a = V[Q[k][0]], c = cross(V[Q[k][t]], V[Q[k][t + 1]]); vol += a[0] * c[0] + a[1] * c[1] + a[2] * c[2]; }
      if (vol < 0) for (k = from; k < Q.length; k++) { var q = Q[k]; Q[k] = q[2] === q[3] ? [q[1], q[0], q[2], q[2]] : [q[3], q[2], q[1], q[0]]; }
      pieces.push([from, Q.length]);
    }
    if (s[1] === 's') {
      grid(28, 56, function (u, f) { var t = Math.PI * u; return put([Math.sin(t) * Math.cos(f), Math.cos(t), Math.sin(t) * Math.sin(f)]); });
      wind(0);
    } else {
      AXES[s[1]][i].forEach(function (ax) {
        [1, -1].forEach(function (sg) {
          var a = ax.map(function (x) { return x * sg; }), e = Math.abs(a[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
          var p = cross(a, e), l = Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2]); p = p.map(function (x) { return x / l; });
          var q = cross(a, p), rows = 14, cols = 40, start = Q.length;
          var d = s[1] === 'd';
          /* out from the axis to the edge, and for a d lobe back along the inside */
          var base = grid(d ? 2 * rows : rows, cols, function (u, f) {
            function dir(t) { return a.map(function (x, j) { return x * Math.cos(t) + Math.sin(t) * (p[j] * Math.cos(f) + q[j] * Math.sin(f)); }); }
            return put(dir(edge(dir) * Math.sin(u * Math.PI / (d ? 1 : 2))), d && u > 0.5);
          });
          if (!d) close(base + rows * cols, cols);
          wind(start);
        });
      });
      /* the ring around the middle of the fifth d orbital */
      if (s[1] === 'd' && i === 4 && b.m < 0.25) {
        var top = edge(function (t) { return [Math.cos(t), Math.sin(t), 0]; }), C = 40;
        var ringQ = Q.length;
        grid(24, C, function (u, f) { var t = -top * Math.cos(2 * Math.PI * u); return put([Math.cos(t) * Math.cos(f), Math.sin(t), Math.cos(t) * Math.sin(f)], u > 0.5); });
        wind(ringQ);
      }
    }
    /* a direction for the light at each corner: the average of the faces around it, pointing outward */
    var normal = V.map(function () { return [0, 0, 0]; });
    Q.forEach(function (q) {
      var a = V[q[0]], b = V[q[1]], c = V[q[2]], d = V[q[3]], n = cross([c[0] - a[0], c[1] - a[1], c[2] - a[2]], [d[0] - b[0], d[1] - b[1], d[2] - b[2]]);
      if (q[3] === q[2]) n = cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]);
      q.forEach(function (j) { for (var x = 0; x < 3; x++) normal[j][x] += n[x]; });
    });
    normal = normal.map(function (n, j) {
      var l = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]) || 1;
      return [n[0] / l, n[1] / l, n[2] / l];
    });
    return (meshes[s + i] = { v: V, q: Q, n: normal, dim: dim, pieces: pieces });
  }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

  function still() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* how fast a lobe thickens in from its edge, how much the nearer lobe wins, how much bright light whitens */
  var MIST = 2.6, NEAR = 5, GLOW = 0.7;
  function view(o) {
    o = o || {};
    var SZ = 300, k = 2;
    var cv = h('canvas', { class: 'cloud', width: SZ * k, height: SZ * k, role: 'img', tabindex: o.still ? null : '0' });
    /* the surfaces are soft, so they are worked out at a lower resolution and scaled up smoothly */
    var FINE = 400, QUICK = 200, Z = FINE, lay = document.createElement('canvas'), pix;
    /* QUICK while something moves, FINE once it is still */
    function detail(n) { if (pix && Z === n) return; Z = n; lay.width = lay.height = n; pix = lay.getContext('2d').createImageData(n, n); }
    detail(FINE);
    var front = new Float32Array(Z * Z), thick = new Float32Array(Z * Z), lit = new Float32Array(Z * Z);
    var sum = new Float32Array(4 * Z * Z), clear = new Float32Array(Z * Z), most = new Float32Array(Z * Z);
    var yaw = -0.5, pitch = 0.35, list = [], part = 1, raf = 0;
    function color(name) { return getComputedStyle(cv).getPropertyValue(name).trim() || '#456'; }
    function paint() {
      var g = cv.getContext('2d'), S = SZ * k, f = S / 2 / REACH, d = Math.max(1, 1.15 * k);
      var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      g.clearRect(0, 0, S, S);
      /* one neutral colour in a still picture, where a colour would tell the shape */
      function tint(c) { return o.still ? '#5b86a8' : color(c.s[1] === 'p' && c.i ? '--p' + (c.i + 1) : '--' + c.s[1]); }
      function turned(p) { var Z = cy * p[2] - sy * p[0]; return [cy * p[0] + sy * p[2], cp * p[1] - sp * Z, cp * Z + sp * p[1]]; }
      /* The surfaces, one subshell at a time, the biggest first. Each lobe is see-through and thins out to nothing at its edge,
         as if it were filled with mist; where lobes overlap their colours blend, the nearer one the stronger, so there is no hard line. */
      function surfaces(alpha) {
        var subs = {}, e = Z / 2 / REACH;
        list.forEach(function (c) { (subs[c.s] = subs[c.s] || []).push(c); });
        Object.keys(subs).sort(function (a, b) { return b[0] - a[0] || (a[1] < b[1] ? 1 : -1); }).forEach(function (s) {
          sum.fill(0); clear.fill(1); most.fill(0);
          var size = 0; mesh(s, 0).v.forEach(function (p) { size = Math.max(size, Math.abs(p[0]), Math.abs(p[1]), Math.abs(p[2])); });
          subs[s].forEach(function (c) {
            var m = mesh(c.s, c.i), hex = tint(c).replace('#', ''), rgb = [0, 2, 4].map(function (x) { return parseInt(hex.substr(x, 2), 16); });
            var v = m.v.map(function (p, j) { var t = turned(p), n = turned(m.n[j]); return [Z / 2 + t[0] * e + 0.013, Z / 2 - t[1] * e + 0.017, t[2], light(n[0], n[1]) * m.dim[j]]; });
            m.pieces.forEach(function (pc) {
              var b = [Z, Z, 0, 0], k;
              for (k = pc[0]; k < pc[1]; k++) m.q[k].forEach(function (x) { var p = v[x]; b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); });
              b = [Math.max(0, b[0] | 0), Math.max(0, b[1] | 0), Math.min(Z - 1, Math.ceil(b[2])), Math.min(Z - 1, Math.ceil(b[3]))];
              for (var y = b[1]; y <= b[3]; y++) { front.fill(-1e9, y * Z + b[0], y * Z + b[2] + 1); thick.fill(0, y * Z + b[0], y * Z + b[2] + 1); }
              for (k = pc[0]; k < pc[1]; k++) { var q = m.q[k]; fill(v[q[0]], v[q[1]], v[q[2]]); if (q[3] !== q[2]) fill(v[q[0]], v[q[2]], v[q[3]]); }
              for (y = b[1]; y <= b[3]; y++) for (var x = b[0]; x <= b[2]; x++) {
                var at = y * Z + x;
                if (thick[at] <= 0) continue;
                var a = alpha * (1 - Math.exp(-Math.pow(thick[at] / size * MIST, 1.7))), w = a * Math.exp(NEAR * front[at] / size), L = lit[at];
                clear[at] *= 1 - a; if (a > most[at]) most[at] = a;
                for (var j = 0; j < 3; j++) sum[4 * at + j] += w * (L < 1 ? rgb[j] * (0.45 + 0.55 * L) : rgb[j] + (255 - rgb[j]) * Math.min(1, (L - 1) * GLOW));
                sum[4 * at + 3] += w;
              }
            });
          });
          for (var at = 0; at < Z * Z; at++) {
            var t = sum[4 * at + 3], o4 = 4 * at;
            if (!t) { pix.data[o4 + 3] = 0; continue; }
            pix.data[o4] = sum[o4] / t; pix.data[o4 + 1] = sum[o4 + 1] / t; pix.data[o4 + 2] = sum[o4 + 2] / t; 
            /* two lobes, one behind the other, are only a little denser than one */
            pix.data[o4 + 3] = 255 * (most[at] + 0.3 * (1 - clear[at] - most[at]));
          }
          lay.getContext('2d').putImageData(pix, 0, 0);
          g.globalAlpha = 1; g.imageSmoothingQuality = 'high'; g.drawImage(lay, 0, 0, S, S);
        });
      }
      /* the dots, in turns of 250, so that no orbital covers the others */
      function cloud() {
      g.globalAlpha = 0.6;
      var each = list.length > 1 ? 2500 : DOTS;
      for (var from = 0; from < each * Math.min(1, part); from += 250) list.forEach(function (c) {
        var a = sample(c.s, c.i), n = Math.min(from + 250, Math.floor(each * part));
        g.fillStyle = tint(c);
        for (var j = from; j < n; j++) {
          var t = turned([a[3 * j], a[3 * j + 1], a[3 * j + 2]]);
          g.fillRect(S / 2 + t[0] * f, S / 2 - t[1] * f, d, d);
        }
      });
      }
      /* one orbital: see through to the dots; several: denser, so that each keeps its shape */
      if (list.length > 1) { cloud(); surfaces(0.86); } else { if (part > 0.5) surfaces(0.62 * Math.min(1, 2 * part - 1)); cloud(); }
      g.globalAlpha = 1;
      g.fillStyle = color('--bad');
      g.beginPath(); g.arc(S / 2, S / 2, 2.4 * k, 0, 7); g.fill();
    }
    /* one triangle of one lobe: how near its front is, how much light falls there, and how thick the lobe is behind each pixel */
    function fill(a, b, c) {
      var den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
      if (Math.abs(den) < 1e-9) return;
      /* y runs down the canvas, so a face turned to the reader comes out negative */
      var near = den < 0;
      var x0 = Math.max(0, Math.ceil(Math.min(a[0], b[0], c[0]))), x1 = Math.min(Z - 1, Math.floor(Math.max(a[0], b[0], c[0])));
      var y0 = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]))), y1 = Math.min(Z - 1, Math.floor(Math.max(a[1], b[1], c[1])));
      for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
        var u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / den, w = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / den, t = 1 - u - w;
        if (u < 0 || w < 0 || t < 0) continue;
        var z = u * a[2] + w * b[2] + t * c[2], at = y * Z + x;
        if (!near) { thick[at] -= z; continue; }
        thick[at] += z;
        if (z > front[at]) { front[at] = z; lit[at] = u * a[3] + w * b[3] + t * c[3]; }
      }
    }
    function show(l, build) {
      list = l; cancelAnimationFrame(raf); part = 1; detail(FINE);
      cv.setAttribute('aria-label', (o.label || 'Dot cloud') + ': ' + (l.length ? l.map(function (c) { return 'one ' + c.s + ' orbital, ' + SHAPE[c.s[1]]; }).join('; ') : 'nothing shown'));
      if (!build || still()) { paint(); return; }
      var t0 = null;
      raf = requestAnimationFrame(function tick(t) {
        if (t0 == null) t0 = t;
        /* the dots gather first, then the boundary fades in around them */
        var u = Math.min(1, (t - t0) / 1800); part = Math.min(0.999, u * u); detail(QUICK); paint();
        if (u < 1 && cv.isConnected) raf = requestAnimationFrame(tick); else { part = 1; detail(FINE); paint(); }
      });
    }
    var due = 0;
    function turn(dx, dy, soon) {
      yaw += dx; pitch = Math.max(-1.5, Math.min(1.5, pitch + dy));
      detail(soon ? QUICK : FINE);
      if (!soon) paint(); else if (!due) due = requestAnimationFrame(function () { due = 0; paint(); });
    }
    if (!o.still) {
      var at = null;
      cv.addEventListener('pointerdown', function (e) { at = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener('pointermove', function (e) { if (!at) return; turn((e.clientX - at[0]) * 0.012, (e.clientY - at[1]) * 0.012, true); at = [e.clientX, e.clientY]; });
      ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { if (at) turn(0, 0); at = null; }); });
      cv.addEventListener('keydown', function (e) {
        var d = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }[e.key];
        if (d) { e.preventDefault(); turn(d[0], d[1]); }
      });
    }
    return { el: cv, show: show, turn: turn };
  }
  var SHAPE = { s: 'round', p: 'two lobes on opposite sides of the nucleus', d: 'several lobes' };
  return { sample: sample, inside: inside, bound: bound, light: light, view: view, R: R, REACH: REACH, SHAPE: SHAPE };
})();
