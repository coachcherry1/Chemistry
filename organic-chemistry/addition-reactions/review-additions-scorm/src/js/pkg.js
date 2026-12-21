/* pkg.js: module 6 of the addition-reactions unit, a mixed test review of
 * substitution and elimination and of every addition. It counts (the teacher:
 * the review module counts; best of the retakes).
 *
 * One review of 30 questions (quiz.js): about a third substitution and
 * elimination, the rest the addition unit; a new draw and a new order on each
 * retake; a question missed on the first try comes back four questions later,
 * ungraded, at most twice; a short lock after a wrong answer; the results give
 * the first-try score by topic and where to go back to.
 *
 * No meso compounds (the teacher did not teach them this year: config.js
 * meso: false, and the validator keeps them out).
 */

var PKG = {
  PARTS: [
    { n: 1, name: 'The review' },
    { n: 2, name: 'Results', results: true }
  ],

  STEPS: [
    { id: 'review', part: 1, kind: 'quiz', quiz: 'R', title: 'The review',
      text: 'Thirty questions, mixed: substitution and elimination, and every addition. Your first answer counts. A question you miss comes back a few questions later for another try.' },
    { id: 'results', part: 2, kind: 'results', title: 'Results', text: '' }
  ],

  PREDICT: {},

  BIG_IDEAS: [
    'Substitution or elimination: first the function of the reagent, then the substrate (1°, 2°, 3°), then regio- and stereochemistry. NaOEt eliminates at 2° and 3° carbons (Zaitsev) and substitutes at 1°; t-BuOK eliminates even at 1° (Hofmann).',
    'SN2 is one step from the back side: inversion of configuration. SN1 and E1 go through a carbocation.',
    'An addition: carbocation, bridge or one step first, then which two groups add, Markovnikov or anti-Markovnikov, and syn or anti (it shows only when two new chirality centres form).',
    'A carbocation can rearrange (a hydride or methyl shift to a more stable carbocation); a bridge and a one-step addition cannot.',
    'Ozonolysis cuts every C=C: each of its carbons becomes C=O. A synthesis works backwards from the target (retrosynthesis).'
  ],

  INTRO: {
    title: 'Addition reactions 6: mixed test review',
    lead: 'Thirty questions from substitution and elimination and the whole addition unit, in an order of your own. This review counts toward your grade; your first answer to each question is the one that counts, and retakes keep your best score.',
    parts: [
      'The review: about ten questions on substitution and elimination and twenty on additions, mixed. A question you miss comes back later for another try (not graded the second time).',
      'Results: your first-try score by topic, and where to go back to for each topic you missed.'
    ]
  },

  PREREQS: [
    'The substitution and elimination activity: the function of the reagent, SN1, SN2, E1, E2, Zaitsev and Hofmann.',
    'Addition modules 1 to 5: naming alkenes, the three paths, every reagent of the chart, ozonolysis, synthesis.'
  ],

  /* the review shows no lesson: nothing is kept out of it */
  LESSON: [],
  ROUTES: [],
  WORDS: []
};
