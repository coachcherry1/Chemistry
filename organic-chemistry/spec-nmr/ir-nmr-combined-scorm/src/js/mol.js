/* mol.js: a compound as a graph, read once from a SMILES string.
 *
 * Every compound in the bank is written as SMILES (compounds.js). Everything a
 * student sees is computed from the graph here: the condensed drawing (CH₃,
 * CH₂ ... capsules), which hydrogens are chemically equivalent (graph
 * symmetry), the molecular formula and the HDI, a key that says whether two
 * structures are the same compound, and how a chain splits into the pieces
 * of Level 4. Nothing here touches the DOM, so the tools load it under Node.
 *
 * Only what the bank needs is read: C, N, O, Br and Cl, single, double (=)
 * and triple (#) bonds, branches in brackets and ring-closure digits. A
 * benzene ring is written in its Kekulé form (C1=CC=CC=C1) and recognised.
 *
 * A graph is { atoms: [{ el, h, arom }], bonds: [[i, j, order]], adj, rings }.
 * Hydrogens are counted on their atom (`h`), never drawn as atoms.
 */

var Mol = (function () {
  'use strict';

  var VALENCE = { C: 4, N: 3, O: 2, Br: 1, Cl: 1 };
  var SUBS = '₀₁₂₃₄₅₆₇₈₉';

  function sub(n) {
    return String(n).split('').map(function (d) { return SUBS.charAt(+d); }).join('');
  }

  /* ------------------------------------------------------------------ read */

  function parse(s) {
    var atoms = [], bonds = [], stack = [], rings = {}, prev = null, bo = 1, i = 0;
    while (i < s.length) {
      var c = s.charAt(i);
      if (c === '(') { stack.push(prev); i++; continue; }
      if (c === ')') { prev = stack.pop(); i++; continue; }
      if (c === '=') { bo = 2; i++; continue; }
      if (c === '#') { bo = 3; i++; continue; }
      if (c === '-') { bo = 1; i++; continue; }
      if (/[0-9]/.test(c)) {
        if (rings[c]) {
          bonds.push([rings[c].a, prev, Math.max(bo, rings[c].bo)]);
          delete rings[c];
        } else {
          rings[c] = { a: prev, bo: bo };
        }
        bo = 1; i++;
        continue;
      }
      var two = s.substr(i, 2);
      var el = two === 'Br' || two === 'Cl' ? two : c;
      if (!VALENCE[el]) throw new Error('Mol.parse: cannot read "' + el + '" in ' + s);
      atoms.push({ el: el, h: 0, arom: false });
      var a = atoms.length - 1;
      if (prev != null) bonds.push([prev, a, bo]);
      prev = a; bo = 1; i += el.length;
    }
    if (Object.keys(rings).length) throw new Error('Mol.parse: an unclosed ring in ' + s);
    return finish({ atoms: atoms, bonds: bonds });
  }

  /* hydrogen counts, the neighbour table and the aromatic rings */
  function finish(g) {
    g.adj = g.atoms.map(function () { return []; });
    g.bonds.forEach(function (b) {
      g.adj[b[0]].push({ j: b[1], o: b[2] });
      g.adj[b[1]].push({ j: b[0], o: b[2] });
    });
    g.atoms.forEach(function (a, k) {
      if (a.fixedH != null) { a.h = a.fixedH; return; }
      var used = g.adj[k].reduce(function (t, x) { return t + x.o; }, 0);
      a.h = VALENCE[a.el] - used;
      if (a.h < 0) throw new Error('Mol: too many bonds on atom ' + k);
    });
    g.rings = aromaticRings(g);
    g.rings.forEach(function (r) { r.forEach(function (k) { g.atoms[k].arom = true; }); });
    /* for symmetry a ring bond is aromatic, not the single or double of
       whichever Kekulé form the SMILES happened to use */
    g.adj.forEach(function (list, k) {
      list.forEach(function (x) { x.c = g.atoms[k].arom && g.atoms[x.j].arom ? 'a' : String(x.o); });
    });
    return g;
  }

  /* six-membered carbon rings with alternating single and double bonds */
  function aromaticRings(g) {
    var found = [], keys = {};
    function walk(path) {
      var last = path[path.length - 1];
      if (path.length === 6) {
        if (g.adj[last].some(function (x) { return x.j === path[0]; })) {
          var key = path.slice().sort(function (a, b) { return a - b; }).join(',');
          if (!keys[key]) { keys[key] = true; found.push(path.slice()); }
        }
        return;
      }
      g.adj[last].forEach(function (x) {
        if (g.atoms[x.j].el === 'C' && path.indexOf(x.j) < 0) walk(path.concat([x.j]));
      });
    }
    g.atoms.forEach(function (a, k) { if (a.el === 'C') walk([k]); });
    return found.filter(function (ring) {
      var doubles = 0;
      for (var i = 0; i < 6; i++) {
        var o = order(g, ring[i], ring[(i + 1) % 6]);
        if (o === 2) doubles++;
        else if (o !== 1) return false;
      }
      return doubles === 3;
    });
  }

  function order(g, i, j) {
    for (var k = 0; k < g.adj[i].length; k++) if (g.adj[i][k].j === j) return g.adj[i][k].o;
    return 0;
  }

  /* ------------------------------------------------------------ symmetry
   *
   * Colour refinement: every atom starts coloured by what it is (element,
   * H count, aromatic or not), and each round adds the colours of its
   * neighbours. Atoms that end with the same colour are equivalent. The
   * colours are text, not ranks, so they mean the same thing in two
   * different graphs, which is what key() uses. tools/validate.js checks
   * every class against a full automorphism search (automorphic, below).
   */
  function hash(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }

  function colours(g) {
    var col = g.atoms.map(function (a) { return a.el + a.h + (a.arom ? 'a' : '') + (a.tag || ''); });
    for (var round = 0; round < g.atoms.length; round++) {
      col = col.map(function (c, k) {
        return hash(c + '(' + g.adj[k].map(function (x) { return x.c + ':' + col[x.j]; }).sort().join(',') + ')');
      });
    }
    return col;
  }

  /* class index per atom, numbered in order of first appearance */
  function classes(g) {
    var col = colours(g), seen = {}, n = 0;
    return col.map(function (c) {
      if (!(c in seen)) seen[c] = n++;
      return seen[c];
    });
  }

  /* one text that two graphs share exactly when they are the same compound */
  function key(g) {
    return colours(g).slice().sort().join('.');
  }

  /* Is there a symmetry of the graph that sends atom i to atom j? A
     backtracking search, small enough for every compound in the bank. */
  function automorphic(g, i, j) {
    var col = colours(g), n = g.atoms.length;
    if (col[i] !== col[j]) return false;
    var map = new Array(n), used = new Array(n);
    map[i] = j; used[j] = true;
    var orderList = [i], seen = {};
    seen[i] = true;
    for (var q = 0; q < orderList.length; q++) {
      g.adj[orderList[q]].forEach(function (x) { if (!seen[x.j]) { seen[x.j] = true; orderList.push(x.j); } });
    }
    function ok(a, b) {
      if (col[a] !== col[b]) return false;
      return g.adj[a].every(function (x) {
        if (map[x.j] == null) return true;
        var y = g.adj[b].filter(function (z) { return z.j === map[x.j]; })[0];
        return !!y && y.c === x.c;
      });
    }
    function step(k) {
      if (k === orderList.length) return true;
      var a = orderList[k];
      for (var b = 0; b < n; b++) {
        if (used[b] || !ok(a, b)) continue;
        map[a] = b; used[b] = true;
        if (step(k + 1)) return true;
        map[a] = null; used[b] = false;
      }
      return false;
    }
    return step(1);
  }

  /* ----------------------------------------------------- stereo hazards
   *
   * The activity treats the two H of a CH₂ as equivalent, which is only true
   * when they are homotopic or enantiotopic. A compound is refused when it
   * has a chirality centre, or when tagging one of two identical groups on an
   * atom (an H of a CH₂, a CH₃ of an isopropyl) would make two stereocentres:
   * those groups are diastereotopic and would not give one signal.
   */
  function branch(g, a, from, seen) {
    var here = seen.concat([a]);
    var kids = g.adj[a].filter(function (x) { return x.j !== from; }).map(function (x) {
      return here.indexOf(x.j) >= 0 ? '~' + x.o + g.atoms[x.j].el : x.o + branch(g, x.j, a, here);
    });
    var at = g.atoms[a];
    return at.el + at.h + (at.tag || '') + '(' + kids.sort().join(',') + ')';
  }

  function substituents(g, c) {
    var out = g.adj[c].map(function (x) { return x.o + branch(g, x.j, c, [c]); });
    for (var k = 0; k < g.atoms[c].h; k++) out.push('H');
    return out;
  }

  function isStereocentre(g, c) {
    var a = g.atoms[c];
    if (a.el !== 'C' || a.arom) return false;
    if (g.adj[c].some(function (x) { return x.o > 1; })) return false;
    var s = substituents(g, c);
    if (s.length !== 4) return false;
    return s.every(function (x, k) { return s.indexOf(x) === k; });
  }

  function stereocentres(g) {
    var out = [];
    g.atoms.forEach(function (a, c) { if (isStereocentre(g, c)) out.push(c); });
    return out;
  }

  function copy(g) {
    return finish({
      atoms: g.atoms.map(function (a) { return { el: a.el, h: a.h, fixedH: a.h, arom: false, tag: a.tag }; }),
      bonds: g.bonds.map(function (b) { return b.slice(); })
    });
  }

  /* what is wrong, if anything, in words; null when the compound is safe */
  function stereoHazard(g) {
    var centres = stereocentres(g);
    if (centres.length) return 'a chirality centre on atom ' + centres[0];
    for (var c = 0; c < g.atoms.length; c++) {
      var a = g.atoms[c];
      if (a.el !== 'C' || a.arom) continue;
      if (a.h === 2 && g.adj[c].every(function (x) { return x.o === 1; })) {
        var t = copy(g);
        t.atoms[c].fixedH = t.atoms[c].h - 1;
        t.atoms.push({ el: 'C', h: 0, fixedH: 0, tag: 'D' });
        t.bonds.push([c, t.atoms.length - 1, 1]);
        t = finish(t);
        if (stereocentres(t).length >= 2) return 'diastereotopic H on atom ' + c;
      }
      var subs = g.adj[c].map(function (x) { return { j: x.j, s: x.o + branch(g, x.j, c, [c]) }; });
      for (var p = 0; p < subs.length; p++) {
        for (var q = p + 1; q < subs.length; q++) {
          if (subs[p].s !== subs[q].s) continue;
          var u = copy(g);
          u.atoms[subs[p].j].tag = '*';
          if (stereocentres(finish(u)).length >= 2) return 'diastereotopic groups on atom ' + c;
        }
      }
    }
    return null;
  }

  /* ------------------------------------------------------- formula, HDI */

  function counts(g) {
    var n = { C: 0, H: 0, N: 0, O: 0, Br: 0, Cl: 0 };
    g.atoms.forEach(function (a) { n[a.el]++; n.H += a.h; });
    return n;
  }

  /* Hill order: C, H, then the rest alphabetically */
  function formula(g) {
    var n = counts(g), out = '';
    ['C', 'H', 'Br', 'Cl', 'N', 'O'].forEach(function (e) {
      if (n[e]) out += e + (n[e] > 1 ? sub(n[e]) : '');
    });
    return out;
  }

  function formulaPlain(g) {
    var n = counts(g), out = '';
    ['C', 'H', 'Br', 'Cl', 'N', 'O'].forEach(function (e) {
      if (n[e]) out += e + (n[e] > 1 ? n[e] : '');
    });
    return out;
  }

  /* Klein 14.16: HDI = (2C + 2 + N - H - X) / 2 */
  function hdi(g) {
    var n = counts(g);
    return (2 * n.C + 2 + n.N - n.H - n.Br - n.Cl) / 2;
  }

  /* ---------------------------------------------------- condensed labels */

  function label(g, k) {
    var a = g.atoms[k];
    var h = a.h ? 'H' + (a.h > 1 ? sub(a.h) : '') : '';
    if (a.el === 'C') return a.arom && !a.h ? '' : 'C' + h;
    if (a.el === 'O') return a.h ? 'OH' : 'O';
    if (a.el === 'N') return 'N' + h;
    return a.el;
  }

  /* --------------------------------------------------------------- layout
   *
   * A chain is drawn along its longest path, left to right, one bond apart.
   * A C=O oxygen goes above its carbon, any other branch below (two branches:
   * one above, one below), and a longer branch runs straight on in its own
   * direction. A benzene ring is a flat-topped hexagon turned so its
   * substituents sit as symmetrically as possible, each substituent's chain
   * running straight out from its corner.
   */
  function hexAt(v) {
    var t = Math.PI / 3 * v;
    return { x: Math.round(Math.cos(t) * 1000) / 1000, y: Math.round(Math.sin(t) * 1000) / 1000 };
  }

  function isOxoO(g, k) {
    return g.atoms[k].el === 'O' && g.adj[k].length === 1 && g.adj[k][0].o === 2;
  }

  function longestPath(g) {
    var n = g.atoms.length, best = null, bestScore = -1;
    for (var s = 0; s < n; s++) {
      var prev = new Array(n), dist = new Array(n), q = [s];
      dist[s] = 0;
      for (var h = 0; h < q.length; h++) {
        g.adj[q[h]].forEach(function (x) {
          if (dist[x.j] == null) { dist[x.j] = dist[q[h]] + 1; prev[x.j] = q[h]; q.push(x.j); }
        });
      }
      for (var t = 0; t < n; t++) {
        if (dist[t] == null) continue;
        var path = [t];
        while (path[0] !== s) path.unshift(prev[path[0]]);
        var carbonyl = path.some(function (k) { return g.atoms[k].el === 'C' && g.adj[k].some(function (x) { return isOxoO(g, x.j); }); });
        var score = dist[t] * 10 - (isOxoO(g, s) ? 15 : 0) - (isOxoO(g, t) ? 15 : 0) + (carbonyl ? 5 : 0);
        if (score > bestScore) { bestScore = score; best = path; }
      }
    }
    return best;
  }

  function perp(d, up) {
    var a = { x: -d.y, y: d.x }, b = { x: d.y, y: -d.x };
    var first = up ? (a.y > b.y || (a.y === b.y && a.x > b.x) ? a : b)
                   : (a.y < b.y || (a.y === b.y && a.x < b.x) ? a : b);
    return first;
  }

  /* place the branch rooted at k (reached from `from`) heading in direction d */
  function placeBranch(g, pos, k, from, d) {
    var p = pos[from];
    pos[k] = { x: p.x + d.x, y: p.y + d.y };
    var kids = g.adj[k].filter(function (x) { return x.j !== from && !pos[x.j]; }).map(function (x) { return x.j; });
    var oxo = kids.filter(function (j) { return isOxoO(g, j); });
    var rest = kids.filter(function (j) { return !isOxoO(g, j); });
    var straight = rest.shift();
    if (straight != null) placeBranch(g, pos, straight, k, d);
    oxo.forEach(function (j) { placeBranch(g, pos, j, k, perp(d, true)); });
    var sides = [perp(d, false), perp(d, true)];
    rest.forEach(function (j, n) { placeBranch(g, pos, j, k, sides[n % 2]); });
  }

  function layoutChain(g) {
    var pos = {};
    var path = longestPath(g);
    path.forEach(function (k, n) { pos[k] = { x: n, y: 0 }; });
    path.forEach(function (k) {
      var extra = g.adj[k].filter(function (x) { return !pos[x.j]; }).map(function (x) { return x.j; });
      var oxo = extra.filter(function (j) { return isOxoO(g, j); });
      var rest = extra.filter(function (j) { return !isOxoO(g, j); });
      var free = [{ x: 0, y: 1 }, { x: 0, y: -1 }];
      oxo.forEach(function (j) { placeBranch(g, pos, j, k, free.shift()); });
      if (!oxo.length) free = [{ x: 0, y: -1 }, { x: 0, y: 1 }];
      rest.forEach(function (j) { placeBranch(g, pos, j, k, free.shift() || { x: 0, y: -1 }); });
    });
    return pos;
  }

  function layoutRing(g) {
    var ring = g.rings[0], pos = {};
    var subs = ring.map(function (k) {
      return g.adj[k].some(function (x) { return ring.indexOf(x.j) < 0; });
    });
    var best = null, bestScore = -Infinity;
    [1, -1].forEach(function (dir) {
      for (var rot = 0; rot < 6; rot++) {
        var vs = [];
        ring.forEach(function (k, n) { if (subs[n]) vs.push(((dir * n + rot) % 6 + 6) % 6); });
        var score = vs.reduce(function (t, v) { var c = Math.cos(Math.PI / 3 * v); return t + c * c; }, 0);
        var flipH = vs.every(function (v) { return vs.indexOf((6 - v) % 6) >= 0; });
        var flipV = vs.every(function (v) { return vs.indexOf((9 - v) % 6) >= 0; });
        score += (flipH ? 2 : 0) + (flipV ? 2 : 0) + (vs.indexOf(0) >= 0 ? 0.5 : 0);
        if (score > bestScore + 1e-9) { bestScore = score; best = { dir: dir, rot: rot }; }
      }
    });
    ring.forEach(function (k, n) {
      pos[k] = hexAt(((best.dir * n + best.rot) % 6 + 6) % 6);
    });
    ring.forEach(function (k) {
      g.adj[k].forEach(function (x) {
        if (pos[x.j]) return;
        var p = pos[k], len = Math.hypot(p.x, p.y);
        placeBranch(g, pos, x.j, k, { x: Math.round(p.x / len * 1000) / 1000, y: Math.round(p.y / len * 1000) / 1000 });
      });
    });
    return pos;
  }

  function layout(g) {
    var pos = g.rings.length ? layoutRing(g) : layoutChain(g);
    return g.atoms.map(function (a, k) { return pos[k]; });
  }

  /* closest approach of two atoms in the drawing, in bond lengths */
  function crowding(g, pos) {
    var worst = Infinity;
    for (var i = 0; i < pos.length; i++) {
      for (var j = i + 1; j < pos.length; j++) {
        worst = Math.min(worst, Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y));
      }
    }
    return worst;
  }

  /* ---------------------------------------------------------------- tiles
   *
   * Level 4 builds a structure from pieces laid in a row. A piece with one
   * open bond goes at an end; a piece with two goes between two others. A
   * compound can be a Level 4 answer only if it splits into such a row.
   */
  var TILES = {
    ch3:   { text: 'CH₃–',      ends: 1, smiles: 'C' },
    ch2:   { text: '–CH₂–',     ends: 2, smiles: 'C' },
    ipr:   { text: '(CH₃)₂CH–', ends: 1, smiles: 'C(C)C' },
    tbu:   { text: '(CH₃)₃C–',  ends: 1, smiles: 'C(C)(C)C' },
    cme2:  { text: '–C(CH₃)₂–', ends: 2, smiles: 'C(C)C' },
    co:    { text: '–C(=O)–',   ends: 2, smiles: 'C=O' },
    cho:   { text: '–CHO',      ends: 1, smiles: 'C=O' },
    o:     { text: '–O–',       ends: 2, smiles: 'O' },
    oh:    { text: '–OH',       ends: 1, smiles: 'O' },
    cn:    { text: '–C≡N',      ends: 1, smiles: 'C#N' },
    br:    { text: '–Br',       ends: 1, smiles: 'Br' },
    nh2:   { text: '–NH₂',      ends: 1, smiles: 'N' },
    nh:    { text: '–NH–',      ends: 2, smiles: 'N' },
    nme2:  { text: '(CH₃)₂N–',  ends: 1, smiles: 'N(C)C' },
    c6h4:  { text: '–C₆H₄–',    ends: 2, smiles: 'C1=CC=CC=C1', para: true }
  };

  function methylsOn(g, k) {
    return g.adj[k].filter(function (x) {
      var b = g.atoms[x.j];
      return x.o === 1 && b.el === 'C' && b.h === 3;
    }).map(function (x) { return x.j; });
  }

  /* the tiles of a compound, in a row, or null when it is not a chain of them */
  function tiles(g) {
    var owner = new Array(g.atoms.length), list = [];
    function claim(type, atoms) {
      var t = { type: type, atoms: atoms };
      atoms.forEach(function (k) { owner[k] = t; });
      list.push(t);
    }
    if (g.rings.length > 1) return null;
    if (g.rings.length) {
      var ring = g.rings[0];
      var out = ring.filter(function (k) { return g.adj[k].some(function (x) { return ring.indexOf(x.j) < 0; }); });
      if (out.length !== 2) return null;
      var p = ring.indexOf(out[0]), q = ring.indexOf(out[1]);
      if (Math.abs(p - q) !== 3) return null;
      claim('c6h4', ring.slice());
    }
    g.atoms.forEach(function (a, k) {
      if (owner[k] || a.arom) return;
      var me = methylsOn(g, k).filter(function (j) { return !owner[j]; });
      var heavy = g.adj[k].length;
      if (a.el === 'C' && a.h === 0 && me.length === 3 && heavy === 4) claim('tbu', [k].concat(me));
      else if (a.el === 'C' && a.h === 1 && me.length === 2 && heavy === 3) claim('ipr', [k].concat(me));
      else if (a.el === 'C' && a.h === 0 && me.length === 2 && heavy === 4 &&
               g.adj[k].every(function (x) { return x.o === 1; })) claim('cme2', [k].concat(me));
      else if (a.el === 'N' && a.h === 0 && me.length === 2 && heavy === 3) claim('nme2', [k].concat(me));
    });
    g.atoms.forEach(function (a, k) {
      if (owner[k]) return;
      var oxo = g.adj[k].filter(function (x) { return isOxoO(g, x.j); })[0];
      var nitrile = g.adj[k].filter(function (x) { return x.o === 3; })[0];
      if (a.el === 'C' && oxo) claim(a.h ? 'cho' : 'co', [k, oxo.j]);
      else if (a.el === 'C' && nitrile) claim('cn', [k, nitrile.j]);
    });
    var simple = { C3: 'ch3', C2: 'ch2', O0: 'o', O1: 'oh', N1: 'nh', N2: 'nh2', Br0: 'br' };
    for (var k = 0; k < g.atoms.length; k++) {
      if (owner[k]) continue;
      var type = simple[g.atoms[k].el + g.atoms[k].h];
      if (!type) return null;
      claim(type, [k]);
    }
    /* the tiles must form a row, each one bonded to at most two others */
    var links = list.map(function () { return []; });
    g.bonds.forEach(function (b) {
      var A = list.indexOf(owner[b[0]]), B = list.indexOf(owner[b[1]]);
      if (A !== B) { links[A].push(B); links[B].push(A); }
    });
    for (var t = 0; t < list.length; t++) {
      if (links[t].length !== (list.length === 1 ? 0 : TILES[list[t].type].ends === 1 ? 1 : 2)) return null;
    }
    var start = list.length === 1 ? 0 : links.findIndex(function (l) { return l.length === 1; });
    var row = [start], seen = {};
    seen[start] = true;
    while (row.length < list.length) {
      var next = links[row[row.length - 1]].filter(function (x) { return !seen[x]; })[0];
      if (next == null) return null;
      seen[next] = true; row.push(next);
    }
    return row.map(function (r) { return list[r].type; });
  }

  /* the graph a row of tiles makes, or an error in words */
  function fromTiles(row) {
    if (!row.length) return { error: 'empty' };
    if (row.length === 1) return { g: parse(TILES[row[0]].smiles) };
    for (var i = 0; i < row.length; i++) {
      var ends = TILES[row[i]].ends, atEnd = i === 0 || i === row.length - 1;
      if (ends === 1 && !atEnd) return { error: 'end-inside', at: i };
      if (ends === 2 && atEnd) return { error: 'open-end', at: i };
    }
    var atoms = [], bonds = [], prevRight = null;
    row.forEach(function (type) {
      var piece = parse(TILES[type].smiles), base = atoms.length;
      piece.atoms.forEach(function (a) { atoms.push({ el: a.el, h: 0, arom: false }); });
      piece.bonds.forEach(function (b) { bonds.push([b[0] + base, b[1] + base, b[2]]); });
      var left = base, right = base + (TILES[type].para ? 3 : 0);
      if (prevRight != null) bonds.push([prevRight, left, 1]);
      prevRight = right;
    });
    return { g: finish({ atoms: atoms, bonds: bonds }) };
  }

  return {
    parse: parse, classes: classes, key: key, automorphic: automorphic,
    stereoHazard: stereoHazard, stereocentres: stereocentres,
    counts: counts, formula: formula, formulaPlain: formulaPlain, hdi: hdi,
    label: label, layout: layout, crowding: crowding, order: order,
    TILES: TILES, tiles: tiles, fromTiles: fromTiles, sub: sub, isOxoO: isOxoO
  };
})();

if (typeof module !== 'undefined') module.exports = Mol;
