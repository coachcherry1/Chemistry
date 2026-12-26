/* sched.js: which questions a set holds, when a missed one comes back, and the save.
 *
 * Spacing: a question that was not right the first time comes back four questions later in the same set (not counted),
 * then in the next set, then, once it is right, three sets after that; right again, it retires.
 * Families: it comes back as another question on the same idea, one that has not been asked yet while there is one. Only a
 * question without a family comes back in its own words. What is learned, or not, is kept under the question that was missed.
 * Interleaving: a toss-up keeps its bonus, as in a round, but no two neighbours share a topic, and with more than one
 * category the categories alternate. Questions waiting for review fill at most half of a set.
 * New questions are drawn at random from the whole category, 2 of 5 pairs from the ideas that have a family (CONFIG.family). None
 * that was answered comes again as new until its category is used up; then it starts again. Two that are nearly the same (tw) are
 * kept apart for as long as there is anything else.
 *
 * Questions are saved by their number (item.n), which never changes when the bank grows.
 *
 * A set is a list of [question, kind, missed question]. Kind 0 is new, 1 is a review (counted), 2 came back in the same set
 * (not counted). The third is the question it stands for: itself, unless a variation is asked in its place.
 */
var Sched = (function () {
  'use strict';

  var CATS = DATA.cats.map(function (c) { return c[0]; });
  var BY = {}, PAIR = {}, FAM = {};
  DATA.items.forEach(function (it) {
    BY[it.n] = it;
    if (it.va) { (FAM[it.g] = FAM[it.g] || []).push(it.n); return; }
    var root = it.id.slice(0, -1);
    (PAIR[root] = PAIR[root] || {})[it.id.slice(-1)] = it;
  });
  var ROOTS = Object.keys(PAIR);
  var TOP = Math.max.apply(null, DATA.items.map(function (it) { return it.n; }));

  function blank() {
    var t = {};
    CATS.forEach(function (c) { t[c] = [0, 0, 0, 0, 0]; });
    return { sets: 0, seen: {}, rev: {}, tot: t, buz: {}, best: 0, done: 0, hist: [], demo: 0, cur: null,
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
  /* what the buzzer report counts, by category. Toss-ups: 0 asked, 1 right, 2 right before the end of the question, 3 wrong before
     the end, 4 buzzed before the deciding words, 5 and 6 how many buzzed after the end and their seconds, 7 stalls, 8 no buzz.
     Bonuses: 9 asked, 10 right, 11 right after a right toss-up, 12 and 13 begun after the end and their seconds, 14 not begun */
  var NONE = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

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
      t: CATS.map(function (c) { return S.tot[c].join('.'); }),
      h: S.hist.slice(-8),
      o: [mask(S.opt.cats), CK.indexOf(S.opt.clock), HK.indexOf(S.opt.hear), S.opt.len, S.opt.rate, S.opt.voice.slice(0, 60)] };
    /* the buzzer report. The seconds are saved in tenths, so that no number holds a point */
    var z = CK.map(function (k) { return S.buz[k] ? CATS.map(function (c) { return (S.buz[k][c] || []).map(function (v, i) { return i === 6 || i === 13 ? Math.round(v * 10) : v; }).join('.').replace(/(\.0)+$/, ''); }).join(',') : ''; });
    if (z.join('')) o.z = z;
    if (S.cur) o.c = [mask(S.cur.cats), CK.indexOf(S.cur.clock), HK.indexOf(S.cur.hear), S.cur.i,
      S.cur.seq.map(function (q) { return q[0].toString(36) + '.' + q[1] + (q[2] === q[0] ? '' : '.' + q[2].toString(36)); }).join(','),
      S.cur.res.map(function (r) { return r ? r.v[0] + (r.own ? 'o' : '') + (r.stall ? 's' : '') + (r.known ? 'k' : '') + (r.b == null ? '' : r.b) : ''; }).join(',')];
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
      (o.t || []).forEach(function (x, i) { S.tot[CATS[i]] = x.split('.').slice(0, 5).map(Number); });
      (o.z || []).forEach(function (x, k) {
        if (!x) return;
        var B = S.buz[CK[k]] = {};
        x.split(',').forEach(function (y, i) { if (!y) return; y = y.split('.').map(Number); B[CATS[i]] = NONE.map(function (v, j) { return j === 6 || j === 13 ? (y[j] || 0) / 10 : y[j] || 0; }); });
      });
      if (o.o) S.opt = { cats: unmask(o.o[0]), clock: CK[o.o[1]] || 'learn', hear: HK[o.o[2]] || 'both', len: o.o[3] || 10, rate: o.o[4] || 1, voice: o.o[5] || '' };
      if (o.c) {
        var V = { r: 'right', w: 'wrong', t: 'time', p: 'pass' };
        S.cur = { cats: unmask(o.c[0]), clock: CK[o.c[1]], hear: HK[o.c[2]], i: o.c[3],
          seq: o.c[4].split(',').map(function (x) { x = x.split('.'); return [parseInt(x[0], 36), +x[1], parseInt(x[2] || x[0], 36)]; }),
          res: o.c[5].split(',').map(function (x) { var m = /^([rwtp])(o?)(s?)(k?)(-?[\d.]*)$/.exec(x); return m ? { v: V[m[1]], own: m[2] ? 1 : 0, stall: m[3] ? 1 : 0, known: m[4] ? 1 : 0, b: m[5] === '' ? null : +m[5] } : null; }) };
        if (!S.cur.clock || !S.cur.hear || S.cur.seq.some(function (q) { return !BY[q[0]] || !BY[q[2]]; })) S.cur = null;
      }
    } catch (e) { return blank(); }
    return S;
  }

  /* ----------------------------------------------------------------- a set */

  /* due in the next set, or in the one after `ahead` more */
  function isDue(S, n, ahead) { return S.rev[n] && S.rev[n][1] <= S.sets + 1 + (ahead || 0); }

  function counts(S, c) {
    var all = 0, left = 0, due = 0, wait = 0;
    DATA.items.forEach(function (it) {
      if (it.cat !== c || it.va) return;
      all++;
      if (!S.seen[it.n]) left++;
      if (isDue(S, it.n)) due++; else if (S.rev[it.n]) wait++;
    });
    return { all: all, left: left, due: due, wait: wait };
  }

  /* the pairs of a category of which nothing was answered yet, and those of which one half was: a set left between a toss-up and its
     bonus, or the bonus of the guided question. What was answered is never asked as new, so of these only the other half is */
  function openPairs(S, c) { return ROOTS.filter(function (r) { var p = PAIR[r]; return p.T.cat === c && !S.seen[p.B.n] && !S.seen[p.T.n]; }); }
  function halves(S, c) { return ROOTS.filter(function (r) { var p = PAIR[r]; return p.T.cat === c && !S.seen[p.B.n] !== !S.seen[p.T.n]; }); }

  /* the question that shows a new student how it works: a short toss-up of one of the categories chosen, not counted */
  function guided(S, cats, rand) {
    var c = cats[Math.floor(rand() * cats.length)], all = DATA.first[c], fresh = all.filter(function (n) { return !S.seen[n]; }), list = fresh.length ? fresh : all;
    var n = list[Math.floor(rand() * list.length)];
    return n < 0 ? DATA.demo : BY[n];
  }

  /* what a missed question comes back as: any variation that was not asked yet, in no fixed order; then any at all; else itself */
  function stand(S, p, rand, used) {
    var all = (FAM[BY[p].g] || []).filter(function (n) { return !used[n]; }), fresh = all.filter(function (n) { return !S.seen[n]; }), list = fresh.length ? fresh : all;
    return list.length ? list[Math.floor(rand() * list.length)] : p;
  }

  /* has this very question been asked before? */
  function known(S, q) { return !!q[1] && (q[0] === q[2] || !!S.seen[q[0]]); }

  /* the missed questions that wait for the next set of these categories, the oldest first */
  function waiting(S, cats, ahead) {
    return Object.keys(S.rev).map(Number).filter(function (n) { return isDue(S, n, ahead) && cats.indexOf(BY[n].cat) >= 0; })
      .sort(function (a, b) { return S.rev[a][1] - S.rev[b][1]; });
  }

  /* what the next set of these categories brings back: how many now, how many have to wait one more, how many of them have a
     family, and from where. While a set is open it is the set after it that counts */
  function coming(S, cats, len) {
    var L = waiting(S, cats, S.cur ? 1 : 0), by = {}, now = Math.min(L.length, len / 2);
    L.forEach(function (n) { by[BY[n].cat] = (by[BY[n].cat] || 0) + 1; });
    return { now: now, later: L.length - now, fam: L.filter(function (n) { return FAM[BY[n].g]; }).length, by: by };
  }

  function build(S, opt, rand) {
    var cats = opt.cats.length ? opt.cats : CATS, len = opt.len, again = [];
    var due = waiting(S, cats).slice(0, len / 2);
    var need = len - due.length, used = {}, topics = {}, blocks = [], taken = {};
    due.forEach(function (p) {
      var n = stand(S, p, rand, taken);
      taken[n] = 1; used[BY[p].id.slice(0, -1)] = 1; topics[BY[n].t] = topics[BY[p].t] = 1;
      blocks.push({ cat: BY[p].cat, seq: [[n, 1, p]] });
    });

    function fam(r) { return !!(PAIR[r].T.g || PAIR[r].B.g); }
    function free(r) { return !used[r]; }
    /* no near twin of a question that was met before, or is in this set, while there is anything else; then no topic twice */
    function apart(r) { return [PAIR[r].T, PAIR[r].B].every(function (it) { return !(it.tw || []).some(function (n) { return S.seen[n] || taken[n]; }); }); }
    function other(r) { return !topics[PAIR[r].T.t] && !topics[PAIR[r].B.t]; }
    function pick(list) { [apart, other].forEach(function (f) { var a = list.filter(f); if (a.length) list = a; }); return list; }
    function add(c, r) {
      var p = PAIR[r], L = [p.T, p.B].filter(function (it) { return !S.seen[it.n]; });
      used[r] = topics[p.T.t] = topics[p.B.t] = 1;
      L.forEach(function (it) { taken[it.n] = 1; });
      blocks.push({ cat: c, seq: L.map(function (it) { return [it.n, 0, it.n]; }) });
      need -= L.length;
    }
    function any(list) { return list[Math.floor(rand() * list.length)]; }

    /* the categories that have been asked least come first */
    var order = UI.shuffle(cats, rand).sort(function (a, b) { return S.tot[a][0] - S.tot[b][0]; });
    /* new questions come in pairs. With an odd number to fill, a pair of which one half was answered fits; without one the set holds
       one question more */
    if (need % 2) order.some(function (c) { var L = halves(S, c).filter(free); if (L.length) add(c, any(pick(L))); return L.length; });
    /* some of the pairs come from the ideas that have a family, the rest from the whole category, in no fixed order */
    var fams = Math.round(CONFIG.family * Math.ceil(need / 2));
    for (var k = 0; need > 0; k++) {
      var c = order[k % order.length], open = openPairs(S, c).filter(free);
      if (!open.length) open = halves(S, c).filter(free);
      if (!open.length) {
        /* used up: this category starts again */
        DATA.items.forEach(function (it) { if (it.cat === c && !it.va) delete S.seen[it.n]; });
        if (again.indexOf(c) < 0) again.push(c);
        open = openPairs(S, c).filter(free);
        if (!open.length) { if (k > 60) break; continue; }
      }
      var list = pick(open), kin = rand() * Math.ceil(need / 2) < fams, some = list.filter(function (r) { return fam(r) === kin; });
      if (kin) fams--;
      add(c, any(some.length ? some : list));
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

  /* the first answer to a counted question: remember it at once, so that a reload cannot undo it.
     res.memory: a question met before was answered ahead of the words that settle it. That shows that the question is known, not
     the idea, so it does not count as learned and comes back in the next set */
  function record(S, res) {
    var C = S.cur, q = C.seq[C.i], p = q[2], num = S.sets + 1, right = res.v === 'right', memory = res.memory;
    delete res.memory;
    if (known(S, q)) res.known = 1;
    C.res[C.i] = res;
    S.seen[q[0]] = 1;
    if (q[1] === 2) return;
    var t = S.tot[BY[p].cat];
    t[0]++;
    if (right) t[1]++;
    if (res.v === 'wrong') t[2]++;
    if (res.v === 'time') t[3]++;
    if (res.own) t[4]++;
    if (!right) S.rev[p] = [0, num + CONFIG.wait[0]];
    else if (S.rev[p] && memory) S.rev[p] = [S.rev[p][0], num + CONFIG.wait[0]];
    else if (S.rev[p]) {
      if (S.rev[p][0] >= CONFIG.wait.length - 1) delete S.rev[p];
      else S.rev[p] = [S.rev[p][0] + 1, num + CONFIG.wait[S.rev[p][0] + 1]];
    }
  }

  /* the student's own call turns a miss into a right answer: take the miss back */
  function overrule(S) {
    var C = S.cur, q = C.seq[C.i], r = C.res[C.i], t = S.tot[BY[q[2]].cat];
    if (!r || r.v === 'right') return;
    if (q[1] !== 2) { t[1]++; t[4]++; if (r.v === 'wrong') t[2]--; delete S.rev[q[2]]; }
    r.v = 'right'; r.own = 1;
  }

  /* a missed question comes back later in this set, never between a toss-up and its bonus */
  function comeBack(S, rand) {
    var C = S.cur, i = C.i, q = C.seq[i], at = Math.min(i + CONFIG.returnGap, C.seq.length), used = {};
    if (q[1] === 2 || at - i < 3) return false;
    if (C.seq.some(function (x, k) { return k > i && x[2] === q[2]; })) return false;
    var a = C.seq[at - 1], b = C.seq[at];
    if (b && a[1] === 0 && b[1] === 0 && BY[a[0]].id.slice(0, -1) === BY[b[0]].id.slice(0, -1)) at++;
    C.seq.forEach(function (x) { used[x[0]] = 1; });
    C.seq.splice(at, 0, [stand(S, q[2], rand || Math.random, used), 2, q[2]]);
    return true;
  }

  /* the miss was taken back: so is its return */
  function stay(C) {
    var q = C.seq[C.i];
    for (var k = C.seq.length - 1; k > C.i; k--) if (C.seq[k][2] === q[2] && C.seq[k][1] === 2) C.seq.splice(k, 1);
  }

  function tally(C) {
    var o = { asked: 0, right: 0, points: 0, possible: 0, wrong: 0, time: 0, pass: 0, own: 0, cats: {}, buz: {} }, toss = {};
    C.seq.forEach(function (q, k) {
      var r = C.res[k];
      if (q[1] === 2) return;
      var it = BY[q[0]], T = it.id.slice(-1) === 'T', right = r && r.v === 'right', root = it.id.slice(0, -1);
      var c = o.cats[it.cat] = o.cats[it.cat] || { asked: 0, right: 0, wrong: 0, time: 0, pass: 0, own: 0, toss: 0, tossRight: 0 };
      if (!r) return;
      o.asked++; c.asked++;
      if (T) { c.toss++; if (right) c.tossRight++; }
      if (right) { o.right++; c.right++; } else { o[r.v]++; c[r.v]++; }
      if (r.own) { o.own++; c.own++; }
      /* a bonus whose toss-up is not in this set was not earned in it: no points, as for a review */
      if (q[1] === 0 && (T || root in toss)) {
        o.possible += T ? 4 : 10;
        if (T) toss[root] = right;
        if (right) o.points += T ? 4 : toss[root] ? 10 : 0;
      }
      /* the buzzer, with a clock only. A question in words that were met before says nothing about it */
      if (!CONFIG.clocks[C.clock].tossup || r.known) return;
      var z = o.buz[it.cat] = o.buz[it.cat] || NONE.slice(), early = r.b != null && r.b < 0, after = r.b != null && r.b >= 0;
      if (T) {
        z[0]++;
        if (right) z[1]++;
        if (early) z[right ? 2 : 3]++;
        if (r.b === -3) z[4]++;
        if (after) { z[5]++; z[6] += r.b; }
        if (r.stall) z[7]++;
        if (r.b == null) z[8]++;
      } else {
        z[9]++;
        if (right) { z[10]++; if (q[1] === 0 && toss[root]) z[11]++; }
        if (after) { z[12]++; z[13] += r.b; }
        if (r.b == null) z[14]++;
      }
    });
    return o;
  }

  /* one row for several categories */
  function sum(buz, cats) {
    return (cats || CATS).reduce(function (a, c) { return buz[c] ? a.map(function (v, i) { return v + buz[c][i]; }) : a; }, NONE);
  }

  function finish(S) {
    var C = S.cur, t = tally(C), counted = C.seq.filter(function (q) { return q[1] !== 2; }).length;
    var full = t.asked === counted, pct = Math.round(100 * t.right / Math.max(1, t.asked));
    if (t.asked) S.sets++;
    Object.keys(t.buz).forEach(function (c) {
      var B = S.buz[C.clock] = S.buz[C.clock] || {};
      B[c] = (B[c] || NONE).map(function (v, i) { return Math.round(10 * (v + t.buz[c][i])) / 10; });
    });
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

  return { CATS: CATS, BY: BY, PAIR: PAIR, FAM: FAM, blank: blank, pack: pack, unpack: unpack, counts: counts, coming: coming, guided: guided, build: build, known: known,
    record: record, overrule: overrule, comeBack: comeBack, stay: stay, tally: tally, sum: sum, finish: finish, rut: rut };
})();
if (typeof module !== 'undefined') module.exports = Sched;
