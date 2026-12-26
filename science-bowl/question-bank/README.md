# Science Bowl question bank

1,500 high school questions (125 toss-up and bonus pairs in each of the six categories) from the U.S. Department of Energy's National Science Bowl
sample questions, 2018 to 2022, with feedback written for the practice activity, and 60 question families with 180 variations. The Office of Science says that its site's materials are in the public domain and
asks to be acknowledged; its logo is not used.

| File | What it is |
| --- | --- |
| `questions/<category>.txt` | **The source:** the answers and feedback for each question. Edit these |
| `questions/families/<category>.txt` | **The families:** which questions share an idea, and the variations that a missed one comes back as |
| `questions/first-try.txt` | A guided first question that is never asked in a set (the other 59 are questions of the bank, listed in `FIRST` in `build/build.js`) |
| `raw/doe-2018-2022.json` | All 3,246 questions of sets 12 to 17 as the DOE wrote them, read by script. Used for the wording; not edited |
| `questions.json` | The bank, generated: used by the index page, the review copies and the answer key |
| `images/` | The feedback pictures as PNG files, generated |
| `review-copy/` | A Word file and a PDF for each category, and one of each for the question families, generated: every question with everything a student can be shown |
| `build/` | `build.js` (the bank and the package's `data.js`), `images.js`, `review_copy.py`, `check-edits.js`; `text.js` (markup and how it is read aloud), `tex.js` (worked steps), `fixes.js` (repairs to the wording), `lookalikes.js` (real words that look like an answer), `serials.json` (a number per question that never changes, because saves use it) |

A question is numbered as in the DOE's files: 17.1.1T is set 17, round 1, question 1, the toss-up; B is its bonus.

## Building

`../build-all.sh` builds the bank, the answer key, the zip and the review copies (add `--images` after a picture changes). Then, from the top of the
repository, `python3 tools/build_index.py` and `node science-bowl/question-bank/build/check-edits.js`. `node build/build.js --say` prints every word that is read aloud differently from the way it is
written; `--log` prints the repairs to the wording.

**Edits from the index page:** the clue, the explanation and every feedback line can be edited there (Edit wording, then Edits, then
download the file). `python3 tools/apply_edits.py <file>` puts them into `content/overrides.json`, which `build.js` reads, and rebuilds everything. The
questions and answers are the DOE's and are changed only here.

## The question files

```
@ 17.1.1B Photosynthesis                                  the question's number and its topic
A rubisco = RuBP carboxylase                              the answer, and other forms that count
- chlorophyll = chloroplast :: Chlorophyll is ...         wrong answers students give, and the line for them
~ near answer :: note                                     a close call: the student decides
? vague answer :: note                                    asked once to say more
C It is the enzyme that ...                               the clue
Y Rubisco is slow ...                                     why
S $E = E^{\circ} - \frac{RT}{nF}\ln Q$                    a worked step (LaTeX between dollar signs)
Z most abundant protein in plant leaves                   the words that settle it, copied from the question
F codon :: caption                                        the picture (src/js/figs-*.js)
```

A number is computed, never typed: `N 1440 {0.8*30*60} u: m = meters`, and so is a wrong one: `- 24 {0.8*30} :: You multiplied by 30 ...`. Options: `round`, `sci`,
`tol 0.02`, `also:` and `alt:`. A multiple choice question has a line for each wrong letter (`W`, `X`, `Y`, `Z`), written before the clue. A
question that asks for the odd one out (NOT, LEAST, false, cannot) also has `O the statement that is NOT true :: Not true, so this is the one. ...`: what is asked for, and why the
right choice is it. The validator fails without it. A numbered list has a reason for each item (`1`, `2`, ...). `M` is an answer in several parts (`MO` when the order counts; a part may be an equation, `x=4/3`) and `E` an
expression: in x and y, with π, √ or e, a + bi, or a vector in i, j and k. In an answer line, braces are a calculation.
Markup: `CO_2`, `10^{-3}`. No em dashes.

## The families

```
= common-ion Common ion effect :: 13.4.4T 12.11.15T      the family's id and name, and the questions of the bank that belong to it

@ common-ion.3B Acids and bases                          a variation written here (T or B; numbered 1 to 3) ...
Q A small amount of one salt is dissolved in ...         ... has its wording here,
P Sodium fluoride | Potassium fluoride | ...             its four choices, if it is multiple choice,
K Z                                                      and the right one
@ 17.13.4B Equilibrium                                   a variation from the DOE's files: its wording comes from raw/
```

Everything else is written as for any question. Each family has three variations, no variation is in the 1,500, and no question is in two families. 63 of the 180 are DOE questions, 117 were written
here and are marked "Variation" on screen. A variation asks for the same idea in other words, the other way round or in another case; its own answer is worked out like any other. The validator checks the counts, that none copies
a DOE question, and that every miss of a family returns as each variation in turn before any is used again.

## Adding questions

Pick pairs from `raw/`, work each answer yourself before writing its feedback, and add the pair to the category's file. New questions get the next numbers in
`serials.json`, so students' saves keep working. The validator checks the wording against `raw/`, that every accepted answer is accepted and every expected
wrong one refused, and that both questions of a pair are there. It also expects 125 pairs in each category: change that number when a batch is added.
Then run `node build/lookalikes.js`, which finds real words that look like the new answers, and add typed answers with their verdicts to the package's `tools/judge-cases.js`.

**Left out because the official answer is wrong or can be argued** (worked again in December 2026): 12.14.4B, 12.14.10B, 13.4.10B, 13.16.13B, 14.9.12T, 14.11.2B, 14.11.9B, 14.12.6B,
15.7.5B, 15.7.18T, 15.8.7B, 15.11.7B, 15.13.9B, 16.6.9T, 16.7.12B, 16.8.1B, 17.5.16B, 17.6.1T, 17.6.2B, 17.7.11B, 17.8.12B, 17.12.2B, 17.15.7T.

The second batch added: 12.4.10B (fluorine-18 has spin too), 12.5.18T (gaseous diffusion is no longer used in the US), 15.11.14B (a quadrupole's potential), 16.7.10B (a finite hot gas gives less
than the Carnot value), 14.13.6B (Lagrange points solve the restricted problem), 16.5.3T (carbon and oxygen), 16.10.4B (not sustained in a brown dwarf), 15.15.1B (the E class is brighter), 15.10.3T (dated by newer
antibody drugs), 15.17.15B, 14.10.2T and B (a fifth opsin), 12.14.13T and B (potassium channels are open at +40 mV).

The third batch added: 15.5.23B (it calls humans and chimpanzees polyphyletic; they are monophyletic), 13.16.12T (vasopressin is made in the hypothalamus), 14.13.19B (Gurdon did get frogs), 17.2.6B (ten
layers of iron are about 2 nm, not 20), 17.5.15T (maternal effect genes fit too), 17.8.7B (the season of root pressure), 13.15.23B (whether hagfish have vertebrae is debated), 16.4.3B (the limiting factor varies), 15.12.17B (not
all of the upper mantle is brittle), 12.8.17T (16 is the official answer, and 8 is refused), 17.8.6T (the full Lorentz force), 12.14.8B (the sign of the potential change), 16.3.3B (H₂S is held mostly by dispersion), 12.4.15B (barium fits too),
12.16.16T (polymer cells are organic cells), 12.11.13T and 12.13.11T (a head-on collision and no friction are not stated),
12.1.11B (a concentration cell that has evened out no longer runs), 12.1.23B (charcoal is nearly all carbon), 12.6.7B (that experiment has searched for axions as well), 14.10.19T (a magnetic field hardly moves the electrons
either) and B (a secondary chloride with hydroxide mostly eliminates), 14.12.11B (whether the bonds in a cobalt complex count as covalent), 15.11.12T (functional groups are not measured directly either), 17.5.18T (the most common
lipids of plants are the galactolipids of their leaves) and 17.8.4B (large areas are easier with perovskites too).

The fourth batch added: 15.14.18B (isobutyl chloride with AlCl₃ rearranges and gives mostly tert-butylbenzene), 16.10.3T (KCl forms with slightly more heat than RbCl), 16.8.10B (ethylene as an elongation hormone),
17.13.15B (opsins in "all animal species"; sponges have none), 14.14.6B (SDS-PAGE does not need the antioxidant), 13.5.12T (abscisic acid and brassinosteroids act in ripening too), 15.13.13B (whether oxpeckers help
cattle is debated), 15.15.16T (two choices both describe the lanthanide contraction), 17.4.11T (dispersion is often the larger force between polar molecules), 17.12.13B (a thermodynamic K has no units), 14.10.16B (scanning
tunnelling microscopy has no electron beam), 15.6.18B (only a brief current, not a direct one), 15.3.18T (how leaves take up infrared) and 15.9.4T (in a parallel RLC circuit the current is smallest at resonance).

The fifth batch added: 15.16.1B (the acid is phenylacetate; phenyl acetate is an ester), 12.13.7B (freezing water loses entropy, and the official answer says it gains), 17.12.9T (whether humus is made mostly by
fermentation), 12.8.9B (cytochrome P450 has a heme, not an iron-sulfur cluster), 15.12.3B (a "centrifugal" acceleration), 15.12.15B (the age of a tree does matter), 17.7.17T (which membrane under the eggshell saves the
water), 14.13.13B (whether feathers evolved only once is debated), 13.16.10B (N₂O is printed for NO₂), 15.12.22B (ammonia as an Arrhenius base), 13.16.23T ("square bipyramidal"), 17.13.10T (Sr₂SO₄ is not a formula),
15.3.20T (PCl₃ and CH₂Cl₂ are held mostly by dispersion too), 17.9.5B (phenolphthalein is the usual indicator there), 14.14.18T (which scattering angle is meant), 12.12.1B (the order of the triboelectric series varies) and
12.17.14T (what "appears 10 cm tall" means).

In 17.6.12T the script lost a square root (the
answer is 21√3), so its page has to be read by eye. The other questions of these sets have not been checked.

## Repairs to the wording

47 small slips, made by the files or by reading them with a script, are repaired. `build.js` closes stray spaces inside a word or a formula by itself (17.3.5T, 12.8.4T, 12.8.16B, 12.8.23B, 12.1.21B, 12.16.9T,
14.12.19B, 15.6.9B, 15.10.21T, 15.13.11T, 15.14.6T, 16.4.18T, 17.12.6B, 15.17.16B, 15.4.7T) and drops a stray bracket (16.7.9B, 12.10.8T, 12.5.8T, 12.15.4T, 17.5.1T). The rest are listed in `build/fixes.js`:

- **Misspellings:** "Phosphorous" (12.7.4T), "Procession of the equinox" (12.1.8T), "occurring in inside" (14.7.3T), "Lutenizing" (12.15.13B), "Megazosrodon" (12.6.16B) "muliplied" (12.10.7B), "homogenous" (13.5.6B) and "characterisitcs" (13.4.2B).
- **Lost subscripts, spaces and punctuation:** 15.10.15B, 12.16.2B, 16.3.10B, 12.15.14B, 16.4.12T, 16.7.4T, 16.9.12T, 17.1.4B, 17.4.16B, 12.15.15B and 13.4.2B.
- **Names printed in syllables to help the moderator:** 15.10.14B (2-cyanohexa-3-ene) and 16.1.13B (photoisomerization).
- **One change of meaning:** in 15.5.12B "more than two pairs of each chromosome" is asked as "more than two copies": polyploid cells have more than two sets.
