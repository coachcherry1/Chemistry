/* validate.js: refuses a bank or a build that breaks the activity's rules.
 *
 *   node tools/validate.js
 *
 * It loads the model files exactly as the browser does (tools/load.js) and
 * checks the compounds, both spectra, every question a run can ask, and 300
 * random draws. It prints the "which spectrum does the work" figures and the
 * shifts Klein's Table 15.1 estimate misses by more than 0.5 ppm (allowed:
 * the feedback quotes the range instead for those). */
'use strict';
var fs = require('fs'), path = require('path');
var L = require('./load.js');
var Mol = L.Mol, Model = L.Model, NMRPlot = L.NMRPlot;
var PKG = path.join(__dirname, '..');
var problems = [];
function fail(msg) { problems.push(msg); }

/* ---------------------------------------------------- words and dashes */
(function words() {
  var files = [];
  (function walk(dir) {
    fs.readdirSync(dir).forEach(function (f) {
      var p = path.join(dir, f);
      if (f === 'dist' || f.charAt(0) === '.') return;
      if (fs.statSync(p).isDirectory()) return walk(p);
      if (/\.(js|html|css|md|xml|sh)$/.test(f)) files.push(p);
    });
  })(PKG);
  files.forEach(function (f) {
    var text = fs.readFileSync(f, 'utf8');
    if (text.indexOf('\u2014') >= 0) fail('an em dash in ' + path.relative(PKG, f));
  });
  /* words out of scope, in what students read */
  ['game.js', 'data.js', 'model.js'].forEach(function (f) {
    var text = fs.readFileSync(path.join(L.SRC, f), 'utf8');
    if (f === 'model.js') text = text.replace(/\/\*[\s\S]*?\*\//g, '');
    [/anisotrop/i, /enantiotopic/i, /homotopic/i, /spontaneous/i, /step curve/i, /\bJ value/i].forEach(function (re) {
      if (re.test(text)) fail('"' + re.source + '" in ' + f);
    });
  });
  var idx = fs.readFileSync(path.join(L.SRC, '..', 'index.html'), 'utf8');
  if (/(src|href)="\//.test(idx)) fail('index.html uses a path from the site root; use relative paths');
  var man = fs.readFileSync(path.join(L.SRC, '..', 'imsmanifest.xml'), 'utf8');
  fs.readdirSync(L.SRC).forEach(function (f) {
    if (!/\.js$/.test(f)) return;
    if (man.indexOf('js/' + f) < 0) fail('imsmanifest.xml does not list js/' + f);
    if (idx.indexOf('js/' + f) < 0) fail('index.html does not load js/' + f);
  });
  (man.match(/file href="([^"]+)"/g) || []).forEach(function (m) {
    var f = m.slice(11, -1);
    if (!fs.existsSync(path.join(L.SRC, '..', f))) fail('imsmanifest.xml lists ' + f + ', which does not exist');
  });
})();

/* ------------------------------------------------------------ the bank */
var ids = {};
var all = Model.all();
all.forEach(function (c) {
  if (ids[c.id]) fail('two compounds share the id ' + c.id);
  ids[c.id] = true;
  if (c.def.d.length !== c.sets.length) fail(c.id + ': ' + c.def.d.length + ' shifts for ' + c.sets.length + ' kinds of protons');
  var hz = Mol.stereoHazard(c.g);
  if (hz) fail(c.id + ': ' + hz + ' (its protons would not be equivalent)');
  c.sets.forEach(function (s) {
    var r = L.REGIONS[s.r];
    if (s.d < r.range[0] || s.d > r.range[1]) fail(c.id + ' ' + s.letter + ': δ ' + s.d + ' is outside ' + s.r + ' ' + r.range.join('–'));
    if (s.labile && s.n) fail(c.id + ' ' + s.letter + ': a labile H must not be split');
  });
  /* equivalence: every class is one orbit of the graph's symmetry */
  var cls = Mol.classes(c.g);
  cls.forEach(function (k, i) {
    var first = cls.indexOf(k);
    if (first !== i && !Mol.automorphic(c.g, first, i)) fail(c.id + ': atoms ' + first + ' and ' + i + ' share a class but no symmetry swaps them');
  });
  /* the spectrum: no two signals overlap, at the literature values or jittered */
  var nominal = NMRPlot.build(Object.assign({}, c, { signals: c.signals }), 1);
  nominal.signals.forEach(function (s) { s.d = s.set.d; });
  NMRPlot.overlaps(nominal, 0.03).forEach(function (o) { fail(c.id + ': signals ' + o.join(' and ') + ' overlap at 300 MHz'); });
  for (var seed = 1; seed <= 40; seed++) {
    var o = NMRPlot.overlaps(NMRPlot.build(c, seed * 7919), 0.015);
    if (o.length) { fail(c.id + ': signals ' + o[0].join(' and ') + ' touch when jittered (seed ' + seed + ')'); break; }
  }
  /* the drawing */
  if (Mol.crowding(c.g, c.pos) < 0.99) fail(c.id + ': two atoms of the drawing are too close');
  c.g.atoms.forEach(function (a, k) {
    if (Mol.isOxoO(c.g, k) && !c.g.rings.length && Math.abs(c.pos[k].y - c.pos[c.g.adj[k][0].j].y) < 0.01) fail(c.id + ': a C=O oxygen is drawn sideways');
  });
  /* IR: the scored bands are exactly the groups the structure must show */
  var scored = c.bands.filter(function (b) { return b.t; });
  c.irGroups.forEach(function (gid) {
    var n = scored.filter(function (b) { return b.g === gid; }).length;
    if (n !== 1) fail(c.id + ': ' + n + ' scored bands for ' + gid);
  });
  scored.forEach(function (b) {
    if (c.irGroups.indexOf(b.g) < 0) fail(c.id + ': a scored ' + b.g + ' band the structure cannot give');
    if (b.c < b.tol[0] || b.c > b.tol[1]) fail(c.id + ': ' + b.g + ' at ' + b.c + ' is outside its window ' + b.tol.join('–'));
    if (b.c < 1500) fail(c.id + ': a scored band in the fingerprint region');
    if (L.IR_GROUPS[b.g].fingerprint) fail(c.id + ': a fingerprint group is scored');
  });
});

/* every isomer pair can be told apart by at least one spectrum */
var sets = {};
all.forEach(function (c) { (sets[c.formulaPlain] = sets[c.formulaPlain] || []).push(c); });
var twinLines = [];
Object.keys(sets).forEach(function (f) {
  var list = sets[f];
  for (var i = 0; i < list.length; i++) {
    for (var j = i + 1; j < list.length; j++) {
      var a = list[i], b = list[j];
      if (!Model.irDiffers(a, b) && !Model.nmrDiffers(a, b)) fail(a.id + ' and ' + b.id + ': neither spectrum can tell them apart');
      if (!Model.irDiffers(a, b)) twinLines.push(a.name + ' / ' + b.name);
      var v = Model.verdict(a, b);
      if (!v.ir && !v.nmr) fail(a.id + ' against ' + b.id + ': no reason in words');
    }
  }
});

/* ------------------------------------------------------------- questions */
var nQ = 0;
for (var seed = 1; seed <= 6; seed++) {
  var r = NMRPlot.rng(seed);
  all.forEach(function (c) {
    var qs = [Model.classQuestion(c, Model.isomers(c).slice(1), r), Model.hQuestion(c, r), Model.patternQuestion(c)];
    c.signals.forEach(function (s) { if (!s.labile) qs.push(Model.pieceQuestion(c, s, r)); });
    qs.forEach(function (q) {
      nQ++;
      var right = q.options.filter(function (o) { return o.right; });
      var texts = q.options.map(function (o) { return o.text; });
      if (q.kind !== 'pattern' && right.length !== 1) fail(c.id + ' ' + q.kind + ': ' + right.length + ' right answers');
      if (!right.length) fail(c.id + ' ' + q.kind + ': no right answer');
      if (texts.some(function (t, i) { return texts.indexOf(t) !== i; })) fail(c.id + ' ' + q.kind + ': two options read the same');
      if (q.options.length < 3) fail(c.id + ' ' + q.kind + ': fewer than three options');
      q.options.forEach(function (o) { if (!o.why) fail(c.id + ' ' + q.kind + ': an option with no feedback'); });
      if (q.kind !== 'pattern' && q.options.filter(function (o) { return !o.right; }).every(function (o) { return o.text.length < right[0].text.length; })) {
        fail(c.id + ' ' + q.kind + ': the right answer is the longest choice');
      }
    });
  });
}

/* ------------------------------------------------------------ the draws */
var counts = { 1: 2, 2: 3, 3: 3, 4: 2 };
var ir = { both: 0, nmr: 0, ir: 0 };
for (var s2 = 1; s2 <= 300; s2++) {
  var plan = Model.plan(s2 * 104729);
  var seq = [], seen = {};
  [1, 2, 3, 4].forEach(function (lv) {
    var list = plan['l' + lv];
    if (list.length !== counts[lv]) fail('draw ' + s2 + ': Level ' + lv + ' has ' + list.length + ' problems');
    list.forEach(function (e) {
      var c = Model.get(e.a);
      if (seen[c.id]) fail('draw ' + s2 + ': ' + c.id + ' is an answer twice');
      if (c.worked) fail('draw ' + s2 + ': the worked example is an answer');
      seen[c.id] = true;
      if (lv >= 2) seq.push(c);
      if (lv === 4 && !c.tiles) fail('draw ' + s2 + ': ' + c.id + ' cannot be built from pieces');
      if (lv === 2 || lv === 3) {
        var w = e.w.map(Model.get);
        if (w.length !== (lv === 2 ? 2 : 3)) fail('draw ' + s2 + ': ' + c.id + ' has ' + w.length + ' wrong options');
        w.forEach(function (x) { if (x.formulaPlain !== c.formulaPlain || x.id === c.id) fail('draw ' + s2 + ': ' + x.id + ' is not an isomer of ' + c.id); });
        if (!w.some(function (x) { return !Model.irDiffers(c, x); })) fail('draw ' + s2 + ': ' + c.id + ' has no option only the NMR can reject');
        w.forEach(function (x) { if (Model.irDiffers(c, x)) ir.both++; else ir.nmr++; });
      }
    });
  });
  for (var q2 = 1; q2 < seq.length; q2++) {
    if (seq[q2].formulaPlain === seq[q2 - 1].formulaPlain) fail('draw ' + s2 + ': two problems in a row share ' + seq[q2].formula);
  }
  [2, 3, 4].forEach(function (lv) {
    var cd = plan.cards[lv], x = Model.get(cd[0]), y = Model.get(cd[1]);
    if (x.formulaPlain !== y.formulaPlain || !Model.nmrDiffers(x, y)) fail('draw ' + s2 + ': the Which spectrum? card for Level ' + lv + ' is not a fair pair');
  });
}

/* ----------------------------------------------------- Level 4 assembly */
all.filter(function (c) { return c.tiles; }).forEach(function (c) {
  var built = Mol.fromTiles(c.tiles);
  if (!built.g || Mol.key(built.g) !== c.key) fail(c.id + ': its own pieces do not rebuild it');
  var back = Mol.fromTiles(c.tiles.slice().reverse());
  if (!back.g || Mol.key(back.g) !== c.key) fail(c.id + ': its pieces in the other order are not the same compound');
  if (Model.assemblyReason(c, c.tiles)) fail(c.id + ': the right row is marked wrong');
});

/* ------------------------------------------------------------- key terms */
[1, 2, 3, 4].forEach(function (lv) {
  var t = L.TERMS[lv];
  if (!t || t.length < 4) fail('Level ' + lv + ' has fewer than four key terms');
  t.forEach(function (x) {
    x[0].split(/[\s(]+/).filter(function (w) { return w.replace(/\W/g, '').length >= 4; }).forEach(function (w) {
      var word = w.replace(/[^A-Za-z-]/g, '');
      if (word && new RegExp('\\b' + word, 'i').test(x[1])) fail('the definition of "' + x[0] + '" uses the word ' + word);
    });
  });
});

/* --------------------------------------------------------------- report */
var off = [];
all.forEach(function (c) {
  c.sets.forEach(function (s) { if (s.est && !s.estFits) off.push(c.name + ' ' + s.label + ' δ ' + s.d + ' (estimate ' + s.est.value + ')'); });
});
var l2 = all.filter(function (c) { return !c.worked && Model.isomers(c).length >= 3; }).length;
console.log('Compounds: ' + all.length + ' in ' + Object.keys(sets).length + ' formulas; ' + Object.keys(sets).filter(function (f) { return sets[f].length >= 3; }).length +
            ' isomer sets of three or more (' + l2 + ' compounds).');
console.log('Questions checked: ' + nQ + ' over 6 draws; draws checked: 300.');
console.log('Wrong options over 300 draws: ' + ir.both + ' the IR rejects at a glance, ' + ir.nmr + ' only the NMR can reject.');
console.log('Isomers the IR cannot tell apart: ' + twinLines.length + ' pairs.');
console.log('Klein’s estimate misses by more than 0.5 ppm (the range is quoted instead): ' + (off.join('; ') || 'none'));
if (problems.length) {
  console.log('\n' + problems.length + ' problem(s):\n  ' + problems.slice(0, 60).join('\n  '));
  process.exit(1);
}
console.log('\nOK: the bank, both spectra, every question and 300 draws pass.');
