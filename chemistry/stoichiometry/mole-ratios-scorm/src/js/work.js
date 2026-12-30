/* work.js: one problem on screen, worked with the cards of the mole conversion
 * packages: tap (or drag) a card into the chain, left side on top; flip it if
 * its unit does not cancel; cancelled units are struck through. The mole ratio
 * card has two blanks. One Check judges the ratio and the answer (ratio.js).
 *
 * work (saved): { c: [[card, flipped]], n: [A, B] typed on the ratio card, a: the answer typed,
 *   m: misses, r: ratio right at the first Check (1 or 0), x: its slip, y: answer, z: its slip,
 *   t: [ratio, answer] as first typed, S: the answer is on screen, D: solved }
 */
var Work = (function () {
  'use strict';
  var h = UI.h, T = '×';

  function btn(text, fn, cls, more) { var o = { type: 'button', class: cls, text: text, onclick: fn }; Object.keys(more || {}).forEach(function (k) { o[k] = more[k]; }); return h('button', o); }

  /* 4 Fe + 3 O₂ → 2 Fe₂O₃, the numbers in front standing out */
  function equation(P) {
    var kids = [], nl = P.rx.l.length;
    P.all.forEach(function (f, i) {
      if (i) kids.push(h('span', { class: 'eq-op', text: i === nl ? '→' : '+' }));
      kids.push(h('span', { class: 'eq-term' }, [P.coefs[i] > 1 ? h('b', { text: P.coefs[i] + ' ' }) : null, Chem.pretty(f)]));
    });
    return h('p', { class: 'equation' }, kids);
  }

  /* one side of a tile: a number (or its blank) and a unit */
  function side(P, t, where, struck, k, blank) {
    var s = where === 'top' ? Ratio.top(P, t) : Ratio.bottom(P, t);
    return h('div', { class: where === 'top' ? 'num' : 'den' }, [s[0] == null ? blank(s[1]) : h('span', { class: 'val', text: s[0] }), ' ',
      h('span', { class: 'tok' + (struck[k + ':' + where] ? ' cx' : ''), text: Ratio.unit(P, s[1]) })]);
  }
  function startCell(P, struck) { return h('div', { class: 'cell start' }, [h('div', { class: 'num' }, [h('span', { class: 'val', text: P.amt }), ' ', h('span', { class: 'tok' + (struck['0:top'] ? ' cx' : ''), text: Ratio.unit(P, P.start) })])]); }

  /* a chain to look at. n: the two numbers of the ratio card. o: { end: text after it, pick: fn(i), bad: [i] } */
  function view(P, tiles, n, o) {
    o = o || {};
    var a = Ratio.cancel(P, tiles), el = h('div', { class: 'chain still' }, [startCell(P, a.struck)]);
    tiles.forEach(function (t, i) {
      el.appendChild(h('div', { class: 'op', text: T }));
      var kids = [side(P, t, 'top', a.struck, i + 1, function (u) { return h('span', { class: 'val', text: String(n[+u.slice(-1)]) }); }), h('div', { class: 'bar' }), side(P, t, 'bottom', a.struck, i + 1, function (u) { return h('span', { class: 'val', text: String(n[+u.slice(-1)]) }); })];
      var bad = (o.bad || []).indexOf(i) >= 0;
      el.appendChild(o.pick ? h('button', { type: 'button', class: 'cell pick' + (bad ? ' struck' : ''), disabled: bad, 'data-i': i, 'aria-label': 'Conversion ' + (i + 1) + ': ' + kids[0].textContent + ' over ' + kids[2].textContent, onclick: function () { o.pick(i); } }, kids) : h('div', { class: 'cell' }, kids));
    });
    if (o.end) el.appendChild(h('div', { class: 'op end' }, ['= ', h('b', { text: o.end })]));
    return el;
  }

  /* o: { P, work, graded, prompt, lead (a line under it), map (false: no mole map), save(), count(part, ok, code, typed), done(foot, fresh) } */
  function create(host, o) {
    var P = o.P, w = o.work, dead = false, focus = null;
    w.c = w.c || []; w.n = w.n || ['', '']; w.a = w.a || ''; w.m = w.m || 0;
    var chainEl = h('div', { class: 'chain', role: 'group', 'aria-label': 'Your conversions' }), tray = h('div', { class: 'tray', role: 'group', 'aria-label': 'Conversion cards' });
    var ans = h('input', { type: 'text', class: 'ans', inputmode: 'decimal', autocomplete: 'off', spellcheck: 'false', maxlength: 12, 'aria-label': 'Answer, in ' + Ratio.words(P, P.target) });
    var left = h('span', { class: 'pill', 'aria-live': 'polite' }), go = btn('Check', check, 'primary check'), foot = h('div', { class: 'btnrow after' });
    var row = h('div', { class: 'ansrow' }, [h('span', { class: 'sign', text: '=' }), ans, h('b', { class: 'units', text: Ratio.unit(P, P.target) }), go, h('span', { class: 'left' }, [h('span', { class: 'muted', text: 'Unit left:' }), left])]);
    var fb = h('div', { class: 'fb', role: 'status', 'aria-live': 'polite' }), hint = o.graded ? null : h('p', { class: 'muted trayhint', text: 'Click a card to add it. Flip it if its unit does not cancel. One card is not needed.' });
    var map = o.map === false ? null : MoleMap.create(P), shown = h('div', { class: 'answer-view' });
    var main = h('div', { class: 'work-main' }, [equation(P), h('p', { class: 'prompt', text: o.prompt }), o.lead ? h('p', { class: 'lead-line', text: o.lead }) : null, shown, chainEl, h('div', { class: 'traybox' }, [hint, tray]), row, fb, foot]);
    var root = h('section', { class: 'panel work' + (map ? '' : ' nomap'), 'data-id': P.id }, [main, map ? h('div', { class: 'work-side' }, [map.el]) : null]);
    host.appendChild(root);
    ans.value = w.a;
    ans.addEventListener('input', function () { w.a = ans.value; ans.classList.remove('bad'); });
    ans.addEventListener('change', o.save);
    ans.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); check(); } });

    function say(kind, lines) { fb.className = 'fb show ' + kind; fb.innerHTML = ''; lines.filter(Boolean).forEach(function (l) { fb.appendChild(h('p', { text: l })); }); }
    function quiet() { fb.className = 'fb'; fb.innerHTML = ''; }

    /* --------------------------------------------------------- the chain */

    function blank(u) {
      var i = +u.slice(-1), box = h('input', { type: 'text', class: 'blank', inputmode: 'numeric', autocomplete: 'off', spellcheck: 'false', maxlength: 4, 'data-n': i, 'aria-label': 'Moles of ' + Chem.pretty(P.sp[i]) + ' in the mole ratio' });
      box.value = w.n[i]; box.readOnly = !!w.D;
      if (w.D) box.classList.add('ok'); else if (w.bad) box.classList.add('bad');
      box.addEventListener('input', function () { w.n[i] = box.value; delete w.bad; chainEl.querySelectorAll('input.blank').forEach(function (b) { b.classList.remove('bad'); if (b !== box && +b.getAttribute('data-n') === i) b.value = box.value; }); });
      box.addEventListener('change', o.save);
      box.addEventListener('keydown', function (ev) {
        if (ev.key !== 'Enter') return;
        ev.preventDefault();
        var nxt = Array.prototype.filter.call(chainEl.querySelectorAll('input.blank'), function (b) { return b !== box && !b.value; })[0];
        if (nxt) nxt.focus(); else if (!ans.value) ans.focus(); else check();
      });
      return box;
    }
    function draw() {
      var a = Ratio.cancel(P, w.c), ok = Ratio.reaches(P, w.c);
      chainEl.innerHTML = '';
      chainEl.appendChild(startCell(P, a.struck));
      w.c.forEach(function (t, i) {
        chainEl.appendChild(h('div', { class: 'op', text: T, 'aria-hidden': 'true' }));
        var kids = [side(P, t, 'top', a.struck, i + 1, blank), h('div', { class: 'bar' }), side(P, t, 'bottom', a.struck, i + 1, blank)];
        var label = 'Conversion ' + (i + 1) + ': ' + Ratio.unit(P, Ratio.top(P, t)[1]) + ' over ' + Ratio.unit(P, Ratio.bottom(P, t)[1]);
        var cell = h('div', { class: 'cell factor' + (t[0] === 'r' ? ' ratio' : ''), 'data-i': i, role: 'group', 'aria-label': label }, [w.D ? null : h('div', { class: 'tools' }, [
          btn('⇅ flip', function () { w.c[i] = [t[0], t[1] ? 0 : 1]; focus = ['.fl', i]; changed(); }, 'fl', { 'aria-label': 'Flip conversion ' + (i + 1) }),
          btn('×', function () { w.c.splice(i, 1); focus = ['chip', t[0]]; changed(); }, 'rm', { 'aria-label': 'Take off conversion ' + (i + 1) })])].concat(kids));
        chainEl.appendChild(cell);
      });
      if (!w.D && !ok && w.c.length < P.tray.length) { chainEl.appendChild(h('div', { class: 'op', text: T, 'aria-hidden': 'true' })); chainEl.appendChild(h('div', { class: 'slot', text: 'next card' })); }
      left.textContent = a.top.length === 1 && !a.bottom.length ? Ratio.unit(P, a.top[0]) : 'more than one left';
      left.className = 'pill' + (ok ? ' ok' : '');
      tray.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('used', w.c.some(function (t) { return t[0] === c.getAttribute('data-card'); })); });
      if (map) map.update(w.c);
      if (focus) {
        var f = focus, el = f[0] === 'blank' ? chainEl.querySelector('input.blank') : f[0] === 'chip' ? tray.querySelector('[data-card="' + f[1] + '"]') : chainEl.querySelectorAll(f[0])[f[1]];
        focus = null; if (el) el.focus({ preventScroll: true });
      }
    }
    function changed() { quiet(); delete w.bad; draw(); o.save(); }
    function add(id, at) {
      if (w.D || w.S) return;
      if (w.c.length >= 5) return;
      w.c.splice(at == null ? w.c.length : at, 0, [id, 0]);
      focus = id === 'r' && !(w.n[0] && w.n[1]) ? ['blank'] : ['chip', id];
      changed();
    }

    var order = UI.shuffle(P.tray, UI.rng(UI.hash(P.id + '|tray|' + P.amt)));
    order.forEach(function (id) {
      var c = P.cards[id];
      function half(s) { return h('span', { class: 'side' }, [s[0] == null ? h('span', { class: 'gap', text: '?' }) : s[0], ' ' + Ratio.unit(P, s[1])]); }
      tray.appendChild(h('button', { type: 'button', class: 'chip', 'data-card': id, 'aria-label': 'Add the card ' + c.map(function (s) { return (s[0] || 'blank') + ' ' + Ratio.unit(P, s[1]); }).join(' = '), onclick: function () { if (!dragged) add(id); } }, [half(c[0]), h('span', { class: 'eqs', text: '=' }), half(c[1])]));
    });

    /* --------------------------------------------------- check and show me */

    function first(j) {
      if (w.r != null) return;
      w.r = j.ratio.ok ? 1 : 0; w.y = j.ans.ok ? 1 : 0;
      if (!w.r) w.x = j.ratio.code; if (!w.y) w.z = j.ans.code;
      if (o.count) { o.count('ratio', !!w.r, w.x, w.n.join(' : ')); o.count('answer', !!w.y, w.z, w.a); }
    }
    function check() {
      if (w.D || w.S || dead) return;
      var j = Ratio.judge(P, w, w.r != null);
      if (j.back) {
        if (j.at === 'route' && w.c.length) w.m++;
        say('tip', [j.back + (o.graded && w.r == null ? ' (Not counted.)' : '')]);
        o.save(); offer();
        var el = j.at === 'ratio' ? Array.prototype.filter.call(chainEl.querySelectorAll('input.blank'), function (b) { return !b.value; })[0] || chainEl.querySelector('input.blank') : j.at === 'ans' ? ans : null;
        if (el) el.focus({ preventScroll: true });
        return;
      }
      first(j);
      if (j.done) { w.D = 1; w.note = j.ans.note || ''; o.save(); end(true); return; }
      w.m++;
      if (!j.ratio.ok) w.bad = 1;
      o.save(); draw();
      ans.classList.toggle('bad', !j.ans.ok && j.ratio.ok);
      say('bad', [[j.ratio.ok ? '' : j.ratio.msg, j.ans.msg || (j.ratio.ok ? '' : 'Then work out the answer again.')].join(' ').trim()]);
      offer();
      var f = j.ratio.ok ? ans : chainEl.querySelector('input.blank');
      if (f) { f.focus({ preventScroll: true }); if (f.select) f.select(); }
    }
    function offer() { foot.innerHTML = ''; if (w.m >= 3 && !w.D) foot.appendChild(btn(o.graded && w.r == null ? 'Show me (it will not count as right)' : 'Show me', show, 'ghostbtn show-me')); }
    function show() {
      if (w.r == null) first({ ratio: { ok: false, code: 'shown' }, ans: { ok: false, code: 'shown' } });
      w.S = 1; o.save(); showing();
      var b = shown.querySelector('.hide'); if (b) b.focus({ preventScroll: true });
    }
    /* the answer, with nothing to type into; hidden again before the student writes */
    function showing() {
      quiet(); foot.innerHTML = ''; root.classList.add('is-shown');
      shown.innerHTML = '';
      shown.appendChild(Tex.render(h('div', { class: 'eq' }), Ratio.tex(P), true));
      shown.appendChild(h('p', { class: 'muted', text: 'On a calculator: ' + Ratio.keys(P) + ' = ' + P.ans }));
      shown.appendChild(btn('Hide it, then do it yourself', function () { delete w.S; w.c = []; w.n = ['', '']; w.a = ''; ans.value = ''; w.m = 1; o.save(); shown.innerHTML = ''; root.classList.remove('is-shown'); draw(); var c = tray.querySelector('.chip'); if (c) c.focus({ preventScroll: true }); }, 'primary hide'));
      if (map) map.update(P.path);
    }
    function end(fresh) {
      root.classList.add('done'); draw();
      ans.readOnly = true; ans.classList.add('ok'); go.hidden = true;
      say('good', ['Right: ' + P.ans + ' ' + Ratio.unit(P, P.target) + '.' + (w.note ? ' ' + w.note : '')]);
      foot.innerHTML = '';
      o.done(foot, fresh);
    }

    /* ------------------------------------------ drag (mouse, touch, pen) */

    /* dragged: the click that ends a drag is not a click on the card */
    var drag = null, dragged = false;
    root.addEventListener('pointerdown', function (ev) {
      dragged = false;
      if (w.D || w.S || (ev.button !== undefined && ev.button !== 0)) return;
      var it = ev.target.closest('.chip') || (ev.target.closest('button, input') ? null : ev.target.closest('.factor'));
      if (!it) return;
      var r = it.getBoundingClientRect();
      drag = { el: it, chip: it.classList.contains('chip'), id: it.getAttribute('data-card'), i: +it.getAttribute('data-i'), x: ev.clientX, y: ev.clientY, ox: ev.clientX - r.left, oy: ev.clientY - r.top, w: r.width };
      document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
    });
    function inChain(ev) { var b = chainEl.getBoundingClientRect(); return ev.clientX >= b.left - 30 && ev.clientX <= b.right + 30 && ev.clientY >= b.top - 30 && ev.clientY <= b.bottom + 30; }
    function move(ev) {
      if (!drag) return;
      if (!drag.ghost) {
        if (Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y) < 7) return;
        var g = drag.ghost = drag.el.cloneNode(true); g.classList.add('ghost'); g.style.width = drag.w + 'px';
        var t = g.querySelector('.tools'); if (t) t.remove();
        document.body.appendChild(g);
      }
      ev.preventDefault();
      drag.ghost.style.left = ev.clientX - drag.ox + 'px'; drag.ghost.style.top = ev.clientY - drag.oy + 'px';
      chainEl.classList.toggle('drop', inChain(ev));
    }
    function up(ev) {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
      var d = drag; drag = null; chainEl.classList.remove('drop');
      if (!d || !d.ghost) return;
      d.ghost.remove(); dragged = true; setTimeout(function () { dragged = false; }, 300);
      var over = inChain(ev) && ev.type !== 'pointercancel', at = 0;
      chainEl.querySelectorAll('.factor').forEach(function (c) { var r = c.getBoundingClientRect(); if (ev.clientX > r.left + r.width / 2) at++; });
      if (d.chip) { if (over) add(d.id, at); return; }
      if (ev.type === 'pointercancel') return;
      var t = w.c.splice(d.i, 1)[0];
      /* dropped outside the chain, a card goes back to the tray */
      if (over) w.c.splice(Math.min(w.c.length, at > d.i ? at - 1 : at), 0, t);
      changed();
    }

    draw();
    if (w.D) end(false); else if (w.S) showing(); else offer();
    return { root: root };
  }

  return { create: create, view: view, equation: equation, btn: btn };
})();
