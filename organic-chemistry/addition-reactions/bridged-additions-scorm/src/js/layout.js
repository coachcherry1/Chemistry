/* layout.js: where every atom of a bond-line drawing goes, computed from the
 * graph (mol.js), never placed by hand.
 *
 * A chain is drawn as a zigzag along its longest path (the most carbons,
 * then the most atoms), every other group at 120° to its neighbours, two
 * groups on one carbon splayed either side of the open angle, and a
 * tert-butyl group as a cross. A ring is a regular hexagon with C1 at the
 * right, numbered anticlockwise, its groups pointing straight out.
 *
 * Stereochemistry is drawn from the graph: a stereogenic double bond is laid
 * out cis or trans as the graph says (a cis one turned level, as Klein draws
 * it), and every chirality centre gets a wedge or a dash on one of its
 * branches, whichever makes the drawing's handedness match the parity.
 * tools/validate.js reads each drawing back and checks both.
 *
 * Alkyl groups on O and S are abbreviated as Klein writes them (OEt, OMe,
 * Ot-Bu, SCH3) unless `opts.full`; in a mechanism (`opts.mech`) the O or S
 * is drawn as its own atom with its lone pairs and the alkyl group as a
 * short label (Et, Me, t-Bu).
 */

var Layout = (function () {
  'use strict';

  var RAD = Math.PI / 180;
  var BL = 1;

  function dir(a) { return [Math.cos(a * RAD), Math.sin(a * RAD)]; }
  function addv(p, d, s) { return [p[0] + d[0] * s, p[1] + d[1] * s]; }
  function angOf(p, q) { return Math.atan2(q[1] - p[1], q[0] - p[0]) / RAD; }
  function norm(a) { a = a % 360; if (a > 180) a -= 360; if (a <= -180) a += 360; return a; }

  /* Alkyl abbreviations, for a carbon entered from a heteroatom. */
  var SHORT = { methyl: 'Me', ethyl: 'Et', 'tert-butyl': 't-Bu', isopropyl: 'i-Pr', propyl: 'Pr' };

  /* The atoms each abbreviation hides, and its text: { root, hide: [], text, left } */
  function abbreviations(m, opts) {
    var out = {};
    if (opts.full) return out;
    m.atoms.forEach(function (a, i) {
      if (a.el !== 'O' && a.el !== 'S' && a.el !== 'N') return;
      var nb = m.nb(i);
      var heavy = nb.filter(function (x) { return m.atoms[x.j].el !== 'H'; });
      /* azide: N=N=N on carbon */
      if (a.el === 'N') {
        var nn = heavy.filter(function (x) { return m.atoms[x.j].el === 'N'; });
        if (nn.length === 1 && heavy.length === 2 && !opts.mech) {
          var mid = nn[0].j;
          var far = m.nb(mid).filter(function (x) { return x.j !== i && m.atoms[x.j].el === 'N'; })[0];
          out[i] = { hide: [mid, far ? far.j : null].filter(function (x) { return x != null; }), text: 'N₃', left: 'N₃' };
        }
        return;
      }
      /* the alkyl part of an ether or thioether, entered from the O or S */
      var cs = heavy.filter(function (x) { return m.atoms[x.j].el === 'C'; });
      var allC = m.atoms.filter(function (x) { return x.el === 'C'; }).length;
      /* (not in another drawing's frame: there its carbons are drawn as they were) */
      var small = !opts.ref && cs.length === 1 && Mol.side(m, cs[0].j, i).filter(function (j) { return m.atoms[j].el === 'C'; }).length === allC;
      if (cs.length !== 2 && !small) return;
      /* pick the side that is a simple alkyl group, the smaller one */
      var cand = cs.map(function (x) { return { j: x.j, al: Name.alkyl(m, x.j, i), size: Mol.side(m, x.j, i).length }; })
        .filter(function (x) { return x.al && SHORT[x.al]; })
        /* only a plain alkyl group is written short: a side that holds an O, Br ... is drawn out */
        .filter(function (x) { return Mol.side(m, x.j, i).every(function (j) { return m.atoms[j].el === 'C' || m.atoms[j].el === 'H'; }); })
        .sort(function (p, q) { return p.size - q.size; });
      if (!cand.length) return;
      var c = cand[0];
      if (cand.length === 2 && cand[0].size === cand[1].size && opts.keep != null && cand[0].j === opts.keep) c = cand[1];
      var hide = Mol.side(m, c.j, i);
      var short = SHORT[c.al];
      if (opts.mech || small) out[c.j] = { hide: hide.filter(function (x) { return x !== c.j; }), text: short, left: short, alkyl: true };
      else {
        var X = a.el === 'O' ? 'O' : 'S';
        if (a.el === 'S' && c.al === 'methyl') out[i] = { hide: hide, text: 'SCH₃', left: 'H₃CS' };
        else out[i] = { hide: hide, text: X + short, left: short + X };
      }
    });
    return out;
  }

  /* The drawable tree: atoms not hidden inside an abbreviation, and the H
     atoms that are real atoms in the graph. */
  function drawable(m, abbr) {
    var hidden = {};
    Object.keys(abbr).forEach(function (k) { abbr[k].hide.forEach(function (j) { hidden[j] = 1; }); });
    var nodes = [];
    m.atoms.forEach(function (a, i) { if (!hidden[i]) nodes.push(i); });
    var adj = {};
    nodes.forEach(function (i) { adj[i] = m.nb(i).filter(function (x) { return !hidden[x.j]; }); });
    return { nodes: nodes, adj: adj, hidden: hidden };
  }

  /* Longest path through the tree, most carbons first. */
  function mainChain(m, T, prefer) {
    var best = null;
    function score(p) {
      var c = p.filter(function (i) { return m.atoms[i].el === 'C'; }).length;
      var st = 0;
      for (var k = 0; k + 1 < p.length; k++) {
        var b = m.bondBetween(p[k], p[k + 1]);
        if (m.bonds[b].cfg && m.bonds[b].order === 2) st++;
      }
      var pref = prefer ? p.filter(function (i) { return prefer.indexOf(i) >= 0; }).length : 0;
      return [st, c, p.length, pref, -p.filter(function (i) { return m.atoms[i].el === 'H'; }).length];
    }
    function cmp(a, b) { for (var k = 0; k < a.length; k++) if (a[k] !== b[k]) return a[k] - b[k]; return 0; }
    T.nodes.forEach(function (s) {
      if (T.adj[s].length > 1) return;
      (function walk(p) {
        var last = p[p.length - 1];
        var ext = T.adj[last].filter(function (x) { return p.indexOf(x.j) < 0; });
        if (!ext.length) {
          var sc = score(p);
          if (!best || cmp(sc, best.sc) > 0) best = { p: p, sc: sc };
          return;
        }
        ext.forEach(function (x) { walk(p.concat([x.j])); });
      })([s]);
    });
    return best ? best.p : [T.nodes[0]];
  }

  /* Directions for k branches at an atom whose placed bonds point along
     `used` (degrees). */
  function spread(used, k, tbu) {
    if (!k) return [];
    if (used.length === 1) {
      var back = used[0];
      if (k === 1) return [back + 120];
      if (k === 2) return [back + 120, back - 120];
      return [back + 180, back + 90, back - 90];
    }
    /* the widest gap between placed bonds */
    var s = used.map(norm).sort(function (a, b) { return a - b; });
    var gap = 0, at = 0;
    for (var i = 0; i < s.length; i++) {
      var a0 = s[i], a1 = i + 1 < s.length ? s[i + 1] : s[0] + 360;
      if (a1 - a0 > gap) { gap = a1 - a0; at = (a0 + a1) / 2; }
    }
    if (k === 1) return [at];
    if (k === 2) return [at + 40, at - 40];
    return [at, at + 60, at - 60];
  }

  /* Two rings sharing one bond (DBN, DBU): each ring a regular polygon on
     its own side of the shared bond. null if m is not that shape. */
  function fused(m) {
    var heavy = m.atoms.filter(function (a) { return a.el !== 'H'; }).length;
    if (m.bonds.length - heavy + 1 !== 2) return null;
    var deg = function (i) { return m.nb(i).length; };
    var shared = m.bonds.filter(function (b) { return deg(b.a) === 3 && deg(b.b) === 3; })[0];
    if (!shared) return null;
    var a = shared.a, b = shared.b;
    /* the two other paths from a to b */
    function path(avoid) {
      var prev = {}, queue = [a], seen = {};
      seen[a] = 1;
      while (queue.length) {
        var x = queue.shift();
        var nbs = m.nb(x);
        for (var k = 0; k < nbs.length; k++) {
          var y = nbs[k].j;
          if (x === a && y === b) continue;
          if (seen[y] || avoid[y]) continue;
          seen[y] = 1; prev[y] = x;
          if (y === b) { var out = [b]; while (out[0] !== a) out.unshift(prev[out[0]]); return out; }
          queue.push(y);
        }
      }
      return null;
    }
    var p1 = path({});
    if (!p1) return null;
    var avoid = {};
    p1.slice(1, -1).forEach(function (i) { avoid[i] = 1; });
    var p2 = path(avoid);
    if (!p2 || p1.length + p2.length - 2 !== heavy) return null;
    var pos = {};
    pos[a] = [0, -0.5]; pos[b] = [0, 0.5];
    [[p1, -1], [p2, 1]].forEach(function (pp) {
      var ring = pp[0], side = pp[1], n = ring.length;
      var R = 1 / (2 * Math.sin(Math.PI / n)), ap = 1 / (2 * Math.tan(Math.PI / n));
      var cx = side * ap, cy = 0;
      var a0 = Math.atan2(pos[a][1] - cy, pos[a][0] - cx), a1 = Math.atan2(pos[b][1] - cy, pos[b][0] - cx);
      var step = 2 * Math.PI / n, dir = ((a1 - a0 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI > 0 ? -1 : 1;
      ring.forEach(function (i, k) { if (i !== a && i !== b) pos[i] = [cx + R * Math.cos(a0 + dir * step * k), cy + R * Math.sin(a0 + dir * step * k)]; });
    });
    var adj = {};
    m.atoms.forEach(function (x, i) { adj[i] = m.nb(i); });
    return { pos: pos, wedge: {}, abbr: {}, hidden: {}, adj: adj, ring: null, main: null, handed: function () { return 0; } };
  }

  function layout(m, opts) {
    opts = opts || {};
    var fz = fused(m);
    if (!fz) return layoutMain(m, opts);
    /* a fused pair of rings drawn in another drawing's frame (a bridge on a
       ring) keeps that frame if it can; else the fused drawing */
    if (opts.ref) {
      try { var Lp = layoutMain(m, opts); if (Lp.pinned) return Lp; } catch (e) { /* the fused drawing below */ }
    }
    return fz;
  }

  function layoutMain(m, opts) {
    var abbr = abbreviations(m, opts);
    var T = drawable(m, abbr);
    var pos = {};
    var ring = Mol.ringOf(m);
    var placed = [];
    var mainPath = null;

    function place(i, p) { pos[i] = p; placed.push(i); }

    /* grow the subtree at i, entered from `from` along direction a */
    function grow(i, from, a, sign) {
      var kids = T.adj[i].filter(function (x) { return x.j !== from && pos[x.j] == null; });
      if (!kids.length) return;
      /* the longest branch continues the zigzag */
      kids.sort(function (p, q) { return depth(q.j, i) - depth(p.j, i); });
      var back = a + 180;
      var tbu = kids.length === 3;
      var dirs;
      if (kids.length === 1) {
        var order = T.adj[i].filter(function (x) { return x.j === from; })[0];
        var straight = order && (order.order === 3 || kids[0].order === 3 ||
          (m.bonds[order.b].order === 2 && m.bonds[kids[0].b].order === 2));
        dirs = [straight ? a : a + 60 * sign];
      } else if (kids.length === 2) dirs = [a + 60 * sign, a - 60 * sign];
      else dirs = [a, a + 90, a - 90];
      kids.forEach(function (x, k) {
        var d = dirs[k] != null ? dirs[k] : a;
        place(x.j, addv(pos[i], dir(d), BL));
        grow(x.j, i, d, -sign * (k === 0 ? 1 : -1));
      });
    }

    function depth(i, from) {
      var best = 0;
      T.adj[i].forEach(function (x) { if (x.j !== from) best = Math.max(best, 1 + depth(x.j, i)); });
      return best;
    }

    if (ring) {
      ring.forEach(function (c, k) { place(c, dir(k * 60).map(function (v) { return v * BL; })); });
      ring.forEach(function (c, k) {
        var subs = T.adj[c].filter(function (x) { return ring.indexOf(x.j) < 0; });
        var rad = k * 60;
        var ds = subs.length === 1 ? [rad] : subs.length === 2 ? [rad + 32, rad - 32] : [];
        /* the top-face group on the anticlockwise side, as in the chairs activity */
        subs.forEach(function (x, n) {
          place(x.j, addv(pos[c], dir(ds[n]), BL));
          grow(x.j, c, ds[n], 1);
        });
      });
    } else {
      var main = mainChain(m, T, opts.prefer);
      mainPath = main;
      /* zigzag phase: put the most important group on the main chain pointing up */
      var phase = 1;
      /* by default the carbon carrying the leaving group, else a chirality centre */
      var key = opts.up != null ? opts.up : null;
      if (key == null) main.forEach(function (i) {
        if (key == null && m.nb(i).some(function (x) { return HALOGENS.indexOf(m.atoms[x.j].el) >= 0 && main.indexOf(x.j) < 0; })) key = i;
      });
      var angles = [];
      for (var k = 0; k + 1 < main.length; k++) angles.push(main.length === 2 ? 0 : 30 * (k % 2 ? -1 : 1));
      function build(ph) {
        var ang = angles.map(function (a) { return a * ph; });
        /* a triple bond, or a second double bond in a row (azide, N=N=N), is
           straight on from the bond before it */
        for (var tq = 1; tq < ang.length; tq++) {
          var o1 = m.bonds[m.bondBetween(main[tq], main[tq + 1])].order, o0 = m.bonds[m.bondBetween(main[tq - 1], main[tq])].order;
          if (o1 === 3 || (o1 === 2 && o0 === 2)) {
            var shift = ang[tq - 1] - ang[tq];
            for (var tr = tq; tr < ang.length; tr++) ang[tr] += shift;
          }
        }
        /* a cis double bond: reflect the rest of the chain across it */
        for (var q = 0; q + 1 < main.length; q++) {
          var bk = m.bondBetween(main[q], main[q + 1]);
          var bd = m.bonds[bk];
          if (bd.order !== 2 || !bd.cfg || q === 0 || q + 2 >= main.length) continue;
          var prev = main[q - 1], next = main[q + 2];
          var want = relOf(bd, main[q], main[q + 1], prev, next);
          if (want == null) continue;
          /* in a plain zigzag the chain neighbours are trans */
          var isCis = ((ang[q] - ang[q - 1]) * (ang[q + 1] - ang[q]) > 0);
          if ((want === 'cis') !== isCis) for (var r = q + 1; r < ang.length; r++) ang[r] = 2 * ang[q] - ang[r];
        }
        var P = {};
        P[main[0]] = [0, 0];
        for (var t = 0; t < ang.length; t++) P[main[t + 1]] = addv(P[main[t]], dir(ang[t]), BL);
        return { P: P, ang: ang };
      }
      var lay = build(1);
      if (key != null) {
        var ki = main.indexOf(key);
        if (ki > 0 && ki < main.length - 1) {
          var up = (lay.ang[ki - 1] > lay.ang[ki]);
          if (!up) lay = build(-1);
        }
      }
      main.forEach(function (i) { place(i, lay.P[i]); });
      main.forEach(function (i, k) {
        var used = [];
        if (k > 0) used.push(lay.ang[k - 1] + 180);
        if (k + 1 < main.length) used.push(lay.ang[k]);
        var kids = T.adj[i].filter(function (x) { return main.indexOf(x.j) < 0; });
        kids.sort(function (p, q) { return depth(q.j, i) - depth(p.j, i); });
        var ds = spread(used, kids.length);
        kids.forEach(function (x, n) {
          place(x.j, addv(pos[i], dir(ds[n]), BL));
          var turnSign = k > 0 && k + 1 < main.length && lay.ang[k - 1] > lay.ang[k] ? 1 : -1;
          grow(x.j, i, ds[n], turnSign);
        });
      });
      /* a cis double bond is drawn level */
      for (var q2 = 0; q2 + 1 < main.length; q2++) {
        var b2 = m.bonds[m.bondBetween(main[q2], main[q2 + 1])];
        if (b2.order === 2 && b2.cfg && relOf(b2, main[q2], main[q2 + 1], main[q2 - 1], main[q2 + 2]) === 'cis') {
          var rot = -angOf(pos[main[q2]], pos[main[q2 + 1]]);
          Object.keys(pos).forEach(function (j) {
            var c = Math.cos(rot * RAD), s = Math.sin(rot * RAD), p = pos[j];
            pos[j] = [p[0] * c - p[1] * s, p[0] * s + p[1] * c];
          });
          /* chains hang below the double bond */
          var ref = main[q2 - 1] != null ? pos[main[q2 - 1]] : null;
          if (ref && ref[1] > pos[main[q2]][1]) Object.keys(pos).forEach(function (j) { pos[j] = [pos[j][0], -pos[j][1]]; });
          break;
        }
      }
    }

    /* turned so that the bond from orient[0] to orient[1] points along orient[2] degrees */
    if (opts.orient && pos[opts.orient[0]] && pos[opts.orient[1]]) {
      var o0 = pos[opts.orient[0]];
      var rot2 = (opts.orient[2] - angOf(o0, pos[opts.orient[1]])) * RAD;
      var c2 = Math.cos(rot2), s2 = Math.sin(rot2);
      Object.keys(pos).forEach(function (j) {
        var q = [pos[j][0] - o0[0], pos[j][1] - o0[1]];
        pos[j] = [q[0] * c2 - q[1] * s2, q[0] * s2 + q[1] * c2];
      });
      if (opts.mirrorY) Object.keys(pos).forEach(function (j) { pos[j] = [pos[j][0], -pos[j][1]]; });
    }

    /* drawn in another drawing's frame (opts.ref: { atom: [x, y] }, layout
       units): the atoms the two share land as near as they can to where they
       were, turned by a multiple of 30° and mirrored if that fits better, so
       a molecule never flips between one step of a reaction and the next.
       Wedges are chosen after this, so they always match the configuration. */
    var pinned = opts.ref ? pinTo(m, T, opts.ref, ring) : null;
    /* a frame that would draw a C=C cis when it is trans (or the other way)
       is not used: an elimination product laid on its alkyl halide's zigzag */
    if (pinned && m.bonds.some(function (b, k) {
      var c = b.cfg;
      if (!c || !Mol.isStereoAlkene(m, k) || !(c.na >= 0) || !(c.nb >= 0)) return false;
      if (!pinned[b.a] || !pinned[b.b] || !pinned[c.na] || !pinned[c.nb]) return false;
      return drawnRel({ pos: pinned }, b.a, b.b, c.na, c.nb) !== c.rel;
    })) pinned = null;
    if (pinned) { Object.keys(pos).forEach(function (k) { delete pos[k]; }); Object.keys(pinned).forEach(function (k) { pos[k] = pinned[k]; }); }
    else if (opts.ref) {
      var keys = Object.keys(pos).filter(function (k) { return opts.ref[k]; });
      if (keys.length >= 2) {
        var best = null;
        for (var mir = 0; mir < 2; mir++) for (var k30 = 0; k30 < 12; k30++) {
          var tf = turner(k30 * 30 * RAD, !!mir);
          var ax = 0, ay = 0, bx = 0, by = 0;
          keys.forEach(function (kk) { var q = tf(pos[kk]); ax += q[0]; ay += q[1]; bx += opts.ref[kk][0]; by += opts.ref[kk][1]; });
          var dx = (bx - ax) / keys.length, dy = (by - ay) / keys.length, e = 0;
          keys.forEach(function (kk) { var q = tf(pos[kk]); e += Math.pow(q[0] + dx - opts.ref[kk][0], 2) + Math.pow(q[1] + dy - opts.ref[kk][1], 2); });
          if (!best || e < best.e - 1e-6) best = { e: e, tf: tf, dx: dx, dy: dy };
        }
        Object.keys(pos).forEach(function (kk) { var q = best.tf(pos[kk]); pos[kk] = [q[0] + best.dx, q[1] + best.dy]; });
      }
    }

    /* wedges and dashes: on a ring, the group on the carbon; on a chain,
       the branches off the main chain (two of them: one wedge, one dash) */
    var wedge = {};
    function isMainNeighbour(c, j) {
      return mainPath && mainPath.indexOf(c) >= 0 && mainPath.indexOf(j) >= 0 &&
        Math.abs(mainPath.indexOf(c) - mainPath.indexOf(j)) === 1;
    }
    /* another ring carbon carrying two different groups (one may be H) */
    function otherRingStereo(c) {
      return ring.some(function (r) {
        if (r === c || !m.atoms[r].parity) return false;
        var g = m.nb(r).filter(function (x) { return ring.indexOf(x.j) < 0; });
        return g.length + m.atoms[r].h === 2 && !(g.length === 2 && Mol.cmp(nodeOf(r, g[0].j), nodeOf(r, g[1].j)) === 0);
      });
    }
    function nodeOf(r, j) { return Mol.rank(m, r).order.filter(function (x) { return x.j === j; })[0].n; }
    function rankMark(j) { var e = m.atoms[j].el; return e === 'C' ? 0 : e === 'H' ? 2 : 1; }
    m.atoms.forEach(function (a, c) {
      if (!a.parity || T.hidden[c] || pos[c] == null) return;
      var onRing = ring && ring.indexOf(c) >= 0;
      if (!onRing && !Mol.isCentre(m, c)) return;
      if (onRing && !Mol.isCentre(m, c) && !otherRingStereo(c)) return;
      var branches = T.adj[c].filter(function (x) {
        return onRing ? ring.indexOf(x.j) < 0 : !isMainNeighbour(c, x.j);
      });
      branches.sort(function (p, q) { return rankMark(q.j) - rankMark(p.j); });
      /* drawn in another drawing's frame (opts.wedgeTo: atoms): the group
         that took the leaving group's place is the one out of the page, as
         the leaving group was, and the chain stays in the page */
      var pref = !onRing && opts.wedgeTo ? T.adj[c].filter(function (x) { return opts.wedgeTo[x.j] && !T.hidden[x.j]; }) : [];
      if (pref.length) branches = a.h ? pref : pref.concat(branches.filter(function (x) { return !opts.wedgeTo[x.j]; }));
      if (branches.length > 2) branches = branches.slice(0, 2);
      if (!branches.length) return;
      var choices = branches.length === 2 ? [['w', 'd'], ['d', 'w']] : [['w'], ['d']];
      for (var t = 0; t < choices.length; t++) {
        var marks = {};
        branches.forEach(function (x, n) { marks[x.j] = choices[t][n]; });
        if (handed(c, marks) === a.parity.sign) {
          Object.keys(marks).forEach(function (j) { wedge[m.bondBetween(c, +j)] = { from: c, type: marks[j] }; });
          return;
        }
      }
    });

    /* signed volume of the drawn centre: in-page bonds flat, wedges up,
       dashes down, an implicit H opposite the rest */
    function handed(c, marks) {
      var P = {};
      var sum = [0, 0, 0];
      m.nb(c).forEach(function (x) {
        if (pos[x.j] == null) return;
        var d = [pos[x.j][0] - pos[c][0], pos[x.j][1] - pos[c][1], 0];
        var l = Math.hypot(d[0], d[1]) || 1;
        d = [d[0] / l, d[1] / l, marks[x.j] === 'w' ? 0.9 : marks[x.j] === 'd' ? -0.9 : 0];
        P[x.j] = d;
        sum = GEOM.add(sum, GEOM.unit(d));
      });
      P[-1] = GEOM.mul(sum, -1);
      var nb = m.atoms[c].parity.nb.map(function (j) { return P[j]; });
      if (nb.some(function (v) { return !v; })) return 0;
      var v = GEOM.det3(GEOM.sub(nb[1], nb[0]), GEOM.sub(nb[2], nb[0]), GEOM.sub(nb[3], nb[0]));
      return v > 0 ? 1 : -1;
    }

    return { pos: pos, wedge: wedge, abbr: abbr, hidden: T.hidden, adj: T.adj, ring: ring, main: mainPath, handed: handed, pinned: !!pinned };
  }

  /* Pinned to another drawing (Klein's way of drawing what an alkene
     becomes): every atom the two share stays exactly where it was, and only
     the new atoms (the H, the Br, the OH) are placed, in the most open
     direction round the atom they join. An atom whose bond would be the
     wrong length (a CH₃ that shifted to the next carbon) is placed again
     too. On a ring carbon the groups off the ring splay either side of the
     outward direction, as a ring is always drawn. null if the result would
     crowd two atoms together (the caller then turns a fresh layout instead). */
  function pinTo(m, T, ref, ring) {
    var pin = {};
    T.nodes.forEach(function (i) { if (ref[i]) pin[i] = true; });
    if (Object.keys(pin).length < 2) return null;
    /* bonds of the wrong length: the smaller side is placed again. In a ring
       (a bridge just closed) only the end with more wrong bonds is: the
       bridge atom, not half the ring */
    var bad = m.bonds.filter(function (b) {
      if (!pin[b.a] || !pin[b.b] || T.hidden[b.a] || T.hidden[b.b]) return false;
      return Math.abs(Math.hypot(ref[b.a][0] - ref[b.b][0], ref[b.a][1] - ref[b.b][1]) - BL) >= 0.3;
    });
    var nBad = {};
    bad.forEach(function (b) { nBad[b.a] = (nBad[b.a] || 0) + 1; nBad[b.b] = (nBad[b.b] || 0) + 1; });
    bad.forEach(function (b) {
      if (!pin[b.a] || !pin[b.b]) return;
      var sa = Mol.side(m, b.a, b.b), sb = Mol.side(m, b.b, b.a);
      if (sa.some(function (j) { return sb.indexOf(j) >= 0; })) { delete pin[(nBad[b.a] || 0) >= (nBad[b.b] || 0) ? b.a : b.b]; return; }
      (sa.length <= sb.length ? sa : sb).forEach(function (j) { delete pin[j]; });
    });
    /* a branch left squeezed against another bond of its atom (a bridge
       just opened: its atom still sits in the corner of the old triangle)
       is placed again, in an open direction on the side it was */
    m.bonds.forEach(function (b) {
      [[b.a, b.b], [b.b, b.a]].forEach(function (e) {
        var a = e[0], k = e[1];
        if (!pin[a] || !pin[k] || T.hidden[a] || T.hidden[k]) return;
        var side = Mol.side(m, k, a);
        if (side.indexOf(a) >= 0 || side.length * 2 > m.atoms.length) return;
        var ang = angOf(ref[a], ref[k]);
        var squeezed = m.nb(a).some(function (x) {
          return x.j !== k && pin[x.j] && side.indexOf(x.j) < 0 && !T.hidden[x.j] && Math.abs(norm(angOf(ref[a], ref[x.j]) - ang)) < 75;
        });
        if (squeezed) side.forEach(function (j) { delete pin[j]; });
      });
    });
    var P = {};
    Object.keys(pin).forEach(function (k) { P[k] = ref[k].slice(); });
    var ringSet = {};
    (ring || []).forEach(function (r) { ringSet[r] = 1; });
    var cx = 0, cy = 0, nr = 0;
    (ring || []).forEach(function (r) { if (P[r]) { cx += P[r][0]; cy += P[r][1]; nr++; } });
    var todo = T.nodes.filter(function (i) { return !P[i]; });
    for (var guard = 0; todo.length && guard < 200; guard++) {
      var i = todo.filter(function (j) { return T.adj[j].some(function (x) { return P[x.j]; }); })[0];
      if (i == null) return null;
      var placed = T.adj[i].filter(function (x) { return P[x.j]; }).map(function (x) { return x.j; });
      if (placed.length >= 2) {
        /* a bridge across two drawn atoms: the apex of an equilateral
           triangle, on the side of their bond with more room */
        var p1 = P[placed[0]], p2 = P[placed[1]];
        var dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy) || 1, hgt = len * Math.sqrt(3) / 2;
        var best = null;
        /* across a bond of a ring: always outside the ring, never in its middle */
        var across = nr && ringSet[placed[0]] && ringSet[placed[1]];
        [1, -1].forEach(function (sg) {
          var c = [(p1[0] + p2[0]) / 2 - sg * dy / len * hgt, (p1[1] + p2[1]) / 2 + sg * dx / len * hgt], dmin = Infinity;
          if (across) dmin = Math.hypot(c[0] - cx / nr, c[1] - cy / nr);
          /* a bridge atom that was drawn before stays on the side it came from */
          else if (ref[i]) dmin = -Math.hypot(ref[i][0] - c[0], ref[i][1] - c[1]);
          else Object.keys(P).forEach(function (k) { if (+k !== placed[0] && +k !== placed[1]) dmin = Math.min(dmin, Math.hypot(P[k][0] - c[0], P[k][1] - c[1])); });
          if (!best || dmin > best.d + 1e-6) best = { c: c, d: dmin };
        });
        P[i] = best.c;
        /* a group on either bridged carbon that points the bridge's way (its
           bond would cross the bridge) moves to the most open direction at
           least 75° from the bridge; the rest of the group follows it */
        [placed[0], placed[1]].forEach(function (c) {
          var aI = angOf(P[c], P[i]);
          T.adj[c].forEach(function (x) {
            var j = x.j;
            if (j === i || j === placed[0] || j === placed[1] || !P[j] || ringSet[j] || T.hidden[j]) return;
            if (Math.abs(norm(angOf(P[c], P[j]) - aI)) >= 75) return;
            var side = Mol.side(m, j, c);
            if (side.indexOf(c) >= 0) return;
            side.forEach(function (q) { delete P[q]; });
            var b2 = null;
            for (var a = 0; a < 360; a += 15) {
              if (Math.abs(norm(a - aI)) < 75) continue;
              var q = addv(P[c], dir(a), BL), dm = Infinity;
              Object.keys(P).forEach(function (k) { if (+k !== c) dm = Math.min(dm, Math.hypot(P[k][0] - q[0], P[k][1] - q[1])); });
              if (!b2 || dm > b2.d + 1e-6) b2 = { d: dm, p: q };
            }
            P[j] = b2.p;
          });
        });
        todo = T.nodes.filter(function (j) { return !P[j]; });
        continue;
      }
      var at = placed[0];
      if (ringSet[at] && nr) {
        /* off a ring: the groups splay ±32° either side of the outward direction */
        var out = angOf([cx / nr, cy / nr], P[at]);
        var offs = T.adj[at].filter(function (x) { return !ringSet[x.j]; }).map(function (x) { return x.j; });
        var dirs = offs.length === 1 ? [out] : [out + 32, out - 32];
        offs.slice(0, 2).forEach(function (j, n) {
          var old = P[j];
          P[j] = addv(P[at], dir(dirs[n]), BL);
          /* a pinned group that moved takes its own groups with it */
          if (old && pin[j]) Mol.side(m, j, at).forEach(function (q) { if (q !== j && P[q]) P[q] = [P[q][0] + P[j][0] - old[0], P[q][1] + P[j][1] - old[1]]; });
        });
        if (!P[i]) P[i] = addv(P[at], dir(out), BL);
      } else {
        /* the most open direction: of the bisectors of the gaps between the
           bonds already drawn, the one farthest from every other atom */
        var used = T.adj[at].filter(function (x) { return P[x.j] && x.j !== i; }).map(function (x) { return angOf(P[at], P[x.j]); });
        var cands = [];
        if (!used.length) cands = [0];
        /* a carbon with a triple bond (the C of a C≡N) is straight */
        else if (used.length === 1 && m.nb(at).some(function (x) { return x.order === 3; })) cands = [used[0] + 180];
        else if (used.length === 1) cands = [used[0] + 120, used[0] - 120];
        else {
          var u = used.map(norm).sort(function (a, b) { return a - b; });
          for (var q = 0; q < u.length; q++) {
            var a0 = u[q], a1 = q + 1 < u.length ? u[q + 1] : u[0] + 360;
            if (a1 - a0 > 50) cands.push((a0 + a1) / 2);
          }
        }
        var bestA = cands[0], bestD = -1, room = {};
        cands.forEach(function (c) {
          var p = addv(P[at], dir(c), BL), dmin = Infinity;
          Object.keys(P).forEach(function (k) { if (+k !== at) dmin = Math.min(dmin, Math.hypot(P[k][0] - p[0], P[k][1] - p[1])); });
          room[c] = dmin;
          if (dmin > bestD + 1e-6) { bestD = dmin; bestA = c; }
        });
        /* an atom that was drawn before (its bond just formed, from where it
           came) goes in the open direction nearest that side: a nucleophile
           stays on the side it attacked from */
        if (ref[i] && m.atoms[i].el !== 'H') {
          var want = angOf(P[at], ref[i]), near = null;
          cands.forEach(function (c) {
            if (room[c] < 0.95) return;
            var dd = Math.abs(((norm(c) - norm(want)) % 360 + 540) % 360 - 180);
            if (!near || dd < near.d) near = { c: c, d: dd };
          });
          if (near) bestA = near.c;
        }
        P[i] = addv(P[at], dir(bestA), BL);
      }
      todo = T.nodes.filter(function (j) { return !P[j]; });
    }
    if (todo.length) return null;
    /* never two atoms on top of each other */
    var ks = Object.keys(P);
    for (var x = 0; x < ks.length; x++) for (var y = x + 1; y < ks.length; y++) {
      if (Math.hypot(P[ks[x]][0] - P[ks[y]][0], P[ks[x]][1] - P[ks[y]][1]) < 0.55) return null;
    }
    return P;
  }

  /* The largest set of atoms molecule A shares with molecule B: the same
     elements, joined the same way (bond orders aside), all in one piece.
     { atom of A: atom of B }. Of the largest, the one that keeps the most
     atom numbers (a product of the model keeps its substrate's numbers). */
  var commonMemo = {};
  function commonMap(A, B) {
    function sig(M) { return M.atoms.map(function (a) { return a.el + a.h; }).join() + '/' + M.bonds.map(function (b) { return b.a + '-' + b.b; }).join(); }
    var key = sig(A) + '|' + sig(B);
    if (commonMemo[key]) return commonMemo[key];
    var nA = A.atoms.length, best = { n: 0, id: -1, map: {} };
    var map = {}, used = {}, excl = {};
    function grow(n, id, left) {
      if (n + left < best.n || (n + left === best.n && id + left <= best.id)) return;
      var f = -1;
      for (var x = 0; x < nA && f < 0; x++) {
        if (map[x] == null && !excl[x] && A.nb(x).some(function (y) { return map[y.j] != null; })) f = x;
      }
      if (f < 0) {
        if (n > best.n || (n === best.n && id > best.id)) best = { n: n, id: id, map: Object.assign({}, map) };
        return;
      }
      B.atoms.forEach(function (b, y) {
        if (used[y] || b.el !== A.atoms[f].el) return;
        for (var k in map) if ((A.bondBetween(f, +k) >= 0) !== (B.bondBetween(y, map[k]) >= 0)) return;
        map[f] = y; used[y] = 1;
        grow(n + 1, id + (f === y ? 1 : 0), left - 1);
        delete map[f]; delete used[y];
      });
      excl[f] = 1;
      grow(n, id, left - 1);
      delete excl[f];
    }
    /* each seed maps the lowest-numbered atom of the set, so no set is searched twice */
    for (var i = 0; i < nA; i++) {
      B.atoms.forEach(function (b, j) {
        if (b.el !== A.atoms[i].el) return;
        map = {}; used = {}; excl = {};
        for (var e = 0; e < i; e++) excl[e] = 1;
        map[i] = j; used[j] = 1;
        grow(1, i === j ? 1 : 0, nA - i - 1);
      });
    }
    return (commonMemo[key] = best.map);
  }

  /* Molecule m drawn in start's frame (a choice drawn the way its question's
     molecule is drawn, so nothing turns over): every atom the two share
     pinned where it is in start's drawing. A new group on a carried-over atom
     (the CN that took the Br's place) is the one drawn out of the page.
     null when the two share too little to line up. */
  function overlay(m, start) {
    /* a chain is never laid on a ring (a ring cut open by ozone), nor a ring on a chain */
    if (!Mol.ringOf(m) !== !Mol.ringOf(start)) return null;
    var map = commonMap(m, start), L = layout(start), ref = {}, n = 0;
    Object.keys(map).forEach(function (i) { var p = L.pos[map[i]]; if (p) { ref[i] = p; n++; } });
    if (n < 2 || n < start.atoms.length / 2) return null;
    var inv = {}, wedgeTo = {};
    Object.keys(map).forEach(function (i) { inv[map[i]] = +i; });
    Object.keys(L.wedge).forEach(function (k) {
      var b = start.bonds[k], to = b.a === L.wedge[k].from ? b.b : b.a;
      if (inv[to] != null) wedgeTo[inv[to]] = true;
    });
    m.atoms.forEach(function (a, i) {
      if (map[i] == null && m.nb(i).some(function (x) { return map[x.j] != null; })) wedgeTo[i] = true;
    });
    return { ref: ref, wedgeTo: wedgeTo };
  }
  /* A turn by th radians, after a mirror across the x axis if asked. */
  function turner(th, mir) {
    var cs = Math.cos(th), sn = Math.sin(th);
    return function (p) { var y = mir ? -p[1] : p[1]; return [p[0] * cs - y * sn, p[0] * sn + y * cs]; };
  }

  /* cis or trans for the chain neighbours p (on x) and n (on y) of double
     bond bd, from its stored configuration; null if they are not the
     stored references and cannot be related. */
  function relOf(bd, x, y, p, n) {
    if (!bd.cfg || p == null || n == null) return null;
    var cfg = bd.cfg;
    var na = bd.a === x ? cfg.na : cfg.nb, nb = bd.a === x ? cfg.nb : cfg.na;
    var flip = 0;
    if (na !== p) flip++;
    if (nb !== n) flip++;
    var rel = cfg.rel;
    if (flip % 2) rel = rel === 'cis' ? 'trans' : 'cis';
    return rel;
  }

  /* Cis or trans as drawn, for checks: neighbours a2 of a and b2 of b. */
  function drawnRel(L, a, b, a2, b2) {
    var P = L.pos;
    function sideOf(q) {
      return Math.sign((P[b][0] - P[a][0]) * (P[q][1] - P[a][1]) - (P[b][1] - P[a][1]) * (P[q][0] - P[a][0]));
    }
    return sideOf(a2) === sideOf(b2) ? 'cis' : 'trans';
  }

  return { layout: layout, drawnRel: drawnRel, relOf: relOf, abbreviations: abbreviations, overlay: overlay, commonMap: commonMap };
})();
