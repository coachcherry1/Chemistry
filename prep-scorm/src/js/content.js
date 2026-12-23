/* content.js — what the two prep assignments teach and ask. No DOM.
 *
 * PARTS[1]  ionic, transition-metal ionic and covalent
 * PARTS[2]  acids, then all types mixed
 *
 * Written for students who have NOT seen naming before: the first time a rule
 * is needed, a worked example teaches it. Each example is three short
 * questions; the explanation stays on screen after each answer, so the whole
 * solution builds up in one place.
 */

var CONTENT = (function () {
  'use strict';

  /* In every question a[0] is the right answer; options are shuffled when
     shown. `why` is the teaching, shown after the student answers. */
  var LESSONS = {
    family: {
      title: 'Two families of compounds', show: 'CaCl₂   and   PCl₃', mark: ['Ca', 'P', 'Cl'],
      lead: 'These formulas look alike, but they are named by different rules. The periodic table tells you which: metals are left of the thick staircase line, nonmetals are right of it.',
      steps: [
        { q: 'Find Ca and P on the table. Which one is a metal?', a: ['Ca', 'P', 'Both'],
          why: 'Ca is left of the staircase, so it is a metal. P is on the right, so it is a nonmetal.' },
        { q: 'A metal gives electrons away and a nonmetal takes them. So what is CaCl₂ made of?',
          a: ['Positive and negative ions', 'Neutral atoms sharing electrons'],
          why: 'Metal + nonmetal → ions → IONIC. (NH₄⁺, ammonium, also counts as a positive ion, so its compounds are ionic too.)' },
        { q: 'P and Cl are both nonmetals. What do they do with their electrons?',
          a: ['Share them', 'Transfer them to make ions'],
          why: 'Nonmetal + nonmetal → shared electrons → COVALENT. This is always the first thing to decide.' }
      ]
    },
    charges: {
      title: 'Reading charges from the periodic table', show: 'Mg,   O   and   N', mark: ['Mg', 'O', 'N'],
      lead: 'You don’t need to memorize the charge of a main group element. Its group (the column number) tells you.',
      steps: [
        { q: 'Main group metals lose their outer electrons: 1 in Group 1, 2 in Group 2, 3 in Group 13. Mg is in Group 2. What is its charge?',
          a: ['2+', '2−', '1+'],
          why: 'Losing 2 negative electrons leaves 2+. Group 1 → 1+, Group 2 → 2+, aluminum in Group 13 → 3+.' },
        { q: 'Nonmetals gain electrons until they match the noble gas in Group 18. O is in Group 16. What is its charge?',
          a: ['2−', '6−', '2+'],
          why: 'Two steps from Group 16 to Group 18, so O gains 2 electrons: 2−. Count the steps, not the group number.' },
        { q: 'Find N, in Group 15. What is its charge?', a: ['3−', '5−', '3+'],
          why: 'Three steps to Group 18, so 3−. Group 17 → 1−, Group 16 → 2−, Group 15 → 3−. This doesn’t work for transition metals, and polyatomic ions are in the Reference list.' }
      ]
    },
    ionic: {
      title: 'Naming ionic compounds', show: 'MgCl₂   and   Fe₂O₃',
      lead: 'Both start with a metal, so both are ionic: name the positive ion, then the negative ion.',
      steps: [
        { q: 'A one-element negative ion ends in -ide. What is MgCl₂?',
          a: ['magnesium chloride', 'magnesium dichloride', 'magnesium chlorine'],
          why: 'Magnesium chloride. No “di-”: Mg (Group 2) is always 2+ and Cl (Group 17) is always 1−, so there are always two Cl and the name doesn’t have to say it.' },
        { q: 'Iron can be 2+ or 3+, and its group doesn’t tell you which. But O’s group does tell you its charge. In Fe₂O₃, what is each Fe?',
          a: ['3+', '2+', '6+'],
          why: 'O is in Group 16, so each is 2− and three make 6−. Shared by 2 Fe, that is 3+ each. That charge goes in the name as a Roman numeral.' },
        { q: 'So what is Fe₂O₃?', a: ['iron(III) oxide', 'iron(II) oxide', 'diiron trioxide'],
          why: 'Iron(III) oxide. The numeral is the charge, not a count. Use one only for transition metals: the middle block plus Sn and Pb, but not Ag (always 1+) or Zn (always 2+).' }
      ]
    },
    covalent: {
      title: 'Naming covalent compounds', show: 'N₂O₄   and   CO',
      lead: 'N, C and O are all nonmetals, so there are no charges to work with. The name has to count the atoms, using prefixes: mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6.',
      steps: [
        { q: 'N₂O₄ has 2 N and 4 O. What is it called?',
          a: ['dinitrogen tetroxide', 'nitrogen(IV) oxide', 'nitrogen oxide'],
          why: 'Di- for 2 N, tetr- for 4 O, and the second element still ends in -ide. (The a in tetra- drops before oxide.)' },
        { q: 'CO has one of each. One prefix is always dropped. Which?',
          a: ['mono- on the first element', 'mono- on the second element', 'Both'],
          why: 'Carbon monoxide, not monocarbon monoxide. The second element always keeps its prefix.' },
        { q: 'Could you reduce N₂O₄ to NO₂?', a: ['No, that is a different molecule', 'Yes, 2:4 is the same as 1:2'],
          why: 'NO₂ is nitrogen dioxide, a real and different compound. Covalent formulas count actual atoms, so never reduce them.' }
      ]
    },
    formulas: {
      title: 'From a name to a formula', show: 'calcium nitrate',
      lead: 'For a covalent name, the prefixes are the subscripts. For an ionic name, you balance the charges. The Reference button lists the ions.',
      steps: [
        { q: 'Ca is in Group 2, and the Reference lists nitrate as NO₃⁻. How many nitrates balance one calcium?', a: ['2', '1', '3'],
          why: 'Group 2 means 2+. The total charge must be zero, so 2+ needs two 1−.' },
        { q: 'Nitrate is one ion made of 4 atoms. How do you show two of it?', a: ['Ca(NO₃)₂', 'CaNO₃₂', 'CaN₂O₆'],
          why: 'Parentheses make the 2 multiply the whole ion. Use them only for more than one polyatomic ion.' },
        { q: 'For tin(IV) oxide, the numeral says tin is 4+ and O’s group says it is 2−. Swapping those numbers gives Sn₂O₄. What do you write?', a: ['SnO₂', 'Sn₂O₄', 'Sn₄O₂'],
          why: 'Ionic formulas use the lowest whole-number ratio, so Sn₂O₄ becomes SnO₂. (Covalent formulas are never reduced.)' }
      ]
    },
    binary: {
      title: 'Acids without oxygen', show: 'HCl   and   H₂S',
      lead: 'A formula that starts with H is an acid. It is H⁺ joined to a negative ion, and that ion decides the name.',
      steps: [
        { q: 'What is the negative ion in HCl?', a: ['chloride, Cl⁻', 'chlorate, ClO₃⁻', 'chlorine, Cl₂'],
          why: 'Cover the H. What is left is Cl⁻, chloride, and it has no oxygen in it.' },
        { q: 'No oxygen means: hydro- + root + -ic acid. What is HCl?',
          a: ['hydrochloric acid', 'chloric acid', 'hydrogen monochloride'],
          why: 'Hydro + chlor + ic. An acid gets its own kind of name, not prefixes.' },
        { q: 'Cover the H in H₂S and only S is left. What is this acid called?', a: ['hydrosulfuric acid', 'sulfuric acid', 'dihydrogen sulfide'],
          why: 'No oxygen, so hydro-…-ic. S is in Group 16, so its ion is 2− and takes two H; the name doesn’t count them.' }
      ]
    },
    oxy: {
      title: 'Acids with oxygen', show: 'H₂SO₄   and   H₂SO₃',
      lead: 'Now the negative ion is polyatomic and contains oxygen. There is no hydro- this time: the ending of the ion’s name does the work.',
      steps: [
        { q: 'SO₄²⁻ is sulfate. -ate becomes -ic. What is H₂SO₄?',
          a: ['sulfuric acid', 'hydrosulfuric acid', 'sulfurous acid'],
          why: 'Sulfate → sulfuric acid. Hydro- is only for ions with no oxygen.' },
        { q: 'SO₃²⁻ is sulfite. -ite becomes -ous. What is H₂SO₃?', a: ['sulfurous acid', 'sulfuric acid', 'sulfite acid'],
          why: 'Sulfite → sulfurous acid. One way to remember: “I ate something icky” and “Sprite is delicious.”' },
        { q: 'ClO₄⁻ is perchlorate. What is HClO₄?', a: ['perchloric acid', 'chloric acid', 'perchlorous acid'],
          why: 'Per- and hypo- belong to the ion’s name, so they stay: perchlorate → perchloric acid.' }
      ]
    },
    acidFormula: {
      title: 'From an acid’s name to its formula', show: 'phosphoric acid',
      lead: 'Run the rule backwards: the name tells you the ion, and the ion’s charge tells you how many H.',
      steps: [
        { q: 'Phosphoric ends in -ic with no hydro-. Which ion is in it?',
          a: ['phosphate, PO₄³⁻', 'phosphite, PO₃³⁻', 'phosphide, P³⁻'],
          why: '-ic without hydro- comes from -ate: phosphate.' },
        { q: 'Each H is 1+. How many H balance PO₄³⁻?', a: ['3', '1', '4'],
          why: 'Three 1+ cancel 3−: H₃PO₄. There is only one phosphate, so there are never parentheses.' },
        { q: 'What is the formula of hydrobromic acid?', a: ['HBr', 'HBrO₃', 'H₂Br'],
          why: 'Hydro- means no oxygen: bromide. Br is in Group 17, so it is 1− and needs one H.' }
      ]
    }
  };

  /* Find-the-mistake questions: someone else's answer, and which decision
     went wrong. `cat` is the skill credited in the results. */
  var MISTAKES = {
    1: [
      { id: 'a1', cat: 'tm', f: 'Fe₂O₃', said: 'diiron trioxide', fix: 'iron(III) oxide',
        a: ['Used covalent rules on an ionic compound', 'Forgot to reduce the formula', 'Counted the oxygens wrong', 'Should have ended in -ate'],
        why: 'Fe is a metal, so this is ionic: iron(III) oxide. The numeral gives the charge and prefixes are never used.' },
      { id: 'a2', cat: 'cov', f: 'CO₂', said: 'carbon(IV) oxide', fix: 'carbon dioxide',
        a: ['Used an ionic rule on two nonmetals', 'Used the wrong Roman numeral', 'Left out mono- on carbon', 'Should have ended in -ate'],
        why: 'C and O are both nonmetals. No ions, no charge, no numeral: carbon dioxide.' },
      { id: 'a3', cat: 'ion', f: 'CaCl₂', said: 'calcium(II) chloride', fix: 'calcium chloride',
        a: ['Added a numeral that isn’t needed', 'Used the wrong numeral', 'Forgot the prefix di-', 'Mixed up calcium and carbon'],
        why: 'Calcium is in Group 2, so it is always 2+ and there is nothing to specify: calcium chloride.' },
      { id: 'a4', cat: 'tm', f: 'PbO₂', said: 'lead(II) oxide', fix: 'lead(IV) oxide',
        a: ['Took the subscript as the charge', 'Used a numeral on a covalent compound', 'Should have used prefixes', 'Named the wrong metal'],
        why: 'O is in Group 16, so each is 2− and two make 4−. One Pb balances all of it: lead(IV) oxide. The formula had been reduced from Pb₂O₄.' },
      { id: 'a5', cat: 'cov', f: 'N₂O₄', from: 'dinitrogen tetroxide', said: 'NO₂', fix: 'N₂O₄',
        a: ['Reduced a covalent formula', 'Balanced the charges wrong', 'Swapped the two prefixes', 'Forgot the parentheses'],
        why: 'Covalent formulas count real atoms. NO₂ is a different compound, nitrogen dioxide.' },
      { id: 'a6', cat: 'ion', f: 'Mg(OH)₂', from: 'magnesium hydroxide', said: 'MgOH₂', fix: 'Mg(OH)₂',
        a: ['Left out the parentheses', 'Balanced the charges wrong', 'Used the wrong ion for hydroxide', 'Forgot to reduce'],
        why: 'Without parentheses the 2 multiplies only the H. Two whole hydroxides are (OH)₂.' },
      { id: 'a7', cat: 'ion', f: 'AlCl₃', from: 'aluminum chloride', said: 'AlCl', fix: 'AlCl₃',
        a: ['Thought “no prefix” means one of each', 'Used the wrong symbol for aluminum', 'Forgot the parentheses', 'Reduced when they shouldn’t have'],
        why: 'Ionic names never show counts; the charges decide. Al (Group 13) is 3+ and Cl (Group 17) is 1−, so it takes three Cl.' },
      { id: 'a8', cat: 'ion', f: 'NH₄Cl', said: 'nitrogen tetrahydrogen chloride', fix: 'ammonium chloride',
        a: ['Missed that NH₄⁺ is a polyatomic ion', 'Counted the hydrogens wrong', 'Forgot the Roman numeral', 'Should have reduced it first'],
        why: 'NH₄⁺ is the ammonium ion, so this is ionic even though every element in it is a nonmetal.' }
    ],
    2: [
      { id: 'b1', cat: 'acid', f: 'H₂SO₄', said: 'hydrosulfuric acid', fix: 'sulfuric acid',
        a: ['Used hydro- on an acid with oxygen', 'Used the wrong ending', 'Should have used prefixes', 'Named the wrong element'],
        why: 'Sulfate contains oxygen, so there is no hydro-: sulfuric acid. Hydrosulfuric acid is H₂S.' },
      { id: 'b2', cat: 'acid', f: 'HNO₂', said: 'nitric acid', fix: 'nitrous acid',
        a: ['Treated an -ite ion as an -ate ion', 'Left out hydro-', 'Used an ionic name', 'Counted the H wrong'],
        why: 'NO₂⁻ is nitrite, and -ite becomes -ous: nitrous acid. Nitric acid is HNO₃.' },
      { id: 'b3', cat: 'acid', f: 'HCl', said: 'chloric acid', fix: 'hydrochloric acid',
        a: ['Left out hydro- on an acid with no oxygen', 'Used the wrong ending', 'Should have been chlorous acid', 'It isn’t an acid'],
        why: 'Chloride has no oxygen, so it needs hydro-: hydrochloric acid. Chloric acid is HClO₃.' },
      { id: 'b4', cat: 'acid', f: 'H₂CO₃', from: 'carbonic acid', said: 'HCO₃', fix: 'H₂CO₃',
        a: ['Didn’t balance the charge with H', 'Used the wrong ion', 'Forgot the parentheses', 'Forgot to reduce'],
        why: 'Carbonate is CO₃²⁻, so it takes two H.' },
      { id: 'b5', cat: 'ion', f: 'NaNO₃', said: 'sodium nitric acid', fix: 'sodium nitrate',
        a: ['Gave an acid name to something that doesn’t start with H', 'Forgot the Roman numeral', 'Should have used nitrite', 'Should have used prefixes'],
        why: 'It starts with a metal, so it is ionic and the ion keeps its own name: sodium nitrate. HNO₃ is nitric acid.' },
      { id: 'b6', cat: 'acid', f: 'HClO', said: 'chlorous acid', fix: 'hypochlorous acid',
        a: ['Dropped the hypo- from the ion’s name', 'Used the wrong ending', 'Left out hydro-', 'Counted the H wrong'],
        why: 'ClO⁻ is hypochlorite. Hypo- stays: hypochlorous acid. Chlorous acid is HClO₂.' },
      { id: 'b7', cat: 'cov', f: 'SO₃', said: 'sulfurous acid', fix: 'sulfur trioxide',
        a: ['Named a covalent molecule as an acid', 'Used the wrong acid ending', 'Left out hydro-', 'Should have used a Roman numeral'],
        why: 'There is no H, and S and O are both nonmetals: sulfur trioxide. Sulfurous acid is H₂SO₃.' },
      { id: 'b8', cat: 'tm', f: 'CuSO₄', said: 'copper sulfate', fix: 'copper(II) sulfate',
        a: ['Left out the metal’s charge', 'Used the wrong ending on sulfate', 'Should have used prefixes', 'It should be an acid name'],
        why: 'Copper can be 1+ or 2+. One SO₄²⁻ makes this one 2+: copper(II) sulfate.' }
    ]
  };

  /* Only these ions and molecules appear. A shorter list than the honors
     activities: nothing a student will not meet again in AP Chemistry. */
  var CATS = ['Li', 'Na', 'K', 'Mg', 'Ca', 'Ba', 'Al', 'Ag', 'Zn', 'NH4', 'Cr', 'Fe', 'Co', 'Ni', 'Cu', 'Sn', 'Pb'];
  var SINGLE = ['N', 'O', 'S', 'F', 'Cl', 'Br', 'I'];
  var COV = ['CO', 'CO2', 'CS2', 'CF4', 'CCl4', 'N2O', 'NO', 'NO2', 'N2O3', 'N2O4', 'N2O5', 'NF3', 'NCl3',
             'PF3', 'PCl3', 'PCl5', 'PBr3', 'P2O5', 'SO2', 'SO3', 'SF4', 'SF6', 'SCl2', 'SiO2', 'SiCl4', 'BF3', 'BCl3'];
  var HARD_COV = ['P4O10', 'Cl2O7', 'IF7', 'S2Cl2', 'XeF4', 'I2O5', 'BrF5'];

  var PARTS = {
    1: {
      title: 'Ionic or Covalent?', sub: 'AP Chem Prep · Naming, Part 1 of 2',
      goal: 'By the end you will be able to look at any formula with a metal or two nonmetals, choose the right naming rules, and write the name or the formula.',
      cats: CATS, anions: SINGLE.concat(['OH', 'NO3', 'SO4', 'CO3', 'PO4']), cov: COV, hardCov: HARD_COV, acids: [],
      types: ['ion', 'cov'], rules: ['ion', 'tm', 'cov'], start: {}
    },
    2: {
      title: 'Acids', sub: 'AP Chem Prep · Naming, Part 2 of 2',
      goal: 'By the end you will be able to name acids and write their formulas, and pick them out from ionic and covalent compounds.',
      cats: CATS, anions: SINGLE.concat(['OH', 'NO3', 'NO2', 'SO4', 'SO3', 'CO3', 'PO4', 'PO3', 'CN',
        'ClO', 'ClO2', 'ClO3', 'ClO4', 'C2H3O2']), cov: COV, hardCov: HARD_COV,
      acids: ['F', 'Cl', 'Br', 'I', 'S', 'CN', 'ClO', 'ClO2', 'ClO3', 'ClO4', 'NO2', 'NO3', 'CO3', 'SO3', 'SO4', 'PO3', 'PO4', 'C2H3O2'],
      types: ['acid', 'ion', 'cov'], rules: ['acid', 'ion', 'tm', 'cov'],
      /* Part 1 types start with their steps already faded; a miss brings them back */
      start: { 'n.ion': 2, 'n.tm': 2, 'n.cov': 2, 'f.ion': 2, 'f.tm': 2, 'f.cov': 2 }
    }
  };

  return { PARTS: PARTS, LESSONS: LESSONS, MISTAKES: MISTAKES };
})();
