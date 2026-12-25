# Science Bowl Practice (high school, SCORM 1.2)

Toss-ups and bonuses for the National Science Bowl's six categories, read aloud, with feedback on wrong answers: what the answer the
student gave really is, a clue, a second try, and why the right answer is right. 1,200 questions, 200 in each category, from the U.S.
Department of Energy's sample questions of 2018 to 2022 (public domain); the feedback and the pictures were written for this activity.

**Web version (GitHub Pages):**
https://coachcherry1.github.io/Chemistry/science-bowl/high-school/science-bowl-practice-scorm/src/index.html

**Schoology:** upload `dist/science-bowl-practice-v6.zip` as a SCORM package. It is marked completed after the first full set and reports the
best set's first-try percent (0 to 100, no mastery score). Students can come back for as many sets as they like; 1,200 questions are 120 sets of 10.
A package already posted can be replaced by this one: the saves of v1 to v5 still open, and the new questions join the old ones.

**Check the voice first.** The reading uses the voice built into the browser, so nothing is sent anywhere. It has not been heard on a
school Chromebook inside Schoology yet: play one question there before assigning it. With no voice the words appear at reading pace
and the clocks still work. On an iPhone, silent mode (the ringer off) silences the voice too; the opening screen says so on a phone or tablet.

## What students do

1. **Pick a category,** several, or all six mixed.
2. **Pick a clock:** Learn (none), Extra time (10 s for a toss-up, 40 s for a bonus) or Regional rules (5 s and 20 s, with the call at 5 seconds
   left). The clock starts when the reading ends and never runs during feedback.
3. **Pick how to hear it:** read aloud with the words on screen, read aloud only (the words stay hidden until the answer, as in a round), or
   silent. The voice and its speed can be changed. The choices come one at a time, each as it is read (at reading pace in silence). In Learn,
   **Show it all now** brings the rest at once, and choices that are covered are not read until the student uncovers them.
4. **Pick 10 or 20 questions,** toss-up and bonus in turn. The first time, one guided question shows how it works.
5. **Answer:** buzz (space bar), say the answer, then type or choose it. With a clock, 15 seconds to begin the answer (30 with extra time).
6. **After a miss:** what that answer really is, a clue, a second try with no clock and no credit, then the answer, why, the worked steps, a picture
   and the marked words that settle the question. The student gives the right answer once before going on.
   When a question asks for the odd one out (NOT, LEAST, false), the page says so again above the marked choices, and says why the right choice is the odd one.
7. **Results:** first-try percent, a table by category (wrong, clock ran out, did not know, early buzzes, buzz speed, own calls), one or two
   pieces of advice, and every question to open again.

## Short answers

334 questions are multiple choice; the other 866 are answered as in a round. `judge.js` reads a typed answer the way a moderator hears a spoken one:

- **Terms:** capitals, plurals, hyphens and small misspellings are forgiven. A misspelling that is another real word is not
  (mitosis for meiosis, nitrate for nitrite). A last name is enough for a law.
- **Numbers and expressions:** by value. Units may be left out but must be right if given. An answer that is right but not in the asked form
  (0.111 where the exact value 1/9 is asked) is sent back once, not counted.
  The equations of two lines, a vector in i, j and k, a complex number and an exact value with π, √ or e are read as well, in any order that means the same.
- **Identify all, and rankings:** the numbered items are tapped.
- **Close calls:** when the computer is not sure, it shows both answers and the student decides, as strictly as a judge. A student who is sure the
  computer misread an answer can also say so. Both are marked **own call** in the results and "(own call)" in the answer Schoology records.

## What comes back

A missed question comes back four questions later (not counted), in the next set, and three sets after it is right. Questions waiting for
review fill at most half of a set. New questions are not repeated until a category is used up. The save holds this in at most about
2,300 of Schoology's 4,096 characters, even with every question waiting for review.

Schoology records one interaction per counted question: its number (SB-17-1-1T-set3), what the student answered, the official answer, right or wrong.

## Teacher links

- `src/index.html?q=17.1.1T` opens one question (`?q=first` the guided one); add `&show` for the answer and explanation, `&show=all` for every feedback
  line as well. Nothing is saved from these links.
- `src/index.html?seed=<n>` fixes the order of the sets.
- The index page's Science Bowl tab lists every question with its feedback, a Try it button and Edit wording.

## Files

`data.js` (written by the question bank, `science-bowl/question-bank/`; never edit it), `judge.js` (typed answers), `sched.js` (sets, reviews, the save),
`voice.js` (reading aloud), `figs.js` and `figs-*.js` (the pictures), `app.js` (the screens), `config.js` (the clocks and gaps), `scorm.js`, `util.js`.

Build everything with `science-bowl/build-all.sh`. Then `node tools/validate.js`, `node tools/layout.js` and `node tools/walkthrough.js`, which can run at the same time.
