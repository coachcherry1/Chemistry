/* ask.js: one question on screen: the question and its answer box, the orbital
 * diagram and the periodic table, side by side.
 *
 *   Ask.create(host, q, st, opts) -> { destroy }
 *     q      from Gen (kind: write, choice, table, part, number)
 *     st     saved: m misses, f first answer right (0/1), r put right, t what was typed, x choices struck
 *     opts   graded, blocks (lesson colours on the periodic table), prefill, count (show electrons placed),
 *            onFirst(right, answer), onSave(), onDone(), next: { label, onClick }
 *
 * The first Check or Submit answer counts. A wrong answer gets its own message
 * and is put right before going on; after three misses Show me gives the
 * answer to copy.
 */
var Ask = (function () {
  'use strict';
  var h = UI.h;
  var KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 's', 'p', 'd', '[He]', '[Ne]', '[Ar]', '[Kr]', '⌫'];

  function pretty(p) {
    var t = p.core ? '[' + El.get(p.core).sym + '] ' : '';
    return t + p.list.map(function (x) { return x[0] + EC.sup(x[1]); }).join(' ') + (p.rest ? (p.list.length ? ' ' : '') + p.rest : '');
  }
  function answerText(q) {
    if (q.kind === 'write') { var c = EC.counts(q.sp); return q.form === 'full' ? EC.text(c) : EC.noble(c); }
    if (q.kind === 'choice') return q.choices.filter(function (c) { return c.ok; })[0].t;
    if (q.kind === 'table') return El.get(q.want).name + ' (' + El.get(q.want).sym + ')';
    if (q.kind === 'number') return String(q.want);
    return q.want.t === 'shell' ? 'shell ' + q.want.n : q.want.t === 'sub' ? 'the ' + q.want.s + ' subshell' : 'one ' + q.want.s + ' orbital';
  }
  /* 'Co: 1s2 ... 4s2 3d7' written out in full. Once answered: for an ion, the subshell that empties is struck and the
     ion is under it; for a count, the highest shell is underlined */
  function configLine(g, answered) {
    var line = h('div', null, [h('span', { text: El.get(g.sp.Z).sym + ': ' })]);
    EC.inOrder(g.atom).forEach(function (s) { line.appendChild(h(answered && g.ion && !g.ion[s] ? 's' : 'span', { class: answered && g.shell === EC.shellOf(s) ? 'top' : '', text: s + EC.sup(g.atom[s]) })); line.appendChild(document.createTextNode(' ')); });
    return h('div', null, [line, answered && g.ion ? h('div', { text: EC.label(g.sp) + ': ' + EC.text(g.ion) }) : null]);
  }
  function leaving(g) {
    var gone = {};
    Object.keys(g.atom).forEach(function (s) { if (g.atom[s] > (g.ion[s] || 0)) gone[s] = g.atom[s] - (g.ion[s] || 0); });
    return { counts: g.ion, gone: gone, Z: g.sp.Z, hl: { t: 'sub', s: EC.outermost(g.atom) } };
  }
  function partRight(w, p) { return p.t === w.t && (w.t === 'shell' ? p.n === w.n : p.s === w.s); }
  function partText(p) { return p.t === 'shell' ? 'shell ' + p.n : p.t === 'sub' ? p.s + ' subshell' : 'one ' + p.s + ' orbital'; }

  function create(host, q, st, o) {
    o = o || {};
    var sel = null, prev = null, buttons = [];
    var fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' });
    var control = h('div', { class: 'control' });
    var act = h('button', { type: 'button', class: 'primary ' + (q.kind === 'write' || q.kind === 'number' ? 'check' : 'submit-answer'), text: q.kind === 'write' || q.kind === 'number' ? 'Check' : 'Submit answer' });
    var showMe = h('button', { type: 'button', class: 'ghostbtn show-me', text: 'Show me', hidden: true });
    var nextB = o.next ? h('button', { type: 'button', class: 'primary ask-next', text: o.next.label, hidden: true, onclick: o.next.onClick }) : null;
    var dia = h('div', { class: 'dia' }), cap = h('span', { class: 'hint' });
    var table = Ptable.create({ blocks: o.blocks, pick: q.kind === 'table' ? function (z) { if (st.r) return; sel = z; table.select(z); act.disabled = false; } : null });
    var given = q.given ? h('div', { class: 'echo big given' }) : null;
    var root = h('div', { class: 'ask', 'data-kind': q.kind, 'data-type': q.type }, [
      h('section', { class: 'panel work' }, [h('p', { class: 'prompt', text: q.prompt }), given, q.note ? h('p', { class: 'note', text: q.note }) : null, control,
        h('div', { class: 'btnrow' }, [act, showMe, nextB]), fb]),
      h('section', { class: 'panel pic' }, [h('div', { class: 'pic-head' }, [h('b', { text: 'Orbital diagram' }), cap]), dia]),
      h('div', { class: 'panel pic-t' }, [table.el])
    ]);
    root.__q = q;
    host.appendChild(root);

    function show(msg, kind) { fb.className = 'fb show ' + kind; fb.textContent = msg; }
    function paint(opts) {
      var old = document.activeElement && document.activeElement.getAttribute ? document.activeElement.getAttribute('data-part') : null;
      dia.innerHTML = '';
      dia.appendChild(Diagram.draw(opts));
      if (old) { var n = dia.querySelector('[data-part="' + old + '"]'); if (n) n.focus(); }
    }

    /* ---- the answer boxes */
    var input = null, echo = null;
    function live() {
      var p = EC.parse(input.value), c = {};
      Object.keys(p.counts).forEach(function (s) { if (EC.CAP[s[1]] && p.counts[s] > 0) c[s] = Math.min(p.counts[s], EC.cap(s)); });
      echo.textContent = pretty(p) || ' ';
      paint({ counts: c, Z: q.sp.Z, open: p.open, prev: prev || c });
      prev = c;
      if (o.blocks) table.light(c);
      cap.textContent = o.count ? EC.total(c) + ' of ' + EC.total(EC.counts(q.sp)) + ' electrons placed' : 'drawn from what you type';
    }
    if (q.kind === 'write') {
      input = h('input', { type: 'text', class: 'cfg', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Electron configuration', placeholder: 'type 1s22s2… or use the keys' });
      echo = h('div', { class: 'echo', 'aria-hidden': 'true' });
      input.value = st.t != null ? st.t : o.prefill || '';
      input.addEventListener('input', function () { st.t = input.value; live(); });
      var pad = h('div', { class: 'keys' }, KEYS.map(function (k) {
        return h('button', { type: 'button', class: 'key', 'aria-label': k === '⌫' ? 'Delete' : k, text: k, onclick: function () {
          if (input.readOnly) return;
          if (k === '⌫') input.value = input.value.replace(/(\[\w+\]|.)\s*$/, '');
          else input.value += k;
          st.t = input.value; live();
        } });
      }));
      control.appendChild(input); control.appendChild(echo); control.appendChild(pad);
    } else if (q.kind === 'number') {
      input = h('input', { type: 'text', inputmode: 'numeric', class: 'num', autocomplete: 'off', 'aria-label': 'Number of electrons' });
      if (st.t != null) input.value = st.t;
      input.addEventListener('input', function () { st.t = input.value; });
      control.appendChild(input);
    } else if (q.kind === 'choice') {
      var box = h('div', { class: 'choices', role: 'group', 'aria-label': 'Choices' });
      q.choices.forEach(function (c, i) {
        var b = h('button', { type: 'button', class: 'choice', 'aria-pressed': 'false', text: c.t, onclick: function () {
          sel = i;
          buttons.forEach(function (x, j) { x.classList.toggle('selected', j === i); x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
          act.disabled = false;
        } });
        if ((st.x || []).indexOf(i) >= 0) { b.disabled = true; b.classList.add('wrong'); }
        buttons.push(b); box.appendChild(b);
      });
      control.appendChild(box);
    } else if (q.kind === 'part') {
      control.appendChild(h('p', { class: 'muted', text: 'Click on the diagram; the labels and the boxes can both be clicked. Your selection is outlined, and you can change it before you submit.' }));
    } else {
      control.appendChild(h('p', { class: 'muted', text: 'Click the element on the periodic table. You can change it before you submit.' }));
    }
    if (input) input.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); if (st.r && nextB) nextB.click(); else act.click(); } });

    function figure() {
      if (q.kind === 'write') { live(); return; }
      /* a configuration to read: no diagram until the first answer, then the electrons leaving */
      if (given) {
        given.innerHTML = ''; given.appendChild(configLine(q.given, st.r));
        if (st.f == null) { dia.innerHTML = ''; dia.appendChild(h('p', { class: 'muted', text: 'Answer from the configuration first. The diagram is drawn after your first answer.' })); return; }
        paint(st.r ? (q.given.ion ? leaving(q.given) : q.fig) : { counts: q.given.atom, Z: q.given.sp.Z }); return;
      }
      cap.textContent = q.type === 'find' ? 'the ion’s electrons' : '';
      paint({ counts: q.fig.counts, Z: q.fig.Z, hl: q.fig.hl, sel: q.kind === 'part' ? sel : null,
              pick: q.kind === 'part' && !st.r ? function (p) { sel = p; act.disabled = false; figure(); } : null });
    }

    /* ---- judging */
    function first(ok, ans) { if (st.f == null) { st.f = ok ? 1 : 0; if (o.onFirst) o.onFirst(ok, ans); } }
    function right(ans, msg) {
      first(true, ans);
      st.r = 1;
      settle(msg);
      if (o.onSave) o.onSave();
      if (o.onDone) o.onDone();
      if (nextB) nextB.focus();
    }
    function wrong(ans, msg) {
      first(false, ans);
      st.m = (st.m || 0) + 1;
      if (given) figure();
      show(msg + (o.graded || q.kind === 'choice' ? '' : ' Try again.'), 'bad');
      if (st.m >= 3 && q.kind !== 'choice') showMe.hidden = false;
      if (o.onSave) o.onSave();
    }
    /* a finished question: locked, explained */
    function settle(msg) {
      act.hidden = true; showMe.hidden = true;
      if (input) input.readOnly = true;
      root.classList.add('done');
      buttons.forEach(function (b, i) { b.disabled = true; b.classList.remove('selected'); if (q.choices[i].ok) b.classList.add('right'); });
      if (q.kind === 'table') { table.select(0); table.mark(q.want, 'right'); }
      if (given) figure();
      if (q.kind === 'part') { sel = sel || { t: q.want.t, n: q.want.t === 'shell' ? q.want.n : undefined, s: q.want.t === 'shell' ? undefined : q.want.s, i: q.want.t === 'orb' ? 0 : undefined }; figure(); }
      show((msg || (st.f ? 'Right. ' : 'Now it is right. ')) + q.why, 'good');
      if (nextB) nextB.hidden = false;
    }
    act.addEventListener('click', function () {
      if (st.r) return;
      if (q.kind === 'write') {
        var j = EC.judge(q.sp, input.value, q.form);
        if (j.ok) right(pretty(EC.parse(input.value)));
        else if (j.note) show(j.msg + (o.graded ? ' (Not counted yet.)' : ''), 'tip');
        else wrong(pretty(EC.parse(input.value)), j.msg);
      } else if (q.kind === 'number') {
        var v = input.value.trim();
        if (!/^\d+$/.test(v)) { show('Type a whole number, then Check.' + (o.graded ? ' (Not counted yet.)' : ''), 'tip'); return; }
        if (+v === q.want) right(v); else wrong(v, q.slip(+v));
      } else if (sel == null) {
        return;
      } else if (q.kind === 'choice') {
        var c = q.choices[sel];
        if (c.ok) { right(c.t); return; }
        st.x = (st.x || []).concat([sel]);
        buttons[sel].disabled = true; buttons[sel].classList.remove('selected'); buttons[sel].classList.add('wrong');
        sel = null; act.disabled = true;
        wrong(c.t, c.why + ' Choose again.');
      } else if (q.kind === 'table') {
        if (sel === q.want) right(El.get(sel).sym); else { var z = sel; sel = null; act.disabled = true; table.select(0); wrong(El.get(z).sym, q.slip(z)); }
      } else {
        if (partRight(q.want, sel)) right(partText(sel)); else { var p = sel; sel = null; act.disabled = true; figure(); wrong(partText(p), q.slip(p)); }
      }
    });
    showMe.addEventListener('click', function () { show('The answer is ' + answerText(q) + '. ' + q.why + ' Now enter it yourself.', 'tip'); });

    if (q.kind !== 'write' && q.kind !== 'number') act.disabled = true;
    figure();
    if (st.r) settle(' '); 
    else {
      if ((st.m || 0) >= 3 && q.kind !== 'choice') showMe.hidden = false;
      if (input && o.focus !== false) input.focus({ preventScroll: true });
    }
    return { destroy: function () {} };
  }
  return { create: create, configLine: configLine, leaving: leaving, answerText: answerText, pretty: pretty };
})();
