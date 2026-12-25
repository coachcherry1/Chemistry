/* config.js: what this package is called in the browser, and the rules of its clocks. */
var CONFIG = {
  store: 'science-bowl-practice-state',
  SCHEMA: 1,
  /* seconds after the reading ends: toss-up, bonus; and seconds to begin an answer after the buzz. 2027 rules 5-2, 5-4 and 5-5 */
  clocks: {
    learn: { name: 'Learn', tossup: 0, bonus: 0, start: 0, line: 'No clock' },
    extra: { name: 'Extra time', tossup: 10, bonus: 40, start: 30, line: '10 s for a toss-up, 40 s for a bonus' },
    regional: { name: 'Regional rules', tossup: 5, bonus: 20, start: 15, line: '5 s for a toss-up, 20 s for a bonus' }
  },
  hear: {
    both: { name: 'Read aloud, words on screen', line: 'The words appear as they are read' },
    ear: { name: 'Read aloud only', line: 'As in a real round: the words stay hidden until you answer' },
    eye: { name: 'On screen, silent', line: 'You read it yourself' }
  },
  lengths: [10, 20],
  /* a missed question comes back this many questions later, once in a set */
  returnGap: 4,
  /* sets to wait before a missed question is asked again: after the miss, and after it is right once */
  wait: [1, 3]
};
