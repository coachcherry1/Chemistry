/* game.js: runs one prep assignment from start to finish.
 *
 * One continuous set, about 20 minutes: worked examples teach each rule the
 * first time it is needed, practice is mixed, and the guided steps for a type
 * of question drop away after two clean answers in a row on that type and
 * come back after a miss. The exit check never shows steps.
 *
 * Main group charges are never handed over: they come from the element's
 * group on the periodic table, which sits beside every question.
 *
 * Tapping is kept short: the student picks ionic / covalent / acid, then sees
 * only the rows that kind of name uses. There is no typing.
 */

var Game = (function () {
  'use strict';

  /* Bump when the plan or item codes change, so an old save starts fresh. */
  var SCHEMA = 2;
  /* A build shows the answer after this many wrong tries. */
  var REVEAL_AFTER = 3;
  /* Credit for a question: right with no mistakes, right after a retry, answer
     shown. The score is the average over every question except the worked
     examples and the bonus round. */
  var CREDIT = { clean: 1, retry: 0.5, shown: 0 };
  /* Clean answers in a row before the guided steps drop away. */
  var FADE_AFTER = 2;

  var U = Chem.uni, R = Chem.ROMAN;
  var TYPE = { acid: 'Acid', ion: 'Ionic', cov: 'Covalent' };
  var RULE = { acid: 'Acid', ion: 'Ionic, no Roman numeral', tm: 'Ionic, with a Roman numeral', cov: 'Covalent, with prefixes' };
  var SKILL = { ion: 'Ionic compounds', tm: 'Transition metals (Roman numerals)', cov: 'Covalent compounds', acid: 'Acids' };
  var ADVICE = {
    ion: 'Review ionic compounds: positive ion, then negative ion, no prefixes. In a formula the charges must cancel.',
    tm: 'Review Roman numerals: total negative charge ÷ number of metal atoms = the numeral.',
    cov: 'Review covalent names: prefixes count the atoms, mono- drops on the first element, and never reduce.',
    acid: 'Review acids: no oxygen → hydro-…-ic, -ate → -ic, -ite → -ous.'
  };

  var el = {}, part, P, state, item = null, focusKey = null;

  /* ---------------------------------------------------------------- helpers */

  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function button(cls, text, data) {
    var b = make('button', cls, text);
    b.type = 'button';
    Object.keys(data || {}).forEach(function (k) { b.dataset[k] = String(data[k]); });
    return b;
  }

  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  /* Shared explanations write ions as Cl⁻ or S²⁻. Unless the message is
     working through the balance, show just the symbol, so a one-element ion's
     charge is still the student's to read from the table. */
  function bare(text) {
    return text.indexOf('×') >= 0 ? text : text.replace(/(^|\s)(N|O|S|F|Cl|Br|I)[²³]?⁻/g, '$1$2');
  }

  function say(text, kind) {
    el.feedback.className = 'feedback ' + (kind || '');
    el.feedback.textContent = bare(text || '');
    /* on a short screen the message can land below the fold */
    if (text) requestAnimationFrame(function () { el.feedback.scrollIntoView({ block: 'nearest' }); });
  }

  /* --------------------------------------------------------------- the run */

  function newRun() {
    var seed = (Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0;
    return {
      seed: seed, index: 0, plan: Plan.newPlan(part, seed), finished: false,
      streak: Object.assign({}, P.start), score: {}, exit: [0, 0], pts: [0, 0], best: 0
    };
  }

  /* A finished item saves the next index, so it is not repeated on return. */
  function persist() {
    if (state.preview) return;
    SCORM.saveState({
      v: SCHEMA, s: state.seed, i: state.index + (item && item.done ? 1 : 0), p: state.plan,
      f: state.finished ? 1 : 0, k: state.streak, c: state.score, x: state.exit, g: state.pts, b: state.best
    });
  }

  function restore(d) {
    if (!d || d.v !== SCHEMA || !d.p || !d.p.length || !d.p.every(Plan.valid)) return null;
    return { seed: d.s, index: d.i || 0, plan: d.p, finished: !!d.f, streak: d.k || {}, score: d.c || {}, exit: d.x || [0, 0], pts: d.g || [0, 0], best: d.b || 0 };
  }

  function credit(cat, right) {
    var s = state.score[cat] = state.score[cat] || [0, 0];
    s[1]++;
    if (right) s[0]++;
  }

  /* ------------------------------------------------------------------ steps */

  function choice(q, right, wrongs, why, rand, extra) {
    var opts = [{ label: right, ok: true }].concat(wrongs.map(function (w) {
      return typeof w === 'string' ? { label: w, why: why } : w;
    }));
    return Object.assign({ type: 'choice', q: q, options: rand ? Plan.shuffle(opts, rand) : opts, why: why }, extra);
  }

  /* `hint` is what the first wrong answer gets: where to look, not the
     charge itself. `mark` highlights that element on the table. */
  function numbers(q, right, sign, values, why, hint, mark) {
    var list = values.concat([right]).filter(function (v, i, a) { return v > 0 && a.indexOf(v) === i; })
      .sort(function (a, b) { return a - b; });
    return { type: 'choice', q: q, why: why, hint: hint, mark: mark, options: list.map(function (v) {
      return { label: v + sign, ok: v === right, why: why };
    }) };
  }

  function ruleStep(c) {
    var r = Chem.rule(c), why = Chem.ruleWhy(c);
    return { type: 'choice', q: 'Which naming rules apply?', why: why, options: P.rules.map(function (k) {
      return { label: RULE[k], ok: k === r, why: why };
    }) };
  }

  /* Without the steps the student still makes the first decision. Whether a
     metal needs a numeral is left for the builder. */
  function typeStep(c) {
    var why = c.kind === 'acid' ? 'It starts with H, so it is an acid.'
      : c.kind === 'cov' ? c.e1 + ' and ' + c.e2 + ' are both on the nonmetal side of the staircase, so it is covalent.'
      : (c.c.poly ? 'NH₄⁺ is a positive ion' : c.c.t + ' is a metal') + ', so it is ionic.';
    return { type: 'choice', q: 'What kind of compound is it?', why: why, options: P.types.map(function (k) {
      return { label: TYPE[k], ok: k === c.kind, why: why };
    }) };
  }

  function acidRuleStep(c) {
    var why = Chem.acidWhy(c);
    return { type: 'choice', q: 'Cover the H and look at the negative ion. Which acid rule applies?', why: why,
      options: ['bin', 'ic', 'ous'].map(function (k) {
        return { label: { bin: 'No oxygen: hydro-…-ic', ic: '-ate ion: -ic', ous: '-ite ion: -ous' }[k], ok: k === c.type, why: why };
      }) };
  }

  /* ---------------------------------------------- charges from the table */

  function mainMetal(c) { return !c.tm && !c.poly && [1, 2, 13].indexOf(c.group) >= 0; }

  function electrons(n) { return n + (n > 1 ? ' electrons' : ' electron'); }

  function metalWhy(c) {
    return c.t + ' is in Group ' + c.group + ', so it loses ' + electrons(c.charges[0]) + ': ' + c.charges[0] + '+.';
  }

  function nonmetalWhy(a) {
    return a.t + ' is in Group ' + a.group + ', ' + a.charge + (a.charge > 1 ? ' steps' : ' step') +
           ' from Group 18, so it gains ' + electrons(a.charge) + ': ' + a.charge + '−.';
  }

  function nonmetalHint(a) {
    return 'Find ' + a.t + ' on the table. It is in Group ' + a.group + '. How many steps is that from Group 18?';
  }

  function metalSteps(c) {
    var a = c.a, tot = c.n * a.charge, one = c.n === 1, sum = one ? '' : ' ' + c.n + ' × ' + a.charge + '− = ' + tot + '−.';
    return [
      numbers('What is the total negative charge from the ' + (one ? '' : c.n + ' ') + U(a.t) + (one ? ' ion' : ' ions') + '?',
        tot, '−', [a.charge, c.n, tot + 1, tot + 2].slice(0, 3),
        (a.poly ? 'Each ' + U(a.t) + ' is ' + a.charge + '−.' : nonmetalWhy(a)) + sum,
        a.poly ? 'Look up ' + a.name + ' in the Reference list, then multiply by how many there are.'
               : nonmetalHint(a) + (one ? '' : ' Then multiply by ' + c.n + '.'),
        a.poly ? null : a.t),
      numbers('That ' + tot + '− is balanced by ' + (c.m > 1 ? c.m + ' ' + c.c.t + ' ions. What is the charge on each?'
          : 'one ' + c.c.t + ' ion. What is its charge?'),
        c.q, '+', [1, 2, 3, 4], tot + '− ÷ ' + c.m + ' = ' + c.q + '+, so the Roman numeral is (' + R[c.q] + ').')
    ];
  }

  function chargeSteps(c) {
    var a = c.a, m = c.c;
    return [
      numbers('What is the charge on the ' + m.name + ' ion?', c.q, '+', [1, 2, 3, 4],
        m.tm ? 'The Roman numeral (' + R[c.q] + ') is the charge: ' + c.q + '+.' : mainMetal(m) ? metalWhy(m) : m.why,
        m.tm ? 'The name tells you: the Roman numeral is the charge.'
          : mainMetal(m) ? 'Find ' + m.t + ' on the table. It is in Group ' + m.group + '. How many electrons does it lose?'
          : 'This one can’t be read from its group. It is in the Reference list.',
        mainMetal(m) ? m.t : null),
      numbers('What is the charge on the ' + a.name + ' ion?', a.charge, '−', [1, 2, 3],
        a.poly ? Chem.cap(a.name) + ' is ' + Chem.anIon(a) + '.' : nonmetalWhy(a),
        a.poly ? 'Polyatomic ions can’t be read from the table. Look up ' + a.name + ' in the Reference list.' : nonmetalHint(a),
        a.poly ? null : a.t)
    ];
  }

  /* A polyatomic ion is shown with its charge; a one-element ion is not,
     because that charge is the student's to work out. */
  function ionLabel(a) { return a.name + (a.poly ? ', ' + Chem.anIon(a) : ' (from ' + a.el + ')'); }

  function acidFormulaSteps(c, rand) {
    var a = c.a;
    var why = (c.type === 'bin' ? 'Hydro-…-ic means no oxygen' : c.type === 'ic' ? '-ic without hydro- comes from -ate' : '-ous comes from -ite') +
              ', so the ion is ' + a.name + '.';
    var wrongs = a.near.concat(['ClO3', 'NO3', 'S']).filter(function (t, i, l) {
      return t !== a.t && P.anions.indexOf(t) >= 0 && l.indexOf(t) === i;
    }).slice(0, 2).map(function (t) { return ionLabel(Chem.AN[t]); });
    return [
      choice('Which negative ion is in ' + Chem.name(c) + '?', ionLabel(a), wrongs, why, rand),
      numbers('How many H balance one ' + a.name + ' ion?', a.charge, '', [1, 2, 3],
        (a.poly ? Chem.cap(a.name) + ' is ' + Chem.anIon(a) + '.' : nonmetalWhy(a)) + ' Each H is 1+, so it takes ' + a.charge + '.',
        a.poly ? 'Each H is 1+. Match it to the charge on ' + Chem.anIon(a) + '.' : 'Each H is 1+. ' + nonmetalHint(a),
        a.poly ? null : a.t)
    ];
  }

  /* The first miss on a charge points at the table or the numeral instead of
     stating the charges. A second miss gets the full explanation. */
  function firstHint(c, msg) {
    var a = c.a, where = a && (a.poly ? 'the Reference list has ' + a.name : a.t + ' is in Group ' + a.group);
    if (c.kind === 'ion' && /charges don’t balance/.test(msg)) {
      var m = c.c;
      return (/no prefixes/.test(msg) ? 'An ionic name has no prefixes, but that doesn’t mean one of each. ' : 'The charges don’t cancel yet. ') +
        'Work out both charges: ' + (m.tm ? 'the Roman numeral is the charge on ' + m.t
          : mainMetal(m) ? m.t + ' is in Group ' + m.group : 'the Reference list has ' + m.name) + ', and ' + where + '.';
    }
    if (c.kind === 'ion' && /in total, balanced by/.test(msg)) {
      return 'Check the numeral: it is the charge on each ' + c.c.t + '. Start from the negative side (' + where +
             '), find the total, then share it among the ' + c.c.t + '.';
    }
    if (c.kind === 'acid' && /number of H must match/.test(msg)) {
      return 'Each H is 1+, so the H must cancel the negative ion’s charge. Remember, ' + where + '.';
    }
    return msg;
  }

  function nameBuild(c, rand) {
    return { type: 'name', q: 'Build the name.', rows: Plan.nameRows(part, c, rand), sel: {}, tries: 0 };
  }

  function formulaBuild(c, rand) {
    return { type: 'formula', q: 'Build the formula.', rows: Plan.formulaRows(part, c, rand),
             sel: { cat: null, an: null, cn: 1, ann: 1, cp: false, ap: false }, tries: 0 };
  }

  /* ------------------------------------------------------------------ items */

  function buildItem() {
    var raw = state.plan[state.index], bits = raw.split('|'), sec = bits[0], code = bits[1];
    var rand = Plan.rng((hash(raw) ^ state.seed) >>> 0);
    var it = { sec: sec, code: code, steps: [], at: 0, clean: true, shown: false, done: false, solo: false, kicker: Plan.SECTIONS[sec] };

    if (sec === 'L') {
      var L = CONTENT.LESSONS[code];
      it.lesson = true;
      it.prompt = L.show;
      it.title = L.title;
      it.lead = L.lead;
      it.mark = L.mark;
      it.steps = L.steps.map(function (s) { return choice(s.q, s.a[0], s.a.slice(1), s.why, rand, { explain: true }); });
      return it;
    }

    if (sec === 'E') {
      var m = Plan.mistake(code);
      it.cat = m.cat;
      it.solo = true;
      it.mistake = m;
      it.steps = [choice('Which decision went wrong?', m.a[0], m.a.slice(1), m.why, rand, { once: true })];
      return it;
    }

    var c = it.cpd = Chem.fromCode(code.slice(2)), dir = code[0];
    it.cat = Chem.rule(c);
    if (dir === 'r') {
      it.prompt = U(Chem.formula(c));
      it.mark = c.kind === 'cov' ? [c.e1, c.e2] : Object.keys(Chem.atoms(Chem.formula(c)));
      it.steps = [ruleStep(c)];
      return it;
    }

    it.key = dir + '.' + it.cat;
    var guided = sec !== 'X' && sec !== 'B' && (state.streak[it.key] || 0) < FADE_AFTER;
    it.faded = !guided && sec !== 'X' && sec !== 'B';
    var acidsOnly = sec === 'A';

    if (dir === 'n') {
      it.prompt = U(c.alt && rand() < 0.5 ? c.alt : Chem.formula(c));
      if (!acidsOnly) it.steps.push(guided ? ruleStep(c) : typeStep(c));
      if (guided && c.kind === 'acid') it.steps.push(acidRuleStep(c));
      if (guided && it.cat === 'tm') it.steps = it.steps.concat(metalSteps(c));
      it.steps.push(nameBuild(c, rand));
    } else {
      it.prompt = Chem.name(c);
      it.word = true;
      if (guided && !acidsOnly) it.steps.push(typeStep(c));
      if (guided && c.kind === 'ion') it.steps = it.steps.concat(chargeSteps(c));
      if (guided && c.kind === 'acid') it.steps = it.steps.concat(acidFormulaSteps(c, rand));
      it.steps.push(formulaBuild(c, rand));
    }
    return it;
  }

  /* --------------------------------------------------------------- painting */

  function render() {
    var n = state.plan.length, i = state.index;
    el.section.textContent = item.kicker;
    el.counter.textContent = (i + 1) + ' of ' + n;
    el.bar.style.width = Math.round((i + (item.done ? 1 : 0)) / n * 100) + '%';
    el.stage.classList.toggle('solo', item.solo);
    el.side.hidden = item.solo;
    var step = item.steps[item.at];
    if (!item.solo) PTable.highlight(el.side, step && step.mark ? [step.mark] : item.mark || []);
    paintCard();
    el.next.hidden = !item.done;
    el.next.textContent = item.lesson ? 'Got it →' : 'Next →';
    el.nextTop.hidden = el.next.hidden;
    el.nextTop.textContent = el.next.textContent;
  }

  function paintCard() {
    var card = el.card;
    card.innerHTML = '';
    card.appendChild(make('p', 'card-kicker' + (item.sec === 'X' ? ' checkpoint' : ''),
      item.lesson ? item.title : item.mistake ? 'Someone else’s answer'
      : item.code[0] === 'r' ? 'Which rules?' : item.word ? 'Write the formula' : 'Name this compound'));

    if (item.mistake) {
      var m = item.mistake, w = make('div', 'work');
      w.appendChild(make('p', 'who', m.from ? 'A student wrote the formula for ' + m.from + ' as' : 'A student named ' + m.f));
      w.appendChild(make('p', 'what', m.said));
      card.appendChild(w);
    } else {
      card.appendChild(make('p', 'prompt ' + (item.word || /[a-z]{4}/.test(item.prompt) ? 'name' : 'formula'), item.prompt));
    }
    if (item.lead) card.appendChild(make('p', 'lead', item.lead));

    var list = make('div', 'steps');
    item.steps.forEach(function (s, i) {
      if (i < item.at) list.appendChild(paintDone(s));
      else if (i === item.at) list.appendChild(s.type === 'choice' ? paintChoice(s) : s.type === 'name' ? paintName(s) : paintFormula(s));
    });
    card.appendChild(list);

    if (item.done && item.cpd) {
      card.appendChild(make('p', 'card-answer', U(Chem.formula(item.cpd)) + '  =  ' + Chem.name(item.cpd)));
    } else if (item.done && item.mistake) {
      card.appendChild(make('p', 'card-answer', 'Correct answer: ' + item.mistake.fix));
    }
    refocus();
  }

  function paintDone(s) {
    var d = make('div', 'step done' + (s.explain ? ' explained' : '') + (s.missed ? ' missed' : ''));
    d.appendChild(make('span', 'step-q', s.q));
    d.appendChild(make('span', 'step-a', (s.missed ? 'Answer: ' : '✓ ') + s.answer));
    if (s.explain) d.appendChild(make('p', 'step-why', s.why));
    return d;
  }

  function paintChoice(s) {
    var box = make('div', 'step current');
    box.appendChild(make('p', 'step-q', s.q));
    var opts = make('div', 'opts' + (item.mistake ? ' opts-col' : ''));
    s.options.forEach(function (o, i) {
      var b = button('opt' + (o.tried ? ' wrong' : '') + (s.pick === i ? ' selected' : ''), o.label, { act: 'opt', i: i, fk: 'opt' + i });
      b.disabled = !!o.tried;
      if (!item.lesson) b.setAttribute('aria-pressed', String(s.pick === i));
      opts.appendChild(b);
    });
    box.appendChild(opts);
    /* A click only selects; Submit answer grades it. The worked examples are
       not graded, so they still answer on the click. */
    if (!item.lesson) {
      var sub = button('primary submit-answer', 'Submit answer', { act: 'checksubmit', fk: 'checksubmit' });
      sub.disabled = s.pick == null;
      box.appendChild(sub);
    }
    return box;
  }

  function chips(label, key, values, s, fmt) {
    var row = make('div', 'brow');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', label);
    row.appendChild(make('span', 'brow-label', label));
    var box = make('div', 'chips');
    values.forEach(function (v, i) {
      var b = button('chip', fmt ? fmt(v) : v, { act: 'chip', row: key, val: v, fk: key + i });
      b.setAttribute('aria-pressed', String(v === s.sel[key]));
      box.appendChild(b);
    });
    row.appendChild(box);
    return row;
  }

  function dash(v) { return v === 'none' ? 'none' : v + '-'; }

  function composeName(s, partial) {
    var x = s.sel, k = item.cpd.kind;
    var need = k === 'acid' ? ['pre', 'root', 'end'] : k === 'cov' ? ['p1', 'first', 'p2', 'second'] : ['first', 'num', 'second'];
    if (!partial && need.some(function (r) { return !x[r]; })) return '';
    var gap = '___';
    if (k === 'acid') return (x.pre === 'hydro' ? 'hydro' : '') + (x.root || gap) + (x.end || '__') + ' acid';
    if (k === 'cov') {
      return (x.p1 && x.p1 !== 'none' ? x.p1 : '') + (x.first || gap) + ' ' + (x.second ? Chem.elide(x.p2 || '', x.second) : (x.p2 || '') + gap);
    }
    return (x.first || gap) + (x.num && x.num !== 'none' ? '(' + x.num + ')' : '') + ' ' + (x.second || gap);
  }

  function finishBuild(box, label, value, ready, act) {
    var prev = make('p', 'preview');
    prev.appendChild(make('span', 'preview-label', label + ' '));
    prev.appendChild(make('span', 'preview-value' + (act === 'formula' ? ' formula' : ''), value));
    box.appendChild(prev);
    var go = button('primary', 'Check', { act: act, fk: 'go' });
    go.disabled = !ready;
    box.appendChild(go);
    return box;
  }

  function paintName(s) {
    var box = make('div', 'step current'), b = make('div', 'builder'), r = s.rows, k = item.cpd.kind;
    box.appendChild(make('p', 'step-q', s.q));
    if (k === 'acid') {
      b.appendChild(chips('Start', 'pre', r.pre, s, dash));
      b.appendChild(chips('Root', 'root', r.root, s, dash));
      b.appendChild(chips('Ending', 'end', r.end, s, function (v) { return '-' + v + ' acid'; }));
    } else if (k === 'cov') {
      b.appendChild(chips('First prefix', 'p1', r.p1, s, dash));
      b.appendChild(chips('First element', 'first', r.first, s));
      b.appendChild(chips('Second prefix', 'p2', r.p2, s, dash));
      b.appendChild(chips('Second element', 'second', r.second, s));
    } else {
      b.appendChild(chips('Positive ion', 'first', r.first, s));
      b.appendChild(chips('Roman numeral', 'num', r.num, s, function (v) { return v === 'none' ? 'none' : '(' + v + ')'; }));
      b.appendChild(chips('Negative ion', 'second', r.second, s));
    }
    box.appendChild(b);
    return finishBuild(box, 'Your name:', composeName(s, true), !!composeName(s), 'name');
  }

  function isPoly(t) { return !!((Chem.CAT[t] && Chem.CAT[t].poly) || (Chem.AN[t] && Chem.AN[t].poly)); }

  function counter(t, cKey, pKey, s) {
    var line = make('div', 'count-line'), label = t ? U(t) : '?';
    line.appendChild(make('span', 'count-ion', label));
    var st = make('span', 'stepper');
    [-1, 1].forEach(function (d) {
      var b = button('step-btn', d < 0 ? '−' : '+', { act: 'count', row: cKey, d: d, fk: cKey + d });
      b.setAttribute('aria-label', (d < 0 ? 'Fewer ' : 'More ') + label);
      b.disabled = d < 0 ? s.sel[cKey] <= 1 : s.sel[cKey] >= 10;
      st.appendChild(b);
      if (d < 0) st.appendChild(make('span', 'step-val', String(s.sel[cKey])));
    });
    line.appendChild(st);
    /* a single atom never takes parentheses, so the switch is only there for
       a polyatomic ion */
    if (t && isPoly(t)) {
      var lab = make('label', 'paren'), box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = !!s.sel[pKey];
      box.dataset.act = 'paren';
      box.dataset.row = pKey;
      box.dataset.fk = pKey;
      lab.appendChild(box);
      lab.appendChild(document.createTextNode(' ( ) around it'));
      line.appendChild(lab);
    }
    return line;
  }

  function composeFormula(s) {
    var x = s.sel;
    if (!x.cat || !x.an) return '';
    return Chem.block(x.cat, x.cn, x.cp && isPoly(x.cat)) + Chem.block(x.an, x.ann, x.ap && isPoly(x.an));
  }

  function paintFormula(s) {
    var box = make('div', 'step current'), b = make('div', 'builder');
    box.appendChild(make('p', 'step-q', s.q));
    b.appendChild(chips('First part', 'cat', s.rows.cat, s, U));
    b.appendChild(chips('Second part', 'an', s.rows.an, s, U));
    var row = make('div', 'brow'), lines = make('div', 'counts');
    row.appendChild(make('span', 'brow-label', 'How many of each'));
    lines.appendChild(counter(s.sel.cat, 'cn', 'cp', s));
    lines.appendChild(counter(s.sel.an, 'ann', 'ap', s));
    row.appendChild(lines);
    b.appendChild(row);
    box.appendChild(b);
    var f = composeFormula(s);
    return finishBuild(box, 'Your formula:', f ? U(f) : '___', !!f, 'formula');
  }

  /* Keep keyboard focus on the same control after a repaint, or move it to
     the first control of a new step. */
  function refocus() {
    if (item.done || !el.screen.hidden || !el.modal.hidden) return;
    var t = focusKey ? el.card.querySelector('[data-fk="' + focusKey + '"]') : null;
    if (!t || t.disabled) t = el.card.querySelector('.current button:not([disabled])');
    if (t) t.focus({ preventScroll: true });
  }

  /* -------------------------------------------------------------- answering */

  function advance() {
    item.at++;
    focusKey = null;
    if (item.at >= item.steps.length) finishItem();
    render();
    if (item.done) el.next.focus();
  }

  function onChoice(s, i) {
    var o = s.options[i];
    if (!o || o.tried) return;
    if (o.ok) {
      s.answer = o.label;
      if (s.explain) say('');   /* the explanation stays in the card instead */
      else say('Correct. ' + s.why, 'good');
      advance();
      return;
    }
    item.clean = false;
    if (s.once) {
      s.answer = s.options.filter(function (x) { return x.ok; })[0].label;
      s.missed = item.shown = true;
      say('Not quite. ' + s.why, 'bad');
      advance();
      return;
    }
    o.tried = true;
    s.pick = null;
    /* only the right option left: the student did not find it */
    if (s.options.filter(function (x) { return !x.tried; }).length < 2) item.shown = true;
    say(s.explain ? 'Not that one. Look again at the hint in the question.'
      : 'Not quite. ' + (s.hint && !s.hinted ? s.hint : o.why), 'bad');
    s.hinted = true;
    paintCard();
  }

  function grade(s, res, answer) {
    if (res.ok) {
      s.answer = answer;
      say('Correct: ' + answer + '.', 'good');
      advance();
      return;
    }
    s.tries++;
    item.clean = false;
    if (s.tries >= REVEAL_AFTER) {
      s.answer = answer;
      s.missed = item.shown = true;
      say(res.msg + ' The answer is ' + answer + '.', 'bad');
      advance();
      return;
    }
    say(s.tries === 1 ? firstHint(item.cpd, res.msg) : res.msg, 'bad');
    paintCard();
  }

  function onName(s) {
    var c = item.cpd, x = s.sel;
    var sel = c.kind === 'acid' ? { mode: 'acid', pre: x.pre, root: x.root, end: x.end }
      : { mode: 'compound', p1: x.p1 || 'none', p2: x.p2 || 'none', num: x.num || 'none' };
    grade(s, Chem.checkName(c, composeName(s), sel), Chem.name(c));
  }

  function finishItem() {
    item.done = true;
    if (item.cat && item.sec !== 'B') {
      credit(item.cat, item.clean);
      state.pts[0] += item.clean ? CREDIT.clean : item.shown ? CREDIT.shown : CREDIT.retry;
      state.pts[1]++;
    }
    if (item.sec === 'X') { state.exit[1]++; if (item.clean) state.exit[0]++; }
    if (item.key) state.streak[item.key] = item.clean ? (state.streak[item.key] || 0) + 1 : 0;
    persist();
  }

  /* ------------------------------------------------------------ progression */

  function startItem() {
    var faded = false;
    item = buildItem();
    focusKey = null;
    if (item.faded && !state.toldFade) { faded = true; state.toldFade = true; }
    say(faded ? 'You have this type down, so the guided steps are gone. They come back if you miss one.' : '');
    render();
    window.scrollTo(0, 0);
  }

  function next() {
    state.index++;
    item = null;
    if (state.index >= state.plan.length) {
      state.finished = true;
      report();
      showFinish();
      return;
    }
    persist();
    startItem();
  }

  function percent() { return state.pts[1] ? Math.round(state.pts[0] / state.pts[1] * 100) : 0; }

  function report() {
    state.best = Math.max(state.best, percent(), state.preview ? 0 : SCORM.bestScore());
    persist();
    if (!state.preview) SCORM.markComplete(state.best);
  }

  function weakest() {
    return P.rules.slice().sort(function (a, b) {
      function rate(k) { var s = state.score[k]; return s ? s[0] / s[1] : 1; }
      return rate(a) - rate(b);
    })[0];
  }

  function startBonus() {
    state.plan = Plan.bonus(part, (Date.now() ^ state.seed) >>> 0, state.plan, weakest());
    state.index = 0;
    persist();
    hideScreen();
    startItem();
  }

  function restart() {
    var preview = state.preview, best = state.best;
    state = newRun();
    state.preview = preview;
    /* the gradebook keeps the best finished score, so a new run can only help */
    state.best = best;
    persist();
    hideScreen();
    startItem();
  }

  /* ---------------------------------------------------------------- screens */

  function openScreen() {
    el.screen.innerHTML = '';
    el.screen.hidden = false;
    var box = make('div', 'screen-box');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    el.screen.appendChild(box);
    return box;
  }

  function hideScreen() { el.screen.hidden = true; el.screen.innerHTML = ''; }

  function showIntro() {
    var box = openScreen(), resumed = state.index > 0;
    box.appendChild(make('p', 'card-kicker', P.sub));
    box.appendChild(make('h2', null, P.title));
    box.appendChild(make('p', null, P.goal));
    var ul = make('ul', 'screen-list');
    ['It takes about 20 minutes. You don’t need to have seen this before: short worked examples teach each rule.',
     'You build every answer from tiles. Nothing is typed.',
     'You get a score. Right the first time is full credit, right after another try is half, so take your time. Worked examples aren’t scored.',
     'Main group charges come from the periodic table, which stays on screen. The Reference button has everything else: polyatomic ions, names and prefixes.',
     'Your progress saves, so you can stop and come back.']
      .forEach(function (t) { ul.appendChild(make('li', null, t)); });
    box.appendChild(ul);
    var go = button('primary', resumed ? 'Continue' : 'Start');
    go.addEventListener('click', function () { hideScreen(); refocus(); });
    box.appendChild(go);
    go.focus();
  }

  function showFinish() {
    var box = openScreen(), x = state.exit;
    box.appendChild(make('p', 'card-kicker', P.sub));
    box.appendChild(make('h2', null, 'Finished: ' + P.title));
    box.appendChild(make('p', 'big-score', 'Score: ' + percent() + '%'));
    if (state.best > percent()) box.appendChild(make('p', null, 'Your best so far is ' + state.best + '%, and that is the one that counts.'));
    box.appendChild(make('p', null, 'Exit check: ' + x[0] + ' of ' + x[1] + ' right the first time. Right the first time across the whole assignment:'));
    var t = make('table', 'score'), low = [];
    P.rules.forEach(function (k) {
      var s = state.score[k];
      if (!s) return;
      var weak = s[0] / s[1] < 0.7;
      if (weak) low.push(k);
      var tr = make('tr', weak ? 'low' : null);
      tr.appendChild(make('td', null, SKILL[k]));
      tr.appendChild(make('td', null, s[0] + ' of ' + s[1]));
      t.appendChild(tr);
    });
    box.appendChild(t);
    if (!low.length) box.appendChild(make('p', null, 'Solid across the board. The bonus round has harder ones.'));
    low.forEach(function (k) { box.appendChild(make('p', null, ADVICE[k])); });
    box.appendChild(make('p', 'screen-note', state.preview ? 'Teacher preview: nothing was saved or reported.'
      : SCORM.isConnected() ? 'Your score has been sent to the gradebook. You can close this window. The bonus round doesn’t change your score.'
      : 'Running outside an LMS: nothing was reported.'));
    var row = make('div', 'btn-row');
    var b = button('primary', 'Bonus round: 5 harder ones');
    b.addEventListener('click', startBonus);
    var a = button('secondary', 'Start over with new compounds');
    a.addEventListener('click', restart);
    row.appendChild(b);
    row.appendChild(a);
    box.appendChild(row);
    b.focus();
  }

  /* ------------------------------------------------------- table, reference */

  function table(title, rows) {
    var col = make('div', 'ref-col'), t = make('table');
    col.appendChild(make('h3', null, title));
    rows.forEach(function (r) {
      var tr = make('tr');
      r.forEach(function (c) { tr.appendChild(make('td', null, c)); });
      t.appendChild(tr);
    });
    col.appendChild(t);
    return col;
  }

  function paintReference() {
    var box = make('div', 'ref-tabs');
    var ions = P.anions.map(function (t) { return Chem.AN[t]; });
    var row = function (a) { return [Chem.anIon(a), a.name]; };
    var cats = P.cats.map(function (t) { return Chem.CAT[t]; });
    box.appendChild(table('Polyatomic ions', [['NH₄⁺', 'ammonium']].concat(ions.filter(function (a) { return a.poly; }).map(row))));
    box.appendChild(table('One-element negative ions', ions.filter(function (a) { return !a.poly; })
      .map(function (a) { return [a.t, a.name]; })));
    box.appendChild(table('Main group metals', cats.filter(mainMetal).map(function (c) { return [c.t, c.name]; })));
    box.appendChild(table('Memorize these two charges', cats.filter(function (c) { return !c.tm && !c.poly && !mainMetal(c); })
      .map(function (c) { return [Chem.catIon(c, c.charges[0]), c.name]; })));
    box.appendChild(table('Metals that need a Roman numeral', cats.filter(function (c) { return c.tm; })
      .map(function (c) { return [c.t, c.name]; })));
    var els = P.cov.concat(P.hardCov).map(function (f) { return Chem.fromCode('v.' + f).e1; })
      .concat(['O', 'F']).filter(function (x, i, a) { return a.indexOf(x) === i; });
    box.appendChild(table('Nonmetals', els.map(function (e) { return [e, Chem.EL[e]]; })));
    box.appendChild(table('Prefixes', Chem.PREFIXES.slice(1).map(function (p, i) { return [String(i + 1), p + '-']; })));
    el.refBody.appendChild(make('p', 'lead', 'Main group charges aren’t listed here. Work them out from the element’s group on the periodic table.'));
    el.refBody.appendChild(box);
  }

  function openModal(which) {
    el.ptPane.hidden = which !== 'pt';
    el.refPane.hidden = which !== 'ref';
    el.modalTitle.textContent = which === 'pt' ? 'Periodic Table of the Elements' : 'Reference';
    el.modal.hidden = false;
    el.modalClose.focus();
    el.modal.dataset.from = which;
  }

  function closeModal() {
    el.modal.hidden = true;
    (el.modal.dataset.from === 'pt' ? el.ptButton : el.refButton).focus();
  }

  /* ------------------------------------------------------------------- boot */

  function onClick(ev) {
    var t = ev.target.closest('[data-act]');
    if (!t || t.disabled || !item || item.done) return;
    var act = t.dataset.act, s = item.steps[item.at];
    if (act === 'paren') return;
    focusKey = t.dataset.fk;
    if (act === 'opt') {
      if (item.lesson) onChoice(s, +t.dataset.i);
      else { s.pick = +t.dataset.i; say(''); paintCard(); }
    }
    else if (act === 'checksubmit') { if (s.pick != null) onChoice(s, s.pick); }
    else if (act === 'chip') { s.sel[t.dataset.row] = t.dataset.val; say(''); paintCard(); }
    else if (act === 'count') {
      s.sel[t.dataset.row] = Math.max(1, Math.min(10, s.sel[t.dataset.row] + (+t.dataset.d)));
      paintCard();
    }
    else if (act === 'name') onName(s);
    else if (act === 'formula') grade(s, Chem.checkFormula(item.cpd, composeFormula(s)), U(Chem.formula(item.cpd)));
  }

  function start() {
    ['title', 'sub', 'lms', 'bar', 'section', 'counter', 'ptButton', 'refButton', 'stage', 'card', 'side', 'feedback',
     'next', 'nextTop', 'modal', 'modalTitle', 'modalClose', 'ptPane', 'ptBody', 'refPane', 'refBody', 'ptLink', 'screen']
      .forEach(function (id) { el[id] = document.getElementById(id); });

    var params = new URLSearchParams(location.search);
    var preview = params.has('preview');
    part = preview && /^[12]$/.test(params.get('part') || '') ? +params.get('part') : PART_ID;
    P = CONTENT.PARTS[part];
    document.title = P.title;
    el.title.textContent = P.title;
    el.sub.textContent = P.sub;
    PTable.render(el.side);
    PTable.render(el.ptBody);
    el.ptLink.href = PTable.OFFICIAL;
    paintReference();

    var connected = SCORM.init();
    state = preview ? newRun() : restore(SCORM.loadState()) || newRun();
    state.preview = preview;
    /* ?preview&at=12 opens a teacher preview on that question */
    if (preview) state.index = Math.min(Math.max((+params.get('at') || 1) - 1, 0), state.plan.length - 1);
    el.lms.textContent = preview ? 'Teacher preview: nothing saved'
      : connected ? 'Connected to the LMS' : 'Standalone: no LMS detected';
    el.lms.className = 'lms ' + (connected && !preview ? 'on' : 'off');

    el.card.addEventListener('click', onClick);
    el.card.addEventListener('change', function (ev) {
      if (ev.target.dataset.act !== 'paren') return;
      focusKey = ev.target.dataset.fk;
      item.steps[item.at].sel[ev.target.dataset.row] = ev.target.checked;
      paintCard();
    });
    el.next.addEventListener('click', next);
    el.nextTop.addEventListener('click', next);
    el.ptButton.addEventListener('click', function () { openModal('pt'); });
    el.refButton.addEventListener('click', function () { openModal('ref'); });
    el.modalClose.addEventListener('click', closeModal);
    el.modal.addEventListener('click', function (ev) { if (ev.target === el.modal) closeModal(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !el.modal.hidden) closeModal(); });

    persist();
    if (state.index >= state.plan.length) {
      /* reopened after the last question was answered */
      state.finished = true;
      item = null;
      report();
      showFinish();
      return;
    }
    item = buildItem();
    render();
    showIntro();
  }

  return { start: start };
})();

document.addEventListener('DOMContentLoaded', Game.start);
