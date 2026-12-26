/* config.js: what this package is called in the browser, and the rules of its clocks. */
var CONFIG = {
  store: 'science-bowl-practice-state',
  SCHEMA: 1,
  /* seconds after the reading ends: toss-up, bonus. A bonus is begun by answering, inside its own time. 2027 rules 5-2 to 5-5 */
  clocks: {
    learn: { name: 'Learn', tossup: 0, bonus: 0, line: 'No clock' },
    extra: { name: 'Extra time', tossup: 10, bonus: 40, line: '10 s to buzz; 40 s for a bonus' },
    regional: { name: 'Regional rules', tossup: 5, bonus: 20, line: '5 s to buzz; 20 s for a bonus' }
  },
  hear: {
    both: { name: 'Read aloud, words on screen', line: 'The words appear as they are read' },
    ear: { name: 'Read aloud only', line: 'As in a real round: the words stay hidden until you answer' },
    eye: { name: 'On screen, silent', line: 'You read it yourself' }
  },
  lengths: [10, 20],
  /* the player who buzzes, as the moderator calls them (rule 4-1) */
  player: 'A1',
  /* seconds between the buzz and the pause: at least the first; the second only if the voice never says it is done */
  recognize: 1.2,
  recognizeMost: 3,
  /* the natural pause that rule 5-3 allows after the call, counted down on screen. Nothing has to be pressed, and nothing is lost when it ends */
  pause: 2,
  /* the part of a set's new toss-up and bonus pairs that comes from the ideas with a family: 2 of 5. More would bring more misses back
     in new words, and the same few questions to every new student */
  family: 0.4,
  /* a missed question comes back this many questions later, once in a set */
  returnGap: 4,
  /* sets to wait before a missed question is asked again: after the miss, and after it is right once */
  wait: [1, 3]
};
