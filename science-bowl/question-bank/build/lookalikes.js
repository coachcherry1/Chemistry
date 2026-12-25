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

/* Crude words are left out, so the file that students download holds none. They stand here only as fingerprints (the first
 * seven digits of the SHA-1). A student who types one by accident gets the benefit of the doubt, like any other slip. */
const CRUDE = new Set(('02ac484 037b3e9 0391a1e 0426ec1 05f7a21 08b413a 08bc5be 09c1672 0a42b5a 0dfd8fb 11ab3a5 11d653c 186561d 1ac5f68 1f45855 ' +
  '1f956b5 2155466 22bb59c 22bf5d4 266f83d 2e71777 2f61cb7 2fdbb53 320d1a4 327c4c0 379e0f6 3844f11 38cbc7b 38d0f91 39f6f95 ' +
  '3b19ecd 3bf858f 3cc97fd 3e83b13 42141a2 45c3019 46e6f40 4b8cfc1 4f79cc4 4fbfb35 56dceed 57456e0 5bd64c2 5c9b0c9 60a6ab6 ' +
  '624538e 624eb61 63aef6f 6a35786 6e35b44 7325ce1 737de76 7670617 79fbc1e 7ec0983 808320f 819d7c1 81b06fa 82da4c3 842df0e ' +
  '85d7d01 85fe8de 8c4947e 8f13123 921f208 926dee3 954278d 9620be1 988506d 98fcbaa 9f5e1db a1782eb a5cec7a a7a9e7e a8d51aa ' +
  'a9637cf a9c241c ac04b70 bb84241 bbbb790 bcee59c bff272e c177922 c22d4a0 c71230f c8645c4 c976720 cabb6cd cb9b1ed ceda86a ' +
  'd286c11 d64a57b d6791dd d6d222d d6df3c9 d71a05e d7eb2aa d822527 d948151 dbdd6c9 dcd6732 de1027d df0b692 e3a8218 e6a14e9 ' +
  'e709902 e77ef05 e9180f9 e984805 ea7c8e9 ebbe2e8 ecdf2e9 f1ca6ec f315f53 f34c177 f73127d f8a17e9 facf7ff').trim().split(' '));
const crude = (w) => CRUDE.has(require('crypto').createHash('sha1').update(w).digest('hex').slice(0, 7));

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
    if (J.dist(w, a) <= lim && !crude(w)) hits.push(w);
  });
  if (hits.length) out[a] = hits.sort((x, y) => J.dist(x, a) - J.dist(y, a) || (x < y ? -1 : 1));
});
fs.writeFileSync(path.join(BANK, 'build', 'lookalikes.json'), '{\n' + Object.keys(out).sort().map((k) => JSON.stringify(k) + ': ' + JSON.stringify(out[k])).join(',\n') + '\n}\n');
console.log(answers.size + ' answer words, ' + Object.keys(out).length + ' with lookalikes, ' + Object.values(out).reduce((s, x) => s + x.length, 0) + ' words');
