/* nucleus.js: the nucleus drawn from its counts, and a decay played.
 * Shared by both nuclear packages (identical copies).
 *
 * A nucleus is packed protons (filled, with a plus sign) and neutrons (grey),
 * laid out on a sunflower spiral so any count packs into a round nucleus; the
 * protons are spread evenly through it. The counts are written on the
 * picture, under the nucleus, with a sample of each kind beside the words.
 *
 *   Nucleus.atom(p, n, e, opts)       a nucleus with its electrons around it (review)
 *   Nucleus.mini(p, n)                a small nucleus, no words (picture choices)
 *   Nucleus.scene(host, parent, mode, opts)
 *       parent { A, Z, sym }, mode 'a' or 'b'. Shows the parent; Play gives off
 *       the particle: an alpha particle (2 protons and 2 neutrons) breaks off
 *       and leaves, or one neutron becomes a proton and the electron leaves.
 *       opts: { locked, end, onDone, caption } (end: start at the finished state)
 *       Reduced motion: Play shows the finished state at once (before and after stills).
 */
var Nucleus = (function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var GOLD = Math.PI * (3 - Math.sqrt(5));

  function s(tag, attrs, kids) {
    var n = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function reduced() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  /* Sunflower positions, in units of one nucleon radius. */
  function spiral(count) {
    var out = [];
    for (var i = 0; i < count; i++) {
      var r = 1.1 * Math.sqrt(i + 0.5), t = i * GOLD;
      out.push({ x: r * Math.cos(t), y: r * Math.sin(t) });
    }
    return out;
  }
  function radiusOf(count) { return count ? 1.1 * Math.sqrt(count) + 1 : 0; }
  /* proton or neutron for each place: mixed through the nucleus at random, the
     same way every time for the same nucleus (a fixed seed). An even spread in
     spiral order would draw the protons as spiral arms. */
  function kinds(p, n) {
    var out = [];
    for (var i = 0; i < p + n; i++) out.push(i < p ? 'p' : 'n');
    return UI.shuffle(out, UI.rng(p * 1009 + n * 7 + 3));
  }
  function rnFor(count, R) { return Math.min(9, R / radiusOf(Math.max(count, 1))); }

  function nucleon(kind, rn) {
    var g = s('g', { class: 'nucleon ' + kind });
    g.appendChild(s('circle', { r: rn.toFixed(2) }));
    if (kind === 'p' && rn >= 2.4) g.appendChild(s('path', { class: 'plus', d: 'M' + (-rn * 0.5) + ' 0h' + rn + 'M0 ' + (-rn * 0.5) + 'v' + rn, 'stroke-width': Math.max(1, rn * 0.28).toFixed(2) }));
    return g;
  }
  function setKind(g, kind, rn) {
    g.setAttribute('class', 'nucleon ' + kind);
    var plus = g.querySelector('.plus');
    if (kind === 'p' && !plus && rn >= 2.4) g.appendChild(s('path', { class: 'plus', d: 'M' + (-rn * 0.5) + ' 0h' + rn + 'M0 ' + (-rn * 0.5) + 'v' + rn, 'stroke-width': Math.max(1, rn * 0.28).toFixed(2) }));
    if (kind === 'n' && plus) plus.parentNode.removeChild(plus);
  }
  function place(g, x, y) { g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); }

  /* A static packed nucleus centred at (cx, cy). */
  function packed(p, n, cx, cy, R) {
    var g = s('g', { class: 'nucleus' });
    var count = p + n, rn = rnFor(count, R), pos = spiral(count), k = kinds(p, n);
    for (var i = 0; i < count; i++) { var c = nucleon(k[i], rn); place(c, cx + pos[i].x * rn, cy + pos[i].y * rn); g.appendChild(c); }
    return g;
  }

  /* "84 protons" and "126 neutrons", each with a sample beside it. */
  function counts(cx, y, items) {
    var g = s('g', { class: 'counts' });
    items.forEach(function (it, i) {
      var yy = y + i * 21;
      var t = s('text', { x: cx - 30, y: yy + 5, class: 'count-text' }, [it.text]);
      var sw = it.kind === 'e' ? s('circle', { cx: cx - 42, cy: yy, r: 4, class: 'electron' }) : nucleon(it.kind, 6.5);
      if (it.kind !== 'e') place(sw, cx - 42, yy);
      g.appendChild(sw); g.appendChild(t);
    });
    return g;
  }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  /* The nuclear symbol drawn in SVG: mass number over atomic number, then the symbol. */
  function symbol(x, y, A, Z, sym, cls) {
    var g = s('g', { class: 'svg-nuc' + (cls ? ' ' + cls : '') });
    g.appendChild(s('text', { x: x - 2, y: y - 9, 'text-anchor': 'end', class: 'nuc-small' }, [String(A)]));
    g.appendChild(s('text', { x: x - 2, y: y + 10, 'text-anchor': 'end', class: 'nuc-small' }, [Nuc.num(Z)]));
    g.appendChild(s('text', { x: x, y: y + 9, class: 'nuc-big' }, [sym]));
    return g;
  }

  /* --------------------------------------------------------- atom (review) */
  function atom(p, n, e, opts) {
    opts = opts || {};
    var W = 300, H = 250, cx = 150, cy = 100, R = 46;
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'nuc-svg atom-svg', role: 'img',
      'aria-label': 'An atom: a nucleus of ' + plural(p, 'proton', 'protons') + ' and ' + plural(n, 'neutron', 'neutrons') + ', with ' + plural(e, 'electron', 'electrons') + ' around it' });
    svg.appendChild(s('circle', { cx: cx, cy: cy, r: 92, class: 'cloud' }));
    /* electrons scattered evenly through the cloud */
    for (var i = 0; i < e; i++) {
      var f = (i + 0.5) / e, rr = Math.sqrt(0.36 + 0.64 * f) * 86, t = i * GOLD;
      svg.appendChild(s('circle', { cx: (cx + rr * Math.cos(t)).toFixed(1), cy: (cy + rr * Math.sin(t)).toFixed(1), r: 2.6, class: 'electron' }));
    }
    svg.appendChild(packed(p, n, cx, cy, Math.min(R + 4, 26 + 1.5 * Math.sqrt(p + n))));
    svg.appendChild(counts(cx - 50, 206, [{ kind: 'p', text: plural(p, 'proton', 'protons') }, { kind: 'n', text: plural(n, 'neutron', 'neutrons') }]));
    svg.appendChild(counts(cx + 70, 206, [{ kind: 'e', text: plural(e, 'electron', 'electrons') }]));
    return svg;
  }

  /* --------------------------------------------------- mini (pictures as choices) */
  function mini(p, n) {
    var svg = s('svg', { viewBox: '0 0 120 120', class: 'nuc-svg mini-svg', role: 'img', 'aria-label': 'A nucleus of ' + plural(p, 'proton', 'protons') + ' and ' + plural(n, 'neutron', 'neutrons') });
    svg.appendChild(packed(p, n, 60, 60, Math.min(52, 9 + 7 * Math.sqrt(p + n))));
    return svg;
  }

  /* ------------------------------------------- a still nucleus with its words
     o: { A, Z, sym }; opts.hide: no name or symbol (the question asks for them) */
  function still(o, opts) {
    opts = opts || {};
    var W = 240, H = 250, cx = 120, cy = 118, R = 62;
    var nn = o.A - o.Z, sym = o.sym || Nuc.symOf(o.Z);
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'nuc-svg still-svg', role: 'img',
      'aria-label': (opts.hide ? 'A nucleus' : Nuc.say(o.A, o.Z, sym)) + ': ' + plural(o.Z, 'proton', 'protons') + ' and ' + plural(nn, 'neutron', 'neutrons') });
    if (!opts.hide) {
      svg.appendChild(s('text', { x: cx, y: 16, 'text-anchor': 'middle', class: 'scene-cap' }, [(opts.role ? opts.role + ': ' : '') + Nuc.el(o.Z).name + '-' + o.A]));
      svg.appendChild(symbol(cx - 6, 44, o.A, o.Z, sym));
    }
    svg.appendChild(packed(o.Z, nn, cx, opts.hide ? cy - 22 : cy, R));
    svg.appendChild(counts(cx, opts.hide ? 186 : 206, [{ kind: 'p', text: plural(o.Z, 'proton', 'protons') }, { kind: 'n', text: plural(nn, 'neutron', 'neutrons') }]));
    return svg;
  }

  /* the particle on its own: the alpha particle's 2 + 2, or the electron */
  function particlePic(mode) {
    var pa = Nuc.PARTICLE[mode];
    var svg = s('svg', { viewBox: '0 0 150 250', class: 'nuc-svg particle-svg', role: 'img',
      'aria-label': mode === 'a' ? 'An alpha particle, helium-4: 2 protons and 2 neutrons' : 'A beta particle: an electron, mass number 0, atomic number minus 1' });
    svg.appendChild(s('text', { x: 75, y: 16, 'text-anchor': 'middle', class: 'scene-cap' }, [mode === 'a' ? 'Alpha particle' : 'Beta particle']));
    svg.appendChild(symbol(69, 44, pa.A, pa.Z, pa.sym, 'particle-sym'));
    if (mode === 'a') {
      svg.appendChild(packed(2, 2, 75, 118, 20));
      svg.appendChild(counts(80, 206, [{ kind: 'p', text: '2 protons' }, { kind: 'n', text: '2 neutrons' }]));
    } else {
      svg.appendChild(s('g', { class: 'beta-e', transform: 'translate(75 118)' }, [s('circle', { r: 7, class: 'electron' }), s('path', { d: 'M-3.5 0h7', class: 'minus' })]));
      svg.appendChild(counts(80, 206, [{ kind: 'e', text: '1 electron' }]));
    }
    return svg;
  }

  /* a big nuclear symbol beside its nucleus, drawn without counts (the question asks for them) */
  function symbolPic(o, opts) {
    opts = opts || {};
    var svg = s('svg', { viewBox: opts.bare ? '0 0 170 120' : '0 0 330 140', class: 'nuc-svg sym-svg', role: 'img',
      'aria-label': Nuc.say(o.A, o.Z, o.sym) + (opts.charge ? ', charge ' + opts.charge : '') });
    var g = s('g', { class: 'svg-nuc big' });
    g.appendChild(s('text', { x: 66, y: 52, 'text-anchor': 'end', class: 'nuc-small' }, [String(o.A)]));
    g.appendChild(s('text', { x: 66, y: 92, 'text-anchor': 'end', class: 'nuc-small' }, [String(o.Z)]));
    g.appendChild(s('text', { x: 70, y: 90, class: 'nuc-big' }, [o.sym || Nuc.symOf(o.Z)]));
    if (opts.charge) g.appendChild(s('text', { x: 70 + 26 * (o.sym || Nuc.symOf(o.Z)).length + 4, y: 52, class: 'nuc-small' }, [opts.charge]));
    svg.appendChild(g);
    if (!opts.bare) svg.appendChild(packed(o.Z, o.A - o.Z, 255, 70, 62));
    return svg;
  }

  /* ----------------------------------------------------------- decay scene */
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  function span(t, a, b) { return ease((t - a) / (b - a)); }

  function scene(host, parent, mode, opts) {
    opts = opts || {};
    var pa = Nuc.PARTICLE[mode];
    var d = { A: parent.A - pa.A, Z: parent.Z - pa.Z };
    d.sym = Nuc.symOf(d.Z);
    var W = 480, H = 262, cx = 150, cy = 138, R = 64, px = 382;
    var P = parent.Z, N = parent.A - parent.Z, count = parent.A;
    var rn = rnFor(count, R), pos = spiral(count), k = kinds(P, N);
    var svg = s('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'nuc-svg scene-svg', role: 'img' });
    var bodies = [];
    var nucG = s('g', { class: 'nucleus' });
    for (var i = 0; i < count; i++) {
      var g = nucleon(k[i], rn);
      bodies.push({ g: g, kind: k[i], x0: cx + pos[i].x * rn, y0: cy + pos[i].y * rn });
      nucG.appendChild(g);
    }
    /* who leaves: alpha, the two protons and two neutrons nearest the right edge; beta, the neutron nearest it */
    function nearest(kind, howMany) {
      return bodies.map(function (b, i) { return { i: i, d: Math.pow(b.x0 - (cx + R), 2) + Math.pow(b.y0 - cy, 2), kind: b.kind }; })
        .filter(function (o) { return o.kind === kind; }).sort(function (a, b) { return a.d - b.d; }).slice(0, howMany).map(function (o) { return o.i; });
    }
    var leave = mode === 'a' ? nearest('p', 2).concat(nearest('n', 2)) : nearest('n', 1);
    var stay = bodies.map(function (b, i) { return i; }).filter(function (i) { return leave.indexOf(i) < 0; });
    /* where the rest settle after an alpha particle leaves */
    var after = spiral(stay.length);
    stay.forEach(function (i, j) { bodies[i].x1 = cx + after[j].x * rn; bodies[i].y1 = cy + after[j].y * rn; });
    var cluster = spiral(4);
    if (mode === 'a') leave.forEach(function (i, j) { bodies[i].cx = cluster[j].x * rn; bodies[i].cy = cluster[j].y * rn; });

    var rings = s('g', { class: 'leave-rings' });
    leave.forEach(function () { rings.appendChild(s('circle', { r: (rn + 3).toFixed(1), class: 'leave-ring' })); });
    var electron = s('g', { class: 'beta-e' }, [s('circle', { r: 5, class: 'electron' }), s('path', { d: 'M-2.6 0h5.2', class: 'minus' })]);
    var flash = s('circle', { cx: cx, cy: cy, r: R + 10, class: 'flash' });

    /* words on the picture */
    var capTop = s('text', { x: cx, y: 16, 'text-anchor': 'middle', class: 'scene-cap' });
    var symHost = s('g');
    var cnt = s('g');
    var pCap = s('text', { x: px, y: 16, 'text-anchor': 'middle', class: 'scene-cap' }, [mode === 'a' ? 'Alpha particle' : 'Beta particle']);
    var pSym = symbol(px - 4, 46, pa.A, pa.Z, pa.sym, 'particle-sym');
    var pCnt = mode === 'a' ? counts(px, 218, [{ kind: 'p', text: '2 protons' }, { kind: 'n', text: '2 neutrons' }])
                            : counts(px, 218, [{ kind: 'e', text: '1 electron' }]);
    var arrow = s('path', { d: 'M' + (cx + R + 22) + ' ' + cy + 'H' + (px - 30), class: 'scene-arrow', 'marker-end': 'url(#arr)' });
    var defs = s('defs', null, [s('marker', { id: 'arr', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, [s('path', { d: 'M0 0L10 5L0 10z', class: 'arrow-head' })])]);
    [defs, flash, nucG, rings, electron, arrow, capTop, symHost, cnt, pCap, pSym, pCnt].forEach(function (x) { svg.appendChild(x); });

    var shownT = -1, phase = '';
    function words(done) {
      var cur = done ? d : parent;
      var nn = done ? d.A - d.Z : N;
      var key = done ? 'd' : 'p';
      if (phase === key) return;
      phase = key;
      capTop.textContent = (done ? 'Daughter: ' : 'Parent: ') + Nuc.el(cur.Z).name + '-' + cur.A;
      symHost.innerHTML = ''; symHost.appendChild(symbol(cx - 6, 46, cur.A, cur.Z, cur.sym));
      cnt.innerHTML = ''; cnt.appendChild(counts(cx, 218, [{ kind: 'p', text: plural(cur.Z, 'proton', 'protons') }, { kind: 'n', text: plural(nn, 'neutron', 'neutrons') }]));
      svg.setAttribute('aria-label', done
        ? Nuc.say(parent.A, parent.Z, parent.sym) + ' gave off ' + (mode === 'a' ? 'an alpha particle, 2 protons and 2 neutrons' : 'a beta particle: a neutron became a proton and the electron left') +
          '. The daughter is ' + Nuc.say(d.A, d.Z, d.sym) + ', with ' + plural(d.Z, 'proton', 'protons') + ' and ' + plural(nn, 'neutron', 'neutrons') + '.'
        : 'The parent, ' + Nuc.say(parent.A, parent.Z, parent.sym) + ': ' + plural(P, 'proton', 'protons') + ' and ' + plural(N, 'neutron', 'neutrons') + '.');
    }

    function render(t) {
      shownT = t;
      var go = mode === 'a' ? span(t, 0.28, 0.42) : 0;
      var fly = mode === 'a' ? span(t, 0.42, 0.88) : span(t, 0.4, 0.85);
      var settle = span(t, 0.42, 0.75);
      bodies.forEach(function (b, i) {
        var li = leave.indexOf(i);
        if (li >= 0 && mode === 'a') {
          var gx = cx + R + rn * 2.2 + b.cx, gy = cy + b.cy;
          var x = b.x0 + (gx - b.x0) * go, y = b.y0 + (gy - b.y0) * go;
          x += (px + b.cx - gx) * fly;
          place(b.g, x, y);
        } else if (mode === 'a' && li < 0) {
          place(b.g, b.x0 + (b.x1 - b.x0) * settle, b.y0 + (b.y1 - b.y0) * settle);
        } else {
          place(b.g, b.x0, b.y0);
        }
      });
      /* rings mark who is about to leave or change */
      var ringOn = t > 0 && t < 0.42;
      rings.style.display = ringOn ? '' : 'none';
      leave.forEach(function (i, j) {
        var c = rings.children[j], tr = bodies[i].g.getAttribute('transform');
        c.setAttribute('transform', tr);
        c.setAttribute('r', (rn + 3 + 2 * Math.sin(t * 40)).toFixed(1));
      });
      if (mode === 'b') {
        var b = bodies[leave[0]];
        setKind(b.g, t >= 0.4 ? 'p' : 'n', rn);
        var on = t >= 0.4;
        electron.style.display = on ? '' : 'none';
        if (on) place(electron, b.x0 + (px - b.x0) * fly, b.y0 + (cy - b.y0) * fly);
      } else electron.style.display = 'none';
      var flashOn = t > 0.38 && t < 0.6;
      flash.style.opacity = flashOn ? String(0.5 * (1 - Math.abs(t - 0.49) / 0.11)) : '0';
      var particleShown = t >= 0.86;
      pCap.style.display = pSym.style.display = pCnt.style.display = particleShown ? '' : 'none';
      arrow.style.display = particleShown ? '' : 'none';
      words(t >= 0.45);
    }

    var raf = 0, startAt = 0, DUR = 3200, playing = false;
    var play = UI.h('button', { type: 'button', class: 'primary nuc-play', text: 'Play', disabled: !!opts.locked, onclick: function () { run(); } });
    var note = UI.h('p', { class: 'scene-note', text: opts.caption || '' });
    var box = UI.h('div', { class: 'scene' }, [svg, UI.h('div', { class: 'btnrow' }, [play]), note]);
    host.appendChild(box);
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; playing = false; }
    function finish() {
      stop();
      render(1);
      play.textContent = 'Play again';
      if (opts.onDone) opts.onDone();
    }
    function run() {
      if (play.disabled) return;
      stop();
      if (reduced()) { render(1); finish(); return; }
      playing = true;
      startAt = performance.now();
      var tick = function (now) {
        var t = (now - startAt) / DUR;
        if (t >= 1) { finish(); return; }
        render(t);
        raf = requestAnimationFrame(tick);
      };
      render(0);
      raf = requestAnimationFrame(tick);
    }
    render(opts.end ? 1 : 0);
    if (opts.end) play.textContent = 'Play again';
    return {
      el: box, svg: svg, play: run,
      unlock: function () { play.disabled = false; },
      lock: function () { play.disabled = true; },
      reset: function () { stop(); render(0); play.textContent = 'Play'; },
      t: function () { return shownT; }, playing: function () { return playing; },
      destroy: stop
    };
  }

  return { atom: atom, mini: mini, scene: scene, symbol: symbol, still: still, particlePic: particlePic, symbolPic: symbolPic, svgEl: s, kinds: kinds, spiral: spiral, radiusOf: radiusOf };
})();
