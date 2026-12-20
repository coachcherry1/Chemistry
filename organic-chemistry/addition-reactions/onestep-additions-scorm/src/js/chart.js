/* chart.js: the one picture of the unit, the teacher's way to separate the
 * addition reactions: through a carbocation, through a bridge, or in one
 * step. Every module shows the chart (a drawer, and inside steps), with the
 * reactions learned so far filled in and the rest marked for later modules.
 * cards() is the reagent table that grows module by module (Klein's
 * "Useful reagents", drawn).
 */

var Chart = (function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';

  function h(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] == null) return;
      if (k === 'class') n.className = attrs[k]; else if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function svgEl(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  /* The three columns. mod: the module that teaches each reaction. */
  var COLS = [
    { id: 'cation', head: 'Through a carbocation', mod: 2,
      picture: 'a flat C⁺ with an empty p orbital',
      where: 'Markovnikov: the nucleophile goes to the more substituted carbon (the more stable C⁺)',
      faces: 'either face: both enantiomers when one chirality centre forms',
      rearr: 'yes, a hydride or methyl shift if it makes a more stable C⁺',
      rx: [{ key: 'HX', text: 'HCl, HBr, HI', mod: 2 }, { key: 'H3O', text: 'H₃O⁺ (H₂O, H₂SO₄)', mod: 2 }] },
    { id: 'bridge', head: 'Through a bridge', mod: 3,
      picture: 'a three-membered ring with a + charge',
      where: 'the bridge opens at the more substituted carbon (it carries more of the + charge)',
      faces: 'opened from the back side: anti addition',
      rearr: 'never: there is no free carbocation',
      rx: [{ text: 'Br₂ or Cl₂', mod: 3 }, { text: 'Br₂, H₂O', mod: 3 }, { text: 'Hg(OAc)₂, H₂O; then NaBH₄', mod: 3 }, { text: 'RCO₃H; then H₃O⁺', mod: 3 }] },
    { id: 'onestep', head: 'In one step', mod: 4,
      picture: 'both new bonds form at once',
      where: 'set by the reagent (hydroboration: B to the less substituted carbon)',
      faces: 'both groups from the same side: syn addition',
      rearr: 'never',
      rx: [{ text: 'BH₃·THF; then H₂O₂, NaOH', mod: 4 }, { text: 'H₂ with Pt, Pd or Ni', mod: 4 }, { text: 'OsO₄ or cold KMnO₄', mod: 4 }, { text: 'O₃; then DMS (cuts the C=C)', mod: 4 }] }
  ];

  /* A small picture for each column, drawn from the same rules as the
     molecules: the carbocation's flat carbon and lobes, the bridge's ring,
     two groups arriving together. */
  function picture(id) {
    var s = svgEl('svg', { viewBox: '0 0 150 92', class: 'chart-pic', role: 'img' });
    if (id === 'cation') {
      s.setAttribute('aria-label', 'A flat carbocation with its empty p orbital above and below');
      svgEl('ellipse', { cx: 75, cy: 24, rx: 10, ry: 19, class: 'lobe' }, s);
      svgEl('ellipse', { cx: 75, cy: 68, rx: 10, ry: 19, class: 'lobe dim' }, s);
      [[30, 58], [120, 58], [75, 82]].forEach(function (p) { svgEl('line', { x1: 75, y1: 46, x2: p[0], y2: p[1], class: 'pic-bond' }, s); });
      svgEl('circle', { cx: 75, cy: 46, r: 6, class: 'pic-c' }, s);
      svgEl('text', { x: 92, y: 42, class: 'pic-plus' }, s, '+');
    } else if (id === 'bridge') {
      s.setAttribute('aria-label', 'A bridge: two carbons and a positive atom in a three-membered ring');
      svgEl('line', { x1: 40, y1: 66, x2: 110, y2: 66, class: 'pic-bond' }, s);
      svgEl('line', { x1: 40, y1: 66, x2: 75, y2: 22, class: 'pic-bond' }, s);
      svgEl('line', { x1: 110, y1: 66, x2: 75, y2: 22, class: 'pic-bond' }, s);
      svgEl('circle', { cx: 75, cy: 20, r: 11, class: 'pic-x' }, s);
      svgEl('text', { x: 75, y: 25, class: 'pic-xt', 'text-anchor': 'middle' }, s, 'X');
      svgEl('text', { x: 94, y: 16, class: 'pic-plus' }, s, '+');
      svgEl('path', { d: 'M75 88 Q 60 84 58 74', class: 'pic-arrow' }, s);
      svgEl('text', { x: 75, y: 90, class: 'pic-small', 'text-anchor': 'middle' }, s, 'opened from below');
    } else {
      s.setAttribute('aria-label', 'Two groups arriving together on the same face of the double bond');
      svgEl('line', { x1: 40, y1: 64, x2: 110, y2: 64, class: 'pic-bond' }, s);
      svgEl('line', { x1: 40, y1: 70, x2: 110, y2: 70, class: 'pic-bond' }, s);
      svgEl('circle', { cx: 46, cy: 22, r: 9, class: 'pic-x' }, s);
      svgEl('circle', { cx: 104, cy: 22, r: 9, class: 'pic-x' }, s);
      svgEl('line', { x1: 46, y1: 32, x2: 46, y2: 54, class: 'pic-arrow' }, s);
      svgEl('line', { x1: 104, y1: 32, x2: 104, y2: 54, class: 'pic-arrow' }, s);
      svgEl('text', { x: 75, y: 88, class: 'pic-small', 'text-anchor': 'middle' }, s, 'both from the top');
    }
    return s;
  }

  /* The chart, filled up to module `mod`. */
  function table(mod) {
    var t = h('table', { class: 'chart-table' });
    var head = h('tr', null, [h('th', { text: '' })].concat(COLS.map(function (c) {
      return h('th', { class: c.mod > mod ? 'later' : '', text: c.head });
    })));
    t.appendChild(head);
    function row(label, fn, always) {
      t.appendChild(h('tr', null, [h('th', { scope: 'row', text: label })].concat(COLS.map(function (c) {
        if (c.mod > mod && !always) return h('td', { class: 'later', text: 'Module ' + c.mod });
        return h('td', { class: c.mod > mod ? 'later-pic' : '' }, [fn(c)]);
      }))));
    }
    /* the pictures are always there: the intermediate is the first thing to know about a path */
    row('The picture', function (c) { return h('div', null, [picture(c.id), h('p', { class: 'chart-cap', text: c.picture })]); }, true);
    row('Where the groups go', function (c) { return h('span', { text: c.where }); });
    row('Which faces', function (c) { return h('span', { text: c.faces }); });
    row('Rearrangement?', function (c) { return h('span', { text: c.rearr }); });
    row('Reagents', function (c) {
      return h('ul', { class: 'chart-rx' }, c.rx.filter(function (r) { return r.mod <= mod; }).map(function (r) { return h('li', { text: r.text }); }));
    });
    var wrap = h('div', { class: 'chart-wrap' }, [t]);
    if (mod >= 2) wrap.appendChild(h('p', { class: 'muted', text: 'The exception: HBr with peroxides (ROOR) adds anti-Markovnikov with no carbocation (the reason comes later in the course).' }));
    return wrap;
  }

  /* The reagents learned so far, one row each (Klein's "Useful reagents"). */
  var CARDS = [
    { mod: 2, reagents: 'HCl, HBr or HI', name: 'Hydrohalogenation', adds: 'H and X', path: 'carbocation', regio: 'Markovnikov', faces: 'either face', rearr: 'can rearrange' },
    { mod: 2, reagents: 'HBr, ROOR', name: 'Hydrobromination with peroxides', adds: 'H and Br', path: 'no carbocation', regio: 'anti-Markovnikov', faces: 'either face', rearr: 'no' },
    { mod: 2, reagents: 'H₃O⁺ (H₂O, H₂SO₄)', name: 'Acid-catalyzed hydration', adds: 'H and OH', path: 'carbocation', regio: 'Markovnikov', faces: 'either face', rearr: 'can rearrange' },
    { mod: 3, reagents: 'Br₂ or Cl₂', name: 'Halogenation', adds: 'X and X', path: 'bridge (halonium ion)', regio: 'none to choose', faces: 'anti', rearr: 'no' },
    { mod: 3, reagents: 'Br₂ or Cl₂, H₂O', name: 'Halohydrin formation', adds: 'X and OH', path: 'bridge (halonium ion)', regio: 'OH to the more substituted carbon', faces: 'anti', rearr: 'no' },
    { mod: 3, reagents: '1) Hg(OAc)₂, H₂O  2) NaBH₄', name: 'Oxymercuration-demercuration', adds: 'H and OH', path: 'bridge (mercurinium ion)', regio: 'Markovnikov', faces: 'either face', rearr: 'no' },
    { mod: 3, reagents: '1) RCO₃H  2) H₃O⁺', name: 'Anti dihydroxylation', adds: 'OH and OH', path: 'bridge (protonated epoxide)', regio: 'none to choose', faces: 'anti', rearr: 'no' },
    { mod: 4, reagents: '1) BH₃·THF  2) H₂O₂, NaOH', name: 'Hydroboration-oxidation', adds: 'H and OH', path: 'one step', regio: 'anti-Markovnikov (OH to the less substituted carbon)', faces: 'syn', rearr: 'no' },
    { mod: 4, reagents: 'H₂ with Pt, Pd or Ni', name: 'Catalytic hydrogenation', adds: 'H and H', path: 'one step', regio: 'none to choose', faces: 'syn', rearr: 'no' },
    { mod: 4, reagents: '1) OsO₄  2) NaHSO₃, H₂O (or cold KMnO₄, NaOH)', name: 'Syn dihydroxylation', adds: 'OH and OH', path: 'one step', regio: 'none to choose', faces: 'syn', rearr: 'no' },
    { mod: 4, reagents: '1) O₃  2) DMS', name: 'Ozonolysis', adds: 'cuts the C=C: a C=O on each carbon', path: 'one step', regio: 'none to choose', faces: 'none: the C=C is cut', rearr: 'no' }
  ];

  function cards(mod) {
    var list = CARDS.filter(function (c) { return c.mod <= mod; });
    if (!list.length) return h('p', { class: 'muted', text: 'Each reaction you learn is added here.' });
    var t = h('table', { class: 'ref-table cards-table' });
    t.appendChild(h('tr', null, ['Reagents', 'Reaction', 'Adds', 'Path', 'Where', 'Faces', 'Rearranges?'].map(function (x) { return h('th', { text: x }); })));
    list.forEach(function (c) {
      t.appendChild(h('tr', null, [c.reagents, c.name, c.adds, c.path, c.regio, c.faces, c.rearr].map(function (x) { return h('td', { text: x }); })));
    });
    return t;
  }

  /* "3° carbocation" and so on, for the C⁺ at c. */
  function degreeWord(m, c) {
    var n = m.carbonsOn(c).length;
    return ['methyl carbocation', '1° carbocation', '2° carbocation', '3° carbocation'][Math.min(3, n)];
  }

  return { COLS: COLS, table: table, cards: cards, picture: picture, degreeWord: degreeWord, CARDS: CARDS };
})();
