/* walk.js: runs in the browser on a printed handout and describes it for the Word
 * version (build_docx.py): paragraphs with their runs, tables, two-column rows,
 * writing spaces, pictures (each SVG is tagged data-img and screenshot by
 * build.js) and math (the MathML that build.js typeset from LaTeX, written
 * as Word equations: nuclear symbols, fractions, powers). The Word file is
 * made from the same page as the PDF, so the two never disagree.
 */
module.exports = function walk() {
  const IN = (px) => px / 96;
  const imgs = [];
  const hex = (c) => {
    const m = String(c).match(/[\d.]+/g); if (!m) return null;
    const [r, g, b] = m.slice(0, 3).map(Number);
    if (r + g + b < 80) return null;
    return [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
  };
  function fmtOf(el, base) {
    const cs = getComputedStyle(el), tag = el.tagName.toLowerCase();
    return {
      b: parseInt(cs.fontWeight, 10) >= 600, i: cs.fontStyle === 'italic', color: hex(cs.color),
      size: tag === 'sup' || tag === 'sub' ? base.size : +(parseFloat(cs.fontSize) * 0.75).toFixed(1),
      u: cs.textDecorationLine.indexOf('underline') >= 0, sup: base.sup || tag === 'sup', sub: base.sub || tag === 'sub',
      sans: /Liberation Sans|Arial/.test(cs.fontFamily.split(',')[0])
    };
  }
  function img(svg) {
    const k = imgs.length, r = svg.getBoundingClientRect();
    svg.setAttribute('data-img', k);
    imgs.push({ k, w: IN(r.width), h: IN(r.height) });
    return { img: k, w: IN(r.width), h: IN(r.height) };
  }
  const isBlock = (n) => n.nodeType === 1 && n.tagName.toLowerCase() !== 'br' && !/^inline/.test(getComputedStyle(n).display);
  function inlineNode(n, base) {
    if (n.nodeType === 3) { const t = n.textContent.replace(/\s+/g, ' '); return t ? [Object.assign({ text: t }, base)] : []; }
    if (n.nodeType !== 1) return [];
    const c = n.classList, tag = n.tagName.toLowerCase();
    if (tag === 'svg') return [img(n)];
    if (tag === 'br') return [{ br: true }];
    const f = fmtOf(n, base);
    if (tag === 'math') return [Object.assign({ math: mtree(n), mw: IN(n.getBoundingClientRect().width) }, f)];
    if (c.contains('bl') || c.contains('sq') || c.contains('abox') || c.contains('line')) return [{ blank: IN(n.getBoundingClientRect().width), runs: inline(n, f), size: f.size }];
    if (c.contains('arw')) return [Object.assign({ text: ' → ' }, f)];
    return inline(n, f);
  }
  /* a MathML element as a small tree: tag, upright or not, bold, text, children */
  function mtree(m) {
    const t = m.tagName.toLowerCase(), o = { t };
    if (m.getAttribute('mathvariant') === 'normal') o.v = 'normal';
    if (/bold/.test(m.getAttribute('style') || '')) o.b = true;
    if (/^(mi|mn|mo|mtext)$/.test(t)) o.x = m.textContent;
    else o.c = Array.from(m.children).map(mtree);
    return o;
  }
  function inline(el, base) { const out = []; el.childNodes.forEach((n) => out.push(...inlineNode(n, base))); return out; }
  function para(el, runs, extra) {
    const cs = getComputedStyle(el);
    return Object.assign({ type: 'p', runs, align: cs.textAlign === 'center' ? 'center' : 'left',
      indent: IN(parseFloat(cs.paddingLeft) + parseFloat(cs.marginLeft)), before: parseFloat(cs.marginTop) * 0.75, after: parseFloat(cs.marginBottom) * 0.75 }, extra || {});
  }
  const hasBlock = (el) => Array.from(el.childNodes).some(isBlock);
  function cellBlocks(c, base) { if (c.tagName.toLowerCase() === 'svg') return block(c, base); const f = fmtOf(c, base); return hasBlock(c) ? blocks(c, f) : [para(c, inline(c, f))]; }
  function block(n, base) {
    const c = n.classList, tag = n.tagName.toLowerCase(), cs = getComputedStyle(n), f = fmtOf(n, base);
    if (tag === 'header' || tag === 'h2') {
      const kids = Array.from(n.children);
      const right = kids.length > 1 ? inline(kids[kids.length - 1], fmtOf(kids[kids.length - 1], f)) : [];
      const left = kids.length > 1 ? inline(kids[0], fmtOf(kids[0], f)) : inline(n, f);
      return [para(n, left, { type: 'tab', right, rw: kids.length > 1 ? IN(kids[kids.length - 1].getBoundingClientRect().width) : 0 })];
    }
    if (tag === 'svg') return [Object.assign({ type: 'img', indent: IN(parseFloat(cs.marginLeft) || 0) }, img(n))];
    if (tag === 'table') {
      return [{ type: 'table', indent: IN(parseFloat(cs.marginLeft) || 0), rows: Array.from(n.rows).map((tr) => Array.from(tr.cells).map((td) => ({
        runs: inline(td, fmtOf(td, f)), w: IN(td.offsetWidth), h: IN(td.offsetHeight), center: getComputedStyle(td).textAlign === 'center' })) )}];
    }
    if (tag === 'ul') return Array.from(n.children).map((li) => para(li, [{ text: '• ' }].concat(inline(li, fmtOf(li, f))), { indent: 0.2 }));
    if (c.contains('work')) {
      const a = n.querySelector('.a');
      return [{ type: 'space', h: IN(n.clientHeight), runs: a ? inline(a, fmtOf(a, f)) : [] }];
    }
    if (c.contains('drawbox')) return [{ type: 'box', h: IN(n.offsetHeight), w: IN(n.offsetWidth), indent: IN(parseFloat(cs.marginLeft) || 0), runs: inline(n, f) }];
    if (c.contains('arrows')) return [para(n, inline(n, f))];
    if (cs.display === 'flex' && cs.flexDirection === 'row' && n.children.length > 1) {
      const top = n.getBoundingClientRect().top;
      return [{ type: 'cols', cols: Array.from(n.children).map((k) => {
        const bl = isBlock(k) ? cellBlocks(k, f) : [para(n, inlineNode(k, f))];
        const y0 = k.getBoundingClientRect().top;
        bl.forEach((b) => { b.y = IN((b.y === undefined ? y0 : b.y) - top); });
        return { w: IN(k.getBoundingClientRect().width), blocks: bl };
      }) }];
    }
    if (cs.display === 'grid') {
      const ncol = cs.gridTemplateColumns.split(' ').length;
      return [{ type: 'grid', ncol, w: IN(n.getBoundingClientRect().width), cells: Array.from(n.children).map((k) => cellBlocks(k, f)) }];
    }
    if (hasBlock(n)) return blocks(n, f);
    return [para(n, inline(n, f))];
  }
  function blocks(el, base) {
    const out = []; let pending = [];
    const flush = () => {
      const runs = []; pending.forEach((p) => runs.push(...inlineNode(p, base)));
      if (runs.some((r) => !r.text || r.text.trim())) {
        const rg = document.createRange(); rg.setStartBefore(pending[0]); rg.setEndAfter(pending[pending.length - 1]);
        out.push(Object.assign(para(el, runs), { y: rg.getBoundingClientRect().top }));
      }
      pending = [];
    };
    el.childNodes.forEach((n) => {
      if (isBlock(n)) { flush(); const y = n.getBoundingClientRect().top; block(n, base).forEach((b) => { if (b.y === undefined) b.y = y; out.push(b); }); }
      else pending.push(n);
    });
    flush();
    return out;
  }
  const body = fmtOf(document.body, {});
  const pages = Array.from(document.querySelectorAll('.page')).map((p) => blocks(p, body));
  return { pages, imgs, title: document.title };
};
