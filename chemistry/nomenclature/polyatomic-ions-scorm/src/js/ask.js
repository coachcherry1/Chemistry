/* ask.js: one question, a drill made of them, and the cards.
 *
 *   Ask.create(host, o)   one ion asked one way. o: { i, dir, work (saved), pic,
 *       plain, beside, quick, onCount(ok, code, typed), onSave(), next(ok), nextLabel }
 *       The first counted answer is reported once. A miss gets its slip and one
 *       more try; after that the card is shown with the box gone, so nobody
 *       copies an answer that is on the screen.
 *   Ask.drill(host, st, o)   a pile of questions until each is right on the first try
 *   Ask.card(i, o)           the card of one ion
 *   Ask.choice(host, q, st, done)   a lesson question answered on the click
 */
var Ask = (function () {
  'use strict';
  var h = UI.h, CHARGES = [1, -1, -2, -3];

  function formulaNode(x) {
    var parts = [];
    x.f.replace(/([A-Za-z]+)(\d*)/g, function (m, e, k) { parts.push(e); if (k) parts.push(h('sub', { text: k })); return ''; });
    parts.push(h('sup', { text: Ions.sup(x.q) === '⁺' ? '+' : Ions.sup(x.q) === '⁻' ? '−' : Ions.charge(x.q) }));
    return h('span', { class: 'formula' }, parts);
  }
  /* the name with its telling parts in bold: hypo chlor ite */
  function nameNode(x) {
    var m = /^(hypo|per(?!ox)|di)?(.*?)(ate|ite)?$/.exec(x.n);
    return h('span', { class: 'ion-name' }, [m[1] ? h('b', { text: m[1] }) : null, m[2], m[3] ? h('b', { text: m[3] }) : null]);
  }
  function card(i, o) {
    o = o || {};
    var x = Ions.LIST[i];
    return h('div', { class: 'card' + (o.cls ? ' ' + o.cls : ''), 'data-ion': x.n }, [
      h('div', { class: 'card-pic' }, [Draw.ion(i, { scale: o.scale || 1, ghost: o.ghost ? Ions.byName[x.from].f : null })]),
      formulaNode(x), nameNode(x), o.note === false ? null : h('p', { class: 'card-note' }, [x.note, x.mini && o.mini ? Draw.mini(x.mini) : null])
    ]);
  }

  function create(host, o) {
    var x = Ions.LIST[o.i], w = o.work, f = o.dir === 0, charge = null, input, tiles = [];
    var fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' });
    var box = h('section', { class: 'panel ask', 'data-ion': x.n, 'data-dir': o.dir });
    var main = h('div', { class: 'ask-main' }), side = h('div', { class: 'ask-side' }, [o.beside || null]);
    host.appendChild(box);
    box.appendChild(h('div', { class: 'ask-grid' + (o.beside ? ' has-side' : '') }, [main, side]));

    main.appendChild(h('p', { class: 'ask-what', text: o.what || (f ? 'Write the formula and choose the charge.' : 'Write the name.') }));
    main.appendChild(h('div', { class: 'ask-prompt' }, [o.prompt ? o.prompt : f ? h('span', { class: 'big-name', text: x.n }) : o.pic ? Draw.ion(o.i, { scale: 1.25 }) : formulaNode(x)]));
    var form = h('div', { class: 'ask-form' });
    main.appendChild(form);
    main.appendChild(fb);
    var foot = h('div', { class: 'btnrow ask-foot' });
    main.appendChild(foot);

    function tell(kind, text) { fb.className = 'fb show ' + kind; fb.textContent = ''; [].concat(text).forEach(function (t) { if (t) fb.appendChild(typeof t === 'string' ? document.createTextNode(t) : t); }); }
    function pick(q, focus) {
      charge = q;
      tiles.forEach(function (t) { var on = +t.getAttribute('data-q') === q; t.classList.toggle('on', on); t.setAttribute('aria-checked', on ? 'true' : 'false'); t.tabIndex = on || (q == null && t === tiles[0]) ? 0 : -1; if (on && focus) t.focus(); });
    }
    function build() {
      input = h('input', { type: 'text', class: 'ans ' + (f ? 'atoms' : 'word'), id: 'ans', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', maxlength: 24,
        'aria-label': f ? 'Atoms in ' + x.n : 'Name of the ion' });
      if (f) input.addEventListener('input', function (e) {
        if (e.isComposing) return;
        /* SO4 reads SO₄ as it is typed: same length, so the cursor stays where it was */
        var p = input.selectionStart, v = input.value.replace(/[0-9]/g, function (d) { return Ions.sub(d); });
        if (v !== input.value) { input.value = v; try { input.setSelectionRange(p, p); } catch (err) { /* not focused */ } }
      });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
      form.appendChild(input);
      if (f) {
        tiles = CHARGES.map(function (q) {
          return h('button', { type: 'button', class: 'tile charge', role: 'radio', 'aria-checked': 'false', 'data-q': q, 'aria-label': 'charge ' + Math.abs(q) + (q > 0 ? ' plus' : ' minus'), text: Ions.charge(q), onclick: function () { pick(q); } });
        });
        var group = h('div', { class: 'charges', role: 'radiogroup', 'aria-label': 'Charge' }, tiles);
        group.addEventListener('keydown', function (e) {
          var k = CHARGES.indexOf(charge), move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
          if (move) { e.preventDefault(); pick(CHARGES[(k < 0 ? (move > 0 ? 0 : 3) : k + move + 4) % 4], true); }
          else if (e.key === 'Enter') { e.preventDefault(); if (charge == null) pick(+document.activeElement.getAttribute('data-q'), true); else check(); }
          else if (e.key === '+') pick(1, true);
          else if (/^[123]$/.test(e.key)) pick(-e.key, true);
        });
        form.appendChild(group);
        pick(null);
      }
      foot.appendChild(h('button', { type: 'button', class: 'primary ask-check', text: 'Check', onclick: check }));
      foot.appendChild(h('button', { type: 'button', class: 'ghostbtn ask-dunno', text: 'I don’t know', onclick: function () { count(false, 'x', 'I do not know'); w.t = 2; save(); show(); } }));
    }
    function typed() { return f ? Judge.clean(input.value) + (charge == null ? '' : ' ' + Ions.charge(charge)) : input.value.trim(); }
    function judge(v, q) { return f ? Judge.formula(x, v, q, o.plain) : Judge.name(x, v, o.plain); }
    function count(ok, code, text) { if (w.t) return; if (o.onCount) o.onCount(ok, code, text); }
    function save() { if (o.onSave) o.onSave(); }

    function check() {
      if (w.ok || w.t === 2) return;
      var r = judge(input.value, charge);
      if (r.kind === 'back') { tell('tip', r.line + ' That did not count.'); if (r.code !== 'charge') input.focus(); else tiles[0].focus(); return; }
      if (r.kind === 'right') { count(true, '', typed()); w.ok = 1; save(); right(true); return; }
      count(false, r.code, typed());
      if (o.quick) { w.t = 2; save(); show(); return; }
      w.t = (w.t || 0) + 1; w.a = Judge.clean(input.value).slice(0, 24); w.c = charge;
      save();
      if (w.t >= 2) { show(r.line); return; }
      again(r);
    }
    function again(r) {
      tell('bad', [r.line, ' ', h('b', { text: 'Try once more.' })]);
      (f && r.code === 'q' && tiles.length ? tiles[Math.max(0, CHARGES.indexOf(charge))] : input).focus();
      if (!(f && r.code === 'q')) input.select();
    }
    function next(ok) {
      foot.innerHTML = '';
      var b = h('button', { type: 'button', class: 'primary ask-next', text: o.nextLabel || (ok ? 'Next' : 'Hide it and go on'), onclick: function () { o.next(ok); } });
      foot.appendChild(b); b.focus({ preventScroll: true });
    }
    function right(now) {
      if (o.quick && now) { o.next(true); return; }
      form.hidden = true;
      tell('good', ['Right.', h('span', { class: 'said' }, [!o.pic ? Draw.ion(o.i, { scale: 0.8, ghost: o.ghost ? Ions.byName[x.from].f : null }) : null, formulaNode(x), h('span', { class: 'ion-name', text: x.n })]), o.after ? h('span', { class: 'after', text: o.after }) : null]);
      next(true);
    }
    function show(line) {
      form.hidden = true;
      main.querySelector('.ask-what').textContent = 'Look at it, say it to yourself, then hide it.';
      main.querySelector('.ask-prompt').hidden = true;
      fb.className = 'fb'; fb.textContent = '';
      if (line) tell('bad', line);
      side.innerHTML = '';
      main.insertBefore(card(o.i, { note: !o.plain, cls: 'shown', scale: 1.1 }), fb);
      next(false);
    }

    build();
    if (w.ok) right(false);
    else if (w.t === 2) show();
    else if (w.t === 1) { input.value = f ? Ions.sub(w.a || '') : w.a || ''; if (f && w.c != null) pick(w.c); again(judge(w.a, w.c)); }
    else input.focus({ preventScroll: true });
    return { check: check, x: x, dir: o.dir };
  }

  /* st: { q: [cells to come], n: right so far, w: work on the first one,
     k: [cells known], m: [ions missed] } */
  function drill(host, st, o) {
    var rand = UI.rng(UI.hash((o.seed || 1) + '|' + o.id + '|' + (st.q ? st.q.length : 0) + '|' + (st.n || 0)));
    if (!st.q) { st.q = o.pile(rand); st.n = 0; st.w = {}; st.k = []; st.m = []; o.save(); }
    var bar = h('div', { class: 'progress', role: 'img' }, [h('i')]), label = h('span', { class: 'hint' });
    var head = h('div', { class: 'drill-head' }, [bar, label]), slot = h('div', { class: 'drill-slot' });
    host.appendChild(head); host.appendChild(slot);
    function total() { return st.n + st.q.filter(function (c) { return c < Sched.FILL; }).length; }
    function paint() {
      bar.firstChild.style.width = (100 * st.n / total()) + '%';
      label.textContent = st.n + ' of ' + total() + ' right';
      bar.setAttribute('aria-label', label.textContent);
    }
    function step() {
      paint();
      slot.innerHTML = '';
      if (!st.q.length) { st.k = []; st.w = {}; o.done(slot, st); return; }
      var c = st.q[0], i = Sched.ion(c), dir = Sched.dir(c);
      api.ask = create(slot, {
        i: i, dir: dir, work: st.w, pic: dir === 1 && !o.noPics && (i + (o.seed || 0)) % 2 === 0,
        onSave: o.save,
        onCount: function (ok, code) {
          st.w.f = ok ? 1 : 0;
          if (!ok && c < Sched.FILL) { if (st.m.indexOf(i) < 0) st.m.push(i); if (o.missed) o.missed(c, code); }
        },
        next: function () {
          var ok = st.w.f === 1;
          st.q.shift(); st.w = {};
          if (ok) { if (c < Sched.FILL) { st.n++; st.k.push(c); } }
          else Sched.miss(st.q, c, rand, { known: st.k, extra: o.extra, missed: st.m, both: o.both });
          o.save(); step();
        }
      });
    }
    var api = { st: st, ask: null };
    step();
    return api;
  }

  /* q: { stem, fig, c: [[text, why it is wrong], ...] (the first is right), why } */
  function choice(host, q, st, seed, done) {
    var order = UI.shuffle(q.c.map(function (c, k) { return k; }), UI.rng(UI.hash(seed + q.stem)));
    var fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }), box = h('div', { class: 'choices' + (q.c.length === 3 ? ' three' : '') });
    st.x = st.x || [];
    var btns = order.map(function (k) { return h('button', { type: 'button', class: 'choice', 'data-k': k, text: q.c[k][0], onclick: function () { press(k); } }); });
    btns.forEach(function (b) { box.appendChild(b); });
    host.appendChild(h('section', { class: 'panel' }, [h('div', { class: q.fig ? 'pickgrid' : '' }, [q.fig ? h('div', { class: 'pick-fig' }) : null, h('div', null, [h('p', { class: 'prompt', text: q.stem }), box, fb])])]));
    var figHost = host.querySelector('.pick-fig');
    function paint() {
      btns.forEach(function (b) { var k = +b.getAttribute('data-k'); if (st.x.indexOf(k) >= 0) { b.classList.add(k ? 'struck' : 'right'); b.disabled = true; } if (st.x.indexOf(0) >= 0) b.disabled = true; });
      if (figHost) { figHost.innerHTML = ''; figHost.appendChild(q.fig(st.x.indexOf(0) >= 0)); }
    }
    function press(k) {
      st.x.push(k); paint();
      fb.className = 'fb show ' + (k ? 'bad' : 'good'); fb.textContent = k ? q.c[k][1] + ' Pick again.' : q.why;
      if (!k) done(true); else done(false);
    }
    paint();
    if (st.x.indexOf(0) >= 0) { fb.className = 'fb show good'; fb.textContent = q.why; }
  }

  return { create: create, drill: drill, card: card, choice: choice, formulaNode: formulaNode, nameNode: nameNode, CHARGES: CHARGES };
})();
