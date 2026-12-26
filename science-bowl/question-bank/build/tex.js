/* tex.js: LaTeX to MathML for the worked steps, run at build time (the package gets the MathML, which the browser
 * typesets itself: no library, no web fonts, nothing from the network).
 *
 *   node tex.js < list.json    reads [[latex, display], ...] and prints the MathML of each as a JSON list
 *
 * A copy of the AP midterm review's tex.js, extended with what the Science Bowl steps need:
 *   {} as an empty base (nuclear prescripts), \sqrt[3]{}, \hat{}, \bar{}, \int, \ell, | |, \sin \cos \tan \arctan,
 *   \pi \Omega \lambda \theta \mu \nu \varepsilon \Phi \Lambda \tau \omega \eta \rho \sigma, \binom{}{}, \overline{}, \cosh, \ldots, \infty, \langle, \rangle,
 *   \equiv (a triple bond), \mid, \star, \partial, \gcd, \vec{}, \sum, \lim_{} (what it goes to is set under it), \dot{}, \ddot{}, \psi, \kappa, \;
 * Anything unknown throws, so the build stops on a typo.
 */
'use strict';

function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

const OPS = { '=': '=', '+': '+', '-': '−', '(': '(', ')': ')', '[': '[', ']': ']', ':': ':', ',': ',', '/': '/', ';': ';',
  '<': '<', '>': '>', '?': '?', '|': '|', "'": '′', '!': '!' };
const CMDS = { times: '×', approx: '≈', rightarrow: '→', to: '→', leftarrow: '←', div: '÷', cdot: '·',
  rightleftharpoons: '⇌', propto: '∝', neq: '≠', le: '≤', ge: '≥', lt: '<', gt: '>', uparrow: '↑', downarrow: '↓', pm: '±', int: '∫', sum: '∑', ldots: '…', infty: '∞', langle: '⟨', rangle: '⟩', perp: '⊥', cap: '∩', angle: '∠', equiv: '≡', mid: '|', star: '⋆' };
const GREEK = { alpha: 'α', beta: 'β', chi: 'χ', Pi: 'Π', phi: 'φ', Delta: 'Δ', Sigma: 'Σ', pi: 'π', Omega: 'Ω', lambda: 'λ', theta: 'θ', mu: 'μ',
  nu: 'ν', varepsilon: 'ε', Phi: 'Φ', gamma: 'γ', ell: 'ℓ', Lambda: 'Λ',
  tau: 'τ', omega: 'ω', eta: 'η', rho: 'ρ', sigma: 'σ', partial: '∂', psi: 'ψ', kappa: 'κ' };
const FUNCS = { log: 'log', ln: 'ln', sin: 'sin', cos: 'cos', tan: 'tan', arctan: 'arctan', cosh: 'cosh', gcd: 'gcd' };
const ACCENTS = { hat: '^', bar: '¯', vec: '→', dot: '˙', ddot: '¨' };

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
      if (name === 'left' || name === 'right') {
        const d = src[i++];
        if (!'()[]'.includes(d)) fail('\\' + name + ' needs ( ) [ or ]');
        return '<mo stretchy="true" fence="true">' + d + '</mo>';
      }
      if (name === 'frac') { const a = group(), b = group(); return '<mfrac>' + a + b + '</mfrac>'; }
      if (name === 'binom') {
        const a = group(), b = group();
        return '<mrow><mo stretchy="true" fence="true">(</mo><mfrac linethickness="0">' + a + b + '</mfrac><mo stretchy="true" fence="true">)</mo></mrow>';
      }
      if (name === 'overline') return '<mover>' + group() + '<mo stretchy="true">¯</mo></mover>';
      if (name === 'sqrt') {
        const n = /^\[(\d+)\]/.exec(src.slice(i));
        if (!n) return '<msqrt>' + group() + '</msqrt>';
        i += n[0].length;
        return '<mroot>' + group() + '<mn>' + n[1] + '</mn></mroot>';
      }
      if (ACCENTS[name]) return '<mover accent="true">' + group() + '<mo stretchy="false">' + ACCENTS[name] + '</mo></mover>';
      if (name === 'cancel') return '<mrow class="cx">' + group() + '</mrow>';
      /* spaces in \text are kept (MathML trims the ends of a token): no-break spaces */
      if (name === 'text') return '<mtext>' + esc(raw()).replace(/ /g, ' ') + '</mtext>';
      if (name === 'mathrm') {
        const t = raw().replace(/\\([a-zA-Z]+)/g, (all, g) => { if (!GREEK[g]) fail('unknown \\' + g); return GREEK[g]; });
        if (!/^[A-Za-zαβΔΣ]+$/.test(t)) fail('\\mathrm takes letters: ' + t);
        return '<mi mathvariant="normal">' + t + '</mi>';
      }
      if (name === 'mathbf') return '<mrow style="font-weight:bold">' + group() + '</mrow>';
      if (name === ' ') return '<mspace width="0.3em"></mspace>';
      if (name === ',') return '<mspace width="0.17em"></mspace>';
      if (name === ';') return '<mspace width="0.28em"></mspace>';
      if (name === 'lim') {
        if (src[i] !== '_') return '<mi>lim</mi><mspace width="0.17em"></mspace>';
        i++;
        return '<munder><mi>lim</mi>' + group() + '</munder><mspace width="0.17em"></mspace>';
      }
      if (name === 'quad') return '<mspace width="1em"></mspace>';
      if (name === 'qquad') return '<mspace width="2em"></mspace>';
      if (name === '%') return '<mtext>%</mtext>';
      if (name === 'circ') return '<mo>°</mo>';
      if (FUNCS[name]) return '<mi>' + FUNCS[name] + '</mi><mspace width="0.17em"></mspace>';
      if (GREEK[name]) return '<mi mathvariant="normal">' + GREEK[name] + '</mi>';
      if (CMDS[name]) return '<mo>' + esc(CMDS[name]) + '</mo>';
      fail('unknown command \\' + name);
    }
    if (c === '{') return group();
    /* an ion's charge, 2- or 3+, at the end of a superscript */
    const charge = /^\d*[+-](?=\})/.exec(src.slice(i));
    if (charge && src[i - 1] === '{') { i += charge[0].length; return '<mn>' + charge[0].replace('-', '−') + '</mn>'; }
    const num = /^\d+(?:,\d{3}(?!\d))*(\.\d*)?|^\.\d+/.exec(src.slice(i));
    if (num) { i += num[0].length; return '<mn>' + num[0] + '</mn>'; }
    /* a signed number (-1, +4): the sign written against the digits, at the start or after an operator */
    const signed = /^[+-]\d+(\.\d*)?/.exec(src.slice(i));
    if (signed && (!last || /^<mo/.test(last))) { i += signed[0].length; return '<mn>' + signed[0].replace('-', '−') + '</mn>'; }
    if (/[A-Za-z]/.test(c)) { i++; return '<mi>' + c + '</mi>'; }
    if (OPS[c]) {
      i++;
      const fence = c === '(' || c === ')' || c === '[' || c === ']' || c === '|';
      return '<mo' + (fence ? ' stretchy="false"' : '') + '>' + esc(OPS[c]) + '</mo>';
    }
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
  /* a sign at the start is a sign (−x); any other operator at either end (a line that goes on from the one above, "= ...")
     keeps its spacing */
  const body = seq(null).replace(/^<mo>([−+])<\/mo>/, '<mo form="prefix">$1</mo>').replace(/^<mo>/, '<mo form="infix">')
    .replace(/<mo>([^<]*)<\/mo>$/, '<mo form="infix">$1</mo>');
  if (i !== src.length) fail('stray }');
  /* display style even inline: a fraction's numbers stay full size */
  return '<math displaystyle="true"' + (display ? ' display="block"' : '') + '>' + body + '</math>';
}

module.exports = { toMathML };

if (require.main === module) {
  let input = '';
  process.stdin.on('data', (d) => { input += d; });
  process.stdin.on('end', () => {
    const list = JSON.parse(input);
    try {
      process.stdout.write(JSON.stringify(list.map(([s, d]) => toMathML(s, d))));
    } catch (e) {
      process.stderr.write(e.message + '\n');
      process.exit(1);
    }
  });
}
