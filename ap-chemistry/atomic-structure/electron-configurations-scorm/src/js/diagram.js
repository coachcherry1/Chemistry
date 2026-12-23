/* diagram.js: the orbital diagram. A row is a shell, a group of boxes is a
 * subshell, one box is an orbital, an arrow is an electron. Shells are stacked
 * outward from the nucleus at the bottom. Drawn only from the counts.
 *
 *   Diagram.draw({ counts, Z, open, prev, gone, hl, sel, pick, label }) -> svg
 *     open  a subshell typed without its electrons yet
 *     prev  the counts drawn before: electrons that were not there pop in
 *     gone  counts that have just left (drawn as leaving)
 *     hl    a part to outline: { t: 'shell', n } | { t: 'sub', s } | { t: 'orb', s, i }
 *     sel   the part the student selected (same shape)
 *     rows  the number of shells drawn (5 unless given); bare: no nucleus line
 *     lit   { '2p:0': 1 }: orbitals coloured because their cloud is showing
 *     pick  makes every part a button; pick(part) is called
 */
var Diagram = (function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var N = { s: 1, p: 3, d: 5 }, X = { s: 70, p: 134, d: 246 };
  var B = 24, RH = 40, W = 398;

  function g(tag, at, kids) {
    var n = document.createElementNS(NS, tag);
    Object.keys(at || {}).forEach(function (k) { if (at[k] != null) { if (k === 'text') n.textContent = at[k]; else n.setAttribute(k, at[k]); } });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function has(n, l) { return l === 's' || (l === 'p' && n >= 2 && n <= 5) || (l === 'd' && (n === 3 || n === 4)); }
  /* electrons in orbital i when k electrons spread out before they pair */
  function inBox(l, k, i) { return (k > i ? 1 : 0) + (k > N[l] + i ? 1 : 0); }
  function eq(a, b) { return !!a && !!b && a.t === b.t && a.n === b.n && a.s === b.s && a.i === b.i; }

  function arrow(x, y, up, cls) {
    var y1 = up ? y + 18 : y + 6, y2 = up ? y + 6 : y + 18, h = up ? 5 : -5;
    return g('path', { class: 'arr' + (cls ? ' ' + cls : ''), d: 'M' + x + ' ' + y1 + 'V' + y2 + 'M' + (x - 3.2) + ' ' + (y2 + h) + 'L' + x + ' ' + y2 + 'L' + (x + 3.2) + ' ' + (y2 + h) });
  }

  function draw(o) {
    var c = o.counts || {}, prev = o.prev, gone = o.gone || {};
    var rows = Math.max(o.rows || 5, Object.keys(c).concat(o.open || []).reduce(function (m, s) { return Math.max(m, +s[0]); }, 0));
    var H = rows * RH + (o.bare ? 2 : 34);
    var svg = g('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'diagram' + (o.pick ? ' pickable' : ''), role: o.pick ? 'group' : 'img',
      'aria-label': o.label || (Object.keys(c).length ? 'Orbital diagram: ' + EC.text(c) : 'Orbital diagram, empty') });

    function part(p, cls, aria, kids) {
      var a = { class: cls + (eq(o.hl, p) ? ' hl' : '') + (eq(o.sel, p) ? ' sel' : '') };
      if (o.pick) { a.role = 'button'; a.tabindex = '0'; a['aria-label'] = aria; a['aria-pressed'] = eq(o.sel, p) ? 'true' : 'false'; a['data-part'] = p.t + ':' + (p.n || p.s) + (p.i != null ? ':' + p.i : ''); }
      var n = g('g', a, kids);
      if (o.pick) {
        var go = function (ev) { ev.stopPropagation(); ev.preventDefault(); o.pick(p); };
        n.addEventListener('click', go);
        n.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') go(ev); });
      }
      return n;
    }

    for (var n = 1; n <= rows; n++) {
      var y = (rows - n) * RH + 2, kids = [];
      kids.push(g('rect', { class: 'shellbox', x: 2, y: y, width: W - 4, height: RH - 4, rx: 7 }));
      kids.push(g('text', { class: 'shell-t', x: 9, y: y + 23, text: 'Shell ' + n }));
      ['s', 'p', 'd'].forEach(function (l) {
        if (!has(n, l)) return;
        var s = n + l, k = c[s] || 0, x = X[l], left = gone[s] || 0, sk = [];
        var on = k || left || o.open === s;
        sk.push(g('rect', { class: 'subbox', x: x - 3, y: y + 3, width: 26 + N[l] * B + 3, height: B + 6, rx: 5 }));
        sk.push(g('text', { class: 'sub-t', x: x + 11, y: y + 23, 'text-anchor': 'middle', text: s }));
        for (var i = 0; i < N[l]; i++) {
          var bx = x + 23 + i * B, e = inBox(l, k, i), was = prev ? inBox(l, prev[s] || 0, i) : e, all = inBox(l, k + left, i), bk = [];
          bk.push(g('rect', { class: 'orb', x: bx, y: y + 6, width: B, height: B }));
          if (all >= 1) bk.push(arrow(bx + (8), y + 6, true, e < 1 ? 'leaving' : was < 1 ? 'fresh' : ''));
          if (all >= 2) bk.push(arrow(bx + (16), y + 6, false, e < 2 ? 'leaving' : was < 2 ? 'fresh' : ''));
          sk.push(part({ t: 'orb', s: s, i: i }, 'orbital' + (o.lit && o.lit[s + ':' + i] ? ' lit l' + i : ''), 'one box in ' + s, bk));
        }
        kids.push(part({ t: 'sub', s: s }, 'sub ' + l + (on ? ' on' : ''), 'the group of boxes ' + s, sk));
      });
      svg.appendChild(part({ t: 'shell', n: n }, 'shell', 'the whole row, shell ' + n, kids));
    }
    /* outlines are drawn last so nothing covers them */
    [['hl', o.hl], ['sel', o.sel]].forEach(function (z) {
      var p = z[1]; if (!p) return;
      var m = p.t === 'shell' ? p.n : +p.s[0], yy = (rows - m) * RH + 2, l = p.s && p.s[1], r;
      if (p.t === 'shell') r = [2, yy, W - 4, RH - 4];
      else if (p.t === 'sub') r = [X[l] - 3, yy + 3, 26 + N[l] * B + 3, B + 6];
      else r = [X[l] + 23 + p.i * B, yy + 6, B, B];
      svg.appendChild(g('rect', { class: 'outline ' + z[0], x: r[0], y: r[1], width: r[2], height: r[3], rx: p.t === 'orb' ? 2 : 6 }));
    });
    if (o.bare) return svg;
    var ny = rows * RH + 18;
    svg.appendChild(g('circle', { class: 'nucleus', cx: 26, cy: ny, r: 14 }));
    if (o.Z) svg.appendChild(g('text', { class: 'nuc-t', x: 26, y: ny + 4, 'text-anchor': 'middle', text: o.Z + '+' }));
    svg.appendChild(g('text', { class: 'cap-t', x: 46, y: ny + 5, text: 'nucleus' + (o.Z ? ' of ' + El.get(o.Z).sym : '') }));
    svg.appendChild(g('text', { class: 'cap-t', x: W - 6, y: ny + 5, 'text-anchor': 'end', text: 'higher shell = farther out' }));
    return svg;
  }
  return { draw: draw, inBox: inBox, N: N };
})();
