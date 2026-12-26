/* text.js: from the plain text of a question or of a feedback line to what is shown and what is said.
 *
 *   html(src)    x^{2}, H_2O, 10^-3 ...  as HTML with <sup> and <sub>, a true minus and curly quotes
 *   say(src)     the same words as a voice should read them: "x squared", "H 2 O", "negative 8", "five thirds"
 *   tokens(src)  one [html, spoken] pair per word, so that the words can appear on screen as they are read
 *
 * A voice reads "–8x^{3}" as noise, so every word that holds a symbol gets a spoken form of its own. `build.js --say`
 * prints every such word with its spoken form, to be read through by a person.
 */
'use strict';

/* words that look like formulas or symbols, and how they are said */
const SAID = {
  RuBisCO: 'rubisco', ArgoNeuT: 'argo-newt', GeV: 'giga electron volts', MeV: 'mega electron volts', pH: 'P H', pKa: 'P K A',
  pKb: 'P K B', mRNA: 'M R N A', tRNA: 'T R N A', rRNA: 'R R N A', miRNA: 'M I R N A', siRNA: 'S I R N A', RuBP: 'R U B P',
  "Cdk's": 'C D K s', 'V-max': 'V max', NOT: 'not', LEAST: 'least', AD: 'A D', BC: 'B C', eV: 'electron volts', kJ: 'kilojoules',
  'K_{2}[Cu(CN)_{4}]': 'K 2, C U, C N 4', mol: 'mole', 'kJ/mol': 'kilojoules per mole', 'g/mol': 'grams per mole', 'mol/L': 'moles per liter', cm: 'centimeters', nm: 'nanometers',
  pm: 'picometers', 'm/s': 'meters per second', '°C': 'degrees Celsius', K: 'kelvins', '°': 'degrees', Cherenkov: 'Cherenkov',
  'cryo-EM': 'cryo E M', 'NaN': 'N A N', TEM: 'T E M', bi: 'B I', '½at^{2}': 'one half A T squared', 'H_{2}C=O': 'H 2 C double bond O', AU: 'astronomical units', J: 'joules',
  '3D-printed': '3 D printed', 'n-type': 'N type', 'p-type': 'P type', 'and/or': 'and or', 'O.': 'O.', BaP: 'B A P', LiI: 'L I I',
  AND: 'and', OR: 'or', NAND: 'nand', XOR: 'ex or', TRUE: 'true', DUNE: 'dune', NOvA: 'nova', SOHO: 'so ho', PUREX: 'pure ex', PET: 'pet',
  'COVID-19': 'covid 19', MOPs: 'mops', MOFs: 'moffs', Mu2e: 'mu to E', '1500s': 'fifteen hundreds',
  ALWAYS: 'always', WIMPs: 'wimps', CUORE: 'kwor ay', SuperCDMS: 'super C D M S', 'C=C': 'C double bond C', 'C=O': 'C double bond O', '[Ar]': 'argon', '[Xe]': 'xenon', '[Rn]': 'radon',
  '1800s': 'eighteen hundreds', 'LGM-1': 'L G M 1', '2-by-2': '2 by 2', 'e^{-t}': 'E to the minus T', 'Fe(IO_{4})_{3}': 'F E, with three I O 4',
  Å: 'angstroms', vs: 'versus', '-ase.': 'A S E.', III: 'three', SLAC: 'slack', 'x-axis': 'X axis', 'y-axis': 'Y axis', 'z-axis': 'Z axis',
};
/* capitals that are words, not formulas */
const WORDS = new Set(['A', 'I', 'W', 'X', 'Y', 'Z', 'In', 'As', 'At', 'He', 'No', 'Be', 'So', 'Os', 'Is', 'It', 'If', 'On', 'Of', 'Or',
  'To', 'We', 'By', 'Do', 'Go', 'Up', 'An', 'My', 'Io', 'Oh', 'Me']);
const ORD = { 2: 'squared', 3: 'cubed', 4: 'to the fourth', 5: 'to the fifth', 6: 'to the sixth', 8: 'to the eighth', 9: 'to the ninth' };
const DEN = { 2: ['half', 'halves'], 3: ['third', 'thirds'], 4: ['fourth', 'fourths'], 5: ['fifth', 'fifths'], 6: ['sixth', 'sixths'],
  7: ['seventh', 'sevenths'], 8: ['eighth', 'eighths'], 9: ['ninth', 'ninths'], 10: ['tenth', 'tenths'] };

function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

/* one form of markup: _2 and ^2 become _{2} and ^{2}; dashes that mean minus become a true minus */
function norm(src) {
  return src
    .replace(/’|‘/g, "'").replace(/“|”/g, '"')
    .replace(/([_^])(\d+|[A-Za-z]|[+\-−–])(?!\})/g, (m, k, x) => k + '{' + x + '}')
    .replace(/ [-–] (?=\S)/g, ' − ')
    .replace(/(^|[\s(=,/{×])[-–](?=[\d√πxyzni(]|b\/)(?!i[a-z])(?!n[a-z])/g, '$1−')
    .replace(/(\d|\{)[-–]\}/g, '$1−}').replace(/\{[-–](?=\d)/g, '{−')
    .replace(/(\d)\+\}/g, '$1+}');
}

function html(src) {
  let s = esc(norm(src));
  s = s.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
  return s.replace(/"([^"]*)"/g, '“$1”').replace(/'/g, '’');
}

function frac(a, b) {
  const d = DEN[b];
  if (!d || /\./.test(a) || a % b === 0) return a + ' over ' + b;
  if (+a === 1) return 'one ' + d[0];
  return a + ' ' + d[1];
}

const STATE = { aq: 'aqueous', s: 'solid', l: 'liquid', g: 'gas' };
const GREEK = { λ: 'lambda', Δ: 'delta', θ: 'theta', μ: 'mu', Ω: 'ohms', α: 'alpha', β: 'beta', γ: 'gamma', ε: 'epsilon' };
const NOBLE = { Ar: 'argon', Kr: 'krypton', Xe: 'xenon', Ne: 'neon', He: 'helium' };
const ROMAN = { I: 'one', II: 'two', III: 'three', IV: 'four' };
const FORMULA = /^(?:\(?[A-Z][a-z]?(?:_\{\d+\})?\)?(?:_\{\d+\})?)+(?:\^\{\d*[+−]\})?$/;

/* the spoken form of one word (no spaces in it) */
function sayWord(w, prev) {
  let lead = '', tail = '';
  let core = w.replace(/^["(]+/, (m) => { lead = m.replace(/[()]/g, ''); return ''; })
    .replace(/["):;,.?!]+$/, (m) => { tail = m.replace(/[()]/g, ''); return ''; });
  /* a bracket that belongs to the formula */
  if ((core.match(/\(/g) || []).length > (core.match(/\)/g) || []).length) core += ')';
  const done = (x) => lead + x + tail;
  if (SAID[w]) return SAID[w];
  if (core === 'K' && !/\d$/.test(prev || '')) return done('K');
  if (SAID[core]) return done(SAID[core]);
  if (ROMAN[core] && (/^\(/.test(w) || /^(meiosis|type|photosystem|and)$/i.test(prev || '') || core.length > 1)) return done(ROMAN[core]);
  let st = /^(.+)\((aq|s|l|g)\)?$/.exec(core);
  if (st && /[A-Z]/.test(st[1])) return done(sayWord(st[1]) + ' ' + STATE[st[2]]);
  if (/^\d+(\^\{th\}|st|nd|rd|th)(-\w+)?$/.test(core)) return done(core.replace('^{th}', 'th').replace('-', ' '));
  /* electron configurations and hybrids: the superscript is a number, not a power */
  if (/^(\[[A-Z][a-z]\])?(\d?[spdf]+\^\{\d+\})+$/.test(core)) {
    return done(core.replace(/\[([A-Z][a-z])\]/, (m, a) => NOBLE[a] + ' ').replace(/\^\{(\d+)\}/g, ' $1 ').replace(/(\d)([spdf])/g, '$1 $2')
      .replace(/\bsp\b/, 'S P').replace(/\s+/g, ' ').trim());
  }
  let el = /^(\d*)e\^\{−\}$/.exec(core);
  if (el) return done(el[1] ? el[1] + ' electrons' : 'an electron');
  if (core === '=') return done('equals');
  if (core === '+') return done('plus');
  if (core === '−') return done('minus');
  if (core === '×') return done('times');
  if (core === '÷') return done('divided by');
  if (core === '→') return done('makes');
  if (core === '⇌') return done('in equilibrium with');
  if (core === '>') return done('is greater than');
  if (core === '<') return done('is less than');
  if (core === '[A]') return done('the concentration of A');
  if (/^[35]′$/.test(core)) return done(core[0] + ' prime');
  if (/^Δ[HSGT]$/.test(core)) return done('delta ' + core[1]);
  if (/^[A-Z][a-z]?–[A-Z][a-z]?$/.test(core)) return done(core.replace('–', '').replace(/[A-Za-z]/g, (c) => ' ' + c.toUpperCase()).trim());
  if (/^\+[\dxyz]\d*$/.test(core)) return done((/\d/.test(core) ? 'plus ' : 'positive ') + core.slice(1));
  if (/^\d\+$/.test(core)) return done(core[0] + ' plus');
  if (core === '...') return done('something');
  let m = /^(\d+)-(\d)(\d)?-?/.exec('');
  /* an isotope or a word with a number: uranium-238, C-14, 1,4-pentadiene */
  if (/^[A-Za-z]+-\d+$/.test(core) && !/[_^]/.test(core)) return done(core.replace('-', ' '));
  if (/^\d+(,\d+)*-[a-z]/.test(core)) return done(core.replace(/^([\d,]+)-/, (x, n) => n.split(',').join(' ') + ' '));
  if (/^[−]?\d[\d,]*(\.\d+)?%$/.test(core)) return done(core.replace('%', ' percent').replace('−', 'negative '));
  m = /^(−?)(\d+)\/(\d+)$/.exec(core);
  if (m) return done((m[1] ? 'negative ' : '') + frac(m[2], m[3]));
  if (/^[−]?[\d.,]+$/.test(core)) return done(core.replace('−', 'negative '));
  if (FORMULA.test(core) && !WORDS.has(core) && (/[_^]/.test(core) || (core.match(/[A-Z]/g) || []).length > 1)) {
    return done(core.replace(/\^\{(\d*)([+−])\}/, (x, n, s) => ' ' + (n ? n + ' ' : '') + (s === '+' ? 'plus' : 'minus'))
      .replace(/_\{(\d+)\}/g, ' $1 ').replace(/[()]/g, ' ')
      .replace(/[A-Za-z]/g, (c, i, all) => (/plus|minus/.test(all.slice(Math.max(0, i - 5), i + 5)) && /[a-z]/.test(c) ? c : ' ' + c.toUpperCase()))
      .replace(/\s+/g, ' ').trim());
  }
  if (!/[_^√π½/=|°<>×]|[a-z]\d|\d[a-z]|^[−]/.test(core)) return w.replace(/[()]/g, '');
  if (/^[A-Za-z]{3,}\/[A-Za-z]{3,}$/.test(core)) return done(core.replace('/', ' '));
  /* everything else is mathematics: read it sign by sign */
  let s = core;
  s = s.replace(/^−/, 'negative ').replace(/([(=])−/g, '$1negative ').replace(/−/g, ' minus ');
  s = s.replace(/\^\{th\}/g, 'th');
  s = s.replace(/\^\{ minus (\d+)\}/g, ' to the minus $1').replace(/\^\{(\d)\}/g, (x, n) => ' ' + (ORD[n] || 'to the ' + n) + ' ')
    .replace(/\^\{([^}]*)\}/g, ' to the $1 ').replace(/\)\(/g, ' times ').replace(/[[\]]/g, ' ');
  s = s.replace(/_\{([^}]*)\}/g, ' $1 ');
  s = s.replace(/½/g, 'one half ').replace(/√/g, ' the square root of ').replace(/π/g, ' pi ').replace(/°/g, ' degrees ');
  s = s.replace(/(\d+(?:\.\d+)?)\/(\d+)/g, (x, a, b) => frac(a, b)).replace(/\//g, ' over ');
  s = s.replace(/[λΔθμΩαβγε]/g, (g) => ' ' + GREEK[g] + ' ');
  s = s.replace(/=/g, ' equals ').replace(/\+/g, ' plus ').replace(/×/g, ' times ').replace(/\|/g, ' ');
  s = s.replace(/[()]/g, ' ');
  /* 4x, mv, GM: letters one at a time (not the words put in above) */
  s = s.replace(/(\d)([a-zA-Z])(?![a-z]{2})/g, '$1 $2').replace(/\b([a-zA-Z])([a-zA-Z])\b/g, (x, a, b) => (/^(of|to|pi|is|or|in|at|by)$/.test(x) ? x : a + ' ' + b));
  return done(s.replace(/\s+/g, ' ').trim());
}

function words(src) { return norm(src).split(' ').filter(Boolean); }

function tokens(src) {
  const ws = words(src);
  const out = ws.map((w, i) => [html(w), sayWord(w, ws[i - 1])]);
  /* words in brackets are an aside, not a formula: a voice needs a pause before and after them */
  ws.forEach((w, i) => {
    if (!/^\(/.test(w) || !i) return;
    let j = i;
    while (j < ws.length && !/\)[.,;:?!]*$/.test(ws[j])) j++;
    const inside = ws.slice(i, j + 1).join(' ');
    if (j === ws.length || /[=+−^√]|\d\/\d/.test(inside) || !/[A-Za-z]{3}|[A-Z]{2}/.test(inside)) return;
    if (!/[.,;:?!]$/.test(out[i - 1][1])) out[i - 1][1] += ',';
    if (j < ws.length - 1 && !/[.,;:?!]$/.test(out[j][1])) out[j][1] += ',';
  });
  return out;
}

function say(src) { return tokens(src).map((t) => t[1]).join(' ').replace(/\s+/g, ' ').trim(); }

module.exports = { html, say, tokens, words, norm, esc };
