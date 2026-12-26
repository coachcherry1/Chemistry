# Science Bowl Practice (high school, SCORM 1.2)

Toss-ups and bonuses for the National Science Bowl's six categories, read aloud, with feedback on wrong answers: what the answer the
student gave really is, a clue, a second try, and why the right answer is right. 1,500 questions, 250 in each category, from the U.S.
Department of Energy's sample questions of 2018 to 2022 (public domain); the feedback and the pictures were written for this activity.
60 ideas are a **family**: a missed question on one of them comes back as a different question on the same idea (180 variations, 3 in each family).

**Web version (GitHub Pages):**
https://coachcherry1.github.io/Chemistry/science-bowl/high-school/science-bowl-practice-scorm/src/index.html

**Schoology:** upload `dist/science-bowl-practice-v13.zip` as a SCORM package. It is marked completed after the first full set and reports the
best set's first-try percent (0 to 100, no mastery score). Students can come back for as many sets as they like; 1,500 questions are 150 sets of 10.
A package already posted can be replaced by this one: the saves of v1 to v12 still open. The buzzer report starts fresh with v7, because earlier versions kept toss-up and bonus times together.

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
4. **Pick 10 or 20 questions,** toss-up and bonus in turn. The first time, one guided question of the category chosen (one of ten) shows how it works.
5. **Answer a toss-up:** buzz (space bar), wait to be called on ("A1", at normal speed whatever the reading speed), then say the answer out loud while a
   2-second countdown shows the pause that rule 5-3 allows. Nothing has to be pressed: the countdown ends by itself, or with the first letter or choice, and typing or choosing has no limit.
   A buzz before the choices have been read keeps the rest hidden until the answer is in. The student gives a letter, or types the words of the choice (rule 3-3).
   **I have no answer** counts as a wrong answer, as in a round. **A bonus** has no buzz and no recognition: tapping **Answer** inside the 20 seconds is the beginning. With the Learn clock there is no wait.
6. **After a miss:** what that answer really is, a clue, a second try with no clock and no credit, then the answer, why, the worked steps, a picture
   and the marked words that settle the question. Nothing has to be copied or typed again: the test is the question's return, and the page says when that is.
   When a question asks for the odd one out (NOT, LEAST, false), the page says so again above the marked choices, and says why the right choice is the odd one.
7. **Results:** first-try percent, how many missed questions come back, from which category and when, one or two pieces of advice, the buzzer report (below), a table by category, and every question to open again.

## Buzzer report

After every set with a clock, and on the opening screen for all sets so far (Regional rules and Extra time apart). Toss-ups and bonuses are never mixed:

- **Toss-ups:** right, right before the end of the question, wrong interruptions, no buzz, a buzz with no answer, buzzes before the deciding words, the average time to buzz after the reading, points earned
  and points given away. A wrong interruption gives the other team 4 points, and they can earn 14 more: 4 for the toss-up and 10 for its bonus.
- **Bonuses:** right, wrong, no answer, the average time to begin, and points earned (a bonus earns its 10 only after a right toss-up, as in a round).

## Short answers

432 questions are multiple choice; the other 1,068 are answered as in a round. `judge.js` reads a typed answer the way a moderator hears a spoken one:

- **Terms:** capitals, plurals, hyphens and small misspellings are forgiven. A misspelling that is another real word is not
  (mitosis for meiosis, nitrate for nitrite). A last name is enough for a law.
- **Numbers and expressions:** by value. Units may be left out but must be right if given. An answer that is right but not in the asked form
  (0.111 where the exact value 1/9 is asked) is sent back once, not counted.
  The equations of two lines, a vector in i, j and k, a complex number and an exact value with π, √ or e are read as well, in any order that means the same.
- **Identify all, and rankings:** the numbered items are tapped.
- **Close calls:** when the computer is not sure, it shows both answers and the student decides, as strictly as a judge. A student who is sure the
  computer misread an answer can also say so. Both are marked **own call** in the results and "(own call)" in the answer Schoology records.

## What comes back

A missed question comes back four questions later (not counted), in the next set, and three sets after it is right. **Every miss comes back:** when an odd number wait, the set may be one
question longer, and when more wait than half a set holds, the rest come in the set after. The results name the number and the category, and the validator proves the promise for 1 to 20 misses.

- **As a different question, where the idea has a family.** Three variations each: one later in the set, another in the next set, a third three sets after that, in an order drawn for each student. Variations written for this activity are
  marked **Variation**. The 60 families hold 143 of the 1,500 questions, and 2 of every 5 new pairs come from them. So in a student's first ten sets of a category about 1 in 5 returns is in new words, and later fewer, as the families are used up; the others come back in their own.
- **Remembered is not learned.** A question that comes back in its own words and is answered right before the deciding words are read does not count as learned: the page says so, and it comes back again.

**New questions are drawn at random from the whole category:** 125 toss-up and bonus pairs, 2 of every 5 from the families. Nothing that was answered comes again as new until the category is used up, a set that was left
early included: its open bonus is asked later on its own. Near twins (36 pairs of questions that are nearly the same, most of them mathematics with other numbers) are kept apart for as long as the category has anything
else. Without a save (another browser, a private tab, a newly posted package) a student starts fresh, and about 3 in 10 fresh starts in one category share a pair with the one before. The whole save takes at most about 3,700 of Schoology's 4,096 characters, even with every question waiting for review.

Schoology records one interaction per counted question: its number (SB-17-1-1T-set3), what the student answered, the official answer, right or wrong.

## Teacher links

- `src/index.html?q=17.1.1T` opens one question, `?q=common-ion.1T` a variation (`?q=first` the guided question that is never asked in a set); add `&show` for the answer and explanation, `&show=all` for every feedback
  line as well. Nothing is saved from these links.
- `src/index.html?seed=<n>` fixes the draw and the order of the sets.
- The index page's Science Bowl tab lists every question with its feedback, a Try it button and Edit wording.

## Files

`data.js` (written by the question bank, `science-bowl/question-bank/`; never edit it), `judge.js` (typed answers), `sched.js` (sets, reviews, the save),
`voice.js` (reading aloud), `figs.js` and `figs-*.js` (the pictures), `app.js` (the screens), `config.js` (the clocks and gaps), `scorm.js`, `util.js`.

Build everything with `science-bowl/build-all.sh`. Then `node tools/validate.js`, `node tools/layout.js` and `node tools/walkthrough.js`, which can run at the same time.
