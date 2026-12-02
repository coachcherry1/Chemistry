/* tex.js: LaTeX to MathML for the handouts' math (run in Node by build.js; the
 * printed page carries the MathML, which Chromium typesets, and walk.js reads
 * it back for the Word equations).
 *
 * A copy of the mole packages' src/js/tex.js (left as it is: their validators
 * compare their two copies), extended for nuclear chemistry:
 *   {}^{A}_{Z}\mathrm{X}   a nuclear symbol (prescripts), and ^{2-} after it for a charge
 *   \mathrm{}  upright letters (element symbols; \alpha and \beta inside it)
 *   \mathbf{}  bold (the key's final answers)
 *   \rightarrow \to \leftarrow \div \times \cdot \approx \%
 * plus what the original has: \frac{}{}, \text{}, \  (a space), \, \quad, ^{} and _{},
 * numbers, letters and = + - ( ) : , / ; . Anything else throws.
 */
'use strict';

function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

const OPS = { '=': '=', '+': '+', '-': '−', '(': '(', ')': ')', ':': ':', ',': ',', '/': '/', ';': ';' };
const CMDS = { times: '×', approx: '≈', rightarrow: '→', to: '→', leftarrow: '←', div: '÷', cdot: '·' };
const GREEK = { alpha: 'α', beta: 'β' };

function toMathML(src, display) {
  let i = 0;
  const fail = (m) => { throw new Error('tex: ' + m + ' at ' + i + ' in ' + src); };
  function group() {
    while (src[i] === ' ') i++;
    if (src[i] !== '{') {
      if (i >= src.length) fail('missing argument');
      return atom();
    }
    i++;
    const out = seq('}');
    if (src[i] !== '}') fail('unclosed {');
    i++;
    return '<mrow>' + out + '</mrow>';
  }
  function raw() {
    if (src[i] !== '{') fail('needs {');
    let depth = 0;
    const start = ++i;
    for (; i < src.length; i++) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') { if (!depth) break; depth--; }
    }
    if (src[i] !== '}') fail('unclosed {');
    return src.slice(start, i++);
  }
  function atom() {
    const c = src[i];
    if (c === '\\') {
      const m = /^\\([a-zA-Z]+|.)/.exec(src.slice(i));
      if (!m) fail('bad command');
      i += m[0].length;
      const name = m[1];
      if (name === 'frac') { const a = group(), b = group(); return '<mfrac>' + a + b + '</mfrac>'; }
      if (name === 'text') return '<mtext>' + esc(raw()) + '</mtext>';
      if (name === 'mathrm') {
        const t = raw().replace(/\\([a-z]+)/g, (all, g) => { if (!GREEK[g]) fail('unknown \\' + g); return GREEK[g]; });
        if (!/^[A-Za-zαβ]+$/.test(t)) fail('\\mathrm takes letters: ' + t);
        return '<mi mathvariant="normal">' + t + '</mi>';
      }
      if (name === 'mathbf') return '<mrow style="font-weight:bold">' + group() + '</mrow>';
      if (name === ' ') return '<mspace width="0.3em"></mspace>';
      if (name === ',') return '<mspace width="0.17em"></mspace>';
      if (name === 'quad') return '<mspace width="1em"></mspace>';
      if (name === '%') return '<mtext>%</mtext>';
      if (GREEK[name]) return '<mi mathvariant="normal">' + GREEK[name] + '</mi>';
      if (CMDS[name]) return '<mo>' + CMDS[name] + '</mo>';
      fail('unknown command \\' + name);
    }
    /* an ion's charge, 2- or 3+, at the end of a superscript */
    const charge = /^\d*[+-](?=\})/.exec(src.slice(i));
    if (charge && src[i - 1] === '{') { i += charge[0].length; return '<mn>' + charge[0].replace('-', '−') + '</mn>'; }
    const num = /^\d+(?:,\d{3}(?!\d))*(\.\d*)?|^\.\d+/.exec(src.slice(i));
    if (num) { i += num[0].length; return '<mn>' + num[0] + '</mn>'; }
    /* a signed number (-1, +4): the sign written against the digits, at the start or after an operator */
    const signed = /^[+-]\d+(\.\d*)?/.exec(src.slice(i));
    if (signed && (!last || /^<mo/.test(last))) { i += signed[0].length; return '<mn>' + signed[0].replace('-', '−') + '</mn>'; }
    if (/[A-Za-z]/.test(c)) { i++; return '<mi>' + c + '</mi>'; }
    if (OPS[c]) { i++; return '<mo' + (c === '(' || c === ')' ? ' stretchy="false"' : '') + '>' + esc(OPS[c]) + '</mo>'; }
    fail('unexpected ' + c);
  }
  /* ^{} and _{} after a base, in either order: [sub, sup] (null where missing) */
  function scripts() {
    let sub = null, sup = null;
    while (src[i] === '^' || src[i] === '_') {
      const kind = src[i++];
      const arg = group();
      if (kind === '^') { if (sup) fail('two ^'); sup = arg; } else { if (sub) fail('two _'); sub = arg; }
    }
    return [sub, sup];
  }
  let last = '';
  function seq(stop) {
    let out = '';
    last = '';
    while (i < src.length && src[i] !== stop) {
      if (src[i] === ' ') { i++; continue; }
      if (src.startsWith('{}', i) && (src[i + 2] === '^' || src[i + 2] === '_')) {
        /* a nuclear symbol: {}^{A}_{Z}X, then an optional charge */
        i += 2;
        const [pre0, pre1] = scripts();
        while (src[i] === ' ') i++;
        const base = atom();
        const [post0, post1] = scripts();
        const none = '<none></none>';
        last = 'x';
        out += '<mmultiscripts>' + base + (post0 || post1 ? (post0 || none) + (post1 || none) : '') +
          '<mprescripts></mprescripts>' + (pre0 || none) + (pre1 || none) + '</mmultiscripts>';
        continue;
      }
      let base = atom();
      last = base;
      const [sub, sup] = scripts();
      if (sub && sup) base = '<msubsup>' + base + sub + sup + '</msubsup>';
      else if (sup) base = '<msup>' + base + sup + '</msup>';
      else if (sub) base = '<msub>' + base + sub + '</msub>';
      out += base;
    }
    return out;
  }
  /* an operator at either end (a piece of an equation beside a blank, "= ___ + 4") keeps its spacing */
  const body = seq(null).replace(/^<mo>/, '<mo form="infix">').replace(/<mo>([^<]*)<\/mo>$/, '<mo form="infix">$1</mo>');
  if (i !== src.length) fail('stray }');
  /* display style even inline: a fraction's numbers stay full size on paper */
  return '<math displaystyle="true"' + (display ? ' display="block"' : '') + '>' + body + '</math>';
}

module.exports = { toMathML };
