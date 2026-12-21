/* draw.js: the 2D drawings, all SVG, all computed from the graph.
 *
 *   mol(m, opts)       a bond-line formula (layout.js), with wedges and
 *                      dashes, double bonds, labels for heteroatoms, and on
 *                      request the H atoms, lone pairs, charges, carbon
 *                      numbers and clickable atoms
 *   scene(items)       several species side by side in one picture (a
 *                      substrate and its nucleophile), for the arrow tool
 *   energy(profile)    a reaction energy diagram
 *
 * Every drawing records where its atoms, bonds and lone pairs ended up
 * (svg._geo), so the curved-arrow tool can start and end arrows on them.
 */

var Draw = (function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var S = 44;                /* px per bond */
  var FONT = 15;

  function el(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (attrs[k] != null) n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  function svg(cls, label) {
    var s = el('svg', { class: cls || 'mol', role: 'img', viewBox: '0 0 10 10' });
    if (label) s.setAttribute('aria-label', label);
    return s;
  }

  function fit(s, box, pad) {
    pad = pad == null ? 12 : pad;
    var x0 = box[0] - pad, y0 = box[1] - pad, w = box[2] - box[0] + 2 * pad, h = box[3] - box[1] + 2 * pad;
    s.setAttribute('viewBox', [x0, y0, w, h].map(function (v) { return v.toFixed(1); }).join(' '));
    s.setAttribute('width', w.toFixed(0));
    s.setAttribute('height', h.toFixed(0));
  }

  function tone(e) { return { H: 'h', C: 'c', N: 'n', O: 'o', F: 'f', S: 's', Cl: 'cl', Br: 'br', I: 'i' }[e] || 'c'; }

  var SUB = { 2: '₂', 3: '₃' };

  /* --------------------------------------------------- bond-line formula */

  /* The text of an atom's label, and which character the bond meets. */
  function labelOf(m, i, L, opts, dirIn) {
    var a = m.atoms[i];
    var ab = L.abbr[i];
    var left = dirIn != null && dirIn > 0.3;   /* the neighbour is to the right: write it backwards */
    if (ab) return { text: left ? ab.left : ab.text, anchorAt: left ? ab.left.length - 1 : 0, alkyl: !!ab.alkyl, el: ab.alkyl ? 'C' : a.el };
    if (a.el === 'C') {
      /* a carbanion's C (cyanide) is written out in a mechanism, so its lone pair shows */
      if (opts.mech && a.charge < 0 && m.lonePairs(i) > 0) return { text: 'C', anchorAt: 0, el: 'C' };
      if (m.atoms.filter(function (x) { return x.el === 'C'; }).length === 1 && !opts.mech) {
        var t = 'C' + (a.h ? 'H' + (SUB[a.h] || '') : '');
        if (left) t = (a.h ? 'H' + (SUB[a.h] || '') : '') + 'C';
        return { text: t, anchorAt: left ? t.length - 1 : 0, el: 'C' };
      }
      return null;
    }
    var hs = a.h ? 'H' + (SUB[a.h] || '') : '';
    if (a.el === 'H') return { text: 'H', anchorAt: 0, el: 'H' };
    var txt = left ? hs + a.el : a.el + hs;
    return { text: txt, anchorAt: left ? hs.length : 0, el: a.el };
  }

  /* opts:
       scale       px per bond (34)
       numbers     carbon numbers (true, or { atom: text })
       letters     { atom: letter }: a large lettered badge beside the atom
       lp          draw lone pairs on these atoms (array) or all (true)
       hot         { atom: cls }   extra class on an atom's label or vertex
       hotBond     { bond: cls }
       pick        atoms drawn as focusable targets: { atom: aria label }
       label       aria-label (default: the name)
       mech        mechanism style (layout.js)
       g, at       draw into group g at offset at (for scenes)
     and for a frame of an animation (play.js):
       layout      positions etc. given (layout.js's shape), not computed
       bondStyle   { bond: { op, dash, op2, dash2 } }  a bond (and the
                   second line of a double bond) fading, or dashed while
                   it breaks or forms
       lpN         { atom: n }   lone pairs drawn, instead of the atom's own
       lpAt        { atom: [[dx, dy]] }  where they go, instead of computed
       chargeOp    { atom: op }  a charge fading in or out               */
  function mol(m, opts) {
    opts = opts || {};
    var sc = opts.scale || S;
    var L = opts.layout || Layout.layout(m, opts);
    var root = opts.g || svg('mol ' + (opts.cls || ''), opts.label != null ? opts.label : describe(m));
    var g = el('g', { class: 'm-g' }, root);
    var off = opts.at || [0, 0];
    var P = {};
    Object.keys(L.pos).forEach(function (i) { P[i] = [off[0] + L.pos[i][0] * sc, off[1] - L.pos[i][1] * sc]; });
    var geo = { P: P, lp: {}, bonds: {}, labels: {}, m: m, L: L };
    var box = [Infinity, Infinity, -Infinity, -Infinity];
    function grow(x, y, r) { r = r || 0; box[0] = Math.min(box[0], x - r); box[1] = Math.min(box[1], y - r); box[2] = Math.max(box[2], x + r); box[3] = Math.max(box[3], y + r); }
    Object.keys(P).forEach(function (i) { grow(P[i][0], P[i][1]); });

    /* labels first (their sizes shorten the bonds) */
    var labels = {};
    Object.keys(P).forEach(function (k) {
      var i = +k;
      var nbs = L.adj[i] || [];
      var dx = 0;
      nbs.forEach(function (x) { if (P[x.j]) dx += (P[x.j][0] - P[i][0]); });
      if (nbs.length) dx /= nbs.length * sc;
      var lab = labelOf(m, i, L, opts, nbs.length === 1 ? dx : null);
      if (lab) labels[i] = lab;
    });

    /* a narrow one-letter label (I) needs less room than Br or OH */
    function shrink(i) { return labels[i] ? (labels[i].text === 'I' ? 0.2 : 0.34) * sc : 0; }

    var gb = el('g', { class: 'm-bonds' }, g);
    m.bonds.forEach(function (b, k) {
      if (!P[b.a] || !P[b.b]) return;
      var a = P[b.a], c = P[b.b];
      var dx = c[0] - a[0], dy = c[1] - a[1], len = Math.hypot(dx, dy) || 1;
      var ux = dx / len, uy = dy / len;
      var s0 = shrink(b.a), s1 = shrink(b.b);
      var p0 = [a[0] + ux * s0, a[1] + uy * s0], p1 = [c[0] - ux * s1, c[1] - uy * s1];
      var cls = 'm-bond' + (opts.hotBond && opts.hotBond[k] ? ' ' + opts.hotBond[k] : '');
      var st = (opts.bondStyle && opts.bondStyle[k]) || {};
      var st2 = { op: st.op2 != null ? st.op2 : st.op, dash: st.op2 != null ? st.dash2 : st.dash };
      var w = st.dash ? null : L.wedge[k];
      geo.bonds[k] = { p0: p0, p1: p1, mid: [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2] };
      if (w) {
        var from = w.from === b.a ? p0 : p1, to = w.from === b.a ? p1 : p0;
        var nx = -(to[1] - from[1]), ny = to[0] - from[0], nl = Math.hypot(nx, ny) || 1;
        nx /= nl; ny /= nl;
        var hw = 0.13 * sc;
        if (w.type === 'w') {
          el('polygon', { class: 'm-wedge' + (opts.hotBond && opts.hotBond[k] ? ' ' + opts.hotBond[k] : ''),
            points: [from, [to[0] + nx * hw, to[1] + ny * hw], [to[0] - nx * hw, to[1] - ny * hw]].map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') }, gb);
        } else {
          var n = 6;
          for (var t = 1; t <= n; t++) {
            var f = t / n, cx = from[0] + (to[0] - from[0]) * f, cy = from[1] + (to[1] - from[1]) * f, hh = hw * f;
            el('line', { class: 'm-hash' + (opts.hotBond && opts.hotBond[k] ? ' ' + opts.hotBond[k] : ''),
              x1: (cx + nx * hh).toFixed(1), y1: (cy + ny * hh).toFixed(1), x2: (cx - nx * hh).toFixed(1), y2: (cy - ny * hh).toFixed(1) }, gb);
          }
        }
        return;
      }
      line(p0, p1, cls, st);
      if (b.order === 3) {
        var tx = -uy * 0.15 * sc, ty = ux * 0.15 * sc;
        line([p0[0] + tx, p0[1] + ty], [p1[0] + tx, p1[1] + ty], cls, st);
        line([p0[0] - tx, p0[1] - ty], [p1[0] - tx, p1[1] - ty], cls, st);
        return;
      }
      if (b.order >= 2) {
        var side = doubleSide(m, L, P, b);
        var nx2 = -uy, ny2 = ux, gap = 0.16 * sc;
        if (side === 0) {
          /* centred: redraw as two lines either side */
          gb.removeChild(gb.lastChild);
          line([p0[0] + nx2 * gap / 2, p0[1] + ny2 * gap / 2], [p1[0] + nx2 * gap / 2, p1[1] + ny2 * gap / 2], cls, st);
          line([p0[0] - nx2 * gap / 2, p0[1] - ny2 * gap / 2], [p1[0] - nx2 * gap / 2, p1[1] - ny2 * gap / 2], cls, st2);
        } else {
          var sh = 0.14 * len;
          var q0 = [p0[0] + ux * (labels[b.a] ? 0 : sh) + nx2 * gap * side, p0[1] + uy * (labels[b.a] ? 0 : sh) + ny2 * gap * side];
          var q1 = [p1[0] - ux * (labels[b.b] ? 0 : sh) + nx2 * gap * side, p1[1] - uy * (labels[b.b] ? 0 : sh) + ny2 * gap * side];
          line(q0, q1, cls, st2);
        }
      }
    });
    function line(p0, p1, cls, st) {
      st = st || {};
      el('line', { class: cls + (st.dash ? ' partial' : ''), x1: p0[0].toFixed(1), y1: p0[1].toFixed(1), x2: p1[0].toFixed(1), y2: p1[1].toFixed(1),
        opacity: st.op != null && st.op < 0.999 ? st.op.toFixed(2) : null }, gb);
    }

    /* atom labels, charges, lone pairs */
    var gl = el('g', { class: 'm-labels' }, g);
    var cw = 0.58 * FONT;
    Object.keys(P).forEach(function (k) {
      var i = +k, a = m.atoms[i], p = P[i];
      var lab = labels[i];
      var hot = opts.hot && opts.hot[i] ? ' ' + opts.hot[i] : '';
      if (lab) {
        var x0 = p[0] - cw * (lab.anchorAt + 0.5);
        /* a marked atom with a label is ringed, so a new atom stands out */
        if (hot) el('ellipse', { cx: (x0 + cw * lab.text.length / 2).toFixed(1), cy: p[1].toFixed(1), rx: (cw * lab.text.length / 2 + 0.2 * sc).toFixed(1), ry: (0.36 * sc).toFixed(1), class: 'm-ring' + hot }, gl);
        var t = el('text', { x: x0.toFixed(1), y: (p[1] + FONT * 0.36).toFixed(1), class: 'm-label tone-' + tone(lab.el) + hot }, gl);
        writeLabel(t, lab.text);
        geo.labels[i] = { x0: x0, x1: x0 + cw * lab.text.length, y: p[1] };
        grow(x0, p[1] - FONT * 0.6); grow(x0 + cw * lab.text.length, p[1] + FONT * 0.5);
      } else if (hot) {
        el('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: (0.16 * sc).toFixed(1), class: 'm-dot' + hot }, gl);
      }
      var wantLp = opts.lp === true ? (a.el !== 'C' && a.el !== 'H') : opts.lp && opts.lp.indexOf(i) >= 0;
      if (wantLp && lab && !lab.alkyl) {
        var n = opts.lpN && opts.lpN[i] != null ? opts.lpN[i] : m.lonePairs(i);
        var dirs = opts.lpAt && opts.lpAt[i] ? opts.lpAt[i] : lpDirs(i, n);
        geo.lp[i] = [];
        dirs.forEach(function (d, q) {
          var r = 0.5 * sc;
          var cx2 = p[0] + d[0] * r * (Math.abs(d[0]) > 0.5 ? 1.05 : 0.95), cy2 = p[1] + d[1] * r * 0.95 + (Math.abs(d[1]) < 0.5 ? -2 : 0);
          var nx = -d[1], ny = d[0];
          var gp = el('g', { class: 'm-lp', 'data-atom': i, 'data-lp': q }, gl);
          el('circle', { cx: (cx2 + nx * 3.4).toFixed(1), cy: (cy2 + ny * 3.4).toFixed(1), r: 2.1, class: 'm-lp-dot' }, gp);
          el('circle', { cx: (cx2 - nx * 3.4).toFixed(1), cy: (cy2 - ny * 3.4).toFixed(1), r: 2.1, class: 'm-lp-dot' }, gp);
          geo.lp[i].push([cx2, cy2, d]);
          grow(cx2, cy2, 5);
        });
      }
    });

    /* charges, where nothing else is: beside the label or the vertex, away
       from its bonds and lone pairs */
    Object.keys(P).forEach(function (k) {
      var i = +k, a = m.atoms[i], p = P[i];
      if (!a.charge || (L.abbr[i] && !opts.mech)) return;
      var lab = labels[i];
      var busy = (L.adj[i] || []).filter(function (x) { return P[x.j]; }).map(function (x) {
        return Math.atan2(P[x.j][1] - p[1], P[x.j][0] - p[0]);
      });
      (geo.lp[i] || []).forEach(function (q) { busy.push(Math.atan2(q[2][1], q[2][0])); });
      var cand = [-Math.PI / 4, -3 * Math.PI / 4, Math.PI / 4, 3 * Math.PI / 4, -Math.PI / 2, 0, Math.PI, Math.PI / 2];
      var best = cand[0], bd = -1;
      cand.forEach(function (c) {
        var d = busy.length ? Math.min.apply(null, busy.map(function (u) { var x = Math.abs(c - u) % (2 * Math.PI); return x > Math.PI ? 2 * Math.PI - x : x; })) : 9;
        if (d > bd + 0.01) { bd = d; best = c; }
      });
      var r = lab ? 0.62 * sc : 0.42 * sc;
      var cx = p[0] + Math.cos(best) * r, cy = p[1] + Math.sin(best) * r;
      if (lab) {
        var lx = geo.labels[i];
        if (Math.cos(best) > 0.3) cx = Math.max(cx, lx.x1 + 7);
        if (Math.cos(best) < -0.3) cx = Math.min(cx, lx.x0 - 7);
      }
      var cop = opts.chargeOp && opts.chargeOp[i] != null ? opts.chargeOp[i] : 1;
      if (cop < 0.02) return;
      var gq = cop < 0.999 ? el('g', { opacity: cop.toFixed(2) }, gl) : gl;
      el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 6.2, class: 'm-charge-ring' }, gq);
      el('text', { x: cx.toFixed(1), y: (cy + 4).toFixed(1), class: 'm-charge', 'text-anchor': 'middle' }, gq, a.charge > 0 ? '+' : '−');
      geo.charge = geo.charge || {};
      geo.charge[i] = [cx, cy];
      grow(cx, cy, 7);
    });

    /* the open direction round atom i (unit, screen coordinates) */
    function freeDir(i, wide) {
      var used = (L.adj[i] || []).filter(function (x) { return P[x.j]; }).map(function (x) { return Math.atan2(P[x.j][1] - P[i][1], P[x.j][0] - P[i][0]); });
      if (!used.length) return [0.7, -0.7];
      var cand = [-Math.PI / 4, -Math.PI / 2, -3 * Math.PI / 4, 0, Math.PI, Math.PI / 4, 3 * Math.PI / 4, Math.PI / 2];
      var best = cand[0], bd = -1;
      cand.forEach(function (c) {
        var d = Math.min.apply(null, used.map(function (u) { var x = Math.abs(c - u) % (2 * Math.PI); return x > Math.PI ? 2 * Math.PI - x : x; }));
        if (d > bd + 0.01) { bd = d; best = c; }
      });
      return [Math.cos(best), Math.sin(best)];
    }

    /* lone pairs sit in the open directions round a label: up, down and the
       side away from its bond */
    function lpDirs(i, n) {
      if (!n) return [];
      var used = (L.adj[i] || []).filter(function (x) { return P[x.j]; }).map(function (x) {
        return Math.atan2(P[x.j][1] - P[i][1], P[x.j][0] - P[i][0]);
      });
      var cand = [-Math.PI / 2, Math.PI / 2, 0, Math.PI];
      if (labels[i] && labels[i].text.length > 1) {
        /* a long label (OH, SH): no pair across its letters */
        var lx = geo.labels[i];
        cand = cand.filter(function (c) {
          if (Math.abs(Math.cos(c)) < 0.5) return true;
          var tip = P[i][0] + Math.cos(c) * 0.5 * S;
          return tip < lx.x0 || tip > lx.x1;
        });
      }
      var free = cand.map(function (c) {
        var d = used.length ? Math.min.apply(null, used.map(function (u) { var x = Math.abs(c - u) % (2 * Math.PI); return x > Math.PI ? 2 * Math.PI - x : x; })) : 9;
        return { c: c, d: d };
      }).filter(function (x) { return x.d > 0.9; }).sort(function (p, q) { return q.d - p.d; });
      return free.slice(0, n).map(function (x) { return [Math.cos(x.c), Math.sin(x.c)]; });
    }

    /* carbon numbers */
    if (opts.numbers) {
      var num = opts.numbers === true ? Name.numbers(m) : opts.numbers;
      Object.keys(num).forEach(function (i) {
        if (!P[i]) return;
        var d = freeDir(+i);
        var x = P[i][0] + d[0] * 13, y = P[i][1] + d[1] * 13 + 4;
        if (labels[i]) { x = P[i][0] + d[0] * 18; y = P[i][1] + d[1] * 18 + 4; }
        el('text', { x: x.toFixed(1), y: y.toFixed(1), class: 'm-num', 'text-anchor': 'middle' }, gl, String(num[i]));
        grow(x, y, 7);
      });
    }

    /* lettered badges (the carbons a shift could come from) */
    if (opts.letters) {
      var badges = [];
      Object.keys(opts.letters).forEach(function (i) {
        if (!P[i]) return;
        var d = freeDir(+i);
        var off = labels[i] ? 26 : 20;
        var x = P[i][0] + d[0] * off, y = P[i][1] + d[1] * off;
        /* two lettered atoms side by side: the second badge turns away from the first */
        var clash = function (px, py) { return badges.some(function (b) { return Math.hypot(b[0] - px, b[1] - py) < 26; }); };
        if (clash(x, y)) {
          var used = (L.adj[+i] || []).filter(function (q) { return P[q.j]; }).map(function (q) { return Math.atan2(P[q.j][1] - P[i][1], P[q.j][0] - P[i][0]); });
          var bestA = null, bestS = -1;
          for (var k = 0; k < 16; k++) {
            var a = -Math.PI + k * Math.PI / 8, px = P[i][0] + Math.cos(a) * off, py = P[i][1] + Math.sin(a) * off;
            if (clash(px, py)) continue;
            var sc = used.length ? Math.min.apply(null, used.map(function (u) { var t = Math.abs(a - u) % (2 * Math.PI); return t > Math.PI ? 2 * Math.PI - t : t; })) : 1;
            if (sc > bestS) { bestS = sc; bestA = a; }
          }
          if (bestA != null) { x = P[i][0] + Math.cos(bestA) * off; y = P[i][1] + Math.sin(bestA) * off; }
        }
        badges.push([x, y]);
        var gb = el('g', { class: 'm-letter' }, gl);
        el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 11 }, gb);
        el('text', { x: x.toFixed(1), y: (y + 5).toFixed(1), 'text-anchor': 'middle' }, gb, String(opts.letters[i]));
        grow(x, y, 13);
      });
    }

    /* clickable atoms */
    if (opts.pick) {
      var gp2 = el('g', { class: 'm-picks' }, g);
      Object.keys(opts.pick).forEach(function (i) {
        if (!P[i]) return;
        var t = el('g', { class: 'drop m-pick', 'data-drop': String(i), tabindex: 0, role: 'button', 'aria-label': opts.pick[i] }, gp2);
        el('circle', { cx: P[i][0].toFixed(1), cy: P[i][1].toFixed(1), r: (0.3 * sc).toFixed(1), class: 'slot-box' }, t);
      });
    }

    geo.box = box;
    if (!opts.g) {
      fit(root, box, opts.pad);
      root._geo = geo;
    }
    return opts.g ? geo : root;
  }

  /* Subscripts and charges in a label: CH₃ and N₃ come through as text. */
  function writeLabel(t, text) { t.textContent = text; }

  /* Which side of a double bond its second line goes on: toward the ring's
     centre, or the side with more neighbours; 0 for centred. */
  function doubleSide(m, L, P, b) {
    var a = P[b.a], c = P[b.b];
    if (L.ring && L.ring.indexOf(b.a) >= 0 && L.ring.indexOf(b.b) >= 0) {
      var cx = 0, cy = 0;
      L.ring.forEach(function (i) { cx += P[i][0] / 6; cy += P[i][1] / 6; });
      return sideOf(cx, cy);
    }
    function sideOf(x, y) { return Math.sign((c[0] - a[0]) * (y - a[1]) - (c[1] - a[1]) * (x - a[0])) * -1 || 0; }
    var s = 0, n = 0;
    [b.a, b.b].forEach(function (x) {
      (L.adj[x] || []).forEach(function (y) {
        if (y.j === b.a || y.j === b.b || !P[y.j]) return;
        s += sideOf(P[y.j][0], P[y.j][1]); n++;
      });
    });
    if (!n) return 0;
    if (s === 0) return 1;
    return s > 0 ? 1 : -1;
  }

  function describe(m) {
    var n = Name.name(m);
    return 'Bond-line formula of ' + (n || 'a molecule');
  }

  var RAD = Math.PI / 180;

  /* A group written out as text (CH₃, CH₂CH₃, OH ...), for captions. */
  function groupText(m, from, j) {
    if (j < 0) return 'H';
    var a = m.atoms[j];
    if (a.el !== 'C') {
      if (a.el === 'O' || a.el === 'S') return a.el + (a.h ? 'H' : '');
      return a.el;
    }
    var al = Name.alkyl(m, j, from);
    var SHORT = { methyl: 'CH₃', ethyl: 'CH₂CH₃', isopropyl: 'CH(CH₃)₂', 'tert-butyl': 'C(CH₃)₃', propyl: 'CH₂CH₂CH₃' };
    if (al && SHORT[al]) return SHORT[al];
    return 'C';
  }

  /* ------------------------------------------------------ energy diagram */

  /* points: [{ E (0 = start, 1 = the highest), t (label), ts }], drawn
     evenly along the reaction coordinate with smooth humps.
     opts.marker: progress 0 to 1; opts.upto: draw the curve only so far;
     opts.bands: [{ from, to, text, cls }] shaded stretches (Klein's
     substitution and proton-transfer colours). */
  function energy(points, opts) {
    opts = opts || {};
    var W = opts.w || 330, H = opts.h || 200;
    var s = svg('energy ' + (opts.cls || ''), opts.label || 'Energy diagram');
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var x0 = 34, x1 = W - 12, y0 = 22, y1 = H - 30;
    var lo = Math.min.apply(null, points.map(function (p) { return p.E; })), hi = Math.max.apply(null, points.map(function (p) { return p.E; }));
    function X(f) { return x0 + 10 + f * (x1 - x0 - 20); }
    function Y(e) { return y1 - 14 - (e - lo) / (hi - lo || 1) * (y1 - y0 - 30); }
    var n = points.length;
    function E(f) {
      var u = f * (n - 1), k = Math.min(n - 2, Math.floor(u)), t = u - k;
      return points[k].E + (points[k + 1].E - points[k].E) * (1 - Math.cos(Math.PI * t)) / 2;
    }
    (opts.bands || []).forEach(function (b) {
      el('rect', { x: X(b.from).toFixed(1), y: y0, width: (X(b.to) - X(b.from)).toFixed(1), height: y1 - y0, class: 'en-band ' + (b.cls || '') }, s);
      if (b.text) el('text', { x: ((X(b.from) + X(b.to)) / 2).toFixed(1), y: y0 + 12, 'text-anchor': 'middle', class: 'en-band-text' }, s, b.text);
    });
    el('line', { x1: x0, y1: y1, x2: x1, y2: y1, class: 'en-axis' }, s);
    el('line', { x1: x0, y1: y1, x2: x0, y2: y0 - 6, class: 'en-axis' }, s);
    el('polygon', { points: [x0 - 4, y0 - 2, x0 + 4, y0 - 2, x0, y0 - 10].join(' '), class: 'en-arrow' }, s);
    el('text', { x: 12, y: (y0 + y1) / 2, class: 'en-axis-text', transform: 'rotate(-90 12 ' + ((y0 + y1) / 2) + ')', 'text-anchor': 'middle' }, s, 'Energy');
    el('text', { x: (x0 + x1) / 2, y: H - 8, class: 'en-axis-text', 'text-anchor': 'middle' }, s, 'Reaction coordinate');
    var upto = opts.upto == null ? 1 : opts.upto;
    var d = '', dRest = '';
    for (var k = 0; k <= 120; k++) {
      var f = k / 120;
      var pt = X(f).toFixed(1) + ' ' + Y(E(f)).toFixed(1);
      if (f <= upto + 1e-9) d += (d ? ' L' : 'M') + pt;
      else dRest += (dRest ? ' L' : 'M') + pt;
    }
    if (dRest) el('path', { d: dRest, class: 'en-curve rest' }, s);
    el('path', { d: d, class: 'en-curve' }, s);
    points.forEach(function (p, i) {
      var f = i / (n - 1);
      if (!p.t || f > upto + 1e-9) return;
      var y = Y(p.E) + (p.ts ? -9 : 15);
      el('text', { x: X(f).toFixed(1), y: y.toFixed(1), 'text-anchor': 'middle', class: 'en-label' + (p.ts ? ' ts' : '') }, s, p.t);
    });
    if (opts.marker != null) {
      var mf = Math.max(0, Math.min(1, opts.marker));
      el('circle', { cx: X(mf).toFixed(1), cy: Y(E(mf)).toFixed(1), r: 6.5, class: 'en-marker' }, s);
    }
    s._X = X; s._Y = Y; s._E = E;
    return s;
  }

  /* ------------------------------------------------------------- scenes */

  /* items: [{ mol, opts }] laid left to right with `gap` px between, or at
     explicit offsets (item.at). Returns an svg with _geo = [geo per item]. */
  function scene(items, o) {
    o = o || {};
    var root = svg('mol scene ' + (o.cls || ''), o.label || '');
    var x = 0, geos = [];
    var box = [Infinity, Infinity, -Infinity, -Infinity];
    items.forEach(function (it) {
      var g = el('g', { class: 'sp', 'data-sp': geos.length }, root);
      var opts = Object.assign({}, it.opts || {}, { g: g, at: [0, 0] });
      /* lay out once to measure, then shift */
      var geo = mol(it.mol, opts);
      var dx = it.at ? it.at[0] : x - geo.box[0];
      var dy = it.at ? it.at[1] : -((geo.box[1] + geo.box[3]) / 2) + (it.dy || 0);
      g.setAttribute('transform', 'translate(' + dx.toFixed(1) + ',' + dy.toFixed(1) + ')');
      shiftGeo(geo, dx, dy);
      geos.push(geo);
      box = [Math.min(box[0], geo.box[0]), Math.min(box[1], geo.box[1]), Math.max(box[2], geo.box[2]), Math.max(box[3], geo.box[3])];
      x = geo.box[2] + (it.gap != null ? it.gap : o.gap != null ? o.gap : 40);
    });
    (o.text || []).forEach(function (t) {
      el('text', { x: t.x, y: t.y, class: 'scene-text', 'text-anchor': 'middle' }, root, t.text);
    });
    fit(root, box, o.pad != null ? o.pad : 16);
    root._geo = geos;
    root._box = box;
    return root;
  }

  function shiftGeo(geo, dx, dy) {
    function mv(p) { p[0] += dx; p[1] += dy; }
    Object.keys(geo.P).forEach(function (i) { mv(geo.P[i]); });
    Object.keys(geo.lp).forEach(function (i) { geo.lp[i].forEach(mv); });
    Object.keys(geo.bonds).forEach(function (k) { mv(geo.bonds[k].p0); mv(geo.bonds[k].p1); mv(geo.bonds[k].mid); });
    Object.keys(geo.labels).forEach(function (i) { geo.labels[i].x0 += dx; geo.labels[i].x1 += dx; geo.labels[i].y += dy; });
    if (geo.charge) Object.keys(geo.charge).forEach(function (i) { mv(geo.charge[i]); });
    geo.box = [geo.box[0] + dx, geo.box[1] + dy, geo.box[2] + dx, geo.box[3] + dy];
  }

  return { el: el, svg: svg, fit: fit, mol: mol, scene: scene, tone: tone, S: S, groupText: groupText, energy: energy, shiftGeo: shiftGeo, describe: describe };
})();
