/* tree.js: a particle picture for any formula a student types, right or wrong.
 *
 *   Units.split('Mg(NO3)2')  -> [{ f: 'Mg', n: 1 }, { f: 'NO3', n: 2, ion: Ions entry, par: true }]
 *   Rx.tree(formula)         -> the tree particles.js draws (which atom touches which)
 *
 * An ionic compound is drawn as one formula unit: the ions take turns in a
 * chain, joined through an O (or an H of NH4), and any left over sit on the
 * ions there are fewer of. NaCl2 therefore shows one Na with two Cl: the
 * picture is of what was written, not of what is right. The validator checks
 * that every tree has exactly the atoms of its formula.
 */
var Units = (function () {
  'use strict';

  /* longest first, so C2H3O2 is not read as C2; O2 is only peroxide when nothing else fits, so it is left out */
  var KEPT = Ions.LIST.filter(function (x) { return x.n !== 'peroxide'; }).sort(function (a, b) { return b.f.length - a.f.length; });

  function split(f) {
    var out = [], i = 0, m;
    while (i < f.length) {
      if (f[i] === '(') {
        var j = f.indexOf(')', i);
        if (j < 0) return null;
        m = /^\d+/.exec(f.slice(j + 1));
        var inner = f.slice(i + 1, j);
        out.push({ f: inner, n: m ? +m[0] : 1, ion: Ions.byAtoms[inner] || null, par: true });
        i = j + 1 + (m ? m[0].length : 0);
        continue;
      }
      var ion = null;
      KEPT.some(function (x) {
        var next = f[i + x.f.length];
        if (f.slice(i, i + x.f.length) !== x.f || (next && /[a-z\d]/.test(next))) return false;
        ion = x; return true;
      });
      if (ion) { out.push({ f: ion.f, n: 1, ion: ion }); i += ion.f.length; continue; }
      m = /^([A-Z][a-z]?)(\d*)/.exec(f.slice(i));
      if (!m) return null;
      out.push({ f: m[1], n: m[2] ? +m[2] : 1, ion: null });
      i += m[0].length;
    }
    return out;
  }
  return { split: split };
})();

var Rx = (function () {
  'use strict';

  function alkane(n) {
    var t = 'C(H)(H)(H)';
    for (var i = 1; i < n; i++) t = (i === n - 1 ? 'C(H)(H)(H)(' : 'C(H)(') + t + (i === n - 1 ? ')' : ')(H)');
    return t;
  }
  /* molecules whose shape the chain rule would get wrong */
  var KNOWN = {
    N2O: 'N(N)(O)', H2O2: 'O(H)(O(H))', C4H10: alkane(4), C7H16: alkane(7), C3H6: 'C(H)(C(H)(H)(H))(C(H)(H))',
    C3H6O: 'C(O)(C(H)(H)(H))(C(H)(H)(H))', C3H8O: 'C(H)(O(H))(C(H)(H)(H))(C(H)(H)(H))',
    C6H12O6: 'C(H)(O(H))(C(H)(O(H))(C(H)(O)))(C(H)(O(H))(C(H)(O(H))(C(H)(H)(O(H)))))'
  };
  var MAX = 36;   /* more atoms than this are not drawn */

  /* a unit as atoms and touching pairs, with the atoms it can be joined through */
  function build(u) {
    var a = [], e = [], ports = [];
    function add(el, to) { a.push(el); if (to != null) e.push([to, a.length - 1]); return a.length - 1; }
    if (u.f === 'C2H3O2') { add('C'); add('O', 0); add('O', 0); var c = add('C', 0); add('H', c); add('H', c); add('H', c); ports = [1, 2]; }
    else if (u.f === 'Cr2O7') { add('Cr'); add('O', 0); add('O', 0); add('O', 0); var o = add('O', 0), k = add('Cr', o); add('O', k); add('O', k); ports = [1, add('O', k)]; }
    else if (u.f === 'OH') { add('O'); add('H', 0); ports = [0]; }
    else {
      var cnt = Chem.parse(u.f), els = Object.keys(cnt), mid = els[0];
      add(mid);
      els.forEach(function (el) { for (var n = el === mid ? 1 : 0; n < cnt[el]; n++) add(el, 0); });
      ports = a.length > 1 ? a.map(function (x, i) { return i; }).slice(1) : [0];
    }
    return { a: a, e: e, ports: ports, used: 0 };
  }

  function chainOf(els) { return els.map(function (el, i) { return i ? '(' + el : el; }).join('') + els.slice(1).map(function () { return ')'; }).join(''); }

  /* C and H (and O): a chain of C, the rest shared out along it */
  function organic(c) {
    var C = [], i, k = 0;
    for (i = 0; i < c.C; i++) C.push([]);
    for (i = 0; i < (c.O || 0); i++) C[i % c.C].push('O');
    for (i = 0; i < c.H; i++) { C[k % c.C].push('H'); k++; }
    function node(j) { return 'C' + C[j].map(function (x) { return '(' + x + ')'; }).join('') + (j + 1 < C.length ? '(' + node(j + 1) + ')' : ''); }
    return node(0);
  }

  var cache = {};
  function tree(f) {
    if (cache[f]) return cache[f];
    return (cache[f] = make(f));
  }
  function make(f) {
    if (KNOWN[f]) return KNOWN[f];
    var c = Chem.parse(f), els = Object.keys(c), i;
    if (els.length === 1) { var same = []; for (i = 0; i < c[els[0]]; i++) same.push(els[0]); return chainOf(same); }
    if (/^C\d*H/.test(f) && f !== 'C2H3O2' && els.every(function (e) { return 'CHO'.indexOf(e) >= 0; })) return organic(c);
    var units = Units.split(f), list = [];
    units.forEach(function (u, k) { for (var n = 0; n < u.n; n++) list.push({ k: k, u: build(u) }); });
    var few, many;
    if (units.length === 2) {
      var A = list.filter(function (x) { return x.k === 0; }), B = list.filter(function (x) { return x.k === 1; });
      few = A.length <= B.length ? A : B; many = few === A ? B : A;
    } else { few = list.filter(function (x, n) { return n % 2; }); many = list.filter(function (x, n) { return n % 2 === 0; }); }
    if (!few.length) few = many.splice(0, 1);
    /* one long list of atoms, then the joins */
    var atoms = [], near = [];
    list.forEach(function (x) {
      x.at = atoms.length;
      x.u.a.forEach(function (el) { atoms.push(el); near.push([]); });
      x.u.e.forEach(function (p) { near[x.at + p[0]].push(x.at + p[1]); near[x.at + p[1]].push(x.at + p[0]); });
    });
    function port(x) { return x.at + x.u.ports[x.u.used++ % x.u.ports.length]; }
    function join(x, y) { var p = port(x), q = port(y); near[p].push(q); near[q].push(p); }
    var m = 0;
    few.forEach(function (x, n) { if (n) join(few[n - 1].last || few[n - 1], x); if (m < many.length) { join(x, many[m]); x.last = many[m]; m++; } });
    /* the rest sit on the scarcer ions, in turn; the first of them closes the open end of the chain */
    for (i = 0; m < many.length; m++, i++) join(few[i % few.length], many[m]);
    /* start the drawing from the best connected atom */
    var root = 0;
    near.forEach(function (n, k) { if (n.length > near[root].length) root = k; });
    return (function write(k, from) { return atoms[k] + near[k].filter(function (n) { return n !== from; }).map(function (n) { return '(' + write(n, k) + ')'; }).join(''); })(root, -1);
  }

  function size(f) { var c = Chem.parse(f); return Object.keys(c).reduce(function (t, e) { return t + c[e]; }, 0); }

  /* elements that are not in the shared drawing file: chromium is used here, any other can be typed */
  Particles.EL.Cr = ['chromium', 139, '#8fb0c9', '#16202a'];
  ('He Be B Ne Si Ar Sc Ti V Mn Co Ni Ga Ge As Se Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Cd In Sn Sb Te Xe Cs La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Tl Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am')
    .split(' ').forEach(function (e) { if (!Particles.EL[e]) Particles.EL[e] = [e, 140, '#ccd2da', '#16202a']; });

  return { tree: tree, size: size, MAX: MAX, known: function (el) { return !!Particles.EL[el]; } };
})();
