# Answer key: ¹H NMR, an introduction

Generated from `src/js/molecules.js` by `node tools/answer-key.js`. Do not hand-edit:
change the bank and regenerate, so the key and the activity stay in step.

**Shifts** are literature values in CDCl₃. Each spectrum is drawn with a seeded jitter of
up to ±0.015 ppm, so a signal moves very slightly between attempts.

**Integration and multiplicity are not typed in.** The number of protons of each kind and
the number of neighbouring protons that split it are counted from the structure by
`src/js/analysis.js`, using the first-order rules the activity teaches: only protons on
adjacent atoms split a signal, equivalent protons do not split each other, and O–H protons
are labile, so they neither split nor are split. Longer-range coupling (for example the
allylic coupling in 2-methylpropene) is ignored. Spectra are simulated at 60 MHz with
J = 7 Hz throughout, and integration is shown as values under each signal (no step curves).

**Estimate** is Klein's Table 15.1 prediction: benchmark value (methyl 0.9, methylene 1.2,
methine 1.7) plus 2.5 next to an alcohol or ether O, 3 next to an ester O, 1 next to a C=O,
and one-fifth of each one carbon farther away. It is shown in Level 2 feedback. Where the
table does not apply (halides, rings, C=C, O–H) the **Type** column gives the Table 15.2 value.

Signals are listed in Klein's shorthand: δ (chemical shift), I (integration), m (multiplicity).

## Levels

| Level | Compounds drawn | Every run includes |
| --- | :---: | --- |
| 1: Equivalent protons | 5 | a symmetric molecule, a branched one, a ring, and two look-alike groups that are not chemically equivalent |
| 2: Chemical shift | 5 | a C–H on a carbon bonded to O, a C–H next to C=O, a far-downfield signal (aryl, vinylic, aldehyde or acid), and a C–H on a carbon bonded to Br |
| 3: Integration | 4 | a ratio with halves to scale up, a set of 6 equivalent protons or more, and three or more signals |
| 4: Multiplicity | 5 | a sextet or septet, an O–H, a singlet from a group with no neighbouring protons, and a quartet |
| 5: Solve it | 8 | a free draw, preferring a compound family not yet used |

## Contents

- **Ketone**: Acetone, 2-Butanone, 3-Pentanone
- **Alkyl halide**: 1,2-Dichloroethane, Bromoethane, 1-Bromopropane, 2-Bromopropane
- **Cycloalkane**: Cyclohexane
- **Alcohol**: Ethanol, 1-Propanol, 2-Propanol, tert-Butyl alcohol
- **Ether**: Diethyl ether, tert-Butyl methyl ether
- **Ester**: Ethyl acetate, Methyl acetate, Methyl propanoate, Isopropyl acetate
- **Aldehyde**: 2,2-Dimethylpropanal
- **Alkene**: 2-Methylpropene
- **Carboxylic acid**: Acetic acid, Propanoic acid, Butanoic acid, 2-Methylpropanoic acid
- **Aromatic hydrocarbon**: 1,4-Dimethylbenzene, 1,3,5-Trimethylbenzene

## Acetone

`acetone` · Ketone · C₃H₆O · appears in L1 Equivalent protons

**1 signal.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| a | CH₃ (methyl) | 2.17 | 6H | singlet (n = 0) | methyl 0.9 + 1 (next to the C=O) ≈ 1.9 ppm | Next to a C=O, 1.9–2.7 | the two CH₃ groups, both bonded to the C=O |

Chemical equivalence (Level 1): **a**: the C=O sits in the middle, so the two CH₃ groups are mirror images.

## 1,2-Dichloroethane

`dichloroethane` · Alkyl halide · C₂H₄Cl₂ · appears in L1 Equivalent protons

**1 signal.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| a | CH₂ (methylene) | 3.73 | 4H | singlet (n = 0) | none | Alkyl halide (on the carbon bonded to Br or Cl), 2–4 | the two CH₂ groups |

Chemical equivalence (Level 1): **a**: the molecule is the same from either end: each CH₂ carries one Cl and one CH₂.

## Cyclohexane

`cyclohexane` · Cycloalkane · C₆H₁₂ · appears in L1 Equivalent protons

**1 signal.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| a | CH₂ (methylene) | 1.43 | 12H | singlet (n = 0) | methylene 1.2 (no electronegative neighbours) ≈ 1.2 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the six ring CH₂ groups |

Chemical equivalence (Level 1): **a**: every CH₂ has the same neighbours, and turning the ring moves each one onto the next.

## Ethanol

`ethanol` · Alcohol · C₂H₆O · appears in L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**3 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH₂ (methylene) | 3.69 | 2H | quartet (n = 3) | methylene 1.2 + 2.5 (next to the O) ≈ 3.7 ppm | Next to an O (alcohol, ether or ester), ~3.3–5 | the CH₂ bonded to the O |
| c | OH | 2.61 | 1H | singlet (labile O–H) | none | Alcohol O–H, 2–5 | the O–H |
| a | CH₃ (methyl) | 1.22 | 3H | triplet (n = 2) | methyl 0.9 + 0.5 (one carbon from the O) ≈ 1.4 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the CH₃ at the end of the chain |

Pattern: isolated ethyl group: 3H triplet + 2H quartet.

Usual Level 5 decoys, and the evidence that rules each out:

- **Propanoic acid**: Chemical shift: the quartet at δ 3.69 (relative area 2) sits in the range for protons on a carbon bonded to O (~3.3–5 ppm). In Propanoic acid, the 2H quartet comes from the CH₂ bonded to the C=O: methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm.
- **Ethyl acetate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 2 : 3 (smallest to largest). Ethyl acetate would give 1 : 1.5 : 1.5, from its kinds of protons.
- **Methyl propanoate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 2 : 3 (smallest to largest). Methyl propanoate would give 1 : 1.5 : 1.5, from its kinds of protons.

## 1-Propanol

`propanol` · Alcohol · C₃H₈O · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**4 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| c | CH₂ (methylene) | 3.58 | 2H | triplet (n = 2) | methylene 1.2 + 2.5 (next to the O) ≈ 3.7 ppm | Next to an O (alcohol, ether or ester), ~3.3–5 | the CH₂ bonded to the O |
| d | OH | 2.26 | 1H | singlet (labile O–H) | none | Alcohol O–H, 2–5 | the O–H |
| b | CH₂ (methylene) | 1.57 | 2H | sextet (n = 5) | methylene 1.2 + 0.5 (one carbon from the O) ≈ 1.7 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the middle CH₂, one carbon from the O |
| a | CH₃ (methyl) | 0.93 | 3H | triplet (n = 2) | methyl 0.9 (no electronegative neighbours) ≈ 0.9 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the CH₃ at the end of the chain, two carbons from the O |

Usual Level 5 decoys, and the evidence that rules each out:

- **Butanoic acid**: Chemical shift: the triplet at δ 3.58 (relative area 2) sits in the range for protons on a carbon bonded to O (~3.3–5 ppm). In Butanoic acid, the 2H triplet comes from the CH₂ bonded to the C=O: methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm.
- **Ethanol**: Number of signals: Ethanol has 3 kinds of protons, so it would give 3 signals. This spectrum has 4.
- **2-Propanol**: Number of signals: 2-Propanol has 3 kinds of protons, so it would give 3 signals. This spectrum has 4.

## 2-Propanol

`isopropanol` · Alcohol · C₃H₈O · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**3 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH (methine) | 4.02 | 1H | septet (n = 6) | methine 1.7 + 2.5 (next to the O) ≈ 4.2 ppm | Next to an O (alcohol, ether or ester), ~3.3–5 | the CH bonded to the O |
| c | OH | 2.16 | 1H | singlet (labile O–H) | none | Alcohol O–H, 2–5 | the O–H |
| a | CH₃ (methyl) | 1.20 | 6H | doublet (n = 1) | methyl 0.9 + 0.5 (one carbon from the O) ≈ 1.4 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the two CH₃ groups on the central CH |

Pattern: isopropyl group: 6H doublet + 1H septet.

Chemical equivalence (Level 1): **a**: both CH₃ groups hang off the same CH, so they are mirror images.

Usual Level 5 decoys, and the evidence that rules each out:

- **Isopropyl acetate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 : 6 (smallest to largest). Isopropyl acetate would give 1 : 3 : 6, from its kinds of protons.
- **2-Methylpropanoic acid**: Chemical shift: the septet at δ 4.02 (relative area 1) sits in the range for protons on a carbon bonded to O (~3.3–5 ppm). In 2-Methylpropanoic acid, the 1H septet comes from the CH bonded to the C=O: methine 1.7 + 1 (next to the C=O) ≈ 2.7 ppm.
- **Ethanol**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 : 6 (smallest to largest). Ethanol would give 1 : 2 : 3, from its kinds of protons.

## tert-Butyl alcohol

`tbutanol` · Alcohol · C₄H₁₀O · appears in L1 Equivalent protons, L3 Integration, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | OH | 2.05 | 1H | singlet (labile O–H) | none | Alcohol O–H, 2–5 | the O–H |
| a | CH₃ (methyl) | 1.28 | 9H | singlet (n = 0) | methyl 0.9 + 0.5 (one carbon from the O) ≈ 1.4 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the three CH₃ groups on the central carbon |

Pattern: tert-butyl group: 9H singlet.

Chemical equivalence (Level 1): **a**: all three CH₃ groups hang off the same carbon, and turning the molecule swaps them.

Usual Level 5 decoys, and the evidence that rules each out:

- **2,2-Dimethylpropanal**: Chemical shift: the singlet at δ 2.05 (relative area 1) sits in the range for an alcohol O–H (2–5 ppm). In 2,2-Dimethylpropanal, the 1H singlet comes from the aldehyde proton, on the C=O carbon, which would sit at ~10 ppm.
- **tert-Butyl methyl ether**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 9 (smallest to largest). tert-Butyl methyl ether would give 1 : 3, from its kinds of protons.
- **Diethyl ether**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 9 (smallest to largest). Diethyl ether would give 1 : 1.5, from its kinds of protons.

## Diethyl ether

`diethylether` · Ether · C₄H₁₀O · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH₂ (methylene) | 3.48 | 4H | quartet (n = 3) | methylene 1.2 + 2.5 (next to the O) ≈ 3.7 ppm | Next to an O (alcohol, ether or ester), ~3.3–5 | the two CH₂ groups bonded to the O |
| a | CH₃ (methyl) | 1.21 | 6H | triplet (n = 2) | methyl 0.9 + 0.5 (one carbon from the O) ≈ 1.4 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the two CH₃ groups at the ends |

Pattern: two equivalent isolated ethyl groups: 6H triplet + 4H quartet.

Chemical equivalence (Level 1): **a**: the O sits in the middle, so the two ethyl groups are mirror images. **b**: the O sits in the middle, so the two ethyl groups are mirror images.

Usual Level 5 decoys, and the evidence that rules each out:

- **3-Pentanone**: Chemical shift: the quartet at δ 3.48 (relative area 1) sits in the range for protons on a carbon bonded to O (~3.3–5 ppm). In 3-Pentanone, the 4H quartet comes from the two CH₂ groups bonded to the C=O: methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm.
- **Bromoethane**: Chemical shift: the quartet at δ 3.48 (relative area 1) sits in the range for protons on a carbon bonded to O (~3.3–5 ppm). In Bromoethane, the 2H quartet comes from the CH₂ bonded to the Br, which would sit at 2–4 ppm.
- **tert-Butyl alcohol**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1.5 (smallest to largest). tert-Butyl alcohol would give 1 : 9, from its kinds of protons.

## tert-Butyl methyl ether

`mtbe` · Ether · C₅H₁₂O · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| a | CH₃ (methyl) | 3.22 | 3H | singlet (n = 0) | methyl 0.9 + 2.5 (next to the O) ≈ 3.4 ppm | Next to an O (alcohol, ether or ester), ~3.3–5 | the CH₃ bonded to the O |
| b | CH₃ (methyl) | 1.20 | 9H | singlet (n = 0) | methyl 0.9 + 0.5 (one carbon from the O) ≈ 1.4 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the three CH₃ groups of the tert-butyl group |

Pattern: tert-butyl group: 9H singlet.

Chemical equivalence (Level 1): **b**: all three hang off the same carbon, and turning the molecule swaps them.

Usual Level 5 decoys, and the evidence that rules each out:

- **tert-Butyl alcohol**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 3 (smallest to largest). tert-Butyl alcohol would give 1 : 9, from its kinds of protons.
- **Methyl acetate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 3 (smallest to largest). Methyl acetate would give 1 : 1, from its kinds of protons.
- **2,2-Dimethylpropanal**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 3 (smallest to largest). 2,2-Dimethylpropanal would give 1 : 9, from its kinds of protons.

## Ethyl acetate

`ethylacetate` · Ester · C₄H₈O₂ · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**3 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH₂ (methylene) | 4.12 | 2H | quartet (n = 3) | methylene 1.2 + 3 (next to the ester O) ≈ 4.2 ppm | Next to an O (alcohol, ether or ester), ~3.3–5 | the CH₂ bonded to the ester O |
| a | CH₃ (methyl) | 2.05 | 3H | singlet (n = 0) | methyl 0.9 + 1 (next to the C=O) ≈ 1.9 ppm | Next to a C=O, 1.9–2.7 | the CH₃ bonded to the C=O |
| c | CH₃ (methyl) | 1.26 | 3H | triplet (n = 2) | methyl 0.9 + 0.6 (one carbon from the ester O) ≈ 1.5 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the CH₃ at the end of the ethyl group |

Pattern: isolated ethyl group: 3H triplet + 2H quartet.

Usual Level 5 decoys, and the evidence that rules each out:

- **Methyl propanoate**: Chemical shift: the quartet at δ 4.12 (relative area 1) sits in the range for protons on a carbon bonded to O (~3.3–5 ppm). In Methyl propanoate, the 2H quartet comes from the CH₂ bonded to the C=O: methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm.
- **2-Butanone**: Chemical shift: the quartet at δ 4.12 (relative area 1) sits in the range for protons on a carbon bonded to O (~3.3–5 ppm). In 2-Butanone, the 2H quartet comes from the CH₂ bonded to the C=O: methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm.
- **Ethanol**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1.5 : 1.5 (smallest to largest). Ethanol would give 1 : 2 : 3, from its kinds of protons.

## Methyl acetate

`methylacetate` · Ester · C₃H₆O₂ · appears in L1 Equivalent protons, L2 Chemical shift, L4 Multiplicity, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH₃ (methyl) | 3.67 | 3H | singlet (n = 0) | methyl 0.9 + 3 (next to the ester O) ≈ 3.9 ppm | Next to an O (alcohol, ether or ester), ~3.3–5 | the CH₃ bonded to the ester O |
| a | CH₃ (methyl) | 2.06 | 3H | singlet (n = 0) | methyl 0.9 + 1 (next to the C=O) ≈ 1.9 ppm | Next to a C=O, 1.9–2.7 | the CH₃ bonded to the C=O |

Usual Level 5 decoys, and the evidence that rules each out:

- **tert-Butyl methyl ether**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 (smallest to largest). tert-Butyl methyl ether would give 1 : 3, from its kinds of protons.
- **Acetic acid**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 (smallest to largest). Acetic acid would give 1 : 3, from its kinds of protons.
- **tert-Butyl alcohol**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 (smallest to largest). tert-Butyl alcohol would give 1 : 9, from its kinds of protons.

## Methyl propanoate

`methylpropanoate` · Ester · C₄H₈O₂ · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**3 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| c | CH₃ (methyl) | 3.67 | 3H | singlet (n = 0) | methyl 0.9 + 3 (next to the ester O) ≈ 3.9 ppm | Next to an O (alcohol, ether or ester), ~3.3–5 | the CH₃ bonded to the ester O |
| b | CH₂ (methylene) | 2.33 | 2H | quartet (n = 3) | methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm | Next to a C=O, 1.9–2.7 | the CH₂ bonded to the C=O |
| a | CH₃ (methyl) | 1.14 | 3H | triplet (n = 2) | methyl 0.9 + 0.2 (one carbon from the C=O) ≈ 1.1 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the CH₃ at the end of the ethyl group |

Pattern: isolated ethyl group: 3H triplet + 2H quartet.

Usual Level 5 decoys, and the evidence that rules each out:

- **Ethyl acetate**: Chemical shift: the singlet at δ 3.67 (relative area 1.5) sits in the range for protons on a carbon bonded to O (~3.3–5 ppm). In Ethyl acetate, the 3H singlet comes from the CH₃ bonded to the C=O: methyl 0.9 + 1 (next to the C=O) ≈ 1.9 ppm.
- **2-Butanone**: Chemical shift: the singlet at δ 3.67 (relative area 1.5) sits in the range for protons on a carbon bonded to O (~3.3–5 ppm). In 2-Butanone, the 3H singlet comes from the CH₃ bonded to the C=O: methyl 0.9 + 1 (next to the C=O) ≈ 1.9 ppm.
- **Propanoic acid**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1.5 : 1.5 (smallest to largest). Propanoic acid would give 1 : 2 : 3, from its kinds of protons.

## Isopropyl acetate

`isopropylacetate` · Ester · C₅H₁₀O₂ · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**3 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH (methine) | 4.99 | 1H | septet (n = 6) | methine 1.7 + 3 (next to the ester O) ≈ 4.7 ppm | Next to an O (alcohol, ether or ester), ~3.3–5 | the CH bonded to the ester O |
| a | CH₃ (methyl) | 2.02 | 3H | singlet (n = 0) | methyl 0.9 + 1 (next to the C=O) ≈ 1.9 ppm | Next to a C=O, 1.9–2.7 | the CH₃ bonded to the C=O |
| c | CH₃ (methyl) | 1.23 | 6H | doublet (n = 1) | methyl 0.9 + 0.6 (one carbon from the ester O) ≈ 1.5 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the two CH₃ groups on the O–CH |

Pattern: isopropyl group: 6H doublet + 1H septet.

Chemical equivalence (Level 1): **c**: both hang off the same CH, so they are mirror images.

Usual Level 5 decoys, and the evidence that rules each out:

- **2-Propanol**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 3 : 6 (smallest to largest). 2-Propanol would give 1 : 1 : 6, from its kinds of protons.
- **2-Methylpropanoic acid**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 3 : 6 (smallest to largest). 2-Methylpropanoic acid would give 1 : 1 : 6, from its kinds of protons.
- **Ethyl acetate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 3 : 6 (smallest to largest). Ethyl acetate would give 1 : 1.5 : 1.5, from its kinds of protons.

## 2-Butanone

`butanone` · Ketone · C₄H₈O · appears in L1 Equivalent protons, L3 Integration, L4 Multiplicity, L5 Solve it

**3 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH₂ (methylene) | 2.44 | 2H | quartet (n = 3) | methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm | Next to a C=O, 1.9–2.7 | the CH₂ bonded to the C=O |
| a | CH₃ (methyl) | 2.14 | 3H | singlet (n = 0) | methyl 0.9 + 1 (next to the C=O) ≈ 1.9 ppm | Next to a C=O, 1.9–2.7 | the CH₃ bonded to the C=O |
| c | CH₃ (methyl) | 1.06 | 3H | triplet (n = 2) | methyl 0.9 + 0.2 (one carbon from the C=O) ≈ 1.1 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the CH₃ at the end of the ethyl group |

Pattern: isolated ethyl group: 3H triplet + 2H quartet.

Usual Level 5 decoys, and the evidence that rules each out:

- **Ethyl acetate**: Chemical shift: the quartet at δ 2.44 (relative area 1) sits in the range for protons next to a C=O (1.9–2.7 ppm). In Ethyl acetate, the 2H quartet comes from the CH₂ bonded to the ester O: methylene 1.2 + 3 (next to the ester O) ≈ 4.2 ppm.
- **Methyl propanoate**: Chemical shift: the singlet at δ 2.14 (relative area 1.5) sits in the range for protons next to a C=O (1.9–2.7 ppm). In Methyl propanoate, the 3H singlet comes from the CH₃ bonded to the ester O: methyl 0.9 + 3 (next to the ester O) ≈ 3.9 ppm.
- **Propanoic acid**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1.5 : 1.5 (smallest to largest). Propanoic acid would give 1 : 2 : 3, from its kinds of protons.

## 3-Pentanone

`pentanone` · Ketone · C₅H₁₀O · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH₂ (methylene) | 2.44 | 4H | quartet (n = 3) | methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm | Next to a C=O, 1.9–2.7 | the two CH₂ groups bonded to the C=O |
| a | CH₃ (methyl) | 1.06 | 6H | triplet (n = 2) | methyl 0.9 + 0.2 (one carbon from the C=O) ≈ 1.1 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the two CH₃ groups at the ends |

Pattern: two equivalent isolated ethyl groups: 6H triplet + 4H quartet.

Chemical equivalence (Level 1): **a**: the C=O sits in the middle, so the two ethyl groups are mirror images. **b**: the C=O sits in the middle, so the two ethyl groups are mirror images.

Usual Level 5 decoys, and the evidence that rules each out:

- **Diethyl ether**: Chemical shift: the quartet at δ 2.44 (relative area 1) sits in the range for protons next to a C=O (1.9–2.7 ppm). In Diethyl ether, the 4H quartet comes from the two CH₂ groups bonded to the O: methylene 1.2 + 2.5 (next to the O) ≈ 3.7 ppm.
- **Bromoethane**: Chemical shift: the quartet at δ 2.44 (relative area 1) sits in the range for protons next to a C=O (1.9–2.7 ppm). In Bromoethane, the 2H quartet comes from the CH₂ bonded to the Br, which would sit at 2–4 ppm.
- **2-Butanone**: Number of signals: 2-Butanone has 3 kinds of protons, so it would give 3 signals. This spectrum has 2.

## 2,2-Dimethylpropanal

`pivaldehyde` · Aldehyde · C₅H₁₀O · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH | 9.47 | 1H | singlet (n = 0) | none | Aldehyde (on the C=O carbon), ~10 | the aldehyde proton, on the C=O carbon |
| a | CH₃ (methyl) | 1.08 | 9H | singlet (n = 0) | methyl 0.9 + 0.2 (one carbon from the C=O) ≈ 1.1 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the three CH₃ groups on the central carbon |

Pattern: tert-butyl group: 9H singlet.

Chemical equivalence (Level 1): **a**: all three hang off the same carbon, and turning the molecule swaps them.

Usual Level 5 decoys, and the evidence that rules each out:

- **tert-Butyl alcohol**: Chemical shift: the singlet at δ 9.47 (relative area 1) sits in the range for an aldehyde proton (~10 ppm). In tert-Butyl alcohol, the 1H singlet comes from the O–H, which would sit at 2–5 ppm.
- **tert-Butyl methyl ether**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 9 (smallest to largest). tert-Butyl methyl ether would give 1 : 3, from its kinds of protons.
- **3-Pentanone**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 9 (smallest to largest). 3-Pentanone would give 1 : 1.5, from its kinds of protons.

## 2-Methylpropene

`isobutylene` · Alkene · C₄H₈ · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH₂ | 4.66 | 2H | singlet (n = 0) | none | Vinylic (on a C=C), 4.5–6.5 | the =CH₂ at the end of the C=C |
| a | CH₃ (methyl) | 1.73 | 6H | singlet (n = 0) | none | Allylic (on a carbon next to a C=C), ~2 | the two CH₃ groups on the C=C |

Chemical equivalence (Level 1): **a**: both sit on the same carbon of the C=C, so they are mirror images.

Usual Level 5 decoys, and the evidence that rules each out:

- **tert-Butyl methyl ether**: Chemical shift: the singlet at δ 4.66 (relative area 1) sits in the range for vinylic protons (4.5–6.5 ppm). In tert-Butyl methyl ether, the 3H singlet comes from the CH₃ bonded to the O: methyl 0.9 + 2.5 (next to the O) ≈ 3.4 ppm.
- **Acetic acid**: Chemical shift: the singlet at δ 4.66 (relative area 1) sits in the range for vinylic protons (4.5–6.5 ppm). In Acetic acid, the 1H singlet comes from the carboxylic acid O–H, which would sit at ~12 ppm.
- **1,3,5-Trimethylbenzene**: Chemical shift: the singlet at δ 4.66 (relative area 1) sits in the range for vinylic protons (4.5–6.5 ppm). In 1,3,5-Trimethylbenzene, the 3H singlet comes from the three ring protons, which would sit at 6.5–8 ppm.

## Bromoethane

`bromoethane` · Alkyl halide · C₂H₅Br · appears in L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH₂ (methylene) | 3.43 | 2H | quartet (n = 3) | none | Alkyl halide (on the carbon bonded to Br or Cl), 2–4 | the CH₂ bonded to the Br |
| a | CH₃ (methyl) | 1.67 | 3H | triplet (n = 2) | none | Alkyl (methyl, methylene, methine), 0.9–1.7 | the CH₃ at the end of the chain |

Pattern: isolated ethyl group: 3H triplet + 2H quartet.

Usual Level 5 decoys, and the evidence that rules each out:

- **Diethyl ether**: Chemical shift: the quartet at δ 3.43 (relative area 1) sits in the range for protons on a carbon bonded to Br or Cl (2–4 ppm). In Diethyl ether, the 4H quartet comes from the two CH₂ groups bonded to the O: methylene 1.2 + 2.5 (next to the O) ≈ 3.7 ppm.
- **3-Pentanone**: Chemical shift: the quartet at δ 3.43 (relative area 1) sits in the range for protons on a carbon bonded to Br or Cl (2–4 ppm). In 3-Pentanone, the 4H quartet comes from the two CH₂ groups bonded to the C=O: methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm.
- **2-Bromopropane**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1.5 (smallest to largest). 2-Bromopropane would give 1 : 6, from its kinds of protons.

## 1-Bromopropane

`bromopropane` · Alkyl halide · C₃H₇Br · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**3 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| c | CH₂ (methylene) | 3.40 | 2H | triplet (n = 2) | none | Alkyl halide (on the carbon bonded to Br or Cl), 2–4 | the CH₂ bonded to the Br |
| b | CH₂ (methylene) | 1.89 | 2H | sextet (n = 5) | none | Alkyl (methyl, methylene, methine), 0.9–1.7 | the middle CH₂, one carbon from the Br |
| a | CH₃ (methyl) | 1.03 | 3H | triplet (n = 2) | methyl 0.9 (no electronegative neighbours) ≈ 0.9 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the CH₃ at the end of the chain, two carbons from the Br |

Usual Level 5 decoys, and the evidence that rules each out:

- **Ethyl acetate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 : 1.5 (smallest to largest). Ethyl acetate would give 1 : 1.5 : 1.5, from its kinds of protons.
- **Methyl propanoate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 : 1.5 (smallest to largest). Methyl propanoate would give 1 : 1.5 : 1.5, from its kinds of protons.
- **2-Butanone**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 : 1.5 (smallest to largest). 2-Butanone would give 1 : 1.5 : 1.5, from its kinds of protons.

## 2-Bromopropane

`bromopropane2` · Alkyl halide · C₃H₇Br · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH (methine) | 4.21 | 1H | septet (n = 6) | none | Alkyl halide (on the carbon bonded to Br or Cl), 2–4 | the CH bonded to the Br |
| a | CH₃ (methyl) | 1.71 | 6H | doublet (n = 1) | none | Alkyl (methyl, methylene, methine), 0.9–1.7 | the two CH₃ groups on the central CH |

Pattern: isopropyl group: 6H doublet + 1H septet.

Chemical equivalence (Level 1): **a**: both hang off the same CH, so they are mirror images.

Usual Level 5 decoys, and the evidence that rules each out:

- **Bromoethane**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 6 (smallest to largest). Bromoethane would give 1 : 1.5, from its kinds of protons.
- **2-Propanol**: Number of signals: 2-Propanol has 3 kinds of protons, so it would give 3 signals. This spectrum has 2.
- **tert-Butyl alcohol**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 6 (smallest to largest). tert-Butyl alcohol would give 1 : 9, from its kinds of protons.

## Acetic acid

`aceticacid` · Carboxylic acid · C₂H₄O₂ · appears in L2 Chemical shift, L4 Multiplicity, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | OH | 11.40 | 1H | singlet (labile O–H) | none | Carboxylic acid O–H, ~12 | the carboxylic acid O–H |
| a | CH₃ (methyl) | 2.10 | 3H | singlet (n = 0) | methyl 0.9 + 1 (next to the C=O) ≈ 1.9 ppm | Next to a C=O, 1.9–2.7 | the CH₃ bonded to the C=O |

Usual Level 5 decoys, and the evidence that rules each out:

- **Methyl acetate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 3 (smallest to largest). Methyl acetate would give 1 : 1, from its kinds of protons.
- **tert-Butyl methyl ether**: Chemical shift: the singlet at δ 11.40 (relative area 1) sits in the range for a carboxylic acid O–H (~12 ppm). In tert-Butyl methyl ether, the 3H singlet comes from the CH₃ bonded to the O: methyl 0.9 + 2.5 (next to the O) ≈ 3.4 ppm.
- **2-Methylpropene**: Chemical shift: the singlet at δ 11.40 (relative area 1) sits in the range for a carboxylic acid O–H (~12 ppm). In 2-Methylpropene, the 2H singlet comes from the =CH₂ at the end of the C=C, which would sit at 4.5–6.5 ppm.

## Propanoic acid

`propanoicacid` · Carboxylic acid · C₃H₆O₂ · appears in L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**3 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| c | OH | 11.70 | 1H | singlet (labile O–H) | none | Carboxylic acid O–H, ~12 | the carboxylic acid O–H |
| b | CH₂ (methylene) | 2.38 | 2H | quartet (n = 3) | methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm | Next to a C=O, 1.9–2.7 | the CH₂ bonded to the C=O |
| a | CH₃ (methyl) | 1.16 | 3H | triplet (n = 2) | methyl 0.9 + 0.2 (one carbon from the C=O) ≈ 1.1 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the CH₃ at the end of the chain |

Pattern: isolated ethyl group: 3H triplet + 2H quartet.

Usual Level 5 decoys, and the evidence that rules each out:

- **Ethanol**: Chemical shift: the singlet at δ 11.70 (relative area 1) sits in the range for a carboxylic acid O–H (~12 ppm). In Ethanol, the 1H singlet comes from the O–H, which would sit at 2–5 ppm.
- **Methyl propanoate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 2 : 3 (smallest to largest). Methyl propanoate would give 1 : 1.5 : 1.5, from its kinds of protons.
- **2-Butanone**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 2 : 3 (smallest to largest). 2-Butanone would give 1 : 1.5 : 1.5, from its kinds of protons.

## Butanoic acid

`butanoicacid` · Carboxylic acid · C₄H₈O₂ · appears in L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**4 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| d | OH | 11.80 | 1H | singlet (labile O–H) | none | Carboxylic acid O–H, ~12 | the carboxylic acid O–H |
| c | CH₂ (methylene) | 2.35 | 2H | triplet (n = 2) | methylene 1.2 + 1 (next to the C=O) ≈ 2.2 ppm | Next to a C=O, 1.9–2.7 | the CH₂ bonded to the C=O |
| b | CH₂ (methylene) | 1.68 | 2H | sextet (n = 5) | methylene 1.2 + 0.2 (one carbon from the C=O) ≈ 1.4 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the middle CH₂, one carbon from the C=O |
| a | CH₃ (methyl) | 0.99 | 3H | triplet (n = 2) | methyl 0.9 (no electronegative neighbours) ≈ 0.9 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the CH₃ at the end of the chain, two carbons from the C=O |

Usual Level 5 decoys, and the evidence that rules each out:

- **1-Propanol**: Chemical shift: the singlet at δ 11.80 (relative area 1) sits in the range for a carboxylic acid O–H (~12 ppm). In 1-Propanol, the 1H singlet comes from the O–H, which would sit at 2–5 ppm.
- **Propanoic acid**: Number of signals: Propanoic acid has 3 kinds of protons, so it would give 3 signals. This spectrum has 4.
- **2-Methylpropanoic acid**: Number of signals: 2-Methylpropanoic acid has 3 kinds of protons, so it would give 3 signals. This spectrum has 4.

## 2-Methylpropanoic acid

`isobutyricacid` · Carboxylic acid · C₄H₈O₂ · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**3 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| c | OH | 11.90 | 1H | singlet (labile O–H) | none | Carboxylic acid O–H, ~12 | the carboxylic acid O–H |
| b | CH (methine) | 2.58 | 1H | septet (n = 6) | methine 1.7 + 1 (next to the C=O) ≈ 2.7 ppm | Next to a C=O, 1.9–2.7 | the CH bonded to the C=O |
| a | CH₃ (methyl) | 1.21 | 6H | doublet (n = 1) | methyl 0.9 + 0.2 (one carbon from the C=O) ≈ 1.1 ppm | Alkyl (methyl, methylene, methine), 0.9–1.7 | the two CH₃ groups on the CH |

Pattern: isopropyl group: 6H doublet + 1H septet.

Chemical equivalence (Level 1): **a**: both hang off the same CH, so they are mirror images.

Usual Level 5 decoys, and the evidence that rules each out:

- **2-Propanol**: Chemical shift: the singlet at δ 11.90 (relative area 1) sits in the range for a carboxylic acid O–H (~12 ppm). In 2-Propanol, the 1H singlet comes from the O–H, which would sit at 2–5 ppm.
- **Isopropyl acetate**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 : 6 (smallest to largest). Isopropyl acetate would give 1 : 3 : 6, from its kinds of protons.
- **Propanoic acid**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1 : 6 (smallest to largest). Propanoic acid would give 1 : 2 : 3, from its kinds of protons.

## 1,4-Dimethylbenzene

`pxylene` · Aromatic hydrocarbon · C₈H₁₀ · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L4 Multiplicity, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH | 7.05 | 4H | singlet (n = 0) | none | Aryl (on a benzene ring), 6.5–8 | the four ring protons |
| a | CH₃ (methyl) | 2.30 | 6H | singlet (n = 0) | none | Aromatic methyl (a CH₃ on a benzene ring), ~2.5 | the two CH₃ groups on the ring |

Chemical equivalence (Level 1): **a**: they sit at opposite corners of the ring, so the molecule’s symmetry swaps them. **b**: with identical groups at opposite corners, every ring proton has the same neighbours: one CH and one carbon carrying a CH₃.

Usual Level 5 decoys, and the evidence that rules each out:

- **1,3,5-Trimethylbenzene**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1.5 (smallest to largest). 1,3,5-Trimethylbenzene would give 1 : 3, from its kinds of protons.
- **tert-Butyl alcohol**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1.5 (smallest to largest). tert-Butyl alcohol would give 1 : 9, from its kinds of protons.
- **tert-Butyl methyl ether**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 1.5 (smallest to largest). tert-Butyl methyl ether would give 1 : 3, from its kinds of protons.

## 1,3,5-Trimethylbenzene

`mesitylene` · Aromatic hydrocarbon · C₉H₁₂ · appears in L1 Equivalent protons, L2 Chemical shift, L3 Integration, L5 Solve it

**2 signals.**

| Kind | Group | δ (ppm) | I | m | Estimate | Type | Protons |
| :---: | --- | ---: | ---: | --- | --- | --- | --- |
| b | CH | 6.78 | 3H | singlet (n = 0) | none | Aryl (on a benzene ring), 6.5–8 | the three ring protons |
| a | CH₃ (methyl) | 2.26 | 9H | singlet (n = 0) | none | Aromatic methyl (a CH₃ on a benzene ring), ~2.5 | the three CH₃ groups on the ring |

Chemical equivalence (Level 1): **a**: they are spaced evenly around the ring, so turning it by a third swaps them. **b**: each ring proton sits between two carbons carrying a CH₃, so all three have the same surroundings.

Usual Level 5 decoys, and the evidence that rules each out:

- **1,4-Dimethylbenzene**: Integration: dividing the integration values by the smallest gives a ratio of about 1 : 3 (smallest to largest). 1,4-Dimethylbenzene would give 1 : 1.5, from its kinds of protons.
- **tert-Butyl methyl ether**: Chemical shift: the singlet at δ 6.78 (relative area 1) sits in the range for aryl protons (6.5–8 ppm). In tert-Butyl methyl ether, the 3H singlet comes from the CH₃ bonded to the O: methyl 0.9 + 2.5 (next to the O) ≈ 3.4 ppm.
- **2-Methylpropene**: Chemical shift: the singlet at δ 6.78 (relative area 1) sits in the range for aryl protons (6.5–8 ppm). In 2-Methylpropene, the 2H singlet comes from the =CH₂ at the end of the C=C, which would sit at 4.5–6.5 ppm.

## Key terms by level

Shown in the Key terms box before each level (first six), in the glossary in the reference
panel, and in the quick term check on each level-complete screen.

**Level 1: Equivalent protons**

- **proton**: What NMR calls each H atom, because its nucleus is a single positively charged particle.
- **chemically equivalent**: In identical environments, swapped by a rotation or reflection of the molecule, so they give one signal.
- **signal**: A peak, or a cluster of peaks, produced by one kind of proton.
- **number of signals**: Tells you how many different kinds of protons a molecule has.
- **symmetry operation**: A rotation or reflection that leaves the molecule looking exactly the same.

**Level 2: Chemical shift**

- **chemical shift (δ)**: Where a signal sits along the x-axis, measured in ppm from TMS.
- **shielded**: Surrounded by more electron density, so the signal appears farther right.
- **deshielded**: Stripped of some electron density by a nearby electronegative atom, so the signal moves left.
- **downfield**: Toward the left side of the spectrum, at larger δ.
- **upfield**: Toward the right side of the spectrum, at smaller δ.
- **inductive effect**: An electronegative atom pulling electron density through bonds: strongest on the next carbon, fading with distance.
- **benchmark values**: Starting shifts for protons with no electronegative neighbours: CH₃ ~0.9, CH₂ ~1.2, CH ~1.7 ppm.
- **methyl**: A CH₃ group.
- **methylene**: A CH₂ group.
- **methine**: A carbon carrying a single H, as in R₃C–H.
- **TMS**: Tetramethylsilane, the reference compound whose signal is set at 0 ppm.
- **ppm**: Parts per million: the unit chemical shifts are measured in.

**Level 3: Integration**

- **integration**: The area under a signal, which tells you how many protons produce it.
- **integration values**: The numbers printed under the signals; they only mean something compared with each other.
- **ratio of protons**: What you get by dividing every integration value by the smallest one.
- **molecular formula**: Gives the total number of H, which turns a ratio into actual counts.

**Level 4: Multiplicity**

- **multiplicity**: The number of peaks in a signal.
- **n + 1 rule**: A proton with n neighbouring protons gives a signal with n + 1 peaks.
- **neighbouring protons**: The H atoms on adjacent carbons: the ones that split a signal.
- **spin-spin splitting (coupling)**: Neighbouring protons breaking each other’s signals into several peaks.
- **labile**: Exchanged quickly between molecules, like an O–H proton, so it neither splits nor is split.
- **coupling constant (J)**: The spacing between the peaks of a signal, in hertz; two protons that split each other share the same value.
- **singlet**: A signal with one peak: no neighbouring protons.
- **doublet**: A signal with two peaks: one neighbouring proton.
- **triplet**: A signal with three peaks: two neighbouring protons.
- **quartet**: A signal with four peaks: three neighbouring protons.
- **septet**: A signal with seven peaks: six neighbouring protons, as in an isopropyl CH.

**Level 5: Solve it**

- **δ, I, m**: Shorthand for the three characteristics of every signal: chemical shift, integration and multiplicity.
- **isolated ethyl group**: A triplet and a quartet in a 3 : 2 ratio: CH₃CH₂– with nothing else splitting it.
- **isopropyl group**: A doublet and a septet in a 6 : 1 ratio: (CH₃)₂CH–.
- **tert-butyl group**: A singlet of nine equivalent protons: (CH₃)₃C–.

