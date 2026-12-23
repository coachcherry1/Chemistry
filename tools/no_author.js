/* no_author.js: the textbook is the teacher's reference; students do not have
 * it. So student text never names its author, and never sends a student to one
 * of its tables, figures, sections or chapters by number.
 *
 *   node tools/no_author.js             every organic package, the index page and
 *                                       the question banks behind it
 *   require('.../tools/no_author.js').check(srcDir)   one package (its validator)
 *
 * Code comments and teacher notes (README, PLAN, CLAUDE.md, answer keys) may
 * name the book: comments are removed before the search.
 */
'use strict';
var fs = require('fs'), path = require('path');
var RE = /Klein|SkillBuilder|\b(?:Table|Tables|Figure|Figures|Fig\.|Mechanism|Mechanisms|Section|Sections|section|sections|Chapter|chapter|Ch\.) ?\d+(?:\.\d+)?|\b(?:your|the|our) (?:text)?book\b/g;
/* the index page and the question banks: "Ch. 7" is the teacher's own filter
   there, and AP and honors items share the page (an AP question may say
   "Table 1"), so only the author and the book's sections are looked for */
var BANK = /Klein|SkillBuilder|\b[Ss]ections? \d+\.\d+|\b(?:Table|Figure|Mechanism|Fig\.) ?\d+\.\d+|\bof the text\b|\byour (?:text)?book\b/g;

/* a script without its comments (strings and regular text kept) */
function strip(js) {
  var out = '', i = 0, q = null;
  while (i < js.length) {
    var c = js[i], n = js[i + 1];
    if (q) {
      out += c;
      if (c === '\\') out += js[++i] || '';
      else if (c === q) q = null;
      i++; continue;
    }
    if (c === '/' && n === '*') { var e = js.indexOf('*/', i + 2); i = e < 0 ? js.length : e + 2; continue; }
    if (c === '/' && n === '/' && js[i - 1] !== ':') { var f = js.indexOf('\n', i); i = f < 0 ? js.length : f; continue; }
    if (c === "'" || c === '"' || c === '`') q = c;
    out += c; i++;
  }
  return out;
}
function files(dir, list) {
  list = list || [];
  fs.readdirSync(dir).forEach(function (f) {
    var p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) files(p, list); else list.push(p);
  });
  return list;
}
function find(text, re) {
  var hits = [], m;
  re = re || RE;
  re.lastIndex = 0;
  while ((m = re.exec(text))) hits.push(text.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, ' '));
  return hits;
}
/* every mention in a package's src/ folder, as "file: ...words..." */
function check(src) {
  var out = [];
  files(src).forEach(function (p) {
    if (!/\.(js|html|xml|json|css)$/.test(p)) return;
    var t = fs.readFileSync(p, 'utf8');
    t = /\.(js|css)$/.test(p) ? strip(t) : t.replace(/<!--[\s\S]*?-->/g, '');
    find(t).forEach(function (h) { out.push('names the textbook in ' + path.relative(src, p) + ': "' + h + '"'); });
  });
  return out;
}
module.exports = { check: check, find: find, strip: strip };

if (require.main === module) {
  var root = path.join(__dirname, '..'), bad = 0, n = 0;
  (function walk(d, depth) {
    fs.readdirSync(d).forEach(function (f) {
      var p = path.join(d, f);
      if (!fs.statSync(p).isDirectory()) return;
      if (f === 'src') { n++; check(p).forEach(function (h) { bad++; console.log(path.relative(root, d) + ' ' + h); }); }
      else if (depth < 3) walk(p, depth + 1);
    });
  })(path.join(root, 'organic-chemistry'), 0);
  ['index.html', 'organic-chemistry/question-bank/questions.json',
   'organic-chemistry/substitution-elimination/problem-bank/problems.json'].forEach(function (f) {
    find(fs.readFileSync(path.join(root, f), 'utf8'), BANK).forEach(function (h) { bad++; console.log(f + ': "' + h + '"'); });
  });
  console.log(bad ? bad + ' mention(s) of the textbook in student text' : 'OK: ' + n + ' organic packages, the index page and the question banks never name the textbook.');
  process.exit(bad ? 1 : 0);
}
