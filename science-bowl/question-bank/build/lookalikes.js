#!/usr/bin/env node
/* lookalikes.js: real words that look like an answer. A misspelled answer passes (in a round it is spoken), but a real word
 * that is only a letter or two away is a different answer, not a misspelling: adsorption and absorption, corona and coroner.
 *
 *   node lookalikes.js <list.json>     writes lookalikes.json, { word: [its lookalikes] }
 *
 * The list is the npm package subtlex-word-frequencies 2.0.0 (index.json: [{ word, count }]), which is not in the repository.
 * Only words met at least 40 times are kept, because a rarer one is more likely to be a misspelling than what the student
 * meant; science-words.txt and the words of the question bank itself are added. Run it again after adding
 * short-answer questions.
 */
'use strict';
const fs = require('fs'), path = require('path');
const J = require('../../high-school/science-bowl-practice-scorm/src/js/judge.js');
const { all, BANK } = require('./build.js');

const dict = new Set();
JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).forEach((e) => { if (e.count >= 40 && /^[a-z]{4,}$/i.test(e.word)) dict.add(J.one(e.word.toLowerCase())); });
if (dict.size < 10000) { console.error('that word list is too short: ' + dict.size); process.exit(1); }
fs.readFileSync(path.join(__dirname, 'science-words.txt'), 'utf8').split(/\s+/).forEach((w) => { if (w) dict.add(J.one(w)); });
/* the words of the bank itself, which holds many science words that a dictionary lacks */
const { items } = all();
items.forEach((it) => {
  const text = [it.stem].concat(it.choices || [], it.cSrc, it.ySrc, it.fbSrc || [], it.whySrc || [], (it.noSrc || []).filter(Boolean),
    it.j ? [].concat(it.j.ok || [], ...['no', 'near', 'ask'].map((k) => [].concat(...(it.j[k] || []).map((e) => e.w || [])))) : []);
  text.forEach((s) => J.words(s).forEach((w) => { if (/^[a-z]{4,}$/.test(w)) dict.add(w); }));
});
const byLen = {};
dict.forEach((w) => { (byLen[w.length] = byLen[w.length] || []).push(w); });

const answers = new Set();
items.forEach((it) => {
  const j = it.j;
  if (!j) return;
  const ok = j.t === 'w' ? j.ok : j.t === 'm' ? [].concat(...j.parts.map((p) => p.ok || [])) : [];
  ok.forEach((o) => J.words(o).forEach((w) => { if (/^[a-z]{4,}$/.test(w)) answers.add(w); }));
});
/* a word built on the same root is not a different answer: diastole, diastolic */
const stem = (w) => w.replace(/(ically|ation|ition|ional|ions?|ness|ment|able|ible|ing|ers?|ors?|ed|es|ic|al|ly|e|s|y)$/, '');
const out = {};
answers.forEach((a) => {
  const lim = J.reach(a.length), hits = [];
  for (let n = a.length - lim; n <= a.length + lim; n++) (byLen[n] || []).forEach((w) => {
    if (w === a || w.startsWith(a) || a.startsWith(w) || stem(w) === stem(a)) return;
    if (J.dist(w, a) <= lim) hits.push(w);
  });
  if (hits.length) out[a] = hits.sort((x, y) => J.dist(x, a) - J.dist(y, a) || (x < y ? -1 : 1));
});
fs.writeFileSync(path.join(BANK, 'build', 'lookalikes.json'), '{\n' + Object.keys(out).sort().map((k) => JSON.stringify(k) + ': ' + JSON.stringify(out[k])).join(',\n') + '\n}\n');
console.log(answers.size + ' answer words, ' + Object.keys(out).length + ' with lookalikes, ' + Object.values(out).reduce((s, x) => s + x.length, 0) + ' words');
