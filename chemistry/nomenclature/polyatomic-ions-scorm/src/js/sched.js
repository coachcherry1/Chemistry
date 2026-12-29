/* sched.js: which question comes next. No page needed (the validator runs it).
 *
 * A question is a cell (Ions.cell: ion and way asked). A pile is a list of
 * cells still to come. In a drill a cell leaves the pile when it is right on
 * the first try; a miss goes back in three or four questions later. When too
 * few are left to put between, ions already known are asked again as fillers
 * (cell + 40), so a missed ion never comes straight back.
 */
var Sched = (function () {
  'use strict';
  var FILL = 40, GAP = 3, APART = 6;

  function ion(c) { return Math.floor((c % FILL) / 2); }
  function dir(c) { return c % 2; }

  /* A random order in which no two neighbours are look-alikes and the two
     questions on one ion are at least APART apart. */
  function order(cells, rand) {
    var best = null, bestBad = 1e9;
    for (var t = 0; t < 60 && bestBad > 0; t++) {
      var left = UI.shuffle(cells, rand), out = [], bad = 0;
      while (left.length) {
        var pick = -1;
        for (var k = 0; k < left.length && pick < 0; k++) {
          if (out.length && Ions.near(ion(left[k]), ion(out[out.length - 1]))) continue;
          if (out.slice(1 - APART).some(function (c) { return ion(c) === ion(left[k]); })) continue;
          pick = k;
        }
        if (pick < 0) { pick = 0; bad++; }
        out.push(left.splice(pick, 1)[0]);
      }
      if (bad < bestBad) { best = out; bestBad = bad; }
    }
    return best;
  }

  /* After a miss on cell c: put it back, with at least GAP others before it.
     pile is changed in place. o: { known: cells right in this drill, extra:
     cells learned before it (fillers come from both), missed: ions missed in
     this drill (one that is waiting is never moved up), both: ask the other
     way later too } */
  function miss(pile, c, rand, o) {
    var known = o.known, i = ion(c), other = Ions.cell(i, 1 - dir(c)), at = pile.indexOf(other), gap = GAP + (rand() < 0.5 ? 0 : 1), k;
    var pool = UI.shuffle(known, rand).concat(UI.shuffle(o.extra || [], rand)).map(function (x) { return x % FILL; });
    if (c < FILL) {
      var again = at >= 0 || (o.both && known.indexOf(other) < 0);
      /* look-alikes of the missed ion only when nothing else is left */
      pool = pool.filter(function (x) { return !Ions.near(ion(x), i); }).concat(pool.filter(function (x) { return ion(x) !== i && Ions.near(ion(x), i); }));
      /* what else is waiting on this ion leaves its place to a filler, so nothing behind it comes sooner */
      for (k = pile.length - 1; k >= 0; k--) if (ion(pile[k]) === i) { pile.splice(k, 1); var one = spare(pile, pool); if (one != null && k < pile.length) pile.splice(k, 0, one + FILL); }
      fillTo(pile, GAP, pool);
      pile.splice(Math.min(gap, pile.length), 0, c);
      if (again) {
        fillTo(pile, pile.indexOf(c) + 1 + GAP, pool);
        pile.splice(Math.min(Math.max(at, pile.indexOf(c) + 1 + GAP), pile.length), 0, other);
      }
    }
    /* nothing about the same ion, or a look-alike, side by side if it can be helped */
    for (k = 0; k < pile.length; k++) {
      var before = k ? ion(pile[k - 1]) : i;
      if (!Ions.near(before, ion(pile[k]))) continue;
      for (var j = k + 1; j < pile.length; j++) if (pile[j] !== c && o.missed.indexOf(ion(pile[j])) < 0 && !Ions.near(before, ion(pile[j]))) break;
      if (j < pile.length) pile.splice(k, 0, pile.splice(j, 1)[0]);
      else {
        var f = spare(pile, pool.filter(function (x) { return !Ions.near(ion(x), before); }));
        if (f != null) pile.splice(k, 0, f + FILL);
      }
    }
  }
  function spare(pile, pool) {
    for (var k = 0; k < pool.length; k++) if (!pile.some(function (x) { return ion(x) === ion(pool[k]); })) return pool[k];
    return null;
  }
  function fillTo(pile, n, pool) {
    for (var f = spare(pile, pool); f != null && pile.length < n; f = spare(pile, pool)) pile.push(f + FILL);
  }

  /* Day 2: each ion once, the way it was missed more; ties go half each way. */
  function harder(m, rand, ions) {
    var list = ions || Ions.LIST.map(function (x) { return x.i; }), ties = [], out = [];
    list.forEach(function (i) {
      var a = +m[2 * i], b = +m[2 * i + 1];
      if (a === b) ties.push(i); else out.push(Ions.cell(i, a > b ? 0 : 1));
    });
    UI.shuffle(ties, rand).forEach(function (i, k) { out.push(Ions.cell(i, k % 2)); });
    return order(out, rand);
  }

  /* The quiz: 10 each way, and half and half inside every set. A retake turns
     every question of the last quiz the other way. */
  function quiz(rand, last) {
    if (last && last.length) return order(last.map(function (c) { return Ions.cell(ion(c), 1 - dir(c)); }), rand);
    var out = [];
    [1, 2, 3].forEach(function (s) { UI.shuffle(Ions.inSet(s), rand).forEach(function (i, k) { out.push(Ions.cell(i, k % 2)); }); });
    return order(out, rand);
  }

  /* the 10 ions missed most, for the refresher */
  function worst(m, n, rand) {
    return UI.shuffle(Ions.LIST.map(function (x) { return x.i; }), rand)
      .sort(function (a, b) { return (+m[2 * b] + +m[2 * b + 1]) - (+m[2 * a] + +m[2 * a + 1]); }).slice(0, n);
  }

  return { FILL: FILL, GAP: GAP, APART: APART, ion: ion, dir: dir, order: order, miss: miss, harder: harder, quiz: quiz, worst: worst };
})();
