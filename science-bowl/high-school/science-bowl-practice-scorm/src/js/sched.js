/* sched.js: which questions a set holds, when a missed one comes back, and the save.
 *
 * Spacing: a question that was not right the first time comes back four questions later in the same set (not counted),
 * then in the next set, then, once it is right, three sets after that; right again, it retires.
 * Interleaving: a toss-up keeps its bonus, as in a round, but no two neighbours share a topic, and with more than one
 * category the categories alternate. Questions waiting for review fill at most half of a set.
 * New questions are never repeated until a category is used up; then it starts again.
 *
 * Questions are saved by their number (item.n), which never changes when the bank grows.
 */
var Sched = (function () {
  'use strict';

  var CATS = DATA.cats.map(function (c) { return c[0]; });
  var BY = {}, PAIR = {};
  DATA.items.forEach(function (it) {
    BY[it.n] = it;
    var root = it.id.slice(0, -1);
    (PAIR[root] = PAIR[root] || {})[it.id.slice(-1)] = it;
  });
  var ROOTS = Object.keys(PAIR);
  var TOP = Math.max.apply(null, DATA.items.map(function (it) { return it.n; }));

  function blank() {
    var t = {};
    CATS.forEach(function (c) { t[c] = [0, 0, 0, 0, 0, 0, 0]; });
    return { sets: 0, seen: {}, rev: {}, tot: t, best: 0, done: 0, hist: [], demo: 0, cur: null,
      opt: { cats: [], clock: 'learn', hear: 'both', len: 10, rate: 1, voice: '' } };
  }

  /* ------------------------------------------------------------------ save */

  var B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function bits(o) {
    var s = '';
    for (var i = 0; i <= TOP; i += 6) { var v = 0; for (var k = 0; k < 6; k++) if (o[i + k]) v |= 1 << k; s += B64[v]; }
    return s.replace(/A+$/, '');
  }
  function unbits(s) {
    var o = {};
    for (var i = 0; i < s.length; i++) { var v = B64.indexOf(s[i]); for (var k = 0; k < 6; k++) if (v >> k & 1 && BY[i * 6 + k]) o[i * 6 + k] = 1; }
    return o;
  }
  var CK = Object.keys(CONFIG.clocks), HK = Object.keys(CONFIG.hear);
  function mask(cats) { var m = 0; cats.forEach(function (c) { m |= 1 << CATS.indexOf(c); }); return m; }
  function unmask(m) { return CATS.filter(function (c, i) { return m >> i & 1; }); }

  /* The questions waiting for review, one character each: how many sets from now each is due (26 late to 4 ahead) and how
     often it has been right since. A few of them: 's', then a number of two characters and that one, for each. Many: 'd', then
     one character for every question of the bank, A for none. So the whole bank can wait and the save still fits. */
  var LATE = 26, AHEAD = 4, SPAN = LATE + AHEAD + 1;
  function packRev(S) {
    var L = Object.keys(S.rev).map(Number), few = 's', all = '', n;
    function one(q) { return B64[1 + q[0] * SPAN + Math.max(0, Math.min(SPAN - 1, q[1] - S.sets + LATE))]; }
    if (!L.length) return '';
    if (3 * L.length <= TOP) { L.forEach(function (n) { few += B64[n >> 6] + B64[n & 63] + one(S.rev[n]); }); return few; }
    for (n = 0; n <= TOP; n++) all += S.rev[n] ? one(S.rev[n]) : 'A';
    return 'd' + all.replace(/A+$/, '');
  }
  function unpackRev(s, sets) {
    var o = {}, i;
    function put(n, ch) { var v = B64.indexOf(ch) - 1; if (v >= 0 && BY[n]) o[n] = [Math.floor(v / SPAN), v % SPAN - LATE + sets]; }
    if (s[0] === 's') for (i = 1; i + 2 < s.length; i += 3) put(B64.indexOf(s[i]) * 64 + B64.indexOf(s[i + 1]), s[i + 2]);
    if (s[0] === 'd') for (i = 1; i < s.length; i++) put(i - 1, s[i]);
    return o;
  }

  function pack(S) {
    var o = { v: CONFIG.SCHEMA, n: S.sets, s: bits(S.seen), b: S.best, d: S.done, m: S.demo, q: packRev(S),
      /* the seconds are saved in tenths, so that no number holds a point */
      t: CATS.map(function (c) { return S.tot[c].slice(0, 6).concat(Math.round(S.tot[c][6] * 10)).join('.'); }),
      h: S.hist.slice(-8),
      o: [mask(S.opt.cats), CK.indexOf(S.opt.clock), HK.indexOf(S.opt.hear), S.opt.len, S.opt.rate, S.opt.voice.slice(0, 60)] };
    if (S.cur) o.c = [mask(S.cur.cats), CK.indexOf(S.cur.clock), HK.indexOf(S.cur.hear), S.cur.i,
      S.cur.seq.map(function (q) { return q[0].toString(36) + '.' + q[1]; }).join(','),
      S.cur.res.map(function (r) { return r ? r.v[0] + (r.own ? 'o' : '') + (r.b == null ? '' : r.b) : ''; }).join(',')];
    return o;
  }

  function unpack(o) {
    var S = blank();
    if (!o || o.v !== CONFIG.SCHEMA) return S;
    try {
      S.sets = o.n || 0; S.seen = unbits(o.s || ''); S.best = o.b || 0; S.done = o.d || 0; S.demo = o.m || 0; S.hist = o.h || [];
      S.rev = unpackRev(o.q || '', S.sets);
      /* a save of zips v1 and v2 lists the waiting questions in words of its own */
      (o.r ? o.r.split(',') : []).forEach(function (x) { x = x.split('.'); var n = parseInt(x[0], 36); if (BY[n]) S.rev[n] = [+x[1], parseInt(x[2], 36)]; });
      (o.t || []).forEach(function (x, i) { S.tot[CATS[i]] = x.split('.').map(Number); S.tot[CATS[i]][6] /= 10; });
      if (o.o) S.opt = { cats: unmask(o.o[0]), clock: CK[o.o[1]] || 'learn', hear: HK[o.o[2]] || 'both', len: o.o[3] || 10, rate: o.o[4] || 1, voice: o.o[5] || '' };
      if (o.c) {
        var V = { r: 'right', w: 'wrong', t: 'time', p: 'pass' };
        S.cur = { cats: unmask(o.c[0]), clock: CK[o.c[1]], hear: HK[o.c[2]], i: o.c[3],
          seq: o.c[4].split(',').map(function (x) { x = x.split('.'); return [parseInt(x[0], 36), +x[1]]; }),
          res: o.c[5].split(',').map(function (x) { var m = /^([rwtp])(o?)(-?[\d.]*)$/.exec(x); return m ? { v: V[m[1]], own: m[2] ? 1 : 0, b: m[3] === '' ? null : +m[3] } : null; }) };
        if (!S.cur.clock || !S.cur.hear || S.cur.seq.some(function (q) { return !BY[q[0]]; })) S.cur = null;
      }
    } catch (e) { return blank(); }
    return S;
  }

  /* ----------------------------------------------------------------- a set */

  function isDue(S, n) { return S.rev[n] && S.rev[n][1] <= S.sets + 1; }

  function counts(S, c) {
    var all = 0, left = 0, due = 0, wait = 0;
    DATA.items.forEach(function (it) {
      if (it.cat !== c) return;
      all++;
      if (!S.seen[it.n]) left++;
      if (isDue(S, it.n)) due++; else if (S.rev[it.n]) wait++;
    });
    return { all: all, left: left, due: due, wait: wait };
  }

  function openPairs(S, c) { return ROOTS.filter(function (r) { var p = PAIR[r]; return p.T.cat === c && (!S.seen[p.B.n] || !S.seen[p.T.n]); }); }

  function build(S, opt, rand) {
    var cats = opt.cats.length ? opt.cats : CATS, len = opt.len, again = [];
    var due = UI.shuffle(Object.keys(S.rev).map(Number).filter(function (n) { return isDue(S, n) && cats.indexOf(BY[n].cat) >= 0; }), rand)
      .sort(function (a, b) { return S.rev[a][1] - S.rev[b][1]; });
    var R = Math.min(due.length, len / 2);
    if ((len - R) % 2) R = R + 1 <= due.length && R + 1 <= len / 2 ? R + 1 : R - 1;
    due = due.slice(0, Math.max(0, R));
    var need = (len - due.length) / 2, used = {}, topics = {}, blocks = [];
    due.forEach(function (n) { used[BY[n].id.slice(0, -1)] = 1; topics[BY[n].t] = 1; blocks.push({ cat: BY[n].cat, seq: [[n, 1]] }); });

    /* the categories that have been asked least come first */
    var order = UI.shuffle(cats, rand).sort(function (a, b) { return S.tot[a][0] - S.tot[b][0]; });
    for (var k = 0; need > 0; k++) {
      var c = order[k % order.length];
      var open = openPairs(S, c).filter(function (r) { return !used[r]; });
      if (!open.length) {
        /* used up: this category starts again */
        DATA.items.forEach(function (it) { if (it.cat === c) delete S.seen[it.n]; });
        if (again.indexOf(c) < 0) again.push(c);
        open = openPairs(S, c).filter(function (r) { return !used[r]; });
        if (!open.length) { if (k > 60) break; continue; }
      }
      var fresh = open.filter(function (r) { return !topics[PAIR[r].T.t] && !topics[PAIR[r].B.t]; });
      var list = fresh.length ? fresh : open, r = list[Math.floor(rand() * list.length)], p = PAIR[r];
      used[r] = topics[p.T.t] = topics[p.B.t] = 1;
      blocks.push({ cat: c, seq: [[p.T.n, 0], [p.B.n, 0]] });
      need--;
    }

    var best = null, low = 1e9;
    for (k = 0; k < 250 && low > 0; k++) {
      var b = UI.shuffle(blocks, rand), cost = 0;
      for (var i = 1; i < b.length; i++) {
        var x = b[i - 1].seq[b[i - 1].seq.length - 1], y = b[i].seq[0];
        if (BY[x[0]].t === BY[y[0]].t) cost += 5;
        if (cats.length > 1 && b[i - 1].cat === b[i].cat) cost += 3;
        if (x[1] && y[1]) cost += 1;
      }
      if (cost < low) { low = cost; best = b; }
    }
    var seq = [];
    best.forEach(function (b) { seq = seq.concat(b.seq); });
    return { cats: cats.slice(), clock: opt.clock, hear: opt.hear, seq: seq, i: 0, res: [], again: again };
  }

  /* the first answer to a counted question: remember it at once, so that a reload cannot undo it */
  function record(S, res) {
    var C = S.cur, q = C.seq[C.i], n = q[0], it = BY[n], num = S.sets + 1, right = res.v === 'right';
    C.res[C.i] = res;
    if (q[1] === 2) return;
    var t = S.tot[it.cat];
    t[0]++;
    if (right) t[1]++;
    if (res.v === 'wrong') t[2]++;
    if (res.v === 'time') t[3]++;
    if (res.own) t[4]++;
    if (res.b != null && res.b >= 0) { t[5]++; t[6] += res.b; }
    if (q[1] === 0) S.seen[n] = 1;
    if (!right) S.rev[n] = [0, num + CONFIG.wait[0]];
    else if (S.rev[n]) {
      if (S.rev[n][0] >= CONFIG.wait.length - 1) delete S.rev[n];
      else S.rev[n] = [S.rev[n][0] + 1, num + CONFIG.wait[S.rev[n][0] + 1]];
    }
  }

  /* the student's own call turns a miss into a right answer: take the miss back */
  function overrule(S) {
    var C = S.cur, q = C.seq[C.i], r = C.res[C.i], t = S.tot[BY[q[0]].cat];
    if (!r || r.v === 'right') return;
    if (q[1] !== 2) { t[1]++; t[4]++; if (r.v === 'wrong') t[2]--; delete S.rev[q[0]]; }
    r.v = 'right'; r.own = 1;
  }

  /* a missed question comes back later in this set, never between a toss-up and its bonus */
  function comeBack(C) {
    var i = C.i, q = C.seq[i], at = Math.min(i + CONFIG.returnGap, C.seq.length);
    if (q[1] === 2 || at - i < 3) return false;
    if (C.seq.some(function (x, k) { return k > i && x[0] === q[0]; })) return false;
    var a = C.seq[at - 1], b = C.seq[at];
    if (b && a[1] === 0 && b[1] === 0 && BY[a[0]].id.slice(0, -1) === BY[b[0]].id.slice(0, -1)) at++;
    C.seq.splice(at, 0, [q[0], 2]);
    return true;
  }

  /* the miss was taken back: so is its return */
  function stay(C) {
    var q = C.seq[C.i];
    for (var k = C.seq.length - 1; k > C.i; k--) if (C.seq[k][0] === q[0] && C.seq[k][1] === 2) C.seq.splice(k, 1);
  }

  function tally(C) {
    var o = { asked: 0, right: 0, points: 0, possible: 0, wrong: 0, early: 0, time: 0, pass: 0, own: 0, cats: {} }, toss = {};
    C.seq.forEach(function (q, k) {
      var r = C.res[k];
      if (q[1] === 2) return;
      var it = BY[q[0]], c = o.cats[it.cat] = o.cats[it.cat] || { asked: 0, right: 0, wrong: 0, time: 0, pass: 0, own: 0, n: 0, sum: 0, early: 0 };
      if (!r) return;
      o.asked++; c.asked++;
      if (r.v === 'right') { o.right++; c.right++; } else { o[r.v]++; c[r.v]++; if (r.v === 'wrong' && r.b != null && r.b < 0) o.early++; }
      if (r.own) { o.own++; c.own++; }
      if (r.b != null) { if (r.b < 0) c.early++; else { c.n++; c.sum += r.b; } }
      if (q[1] === 0) {
        var root = it.id.slice(0, -1), T = it.id.slice(-1) === 'T';
        o.possible += T ? 4 : 10;
        if (T) toss[root] = r.v === 'right';
        if (r.v === 'right') o.points += T ? 4 : toss[root] ? 10 : 0;
      }
    });
    return o;
  }

  function finish(S) {
    var C = S.cur, t = tally(C), counted = C.seq.filter(function (q) { return q[1] !== 2; }).length;
    var full = t.asked === counted, pct = Math.round(100 * t.right / Math.max(1, t.asked));
    if (t.asked) S.sets++;
    S.hist.push([mask(C.cats), CK.indexOf(C.clock), t.right, t.asked]);
    if (S.hist.length > 8) S.hist.shift();
    if (full) { S.done = 1; S.best = Math.max(S.best, pct); }
    S.cur = null;
    return { full: full, pct: pct, t: t };
  }

  /* two finished sets in a row on one and the same category */
  function rut(S) {
    var h = S.hist, a = h[h.length - 1], b = h[h.length - 2];
    return !!(a && b && a[0] === b[0] && unmask(a[0]).length === 1);
  }

  return { CATS: CATS, BY: BY, PAIR: PAIR, blank: blank, pack: pack, unpack: unpack, counts: counts, build: build, record: record,
    overrule: overrule, comeBack: comeBack, stay: stay, tally: tally, finish: finish, rut: rut };
})();
if (typeof module !== 'undefined') module.exports = Sched;
