/* game.js: levels, interaction, feedback and progression.
 *
 * Level 1  Equivalent protons  colour chemically equivalent groups alike; each
 *                              kind of proton is one signal
 * Level 2  Chemical shift      drag each lettered kind of proton onto its signal
 * Level 3  Integration         compound hidden; integration values + formula ->
 *                              protons per signal
 * Level 4  Multiplicity        predict each kind's multiplicity with n + 1, then
 *                              see the spectrum to check
 * Level 5  Solve it            read chemical shift, integration and multiplicity
 *                              together and pick the compound
 *
 * The wording follows Klein, Organic Chemistry, Chapter 15: protons, kinds of
 * protons, deshielded / downfield, benchmark values, multiplicity, labile.
 *
 * Every placement works three ways so it survives a Chromebook trackpad, a
 * touch screen and a keyboard: pointer drag, click-then-click, and Tab +
 * Enter, which takes the same path as a click.
 */

var Game = (function () {
  'use strict';

  /* Bumped whenever the shape of a saved run changes - the level list, the
     draw, or the bank's ids. A save from an older build is discarded rather
     than resumed, otherwise a student carries an out-of-date lineup forward. */
  var SCHEMA = 2;

  var LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];

  var el = {};
  var state = null;
  var item = null;          /* the item on screen right now */
  var selectedTile = null;  /* click-to-select fallback */
  var drag = null;
  var suppressClick = false; /* a completed drag must not also count as a click */

  /* ---------------------------------------------------------------- helpers */

  function $(id) { return document.getElementById(id); }

  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function shuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function byId(id) {
    for (var i = 0; i < MOLECULES.length; i++) if (MOLECULES[i].id === id) return MOLECULES[i];
    return null;
  }

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* the shift a set is actually drawn at, so messages quote what is on screen */
  function drawnShift(set) {
    var sigs = item.spec.signals;
    for (var i = 0; i < sigs.length; i++) if (sigs[i].set.id === set.id) return sigs[i].d;
    return set.d;
  }
  function at(set) { return 'δ ' + drawnShift(set).toFixed(2); }

  function peakWord(n) { return n === 1 ? '1 peak' : n + ' peaks'; }
  function kindsOf(n) { return n === 1 ? '1 kind of proton' : n + ' kinds of protons'; }

  function half(x) {
    var v = Math.round(x * 2) / 2;
    return v % 1 ? v.toFixed(1) : String(v);
  }

  /* ------------------------------------------------------------- the draw */

  function pickMolecules(cfg, rand, used) {
    var pool = MOLECULES.filter(function (m) { return m.levels.indexOf(cfg.n) >= 0; });
    var chosen = [];

    function take(list) {
      list = list.filter(function (m) { return chosen.indexOf(m) < 0; });
      if (!list.length) return null;
      var fresh = list.filter(function (m) { return used.indexOf(m.id) < 0; });
      if (fresh.length) list = fresh;
      var newFamily = list.filter(function (m) {
        return !chosen.some(function (c) { return c.family === m.family; });
      });
      return shuffle(newFamily.length ? newFamily : list, rand)[0];
    }

    (cfg.needs || []).forEach(function (need) {
      if (chosen.length >= cfg.items || chosen.some(need)) return;
      var pick = take(pool.filter(need));
      if (pick) chosen.push(pick);
    });
    while (chosen.length < cfg.items) {
      var pick = take(pool);
      if (!pick) break;
      chosen.push(pick);
    }
    return shuffle(chosen, rand);
  }

  /* Decoys should force a decision. They are ranked by how alike their
     spectra would be - same number of signals, same integrations, same
     splitting - so ethyl acetate comes up against methyl propanoate and
     2-butanone, where only the shifts decide it. A decoy whose spectrum could
     not be told apart at this level is never offered. */
  function pickDecoys(answer, count, rand) {
    return MOLECULES.filter(function (m) {
      return m.id !== answer.id && !Chem.indistinguishable(m, answer);
    }).map(function (m) {
      return { m: m, score: Chem.similarity(answer, m) + rand() * 2 };
    }).sort(function (a, b) { return b.score - a.score; })
      .slice(0, count).map(function (x) { return x.m; });
  }

  function newRun() {
    var seed = (Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0;
    var rand = NMR.rng(seed);
    var plan = {}, used = [];
    LEVELS.forEach(function (L) {
      var ids = pickMolecules(L, rand, used).map(function (m) { return m.id; });
      plan[L.n] = ids;
      used = used.concat(ids);
    });
    return {
      seed: seed, unlocked: 1, level: 1, index: 0, done: [],
      stats: { attempts: 0, firstTry: 0, slots: 0 },
      plan: plan
    };
  }

  function persist() {
    if (state.pin) return;
    SCORM.saveState({
      v: SCHEMA,
      s: state.seed, u: state.unlocked, l: state.level, i: state.index,
      d: state.done, st: state.stats, p: state.plan
    });
  }

  function restore(saved) {
    if (!saved || !saved.p || saved.v !== SCHEMA) return null;
    return {
      seed: saved.s, unlocked: saved.u || 1, level: saved.l || 1, index: saved.i || 0,
      done: saved.d || [], stats: saved.st || { attempts: 0, firstTry: 0, slots: 0 },
      plan: saved.p
    };
  }

  function planIsValid(plan) {
    return LEVELS.every(function (L) {
      return plan[L.n] && plan[L.n].length && plan[L.n].every(function (id) { return byId(id); });
    });
  }

  /* ------------------------------------------------------------- item build */

  /* A pinned compound (?molecule=ethylacetate) is a one-item level, so the
     teacher can put a single named compound on the board during a lesson. */
  function itemCount(level) {
    return state.pin ? 1 : state.plan[level].length;
  }

  function buildItem() {
    var cfg = LEVELS[state.level - 1];
    var mol = state.pin ? byId(state.pin) : byId(state.plan[state.level][state.index]);
    var seed = (state.seed + state.level * 7919 + state.index * 104729) >>> 0;
    var rand = NMR.rng(seed ^ 0x51ed2701);
    var it = { cfg: cfg, mol: mol, sets: Chem.sets(mol), spec: NMR.build(mol, seed),
               phase: 'work', slots: [], tiles: [] };

    if (cfg.key === 'equiv') {
      it.paint = {};     /* atom index -> colour index */
      it.brush = 0;
      it.flags = [];
      it.checks = 0;

    } else if (cfg.key === 'shift' || cfg.key === 'integ') {
      it.slots = it.spec.signals.map(function (sig, i) {
        return { i: i, sig: sig, set: sig.set, filled: false, tries: 0,
                 key: cfg.key === 'shift' ? sig.set.id : String(sig.nH) };
      });
      if (cfg.key === 'shift') {
        it.tiles = it.sets.map(function (s) {
          return { key: s.id, badge: s.id, cls: 'c' + s.index, label: s.text,
                   sub: Chem.groupType(mol, s.atoms[0]) };
        });
      } else {
        var wanted = it.slots.map(function (s) { return s.key; });
        var extra = shuffle(['1', '2', '3', '4', '6', '9'].filter(function (k) {
          return wanted.indexOf(k) < 0;
        }), rand).slice(0, 2);
        it.tiles = wanted.concat(extra).map(function (k) {
          return { key: k, label: k + 'H', distractor: wanted.indexOf(k) < 0 };
        });
      }
      it.tiles = shuffle(it.tiles, rand);

    } else if (cfg.key === 'split') {
      it.slots = it.sets.map(function (s) {
        return { i: s.index, set: s, key: s.mult, filled: false, tries: 0 };
      });
      var need = it.slots.map(function (s) { return s.key; });
      /* distractors one line either side of a real answer: the off-by-one
         slip (n lines instead of n + 1) is the mistake worth catching */
      var near = MULTIPLICITY.slice(0, 7).filter(function (m) {
        return need.indexOf(m) < 0;
      }).map(function (m) {
        var lines = MULTIPLICITY.indexOf(m);
        var gap = Math.min.apply(null, need.map(function (x) {
          return Math.abs(MULTIPLICITY.indexOf(x) - lines);
        }));
        return { m: m, gap: gap + rand() * 0.5 };
      }).sort(function (a, b) { return a.gap - b.gap; }).slice(0, 2).map(function (x) { return x.m; });
      /* the "4 peaks" reminder is on the first two compounds only; after that
         the name alone has to carry its meaning */
      var hint = state.pin || state.index < 2;
      it.tiles = shuffle(need.concat(near).map(function (m) {
        return { key: m, label: m, sub: hint ? peakWord(MULTIPLICITY.indexOf(m) + 1) : null,
                 distractor: need.indexOf(m) < 0 };
      }), rand);

    } else {
      it.choices = shuffle([mol].concat(pickDecoys(mol, 2, rand)), rand);
      it.wrong = 0;
    }
    return it;
  }

  /* ---------------------------------------------------------------- painting */

  function setPill(mol, notes) {
    return function (i, a) {
      var s = Chem.setById(mol, a.s);
      return { cls: 'c' + s.index, badge: s.id, note: notes ? Chem.groupType(mol, i) : null };
    };
  }

  function paintMol() {
    var key = item.cfg.key, mol = item.mol;
    el.molview.innerHTML = '';
    var show = key === 'equiv' || key === 'shift' || key === 'split';
    el.molview.hidden = !show;
    if (!show) return;

    var pill;
    if (key === 'equiv') {
      pill = function (i, a) {
        var c = item.paint[i];
        var type = Chem.groupType(mol, i);
        return {
          cls: c == null ? 'blank' : 'c' + c,
          badge: c == null ? null : LETTERS[c],
          note: type,
          target: item.phase === 'work',
          flag: item.flags.indexOf(i) >= 0,
          label: a.t + (type ? ' (' + type + ')' : '') + ' group, ' +
                 (c == null ? 'no colour yet' : 'colour ' + LETTERS[c])
        };
      };
    } else if (key === 'split') {
      pill = function (i, a) {
        var s = Chem.setById(mol, a.s), slot = item.slots[s.index];
        return {
          cls: 'c' + s.index, badge: s.id, slot: s.index,
          target: item.phase === 'work' && !slot.filled,
          sub: slot.filled ? s.mult : null,
          label: 'Protons ' + s.id + ', ' + a.t + (slot.filled ? ', ' + s.mult
                                                       : ': drop a multiplicity here')
        };
      };
    } else {
      pill = setPill(mol, true);
    }

    el.molview.appendChild(Structure.render(mol, {
      alt: 'Structure of ' + mol.name, zoom: 1.15, pill: pill, reserveSub: key === 'split'
    }));
  }

  function paintTray() {
    el.tray.innerHTML = '';
    var key = item.cfg.key;
    el.tray.hidden = key === 'solve';
    if (key === 'solve') return;

    if (key === 'equiv') {
      el.tray.appendChild(make('p', 'tray-title', 'Colours'));
      var row = make('div', 'swatches');
      LETTERS.forEach(function (L, c) {
        var b = make('button', 'swatch c' + c + (item.brush === c ? ' selected' : ''));
        b.type = 'button';
        b.dataset.swatch = String(c);
        b.setAttribute('aria-pressed', item.brush === c ? 'true' : 'false');
        b.setAttribute('aria-label', 'Colour ' + L);
        b.textContent = L;
        row.appendChild(b);
      });
      el.tray.appendChild(row);
      el.tray.appendChild(make('p', 'tray-note', item.phase === 'work'
        ? 'Pick a colour, then click groups on the structure. Click a group again to clear it.'
        : 'Grouping checked.'));
      return;
    }

    if (item.phase !== 'work') {
      el.tray.appendChild(make('p', 'tray-empty', item.tiles.some(function (t) { return t.distractor; })
        ? 'All placed. The labels left over were distractors.'
        : 'All placed.'));
      return;
    }
    var remaining = item.tiles.filter(function (t) { return !t.used; });
    remaining.forEach(function (t) {
      var node = make('button', 'tile' + (t.cls ? ' ' + t.cls : ''));
      node.type = 'button';
      node.dataset.tile = String(item.tiles.indexOf(t));
      var line = make('span', 'tile-line');
      if (t.badge) line.appendChild(make('span', 'tile-badge', t.badge));
      line.appendChild(make('span', 'tile-label', t.label));
      node.appendChild(line);
      if (t.sub) node.appendChild(make('span', 'tile-sub', t.sub));
      el.tray.appendChild(node);
    });
  }

  function paintCard() {
    el.card.innerHTML = '';
    var key = item.cfg.key, mol = item.mol, done = item.phase === 'done';
    if ((key === 'integ' || key === 'solve') && !done) {
      el.card.appendChild(make('p', 'card-kicker', 'Unknown compound'));
      if (key === 'integ') {
        el.card.appendChild(make('p', 'card-formula-big', mol.formula));
        el.card.appendChild(make('p', 'card-note',
          'The integration values under the spectrum are measured areas in arbitrary units. ' +
          'Divide by the smallest, then use the H count in the formula to scale the ratio.'));
      } else {
        el.card.appendChild(make('p', 'card-hidden', '?'));
        el.card.appendChild(make('p', 'card-note',
          'The integration values are measured areas in arbitrary units. Read δ, I and m for ' +
          'every signal and compare them with each structure.'));
      }
      return;
    }
    el.card.appendChild(make('p', 'card-kicker', FAMILIES[mol.family] || ''));
    el.card.appendChild(make('h3', 'card-name', mol.name));
    el.card.appendChild(make('p', 'card-formula', mol.formula));
    if (key === 'integ' || key === 'solve') {
      el.card.appendChild(Structure.render(mol, { alt: 'Structure of ' + mol.name, zoom: 0.8,
                                                  pill: setPill(mol) }));
      return;
    }
    if (done) return;
    var note = {
      equiv: 'How many signals will it give? Colour each kind of chemically equivalent protons.',
      shift: 'Drag each lettered kind of proton onto the signal it produces.',
      split: 'For each kind of proton, count the neighbouring protons (n), then add one.'
    }[key];
    el.card.appendChild(make('p', 'card-note', note));
  }

  function paintSpectrum() {
    var key = item.cfg.key;
    var show = !((key === 'equiv' || key === 'split') && item.phase !== 'done');
    el.plotwrap.hidden = !show;
    if (!show) { el.overlay.innerHTML = ''; el.plotnote.hidden = true; return; }
    var opts = {};
    if (key === 'integ' || key === 'solve') {
      opts.under = function (sig) { return sig.rel.toFixed(2); };
    } else if (key === 'split') {
      opts.under = function (sig) { return sig.nH + 'H'; };
    }
    /* about 60 px per ppm keeps the 0.12 ppm between multiplet lines at
       seven pixels or more, so the lines can be counted */
    var span = item.spec.hi - item.spec.lo;
    el.plotinner.style.minWidth = Math.ceil(span * 60 + 24) + 'px';
    var geo = NMR.draw(el.plot, item.spec, opts);
    if (geo) layoutOverlay(geo);
    el.plotnote.hidden = el.plotwrap.scrollWidth <= el.plotwrap.clientWidth + 1;
  }

  /* Drop targets (Levels 2 and 3) and answer chips (once an item is done) sit
     above their signal, clear of the trace and of each other. Nodes are built
     and measured first, because a filled chip is wider than an empty circle.
     Each then takes the first candidate height - stepping up from its peak -
     that overlaps nothing; if every one collides it takes the least bad. */
  function layoutOverlay(geo) {
    el.overlay.innerHTML = '';
    var key = item.cfg.key, done = item.phase === 'done';

    var specs = geo.signals.map(function (g, i) {
      var sig = g.sig, s = sig.set;
      var where = 'signal at ' + sig.d.toFixed(2) + ' ppm';
      if (key === 'shift' || key === 'integ') {
        var slot = item.slots[i];
        if (slot.filled) {
          var answer = key === 'shift' ? s.id : sig.nH + 'H';
          return { g: g, tag: 'button', slot: i, text: answer,
                   cls: 'slot ok' + (key === 'shift' ? ' c' + s.index : ''),
                   label: cap(where) + ': ' + (key === 'shift' ? 'protons ' + s.id : answer) };
        }
        return { g: g, tag: 'button', slot: i, text: String(i + 1), cls: 'slot',
                 label: 'Signal ' + (i + 1) + ', at ' + sig.d.toFixed(2) + ' ppm' };
      }
      if (!done) return null;
      if (key === 'equiv') {
        var c = item.paint[s.atoms[0]];
        return { g: g, tag: 'span', text: LETTERS[c], cls: 'chip c' + c,
                 label: cap(where) + ': your colour ' + LETTERS[c] };
      }
      if (key === 'split') {
        return { g: g, tag: 'span', text: s.id + ' · ' + s.mult, cls: 'chip c' + s.index,
                 label: cap(where) + ': protons ' + s.id + ', ' + s.mult };
      }
      return { g: g, tag: 'span', text: s.id, cls: 'chip c' + s.index,
               label: cap(where) + ': protons ' + s.id };
    }).filter(Boolean);

    var nodes = specs.map(function (sp) {
      var node = make(sp.tag, sp.cls, sp.text);
      if (sp.tag === 'button') {
        node.type = 'button';
        node.dataset.slot = String(sp.slot);
      }
      node.setAttribute('aria-label', sp.label);
      node.style.visibility = 'hidden';
      el.overlay.appendChild(node);
      return node;
    });

    function penetration(a, b) {
      var ox = Math.min(a.r, b.r) - Math.max(a.l, b.l);
      var oy = Math.min(a.b, b.b) - Math.max(a.t, b.t);
      return (ox > 0 && oy > 0) ? Math.min(ox, oy) : 0;
    }

    var rect = geo.rect, placed = [];
    specs.forEach(function (sp, i) {
      var node = nodes[i];
      var w = node.offsetWidth || 40, h = node.offsetHeight || 40;
      var x = Math.max(rect.x + w / 2, Math.min(rect.x + rect.w - w / 2, sp.g.x));
      var step = h + 6, first = sp.g.top - h / 2 - 6;
      var offsets = [];
      for (var k = 0; k < 7; k++) offsets.push(first - k * step);

      var best = null, bestCost = Infinity;
      offsets.some(function (cy) {
        cy = Math.max(rect.y + h / 2 + 2, cy);
        var box = { l: x - w / 2, r: x + w / 2, t: cy - h / 2, b: cy + h / 2 };
        var cost = 0;
        placed.forEach(function (p) { cost += penetration(box, p); });
        if (cost < bestCost) { bestCost = cost; best = cy; }
        return cost === 0;
      });

      placed.push({ l: x - w / 2, r: x + w / 2, t: best - h / 2, b: best + h / 2 });
      node.style.left = x + 'px';
      node.style.top = best + 'px';
      node.style.visibility = '';
    });
  }

  function paintChoices() {
    el.choices.hidden = item.cfg.key !== 'solve';
    el.choices.innerHTML = '';
    if (item.cfg.key !== 'solve') return;
    el.choices.appendChild(make('p', 'choices-q', 'Which compound produced this spectrum?'));
    var row = make('div', 'choices-row');
    item.choices.forEach(function (m) {
      var b = make('button', 'choice');
      b.type = 'button';
      b.dataset.mol = m.id;
      b.appendChild(Structure.render(m, { alt: m.name, zoom: 0.85 }));
      b.appendChild(make('span', 'choice-name', m.name));
      if (item.phase === 'done' && m.id === item.mol.id) b.classList.add('right');
      if (item.phase === 'done') b.disabled = true;
      row.appendChild(b);
    });
    el.choices.appendChild(row);
  }

  function paintHeader() {
    var cfg = LEVELS[state.level - 1];
    el.levelName.textContent = 'Level ' + cfg.n + ': ' + cfg.name;
    el.blurb.textContent = cfg.blurb;
    el.counter.textContent = state.pin
      ? 'Pinned compound'
      : 'Compound ' + (state.index + 1) + ' of ' + itemCount(cfg.n);

    el.tabs.innerHTML = '';
    LEVELS.forEach(function (L) {
      var tab = make('button', 'tab' + (L.n === state.level ? ' current' : '') +
                                (L.n > state.unlocked ? ' locked' : ''));
      tab.type = 'button';
      tab.dataset.level = String(L.n);
      tab.disabled = L.n > state.unlocked;
      tab.textContent = L.n + '. ' + L.name;
      el.tabs.appendChild(tab);
    });

    el.refsummary.textContent = cfg.refTitle;
    paintGlossary();
    var sections = el.refbody.querySelectorAll('[data-ref]');
    for (var i = 0; i < sections.length; i++) {
      sections[i].hidden = cfg.ref.indexOf(sections[i].dataset.ref) < 0;
    }
  }

  function say(text, kind, list) {
    el.feedback.className = 'feedback ' + (kind || '');
    el.feedback.innerHTML = '';
    if (text) el.feedback.appendChild(make('p', null, text));
    if (list && list.length) {
      var ul = make('ul');
      list.forEach(function (t) { ul.appendChild(make('li', null, t)); });
      el.feedback.appendChild(ul);
    }
  }

  function render() {
    paintHeader();
    el.stage.className = 'stage mode-' + item.cfg.key;
    el.check.hidden = item.cfg.key !== 'equiv' || item.phase !== 'work';
    paintCard();
    paintMol();
    paintTray();
    paintSpectrum();
    paintChoices();
    el.next.hidden = item.phase !== 'done';
  }

  function finishItem(message, kind, list) {
    item.phase = 'done';
    clearSelection();
    render();
    say(message, kind || 'good', list);
    el.next.hidden = false;
    el.next.focus();
  }

  /* ------------------------------------------------- Level 1: equivalence */

  function paintNode(i, colour) {
    if (item.phase !== 'work' || !(item.mol.atoms[i] && item.mol.atoms[i].h > 0)) return;
    if (colour != null) item.brush = colour;
    var b = item.brush;
    var hadFocus = el.molview.contains(document.activeElement);
    item.paint[i] = item.paint[i] === b ? null : b;   /* same colour again clears it */
    if (item.paint[i] == null) delete item.paint[i];
    item.flags = [];
    paintMol();
    paintTray();
    /* the structure was redrawn, so put keyboard focus back on the same group */
    if (hadFocus) {
      var again = el.molview.querySelector('[data-node="' + i + '"]');
      if (again) again.focus();
    }
  }

  function setBrush(c) {
    item.brush = c;
    paintTray();
    say('Colour ' + LETTERS[c] + ' selected. Now click every group of this kind of proton.');
  }

  function checkGrouping() {
    if (item.phase !== 'work') return;
    var mol = item.mol;
    var groups = [];
    mol.atoms.forEach(function (a, i) { if (a.h > 0) groups.push(i); });

    var bare = groups.filter(function (i) { return item.paint[i] == null; });
    if (bare.length) {
      item.flags = bare;
      paintMol();
      say('Colour every group first: ' + Chem.plural(bare.length, 'group') +
          ' still ' + (bare.length === 1 ? 'has' : 'have') + ' no colour (outlined).', 'bad');
      return;
    }

    item.checks++;
    state.stats.attempts++;

    var i, j, a, b;
    /* same colour, different environment */
    for (i = 0; i < groups.length; i++) {
      for (j = i + 1; j < groups.length; j++) {
        a = mol.atoms[groups[i]]; b = mol.atoms[groups[j]];
        if (item.paint[groups[i]] === item.paint[groups[j]] && a.s !== b.s) {
          item.flags = [groups[i], groups[j]];
          paintMol();
          say('The outlined groups are not chemically equivalent: one is ' + mol.sets[a.s].env +
              ', the other is ' + mol.sets[b.s].env + '. Different environments, different ' +
              'signals, so give them different colours.', 'bad');
          persist();
          return;
        }
      }
    }
    /* same environment, different colours */
    for (i = 0; i < groups.length; i++) {
      for (j = i + 1; j < groups.length; j++) {
        a = mol.atoms[groups[i]]; b = mol.atoms[groups[j]];
        if (a.s === b.s && item.paint[groups[i]] !== item.paint[groups[j]]) {
          item.flags = [groups[i], groups[j]];
          paintMol();
          say('The outlined groups are chemically equivalent: ' + mol.sets[a.s].why +
              '. They give one signal, so give them the same colour.', 'bad');
          persist();
          return;
        }
      }
    }

    state.stats.slots++;
    if (item.checks === 1) state.stats.firstTry++;
    item.flags = [];
    var k = item.sets.length;
    finishItem('Correct: ' + kindsOf(k) + ', so ' +
               Chem.plural(k, 'signal') + '. ' + (k > 1
                 ? 'The spectrum below labels each signal with your colour.'
                 : 'Every proton in the molecule is chemically equivalent, so the spectrum below ' +
                   'has a single signal (plus TMS at 0).'));
    persist();
  }

  /* ---------------------------------------------- Levels 2-4: placements */

  /* "Estimate: methylene 1.2 + 3 (next to the ester O) ≈ 4.2 ppm." or, where
     Klein's benchmarks do not apply, the value from his Table 15.2 */
  function shiftReason(set) {
    var est = Chem.estimate(item.mol, set);
    if (est) return 'Estimate: ' + Chem.estimateText(est) + '.';
    var r = REGIONS[set.r];
    return 'Table value for ' + r.where + ': ' + rangeText(r) + ' ppm.';
  }

  function rightNote(slot) {
    var key = item.cfg.key, s = slot.set;
    if (key === 'shift') {
      return 'Yes: the signal at ' + at(s) + ' is ' + s.id + ', ' + s.all + '. ' + shiftReason(s) +
             ' ' + REGIONS[s.r].hint;
    }
    if (key === 'integ') {
      return 'Yes: the signal at ' + at(s) + ' is ' + slot.sig.nH + 'H: ' +
             Chem.plural(slot.sig.nH, 'proton') + '.';
    }
    if (s.oh) {
      return 'Yes: the O–H is a singlet. It is labile: it exchanges between molecules too ' +
             'quickly to be split, and it does not split its neighbours either.';
    }
    if (s.n === 0) {
      return 'Yes: ' + s.id + ' is a singlet. Its group is bonded to ' +
             Chem.neighbourText(item.mol, s) + ', so it has no neighbouring protons to split it.';
    }
    return 'Yes: ' + s.id + ' is a ' + s.mult + '. It has ' + Chem.neighbourPhrase(s.n) + ', so by ' +
           'the n + 1 rule ' + s.n + ' + 1 = ' + peakWord(s.n + 1) + '.';
  }

  function wrongNote(slot, tile) {
    var key = item.cfg.key, s = slot.set;

    if (key === 'shift') {
      var t = Chem.setById(item.mol, tile.key);
      var rt = REGIONS[t.r];
      if (t.r === 'alcohol') {
        return 'Not at ' + at(s) + '. ' + t.id + ' is the O–H proton. It is labile, so its shift ' +
               'wanders (2–5 ppm): find it by elimination, as a broad singlet none of the C–H ' +
               'signals explain.';
      }
      var et = Chem.estimate(item.mol, t), es = Chem.estimate(item.mol, s);
      if (t.r !== s.r || !(et && es)) {
        return 'Not at ' + at(s) + '. ' + t.id + ' is ' + t.all + '. ' + shiftReason(t) +
               ' Look for its signal there.';
      }
      return 'Close: ' + t.id + ' and ' + s.id + ' are both ' + rt.where + '. Compare the ' +
             'estimates: ' + t.id + ', ' + Chem.estimateText(et) + '; ' + s.id + ', ' +
             Chem.estimateText(es) + '. The larger estimate is farther downfield.';
    }

    if (key === 'integ') {
      var sigs = item.spec.signals;
      var smallest = Math.min.apply(null, sigs.map(function (g) { return g.rel; }));
      var ratios = sigs.map(function (g) { return Math.round(g.rel / smallest * 2) / 2; });
      var sum = ratios.reduce(function (x, y) { return x + y; }, 0);
      var total = sigs.reduce(function (x, g) { return x + g.nH; }, 0);
      return 'Not ' + tile.label + '. Divided by the smallest, the integration values give a ' +
             'ratio of about ' + ratios.map(half).join(' : ') + ', which adds up to ' + half(sum) +
             '. ' + item.mol.formula + ' has ' + total + ' H, so each 1.0 in the ratio is worth ' +
             half(total / sum) + ' ' + (total / sum === 1 ? 'proton' : 'protons') + '.';
    }

    var peaks = MULTIPLICITY.indexOf(tile.key) + 1;
    if (s.oh) {
      return 'Not a ' + tile.key + '. An O–H proton is labile (it exchanges between molecules), ' +
             'so it is not split by its neighbours.';
    }
    if (s.n > 0 && peaks === s.n) {
      return 'Not a ' + tile.key + ': ' + s.n + ' is the number of neighbouring protons (n). ' +
             'The multiplicity is n + 1.';
    }
    var who = s.atoms.length > 1 ? 'Each ' + s.text + ' of kind ' + s.id
                                  : 'The ' + s.text + ' (' + s.id + ')';
    return 'Not a ' + tile.key + '. ' + who + ' is bonded to ' + Chem.neighbourText(item.mol, s) +
           '. Count the neighbouring protons (n); the multiplicity is n + 1.';
  }

  function attempt(slotIndex, tileIndex) {
    if (item.phase !== 'work') return;
    var slot = item.slots[slotIndex], tile = item.tiles[tileIndex];
    if (!slot || !tile || slot.filled || tile.used) return;

    slot.tries++;
    state.stats.attempts++;

    if (tile.key === slot.key) {
      if (slot.tries === 1) state.stats.firstTry++;
      state.stats.slots++;
      slot.filled = true;
      tile.used = true;
      if (item.slots.every(function (s) { return s.filled; })) {
        finishSlots(rightNote(slot));
      } else {
        /* the target is about to be redrawn; a keyboard user goes back to
           the tray for the next label rather than being dropped on <body> */
        var hadFocus = el.stage.contains(document.activeElement) &&
                       !el.tray.contains(document.activeElement);
        say(rightNote(slot), 'good');
        paintTray();
        if (item.cfg.key === 'split') paintMol(); else paintSpectrum();
        if (hadFocus) {
          var nextTile = el.tray.querySelector('.tile');
          if (nextTile) nextTile.focus();
        }
      }
    } else {
      say(wrongNote(slot, tile), 'bad');
      flash(slotIndex);
    }
    persist();
  }

  function finishSlots(last) {
    var key = item.cfg.key, mol = item.mol;
    if (key === 'shift') {
      finishItem(last + ' Every signal is assigned.');
    } else if (key === 'integ') {
      var counts = item.spec.signals.map(function (g) { return g.nH; });
      var total = counts.reduce(function (x, y) { return x + y; }, 0);
      finishItem('Done: ' + counts.join(' + ') + ' = ' + total + ' protons, matching the ' + total +
                 ' H in ' + mol.formula + '. The compound was ' + mol.name +
                 '; its structure is now shown.');
    } else {
      var pats = Chem.patterns(mol).map(Chem.patternText);
      finishItem('Every multiplicity is in. Here is the spectrum: each signal is labelled with its ' +
                 'kind of proton, so you can check its peaks against your prediction.' +
                 (pats.length ? ' Pattern to remember: ' + Chem.joinList(pats) + '.' : ''));
    }
  }

  function flash(slotIndex) {
    var nodes = document.querySelectorAll('[data-slot="' + slotIndex + '"]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].classList.remove('shake');
      void nodes[i].getBoundingClientRect();   /* restart the animation */
      nodes[i].classList.add('shake');
    }
  }

  /* -------------------------------------------------- Level 5: identify */

  /* Klein's shorthand for a signal: "δ 4.12, I = 2H, m = quartet" */
  function signalLine(set) {
    var why = set.oh ? 'labile, so not split'
                     : Chem.neighbourPhrase(set.n);
    return at(set) + ', I = ' + set.nH + 'H, m = ' + set.mult + ': ' + set.id + ', ' +
           set.all + ' (' + why + ')';
  }

  function chooseCompound(id, node) {
    if (item.cfg.key !== 'solve' || item.phase !== 'work') return;
    state.stats.attempts++;
    if (id === item.mol.id) {
      state.stats.slots++;
      if (!item.wrong) state.stats.firstTry++;
      var lines = item.spec.signals.map(function (g) { return signalLine(g.set); });
      Chem.patterns(item.mol).forEach(function (p) { lines.push('Pattern: ' + Chem.patternText(p)); });
      finishItem('Yes: ' + item.mol.name + '. Every signal is accounted for:', 'good', lines);
    } else {
      item.wrong++;
      node.classList.add('wrong');
      node.disabled = true;
      var dec = byId(id);
      say('Not ' + dec.name + '. ' + Chem.contrast(item.mol, dec, drawnShift), 'bad');
    }
    persist();
  }

  /* ------------------------------------------------------------ progression */

  function nextItem() {
    var cfg = LEVELS[state.level - 1];
    state.index++;
    if (state.index >= itemCount(cfg.n)) {
      if (state.done.indexOf(state.level) < 0) state.done.push(state.level);
      if (state.pin) {
        state.index = 0;
        showScreen('pinned');
        return;
      }
      if (state.level < LEVELS.length) {
        state.unlocked = Math.max(state.unlocked, state.level + 1);
        state.level++;
        state.index = 0;
        persist();
        showScreen('level', cfg);
        return;
      }
      state.index = itemCount(cfg.n) - 1;
      persist();
      SCORM.markComplete();
      showScreen('finish');
      return;
    }
    persist();
    item = buildItem();
    render();
    say('');
  }

  function goToLevel(n) {
    if (n > state.unlocked) return;
    state.level = n;
    state.index = 0;
    persist();
    item = buildItem();
    render();
    say('');
  }

  /* ---------------------------------------------------------------- screens */

  /* Emptying the overlay on the way out keeps stale headings out of the
     accessibility tree and out of anything that queries the DOM. */
  function hideScreen() {
    el.screen.hidden = true;
    el.screen.innerHTML = '';
  }

  function lessonInto(box, cfg) {
    cfg.lesson.forEach(function (p) { box.appendChild(make('p', null, p)); });
    var terms = make('div', 'keyterms');
    terms.appendChild(make('p', 'keyterms-h', 'Key terms'));
    var dl = make('dl');
    cfg.terms.slice(0, 6).forEach(function (t) {
      dl.appendChild(make('dt', null, t.t));
      dl.appendChild(make('dd', null, t.d));
    });
    terms.appendChild(dl);
    box.appendChild(terms);
    var how = make('p', 'screen-how');
    how.appendChild(make('strong', null, 'How to play: '));
    how.appendChild(document.createTextNode(cfg.how));
    box.appendChild(how);
  }

  /* ------------------------------------------------------ quick term check
   *
   * Three meanings and four terms on each level-complete screen: two terms
   * from the level just finished and one from an earlier level, so earlier
   * vocabulary keeps coming back. Drag a term onto its meaning, or click the
   * term and then the meaning; Enter does the same from the keyboard. Not
   * graded and never in the way - the Start button works whether or not it
   * is done.
   */
  function termPool(upTo) {
    var out = [];
    LEVELS.forEach(function (L) {
      if (L.n > upTo) return;
      L.terms.forEach(function (t) { out.push({ t: t.t, d: t.d, n: L.n }); });
    });
    return out;
  }

  function termCheck(levelDone) {
    var rand = NMR.rng((state.seed ^ Math.imul(levelDone, 2654435761)) >>> 0);
    var pool = termPool(levelDone);
    var recent = shuffle(pool.filter(function (x) { return x.n === levelDone; }), rand);
    var older = shuffle(pool.filter(function (x) { return x.n < levelDone; }), rand);
    var asked = older.length ? recent.slice(0, 2).concat(older.slice(0, 1)) : recent.slice(0, 3);
    var spare = shuffle(pool.filter(function (x) { return asked.indexOf(x) < 0; }), rand)[0];
    var bank = shuffle(asked.concat(spare ? [spare] : []), rand);

    var wrap = make('section', 'termcheck');
    wrap.setAttribute('aria-label', 'Quick term check');
    var h = make('h3', null, 'Quick term check ');
    h.appendChild(make('span', 'tc-tag', 'not graded'));
    wrap.appendChild(h);
    wrap.appendChild(make('p', 'screen-note',
      'Drag each term onto its meaning, or click a term and then a meaning. One term is left over.'));

    var terms = make('div', 'tc-bank');
    bank.forEach(function (x, i) {
      var b = make('button', 'tc-term', x.t);
      b.type = 'button';
      b.dataset.i = String(i);
      terms.appendChild(b);
    });
    wrap.appendChild(terms);

    var defs = make('div', 'tc-defs');
    shuffle(asked, rand).forEach(function (x) {
      var b = make('button', 'tc-def');
      b.type = 'button';
      b.dataset.ans = x.t;
      b.appendChild(make('span', 'tc-slot', '?'));
      b.appendChild(make('span', 'tc-text', x.d));
      defs.appendChild(b);
    });
    wrap.appendChild(defs);
    var msg = make('p', 'tc-msg');
    msg.setAttribute('role', 'status');
    msg.setAttribute('aria-live', 'polite');
    wrap.appendChild(msg);

    var picked = null, tcDrag = null, swallow = false;

    function choose(node) {
      if (picked) picked.classList.remove('selected');
      picked = picked === node ? null : node;
      if (picked) {
        picked.classList.add('selected');
        msg.textContent = 'Now choose the meaning of “' + picked.textContent + '”.';
      }
    }

    function place(termNode, defNode) {
      if (!termNode || !defNode || defNode.classList.contains('ok')) return;
      var term = bank[+termNode.dataset.i];
      if (term.t === defNode.dataset.ans) {
        defNode.classList.add('ok');
        defNode.querySelector('.tc-slot').textContent = term.t;
        defNode.setAttribute('aria-label', term.t + ': ' + term.d);
        termNode.remove();
        if (picked === termNode) picked = null;
        var left = defs.querySelectorAll('.tc-def:not(.ok)').length;
        msg.textContent = left ? 'Yes: “' + term.t + '”.' : 'All three matched.';
      } else {
        defNode.classList.remove('shake');
        void defNode.getBoundingClientRect();
        defNode.classList.add('shake');
        msg.textContent = 'Not that one. “' + term.t + '” means: ' + term.d;
      }
    }

    wrap.addEventListener('click', function (ev) {
      if (swallow) { swallow = false; return; }
      var t = ev.target.closest('.tc-term');
      if (t) { choose(t); return; }
      var d = ev.target.closest('.tc-def');
      if (d && picked) { var p = picked; picked.classList.remove('selected'); picked = null; place(p, d); }
      else if (d && !d.classList.contains('ok')) msg.textContent = 'Choose a term first.';
    });
    wrap.addEventListener('pointerdown', function (ev) {
      var t = ev.target.closest('.tc-term');
      if (!t || (ev.button != null && ev.button !== 0)) return;
      tcDrag = { from: t, x0: ev.clientX, y0: ev.clientY, ghost: null };
      try { t.setPointerCapture(ev.pointerId); } catch (e) { /* not capturable */ }
    });
    wrap.addEventListener('pointermove', function (ev) {
      if (!tcDrag) return;
      if (!tcDrag.ghost) {
        if (Math.hypot(ev.clientX - tcDrag.x0, ev.clientY - tcDrag.y0) < 6) return;
        tcDrag.ghost = make('div', 'ghost', tcDrag.from.textContent);
        document.body.appendChild(tcDrag.ghost);
        tcDrag.from.classList.add('dragging');
      }
      tcDrag.ghost.style.left = ev.clientX + 'px';
      tcDrag.ghost.style.top = ev.clientY + 'px';
    });
    function endTc(ev) {
      if (!tcDrag) return;
      var d = tcDrag;
      tcDrag = null;
      d.from.classList.remove('dragging');
      if (!d.ghost) return;
      d.ghost.remove();
      swallow = true;
      setTimeout(function () { swallow = false; }, 0);
      var hit = document.elementFromPoint(ev.clientX, ev.clientY);
      var def = hit && hit.closest ? hit.closest('.tc-def') : null;
      if (def && wrap.contains(def)) place(d.from, def);
    }
    wrap.addEventListener('pointerup', endTc);
    wrap.addEventListener('pointercancel', endTc);
    return wrap;
  }

  function button(text, onClick) {
    var b = make('button', 'primary', text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }

  function showScreen(kind, cfg) {
    var s = el.screen;
    s.innerHTML = '';
    s.hidden = false;
    var box = make('div', 'screen-box');
    var go;

    if (kind === 'intro') {
      box.appendChild(make('h2', null, 'Reading a ¹H NMR spectrum'));
      box.appendChild(make('p', null,
        'In NMR, each H atom is called a proton. A proton NMR spectrum tells you four things ' +
        'about the protons in a molecule:'));
      var q = make('ul', 'screen-list');
      [['Number of signals', 'how many kinds of chemically equivalent protons there are'],
       ['Location → chemical shift (δ)', 'what each kind of proton is near'],
       ['Area → integration (I)', 'how many protons make each signal'],
       ['Shape → multiplicity (m)', 'how many neighbouring protons split each signal']
      ].forEach(function (pair) {
        var li = make('li');
        li.appendChild(make('strong', null, pair[0] + ': '));
        li.appendChild(document.createTextNode(pair[1]));
        q.appendChild(li);
      });
      box.appendChild(q);
      box.appendChild(make('p', null, 'Five short levels take these one at a time, then put them together:'));
      var ol = make('ol', 'screen-list');
      LEVELS.forEach(function (L) {
        var li = make('li');
        li.appendChild(make('strong', null, L.name + ': '));
        li.appendChild(document.createTextNode(L.blurb));
        ol.appendChild(li);
      });
      box.appendChild(ol);
      box.appendChild(make('p', 'screen-note',
        'Drag a label onto its target, or click the label and then the target. Wrong answers ' +
        'are not penalised: read the explanation and try again.'));

      var fresh = state.level === 1 && state.index === 0 && !state.done.length && !state.stats.attempts;
      if (fresh || state.pin) {
        go = button('Start', function () { showScreen('lesson', LEVELS[state.level - 1]); });
      } else {
        box.appendChild(make('p', 'screen-note', 'Welcome back. You are on Level ' + state.level +
          ', compound ' + (state.index + 1) + ' of ' + itemCount(state.level) + '.'));
        go = button('Continue', function () { hideScreen(); });
      }
      box.appendChild(go);

    } else if (kind === 'lesson') {
      box.appendChild(make('h2', null, 'Level ' + cfg.n + ': ' + (cfg.title || cfg.name)));
      lessonInto(box, cfg);
      go = button('Start Level ' + cfg.n, function () { hideScreen(); });
      box.appendChild(go);

    } else if (kind === 'level') {
      var next = LEVELS[state.level - 1];
      box.appendChild(make('h2', null, 'Level ' + cfg.n + ' complete'));
      box.appendChild(make('p', 'screen-note', accuracyLine()));
      box.appendChild(termCheck(cfg.n));
      box.appendChild(make('h3', null, 'Next: Level ' + next.n + ': ' + (next.title || next.name)));
      lessonInto(box, next);
      go = button('Start Level ' + next.n, function () {
        hideScreen();
        item = buildItem();
        render();
        say('');
      });
      box.appendChild(go);

    } else if (kind === 'pinned') {
      box.appendChild(make('h2', null, 'Done'));
      box.appendChild(make('p', null, 'That was the pinned compound. Reload the page to show it again, ' +
        'or change the level in the address bar.'));
      go = button('Show it again', function () {
        hideScreen();
        item = buildItem();
        render();
        say('');
      });
      box.appendChild(go);

    } else {
      box.appendChild(make('h2', null, 'All five levels complete'));
      box.appendChild(make('p', null, accuracyLine()));
      box.appendChild(termCheck(LEVELS.length));
      box.appendChild(make('p', 'screen-note', SCORM.isConnected()
        ? 'Your completion has been sent to the gradebook. You may close this window.'
        : 'Running outside an LMS, so nothing was reported.'));
      go = button('Play again with new compounds', function () {
        state = newRun();
        persist();
        hideScreen();
        item = buildItem();
        render();
        say('');
      });
      box.appendChild(go);
    }

    s.appendChild(box);
    /* focus the button without scrolling past the top of a long screen */
    if (go) go.focus({ preventScroll: true });
    box.scrollTop = 0;
  }

  function accuracyLine() {
    var st = state.stats;
    if (!st.slots) return 'No answers recorded yet.';
    var pct = Math.round(st.firstTry / st.slots * 100);
    return st.firstTry + ' of ' + st.slots + ' answers right on the first try (' + pct + '%), across ' +
           st.attempts + ' attempts.';
  }

  /* ----------------------------------------------------------- interaction */

  function tileIndexOf(node) {
    var t = node.closest ? node.closest('.tile') : null;
    return t ? +t.dataset.tile : -1;
  }

  /* What is under the pointer: a drop slot (on the plot, or a set on the
     structure), or - on Level 1 - a group to colour. */
  function targetAt(x, y) {
    var node = document.elementFromPoint(x, y);
    if (!node || !node.closest) return null;
    if (item.cfg.key === 'equiv') {
      var g = node.closest('[data-node]');
      return g && el.molview.contains(g) ? { kind: 'node', index: +g.getAttribute('data-node'), node: g } : null;
    }
    var hit = node.closest('[data-slot]');
    if (!hit || !el.stage.contains(hit)) return null;
    if (hit.classList.contains('pill') && !hit.classList.contains('target')) return null;
    return { kind: 'slot', index: +hit.getAttribute('data-slot'), node: hit };
  }

  function clearHover() {
    var nodes = el.stage.querySelectorAll('.hover');
    for (var i = 0; i < nodes.length; i++) nodes[i].classList.remove('hover');
  }

  function clearSelection() {
    if (selectedTile == null) return;
    var nodes = el.tray.querySelectorAll('.tile.selected');
    for (var i = 0; i < nodes.length; i++) nodes[i].classList.remove('selected');
    selectedTile = null;
    el.stage.classList.remove('picking');
  }

  function startDrag(ev) {
    if (ev.button != null && ev.button !== 0) return;
    var from = ev.target.closest && ev.target.closest('.tile, .swatch');
    if (!from) return;
    drag = { from: from, moved: false, node: null, x0: ev.clientX, y0: ev.clientY,
             tile: from.classList.contains('tile') ? +from.dataset.tile : -1,
             swatch: from.classList.contains('swatch') ? +from.dataset.swatch : -1 };
    try { from.setPointerCapture(ev.pointerId); } catch (e) { /* not capturable */ }
  }

  function moveDrag(ev) {
    if (!drag) return;
    if (!drag.moved) {
      /* movementX is unreliable on touch, so measure from the press point */
      if (Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0) < 6) return;
      drag.moved = true;
      var text = drag.tile >= 0 ? ghostText(item.tiles[drag.tile]) : 'Colour ' + LETTERS[drag.swatch];
      var ghost = make('div', 'ghost' + (drag.swatch >= 0 ? ' c' + drag.swatch : ''), text);
      document.body.appendChild(ghost);
      drag.node = ghost;
      drag.from.classList.add('dragging');
    }
    drag.node.style.left = ev.clientX + 'px';
    drag.node.style.top = ev.clientY + 'px';
    clearHover();
    var over = targetAt(ev.clientX, ev.clientY);
    if (over) over.node.classList.add('hover');
  }

  function endDrag(ev) {
    if (!drag) return;
    var d = drag;
    drag = null;
    if (d.node) d.node.remove();
    d.from.classList.remove('dragging');
    clearHover();

    /* A tap without movement is left to the click handler, so that a keyboard
       Enter - which fires click and no pointer events at all - takes exactly
       the same path. */
    if (!d.moved) return;

    /* swallow the click this pointerup is about to fire, and only that one */
    suppressClick = true;
    setTimeout(function () { suppressClick = false; }, 0);
    var over = targetAt(ev.clientX, ev.clientY);
    if (!over) return;
    if (over.kind === 'node' && d.swatch >= 0) {
      paintNode(over.index, d.swatch);
      paintTray();
    } else if (over.kind === 'slot' && d.tile >= 0) {
      clearSelection();
      attempt(over.index, d.tile);
    }
  }

  function ghostText(tile) {
    return (tile.badge ? tile.badge + ' · ' : '') + tile.label;
  }

  function selectTile(index) {
    var wasSelected = selectedTile === index;
    clearSelection();
    if (wasSelected) { say(''); return; }
    selectedTile = index;
    var nodes = el.tray.querySelectorAll('.tile');
    for (var i = 0; i < nodes.length; i++) {
      if (+nodes[i].dataset.tile === index) nodes[i].classList.add('selected');
    }
    el.stage.classList.add('picking');
    var where = item.cfg.key === 'split' ? 'the kind of proton' : 'the signal';
    say('Now choose ' + where + ' that is ' + ghostText(item.tiles[index]) + '.');
  }

  function onTrayClick(ev) {
    if (suppressClick) { suppressClick = false; return; }
    var sw = ev.target.closest && ev.target.closest('.swatch');
    if (sw) { setBrush(+sw.dataset.swatch); return; }
    var idx = tileIndexOf(ev.target);
    if (idx >= 0) selectTile(idx);
  }

  /* Graded, so a click only selects; Submit answer grades it (house rule).
     The button sits right after the group of choices and removes itself once used. */
  var Submit = (function () {
    var pend = null, btn = null;
    function unmark(n) { n.classList.remove('to-submit'); n.setAttribute('aria-pressed', 'false'); }
    function clear() {
      if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
      if (pend) { pend.node.classList.remove('to-submit'); pend.node.removeAttribute('aria-pressed'); }
      pend = null;
    }
    function pick(node, go) {
      if (pend && pend.node !== node) unmark(pend.node);
      pend = { node: node, go: go };
      node.classList.add('to-submit');
      node.setAttribute('aria-pressed', 'true');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'primary submit-answer';
        btn.textContent = 'Submit answer';
        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          var p = pend;
          clear();
          if (p && p.node.isConnected && !p.node.disabled) p.go();
        });
      }
      var group = node.parentNode;
      if (btn.previousSibling !== group || !btn.isConnected) group.parentNode.insertBefore(btn, group.nextSibling);
    }
    return { pick: pick, clear: clear };
  })();

  /* a click - or Enter / Space - on a slot, a capsule or a compound choice */
  function activate(target) {
    if (!target || !target.closest) return;
    var node = target.closest('[data-node]');
    if (node && item.cfg.key === 'equiv') {
      paintNode(+node.getAttribute('data-node'));
      return;
    }
    var slot = target.closest('[data-slot]');
    if (slot && selectedTile != null) {
      if (slot.classList.contains('pill') && !slot.classList.contains('target')) return;
      var tileIdx = selectedTile;
      clearSelection();
      attempt(+slot.getAttribute('data-slot'), tileIdx);
      return;
    }
    if (slot && selectedTile == null && item.phase === 'work' &&
        !slot.classList.contains('ok') && !(slot.classList.contains('pill') && !slot.classList.contains('target'))) {
      say('Choose a label from the tray first, then this target.');
      return;
    }
    var choice = target.closest('.choice');
    if (choice && !choice.disabled && item.cfg.key === 'solve' && item.phase === 'work') {
      Submit.pick(choice, function () { chooseCompound(choice.dataset.mol, choice); });
    }
  }

  function onStageClick(ev) {
    if (suppressClick) { suppressClick = false; return; }
    activate(ev.target);
  }

  function onStageKey(ev) {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    var node = ev.target.closest && ev.target.closest('.pill.target');
    if (!node) return;
    ev.preventDefault();
    activate(node);
  }

  /* ------------------------------------------------------------------ boot */

  function cacheDom() {
    ['plot', 'plotwrap', 'plotinner', 'plotnote', 'overlay', 'molview', 'tray', 'card', 'feedback', 'next', 'check', 'tabs',
     'levelName', 'blurb', 'counter', 'screen', 'choices', 'stage', 'reference',
     'refsummary', 'refbody', 'lms'].forEach(function (id) { el[id] = $(id); });
  }

  function refSection(key, title) {
    var sec = make('section', 'ref-section');
    sec.dataset.ref = key;
    if (title) sec.appendChild(make('h3', 'ref-h', title));
    el.refbody.appendChild(sec);
    return sec;
  }

  function list(tag, items) {
    var l = make(tag, 'ref-list');
    items.forEach(function (t) { l.appendChild(make('li', null, t)); });
    return l;
  }

  function table(headings, rows, cls) {
    var t = make('table', 'ref-table');
    var head = make('tr');
    headings.forEach(function (h) { head.appendChild(make('th', null, h)); });
    t.appendChild(head);
    rows.forEach(function (r) {
      var tr = make('tr');
      r.forEach(function (cell, k) { tr.appendChild(make('td', cls && cls[k] || null, cell)); });
      t.appendChild(tr);
    });
    return t;
  }

  function buildReference() {
    var eq = refSection('equiv', 'Chemically equivalent or not?');
    eq.appendChild(list('ul', [
      'The three protons of a CH₃ group are always chemically equivalent.',
      'The two protons of a CH₂ group are chemically equivalent in every compound in this activity.',
      'Two groups are chemically equivalent if a rotation or a reflection of the molecule swaps ' +
      'them. To test a pair, compare what each is bonded to, then what those atoms are bonded to.',
      'Each kind of chemically equivalent protons gives one signal, so the number of kinds is the ' +
      'number of signals.'
    ]));

    var sh = refSection('shift', 'Predicting a chemical shift (Klein Table 15.1)');
    sh.appendChild(make('p', 'ref-foot',
      'Start from the benchmark value, then add for each functional group next door. One ' +
      'carbon farther away, add about one-fifth as much.'));
    sh.appendChild(table(['Benchmark', 'Group', 'δ (ppm)'], [3, 2, 1].map(function (h) {
      var b = BENCHMARKS[h];
      return [cap(b.name), h === 3 ? 'CH₃' : h === 2 ? 'CH₂' : 'CH', '~' + b.v];
    }), [null, null, 'num']));
    sh.appendChild(table(['Neighbouring group', 'Next door (α)', 'One carbon away (β)'],
      Object.keys(ADJUSTMENTS).map(function (k) {
        var a = ADJUSTMENTS[k];
        return [a.label, '+' + a.alpha, '+' + a.beta];
      }), [null, 'num', 'num']));
    sh.appendChild(make('p', 'ref-foot',
      'Example: the CH₂ of ethyl acetate is next to the ester O: 1.2 + 3 ≈ 4.2 ppm (actual 4.1).'));
    sh.appendChild(make('h3', 'ref-h', 'Types of protons (Klein Table 15.2)'));
    sh.appendChild(table(['Type of proton', 'Structure', 'δ (ppm)'], PROTON_TYPES,
                         [null, null, 'num']));
    sh.appendChild(make('p', 'ref-foot',
      'TMS, the reference, is at 0 ppm. Left is downfield (deshielded, larger δ); right is ' +
      'upfield (shielded, smaller δ).'));

    var ig = refSection('integ', 'Using integration values');
    ig.appendChild(list('ol', [
      'Divide every integration value by the smallest one. That gives the ratio of protons.',
      'Round to the nearest half; halves are fine. Add the ratio up.',
      'Divide the number of H in the molecular formula by that total: that is how many ' +
      'protons each 1.0 in the ratio is worth.',
      'Multiply each ratio number by it. Each answer is the number of protons in that signal.'
    ]));
    ig.appendChild(make('p', 'ref-foot',
      'Example: integration values of 7.46 : 5.02 : 7.53 give about 1.5 : 1 : 1.5 after ' +
      'dividing by 5.02 and rounding. The ratio adds up to 4. C₄H₈O₂ has 8 H, so each ' +
      '1.0 in the ratio is worth 2 protons: the signals are 3H, 2H and 3H.'));

    var sp = refSection('split', 'Multiplicity (Klein Table 15.3)');
    var rows = [];
    for (var n = 0; n <= 6; n++) {
      rows.push([String(n), String(n + 1), MULTIPLICITY[n], NMR.pascal(n).join(' : ')]);
    }
    sp.appendChild(table(['Neighbouring protons (n)', 'Peaks (n + 1)', 'Multiplicity',
                          'Relative peak heights'], rows, ['num', 'num', null, 'num']));
    sp.appendChild(make('h3', 'ref-h', 'Patterns worth knowing (Klein Figure 15.18)'));
    sp.appendChild(list('ul', [
      'Isolated ethyl group, CH₃CH₂–: a 3H triplet and a 2H quartet.',
      'Isopropyl group, (CH₃)₂CH–: a 6H doublet and a 1H septet.',
      'tert-Butyl group, (CH₃)₃C–: a 9H singlet.',
      'A CH₃ on a C=O, an O or a ring carbon: a 3H singlet (no neighbouring protons).',
      'O–H: a singlet, often broad. It is labile, so it does not split its neighbours.'
    ]));
    sp.appendChild(make('p', 'ref-foot',
      'Only protons on adjacent atoms split a signal, and equivalent protons do not split each ' +
      'other. Protons that split each other share the same coupling constant, J.'));

    refSection('terms', 'Key terms');
  }

  /* The glossary grows with the levels: every term from each unlocked level. */
  function paintGlossary() {
    var sec = el.refbody.querySelector('[data-ref="terms"]');
    if (!sec) return;
    while (sec.childNodes.length > 1) sec.removeChild(sec.lastChild);
    var top = state.pin ? LEVELS.length : state.unlocked;
    LEVELS.forEach(function (L) {
      if (L.n > top) return;
      sec.appendChild(make('p', 'gloss-level', 'Level ' + L.n + ': ' + L.name));
      var dl = make('dl', 'gloss');
      L.terms.forEach(function (t) {
        dl.appendChild(make('dt', null, t.t));
        dl.appendChild(make('dd', null, t.d));
      });
      sec.appendChild(dl);
    });
  }

  function start() {
    cacheDom();
    buildReference();

    var connected = SCORM.init();
    el.lms.textContent = connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    el.lms.className = 'lms ' + (connected ? 'on' : 'off');

    var params = new URLSearchParams(location.search);
    var pin = params.get('molecule');
    var startLevel = parseInt(params.get('level'), 10);

    if (pin && byId(pin)) {
      state = newRun();
      state.pin = pin;
      state.unlocked = LEVELS.length;
      state.level = (startLevel >= 1 && startLevel <= LEVELS.length) ? startLevel : 5;
    } else {
      state = restore(SCORM.loadState());
      if (!state || !planIsValid(state.plan)) state = newRun();
      if (state.level > LEVELS.length || state.index >= itemCount(state.level)) {
        state.level = Math.min(state.level, LEVELS.length);
        state.index = 0;
      }
    }

    /* Write the run out before the first answer. Without this a discarded
       older save survives in storage until a student answers something, and a
       student who opens the activity and closes it again comes back to a
       different set of compounds. */
    persist();

    item = buildItem();
    render();

    el.tray.addEventListener('pointerdown', startDrag);
    el.tray.addEventListener('pointermove', moveDrag);
    el.tray.addEventListener('pointerup', endDrag);
    el.tray.addEventListener('pointercancel', endDrag);
    el.tray.addEventListener('click', onTrayClick);

    el.stage.addEventListener('click', onStageClick);
    el.stage.addEventListener('keydown', onStageKey);
    el.choices.addEventListener('click', onStageClick);
    el.check.addEventListener('click', checkGrouping);

    el.next.addEventListener('click', nextItem);
    el.tabs.addEventListener('click', function (ev) {
      var tab = ev.target.closest('.tab');
      if (tab && !tab.disabled) goToLevel(+tab.dataset.level);
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') clearSelection();
    });

    var ro = new ResizeObserver(function () { if (item) paintSpectrum(); });
    ro.observe(el.plotinner);

    showScreen('intro');
  }

  return { start: start };
})();

document.addEventListener('DOMContentLoaded', Game.start);
