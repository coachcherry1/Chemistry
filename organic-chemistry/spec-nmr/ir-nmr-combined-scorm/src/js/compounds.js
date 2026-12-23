/* compounds.js: the bank. Each compound is written once:
 *
 *   id, name   the name students see
 *   smiles     the structure. Everything else (the drawing, the formula and
 *              HDI, which H are equivalent, how many H each signal holds, the
 *              splitting, the functional group, which IR bands it must show)
 *              is computed from it in model.js.
 *   d          the ¹H chemical shifts (ppm, CDCl₃, literature values), one per
 *              kind of proton, in the order its first atom appears in the
 *              SMILES. An O–H or N–H shift is a typical value inside the
 *              range that proton wanders over.
 *   ir         IR band positions (cm⁻¹) that differ from the group values in
 *              model.js: co (C=O), oh (O–H centre), nh (first N–H), cn (C≡N),
 *              cho (aldehyde C–H), co1 (C–O, fingerprint),
 *              ring (the scored ring C=C, the stronger band), ring2 (its weaker
 *              partner), oop (ring C–H bend, fingerprint), extra (more
 *              fingerprint bands, [cm⁻¹, depth]). Checked against NIST
 *              (see the README).
 *   worked     the worked example: never an answer, can be a wrong option.
 *
 * Isomer sets are not typed: compounds that share a molecular formula form
 * one. A set of three or more can give a Level 2 problem, four or more a
 * Level 3 problem. Level 4 needs a compound that splits into a row of the
 * pieces in mol.js; Level 1 can use any compound.
 *
 * Every value here is a literature or group-frequency value; NIST_CHECK.md
 * records the comparison with NIST (IR) and PubChem (¹H NMR), 2026-12-23.
 */

var COMPOUNDS = [

  /* C₃H₈O: two alcohols and an ether */
  { id: 'propanol1', name: '1-Propanol', smiles: 'CCCO', d: [0.94, 1.58, 3.58, 2.10], ir: { oh: 3330, co1: 1060 } },
  { id: 'propanol2', name: '2-Propanol', smiles: 'CC(C)O', d: [1.21, 4.03, 2.10], ir: { oh: 3340, co1: 1130 } },
  { id: 'methoxyethane', name: 'Ethyl methyl ether', smiles: 'CCOC', d: [1.20, 3.47, 3.33], ir: { co1: 1120 } },

  /* C₄H₁₀O */
  { id: 'tbutanol', name: 'tert-Butyl alcohol', smiles: 'CC(C)(C)O', d: [1.28, 2.00], ir: { oh: 3360, co1: 1200 } },
  { id: 'isobutanol', name: '2-Methyl-1-propanol', smiles: 'CC(C)CO', d: [0.92, 1.77, 3.40, 2.30], ir: { oh: 3330, co1: 1040 } },
  { id: 'diethylether', name: 'Diethyl ether', smiles: 'CCOCC', d: [1.21, 3.48], ir: { co1: 1122 } },
  { id: 'methoxypropane2', name: '2-Methoxypropane', smiles: 'CC(C)OC', d: [1.14, 3.47, 3.31], ir: { co1: 1110 } },

  /* C₄H₈O: a ketone and two aldehydes */
  { id: 'butanone', name: '2-Butanone', smiles: 'CCC(C)=O', d: [1.06, 2.44, 2.14], ir: { co: 1717 } },
  { id: 'butanal', name: 'Butanal', smiles: 'CCCC=O', d: [0.97, 1.68, 2.42, 9.77], ir: { co: 1728 } },
  { id: 'isobutanal', name: '2-Methylpropanal', smiles: 'CC(C)C=O', d: [1.13, 2.44, 9.63], ir: { co: 1729, cho: 2815 } },

  /* C₄H₈O₂: two acids and two esters */
  { id: 'butanoicacid', name: 'Butanoic acid', smiles: 'CCCC(=O)O', d: [0.98, 1.68, 2.35, 11.8], ir: { co: 1712 } },
  { id: 'isobutyricacid', name: '2-Methylpropanoic acid', smiles: 'CC(C)C(=O)O', d: [1.21, 2.58, 11.9], ir: { co: 1707 } },
  { id: 'ethylacetate', name: 'Ethyl acetate', smiles: 'CC(=O)OCC', d: [2.04, 4.12, 1.26], ir: { co: 1742, co1: 1240 } },
  { id: 'methylpropanoate', name: 'Methyl propanoate', smiles: 'CCC(=O)OC', d: [1.14, 2.32, 3.67], ir: { co: 1740, co1: 1200 }, worked: true },

  /* C₅H₁₀O: three ketones and an aldehyde */
  { id: 'pentanone2', name: '2-Pentanone', smiles: 'CCCC(C)=O', d: [0.92, 1.60, 2.41, 2.13], ir: { co: 1717 } },
  { id: 'pentanone3', name: '3-Pentanone', smiles: 'CCC(=O)CC', d: [1.05, 2.44], ir: { co: 1716 } },
  { id: 'mbutanone', name: '3-Methyl-2-butanone', smiles: 'CC(C)C(C)=O', d: [1.11, 2.58, 2.14], ir: { co: 1715 } },
  { id: 'pivaldehyde', name: '2,2-Dimethylpropanal', smiles: 'CC(C)(C)C=O', d: [1.08, 9.48], ir: { co: 1725, cho: 2805 } },

  /* C₅H₁₀O₂: four esters and an acid */
  { id: 'isopropylacetate', name: 'Isopropyl acetate', smiles: 'CC(=O)OC(C)C', d: [2.02, 5.00, 1.23], ir: { co: 1735, co1: 1245 } },
  { id: 'methylisobutyrate', name: 'Methyl 2-methylpropanoate', smiles: 'CC(C)C(=O)OC', d: [1.17, 2.56, 3.67], ir: { co: 1738, co1: 1158, extra: [[1198, 0.75]] } },
  { id: 'propylacetate', name: 'Propyl acetate', smiles: 'CCCOC(C)=O', d: [0.94, 1.65, 4.03, 2.05], ir: { co: 1742, co1: 1240 } },
  { id: 'methylbutanoate', name: 'Methyl butanoate', smiles: 'CCCC(=O)OC', d: [0.95, 1.66, 2.30, 3.67], ir: { co: 1740, co1: 1175 } },
  { id: 'ethylpropanoate', name: 'Ethyl propanoate', smiles: 'CCC(=O)OCC', d: [1.14, 2.32, 4.13, 1.26], ir: { co: 1738, co1: 1190 } },
  { id: 'pivalicacid', name: '2,2-Dimethylpropanoic acid', smiles: 'CC(C)(C)C(=O)O', d: [1.23, 11.9], ir: { co: 1700 } },

  /* C₄H₁₁N: 1°, 2° and 3° amines */
  { id: 'diethylamine', name: 'Diethylamine', smiles: 'CCNCC', d: [1.11, 2.65, 0.90], ir: { nh: 3288 } },
  { id: 'isobutylamine', name: '2-Methyl-1-propanamine', smiles: 'CC(C)CN', d: [0.90, 1.62, 2.52, 1.10], ir: { nh: 3370 } },
  { id: 'methylisopropylamine', name: 'N-Methyl-2-propanamine', smiles: 'CC(C)NC', d: [1.05, 2.71, 0.80, 2.41], ir: { nh: 3290 } },
  { id: 'dimethylethylamine', name: 'N,N-Dimethylethanamine', smiles: 'CCN(C)C', d: [1.03, 2.34, 2.20] },

  /* C₃H₉N */
  { id: 'propylamine', name: '1-Propanamine', smiles: 'CCCN', d: [0.92, 1.46, 2.66, 1.24], ir: { nh: 3370 } },
  { id: 'isopropylamine', name: '2-Propanamine', smiles: 'CC(C)N', d: [1.06, 3.09, 1.22], ir: { nh: 3360 } },
  { id: 'ethylmethylamine', name: 'N-Methylethanamine', smiles: 'CCNC', d: [1.10, 2.60, 0.80, 2.42], ir: { nh: 3290 } },
  { id: 'trimethylamine', name: 'Trimethylamine', smiles: 'CN(C)C', d: [2.12] },

  /* C₅H₉N: three nitriles */
  { id: 'pentanenitrile', name: 'Pentanenitrile', smiles: 'CCCCC#N', d: [0.95, 1.48, 1.66, 2.34], ir: { cn: 2247 } },
  { id: 'isovaleronitrile', name: '3-Methylbutanenitrile', smiles: 'CC(C)CC#N', d: [1.07, 1.95, 2.25], ir: { cn: 2247 } },
  { id: 'pivalonitrile', name: '2,2-Dimethylpropanenitrile', smiles: 'CC(C)(C)C#N', d: [1.37], ir: { cn: 2236 } },

  /* C₄H₉Br: three alkyl bromides */
  { id: 'bromobutane', name: '1-Bromobutane', smiles: 'CCCCBr', d: [0.93, 1.47, 1.85, 3.41] },
  { id: 'isobutylbromide', name: '1-Bromo-2-methylpropane', smiles: 'CC(C)CBr', d: [1.03, 1.97, 3.29] },
  { id: 'tbutylbromide', name: '2-Bromo-2-methylpropane', smiles: 'CC(C)(C)Br', d: [1.80] },

  /* C₆H₁₂O₂: four esters and two acids; two pairs are the same pieces in different places */
  { id: 'tbutylacetate', name: 'tert-Butyl acetate', smiles: 'CC(=O)OC(C)(C)C', d: [1.97, 1.45], ir: { co: 1738, co1: 1255 } },
  { id: 'methylpivalate', name: 'Methyl 2,2-dimethylpropanoate', smiles: 'CC(C)(C)C(=O)OC', d: [1.19, 3.65], ir: { co: 1735, co1: 1160 } },
  { id: 'dmbutanoic33', name: '3,3-Dimethylbutanoic acid', smiles: 'CC(C)(C)CC(=O)O', d: [1.05, 2.23, 11.9], ir: { co: 1705 } },
  { id: 'dmbutanoic22', name: '2,2-Dimethylbutanoic acid', smiles: 'CCC(C)(C)C(=O)O', d: [0.88, 1.62, 1.19, 12.0], ir: { co: 1698 } },
  { id: 'butylacetate', name: 'Butyl acetate', smiles: 'CCCCOC(C)=O', d: [0.93, 1.38, 1.60, 4.07, 2.04], ir: { co: 1742, co1: 1240 } },
  { id: 'methylpentanoate', name: 'Methyl pentanoate', smiles: 'CCCCC(=O)OC', d: [0.91, 1.34, 1.61, 2.31, 3.66], ir: { co: 1740, co1: 1175 } },

  /* C₆H₁₂O: two ketones and two aldehydes */
  { id: 'pinacolone', name: '3,3-Dimethyl-2-butanone', smiles: 'CC(=O)C(C)(C)C', d: [2.13, 1.13], ir: { co: 1708 } },
  { id: 'hexanone2', name: '2-Hexanone', smiles: 'CCCCC(C)=O', d: [0.90, 1.31, 1.56, 2.42, 2.13], ir: { co: 1717 } },
  { id: 'dmbutanal33', name: '3,3-Dimethylbutanal', smiles: 'CC(C)(C)CC=O', d: [1.06, 2.30, 9.85], ir: { co: 1725 } },
  { id: 'dmbutanal22', name: '2,2-Dimethylbutanal', smiles: 'CCC(C)(C)C=O', d: [0.83, 1.55, 1.04, 9.44], ir: { co: 1727, cho: 2805 } },

  /* C₅H₁₂O: two alcohols and two ethers */
  { id: 'mtbe', name: 'tert-Butyl methyl ether', smiles: 'COC(C)(C)C', d: [3.21, 1.19], ir: { co1: 1095, extra: [[1210, 0.8]] } },
  { id: 'tamylalcohol', name: '2-Methyl-2-butanol', smiles: 'CCC(C)(C)O', d: [0.92, 1.50, 1.21, 2.00], ir: { oh: 3380, co1: 1150 } },
  { id: 'neopentylalcohol', name: '2,2-Dimethyl-1-propanol', smiles: 'CC(C)(C)CO', d: [0.92, 3.31, 2.10], ir: { oh: 3330, co1: 1040 } },
  { id: 'isobutylmethylether', name: '1-Methoxy-2-methylpropane', smiles: 'COCC(C)C', d: [3.33, 3.13, 1.84, 0.90], ir: { co1: 1115 } },

  /* benzene rings whose ring protons are all equivalent (singlets) */
  { id: 'pxylene', name: '1,4-Dimethylbenzene (p-xylene)', smiles: 'CC1=CC=C(C)C=C1', d: [2.30, 7.05], ir: { ring: 1517, ring2: 1620, oop: 795 } },
  { id: 'mesitylene', name: '1,3,5-Trimethylbenzene', smiles: 'CC1=CC(C)=CC(C)=C1', d: [2.28, 6.80], ir: { ring: 1606, ring2: 1510, oop: 835 } },
  { id: 'durene', name: '1,2,4,5-Tetramethylbenzene', smiles: 'CC1=CC(C)=C(C)C=C1C', d: [2.22, 6.91], ir: { ring: 1506, ring2: 1614, oop: 870 } },
  { id: 'dimethoxybenzene', name: '1,4-Dimethoxybenzene', smiles: 'COC1=CC=C(OC)C=C1', d: [3.77, 6.84], ir: { ring: 1510, ring2: 1595, co1: 1230, oop: 825 } },
  { id: 'ditbutylbenzene', name: '1,4-Di-tert-butylbenzene', smiles: 'CC(C)(C)C1=CC=C(C=C1)C(C)(C)C', d: [1.31, 7.30], ir: { ring: 1509, ring2: 1600, oop: 830 } },
  { id: 'dmterephthalate', name: 'Dimethyl terephthalate', smiles: 'COC(=O)C1=CC=C(C=C1)C(=O)OC', d: [3.94, 8.10], ir: { co: 1720, co1: 1280, ring: 1505, ring2: 1580, oop: 730 } },
  { id: 'terephthalaldehyde', name: 'Terephthalaldehyde', smiles: 'O=CC1=CC=C(C=O)C=C1', d: [10.13, 8.05], ir: { co: 1695, cho: 2825, ring: 1580, ring2: 1500, oop: 810 } },

  /* small compounds for Level 1, Level 4 and the Which spectrum? cards */
  { id: 'acetone', name: 'Acetone', smiles: 'CC(C)=O', d: [2.17], ir: { co: 1715 } },
  { id: 'diisopropylketone', name: '2,4-Dimethyl-3-pentanone', smiles: 'CC(C)C(=O)C(C)C', d: [1.10, 2.73], ir: { co: 1712 } },
  { id: 'propanal', name: 'Propanal', smiles: 'CCC=O', d: [1.13, 2.46, 9.79], ir: { co: 1730 } },
  { id: 'ethanol', name: 'Ethanol', smiles: 'CCO', d: [1.22, 3.69, 2.61], ir: { oh: 3340, co1: 1050 } },
  { id: 'aceticacid', name: 'Acetic acid', smiles: 'CC(=O)O', d: [2.10, 11.4], ir: { co: 1712 } },
  { id: 'propanoicacid', name: 'Propanoic acid', smiles: 'CCC(=O)O', d: [1.16, 2.38, 11.7], ir: { co: 1712 } },
  { id: 'methylacetate', name: 'Methyl acetate', smiles: 'COC(C)=O', d: [3.67, 2.06], ir: { co: 1745, co1: 1240 } },
  { id: 'propanenitrile', name: 'Propanenitrile', smiles: 'CCC#N', d: [1.30, 2.36], ir: { cn: 2250 } },
  { id: 'butanenitrile', name: 'Butanenitrile', smiles: 'CCCC#N', d: [1.07, 1.71, 2.33], ir: { cn: 2250 } },
  { id: 'isobutyronitrile', name: '2-Methylpropanenitrile', smiles: 'CC(C)C#N', d: [1.33, 2.72], ir: { cn: 2245 } },
  { id: 'bromoethane', name: 'Bromoethane', smiles: 'CCBr', d: [1.67, 3.43] },
  { id: 'bromopropane', name: '1-Bromopropane', smiles: 'CCCBr', d: [1.03, 1.89, 3.39] },
  { id: 'bromopropane2', name: '2-Bromopropane', smiles: 'CC(C)Br', d: [1.71, 4.21] }
];

if (typeof module !== 'undefined') module.exports = COMPOUNDS;
