/* compounds.js: the bank. Each compound is written once:
 *
 *   id, name   the name students see
 *   smiles     the structure. Everything else (the drawing, the formula and
 *              HDI, which H are equivalent, how many H each signal holds, the
 *              splitting, which IR bands it must show) is computed from it in
 *              model.js.
 *   d          typical ¹H chemical shifts, to the nearest 0.05 ppm, one per
 *              kind of proton, in the order its first atom appears in the
 *              SMILES. They are there to look right and to sit clearly in
 *              their zone (data.js), not as measured values: a few are moved
 *              a little so a signal is not on the edge of two zones, and an
 *              O–H or N–H, which wanders, is put where it is easy to see.
 *   ir         typical IR positions (cm⁻¹) where one differs from the group
 *              value in model.js: co (C=O), oh (O–H centre), nh (first N–H),
 *              cn (C≡N), cho (aldehyde C–H), co1 (C–O, fingerprint), ring (the
 *              scored ring C=C), ring2 (its partner), oop (ring C–H bend),
 *              extra (more fingerprint bands, [cm⁻¹, depth]).
 *   worked     the worked example: never an answer, can be a wrong option.
 *
 * Isomer sets are not typed: compounds that share a molecular formula form
 * one. A set of three or more can give a Level 2 problem, four or more a
 * Level 3 problem. Level 4 needs a compound that splits into a row of the
 * pieces in mol.js; Level 1 can use any compound.
 *
 * A compound whose signals would run into each other on the drawn spectrum
 * (model.js finds them: `clear` is false) is never drawn, so never an answer;
 * it can still be a wrong option.
 */

var COMPOUNDS = [

  /* C₃H₈O */
  { id: 'propanol1', name: '1-Propanol', smiles: 'CCCO', d: [0.95, 1.60, 3.60, 2.30], ir: { oh: 3330, co1: 1060 } },
  { id: 'propanol2', name: '2-Propanol', smiles: 'CC(C)O', d: [1.20, 4.05, 2.10], ir: { oh: 3340, co1: 1130 } },
  { id: 'methoxyethane', name: 'Ethyl methyl ether', smiles: 'CCOC', d: [1.20, 3.45, 3.35], ir: { co1: 1120 } },

  /* C₄H₁₀O */
  { id: 'tbutanol', name: 'tert-Butyl alcohol', smiles: 'CC(C)(C)O', d: [1.30, 2.00], ir: { oh: 3360, co1: 1200 } },
  { id: 'isobutanol', name: '2-Methyl-1-propanol', smiles: 'CC(C)CO', d: [0.90, 1.75, 3.40, 2.40], ir: { oh: 3330, co1: 1040 } },
  { id: 'diethylether', name: 'Diethyl ether', smiles: 'CCOCC', d: [1.20, 3.50], ir: { co1: 1122 } },
  { id: 'methoxypropane2', name: '2-Methoxypropane', smiles: 'CC(C)OC', d: [1.15, 3.45, 3.30], ir: { co1: 1110 } },

  /* C₄H₈O: a ketone and two aldehydes */
  { id: 'butanone', name: '2-Butanone', smiles: 'CCC(C)=O', d: [1.05, 2.45, 2.15], ir: { co: 1717 } },
  { id: 'butanal', name: 'Butanal', smiles: 'CCCC=O', d: [0.95, 1.70, 2.40, 9.75], ir: { co: 1728 } },
  { id: 'isobutanal', name: '2-Methylpropanal', smiles: 'CC(C)C=O', d: [1.15, 2.45, 9.65], ir: { co: 1729, cho: 2815 } },

  /* C₄H₈O₂: two acids and two esters */
  { id: 'butanoicacid', name: 'Butanoic acid', smiles: 'CCCC(=O)O', d: [1.00, 1.70, 2.35, 11.5], ir: { co: 1712 } },
  { id: 'isobutyricacid', name: '2-Methylpropanoic acid', smiles: 'CC(C)C(=O)O', d: [1.20, 2.60, 11.5], ir: { co: 1707 } },
  { id: 'ethylacetate', name: 'Ethyl acetate', smiles: 'CC(=O)OCC', d: [2.05, 4.10, 1.25], ir: { co: 1742, co1: 1240 } },
  { id: 'methylpropanoate', name: 'Methyl propanoate', smiles: 'CCC(=O)OC', d: [1.15, 2.30, 3.65], ir: { co: 1740, co1: 1200 }, worked: true },

  /* C₅H₁₀O: three ketones and an aldehyde */
  { id: 'pentanone2', name: '2-Pentanone', smiles: 'CCCC(C)=O', d: [0.90, 1.60, 2.40, 2.15], ir: { co: 1717 } },
  { id: 'pentanone3', name: '3-Pentanone', smiles: 'CCC(=O)CC', d: [1.05, 2.45], ir: { co: 1716 } },
  { id: 'mbutanone', name: '3-Methyl-2-butanone', smiles: 'CC(C)C(C)=O', d: [1.10, 2.60, 2.15], ir: { co: 1715 } },
  { id: 'pivaldehyde', name: '2,2-Dimethylpropanal', smiles: 'CC(C)(C)C=O', d: [1.10, 9.50], ir: { co: 1725, cho: 2805 } },

  /* C₅H₁₀O₂: four esters and an acid */
  { id: 'isopropylacetate', name: 'Isopropyl acetate', smiles: 'CC(=O)OC(C)C', d: [2.05, 5.00, 1.25], ir: { co: 1735, co1: 1245 } },
  { id: 'methylisobutyrate', name: 'Methyl 2-methylpropanoate', smiles: 'CC(C)C(=O)OC', d: [1.15, 2.55, 3.65], ir: { co: 1738, co1: 1158, extra: [[1198, 0.75]] } },
  { id: 'propylacetate', name: 'Propyl acetate', smiles: 'CCCOC(C)=O', d: [0.95, 1.65, 4.05, 2.05], ir: { co: 1742, co1: 1240 } },
  { id: 'methylbutanoate', name: 'Methyl butanoate', smiles: 'CCCC(=O)OC', d: [0.95, 1.65, 2.30, 3.65], ir: { co: 1740, co1: 1175 } },
  { id: 'ethylpropanoate', name: 'Ethyl propanoate', smiles: 'CCC(=O)OCC', d: [1.15, 2.30, 4.15, 1.25], ir: { co: 1738, co1: 1190 } },
  { id: 'pivalicacid', name: '2,2-Dimethylpropanoic acid', smiles: 'CC(C)(C)C(=O)O', d: [1.25, 11.5], ir: { co: 1700 } },

  /* C₄H₁₁N: 1°, 2° and 3° amines */
  { id: 'diethylamine', name: 'Diethylamine', smiles: 'CCNCC', d: [1.10, 2.65, 1.60], ir: { nh: 3288 } },
  { id: 'isobutylamine', name: '2-Methyl-1-propanamine', smiles: 'CC(C)CN', d: [0.90, 1.65, 2.50, 1.20], ir: { nh: 3370 } },
  { id: 'methylisopropylamine', name: 'N-Methyl-2-propanamine', smiles: 'CC(C)NC', d: [1.05, 2.75, 1.60, 2.40], ir: { nh: 3290 } },
  { id: 'dimethylethylamine', name: 'N,N-Dimethylethanamine', smiles: 'CCN(C)C', d: [1.05, 2.45, 2.20] },

  /* C₃H₉N */
  { id: 'propylamine', name: '1-Propanamine', smiles: 'CCCN', d: [0.90, 1.45, 2.65, 1.95], ir: { nh: 3370 } },
  { id: 'isopropylamine', name: '2-Propanamine', smiles: 'CC(C)N', d: [1.05, 2.90, 1.60], ir: { nh: 3360 } },
  { id: 'ethylmethylamine', name: 'N-Methylethanamine', smiles: 'CCNC', d: [1.10, 2.65, 1.60, 2.45], ir: { nh: 3290 } },
  { id: 'trimethylamine', name: 'Trimethylamine', smiles: 'CN(C)C', d: [2.10] },

  /* C₅H₉N: three nitriles */
  { id: 'pentanenitrile', name: 'Pentanenitrile', smiles: 'CCCCC#N', d: [0.95, 1.50, 1.65, 2.35], ir: { cn: 2247 } },
  { id: 'isovaleronitrile', name: '3-Methylbutanenitrile', smiles: 'CC(C)CC#N', d: [1.05, 1.90, 2.30], ir: { cn: 2247 } },
  { id: 'pivalonitrile', name: '2,2-Dimethylpropanenitrile', smiles: 'CC(C)(C)C#N', d: [1.35], ir: { cn: 2236 } },

  /* C₄H₉Br: three alkyl bromides */
  { id: 'bromobutane', name: '1-Bromobutane', smiles: 'CCCCBr', d: [0.95, 1.45, 1.85, 3.40] },
  { id: 'isobutylbromide', name: '1-Bromo-2-methylpropane', smiles: 'CC(C)CBr', d: [1.05, 1.90, 3.30] },
  { id: 'tbutylbromide', name: '2-Bromo-2-methylpropane', smiles: 'CC(C)(C)Br', d: [1.80] },

  /* C₆H₁₂O₂: four esters and two acids; two pairs are the same pieces in different places */
  { id: 'tbutylacetate', name: 'tert-Butyl acetate', smiles: 'CC(=O)OC(C)(C)C', d: [2.05, 1.45], ir: { co: 1738, co1: 1255 } },
  { id: 'methylpivalate', name: 'Methyl 2,2-dimethylpropanoate', smiles: 'CC(C)(C)C(=O)OC', d: [1.20, 3.65], ir: { co: 1735, co1: 1160 } },
  { id: 'dmbutanoic33', name: '3,3-Dimethylbutanoic acid', smiles: 'CC(C)(C)CC(=O)O', d: [1.05, 2.25, 11.5], ir: { co: 1705 } },
  { id: 'dmbutanoic22', name: '2,2-Dimethylbutanoic acid', smiles: 'CCC(C)(C)C(=O)O', d: [0.90, 1.60, 1.20, 11.5], ir: { co: 1698 } },
  { id: 'butylacetate', name: 'Butyl acetate', smiles: 'CCCCOC(C)=O', d: [0.95, 1.40, 1.60, 4.05, 2.05], ir: { co: 1742, co1: 1240 } },
  { id: 'methylpentanoate', name: 'Methyl pentanoate', smiles: 'CCCCC(=O)OC', d: [0.90, 1.35, 1.60, 2.30, 3.65], ir: { co: 1740, co1: 1175 } },

  /* C₆H₁₂O: two ketones and two aldehydes */
  { id: 'pinacolone', name: '3,3-Dimethyl-2-butanone', smiles: 'CC(=O)C(C)(C)C', d: [2.15, 1.15], ir: { co: 1708 } },
  { id: 'hexanone2', name: '2-Hexanone', smiles: 'CCCCC(C)=O', d: [0.90, 1.30, 1.55, 2.40, 2.15], ir: { co: 1717 } },
  { id: 'dmbutanal33', name: '3,3-Dimethylbutanal', smiles: 'CC(C)(C)CC=O', d: [1.05, 2.30, 9.85], ir: { co: 1725 } },
  { id: 'dmbutanal22', name: '2,2-Dimethylbutanal', smiles: 'CCC(C)(C)C=O', d: [0.85, 1.55, 1.05, 9.45], ir: { co: 1727, cho: 2805 } },

  /* C₅H₁₂O: two alcohols and two ethers */
  { id: 'mtbe', name: 'tert-Butyl methyl ether', smiles: 'COC(C)(C)C', d: [3.20, 1.20], ir: { co1: 1095, extra: [[1210, 0.8]] } },
  { id: 'tamylalcohol', name: '2-Methyl-2-butanol', smiles: 'CCC(C)(C)O', d: [0.90, 1.50, 1.20, 2.00], ir: { oh: 3380, co1: 1150 } },
  { id: 'neopentylalcohol', name: '2,2-Dimethyl-1-propanol', smiles: 'CC(C)(C)CO', d: [0.90, 3.30, 2.10], ir: { oh: 3330, co1: 1040 } },
  { id: 'isobutylmethylether', name: '1-Methoxy-2-methylpropane', smiles: 'COCC(C)C', d: [3.35, 3.15, 1.85, 0.90], ir: { co1: 1115 } },

  /* benzene rings whose ring protons are all equivalent (singlets) */
  { id: 'pxylene', name: '1,4-Dimethylbenzene (p-xylene)', smiles: 'CC1=CC=C(C)C=C1', d: [2.30, 7.05], ir: { ring: 1517, ring2: 1620, oop: 795 } },
  { id: 'mesitylene', name: '1,3,5-Trimethylbenzene', smiles: 'CC1=CC(C)=CC(C)=C1', d: [2.30, 6.80], ir: { ring: 1606, ring2: 1510, oop: 835 } },
  { id: 'durene', name: '1,2,4,5-Tetramethylbenzene', smiles: 'CC1=CC(C)=C(C)C=C1C', d: [2.20, 6.90], ir: { ring: 1506, ring2: 1614, oop: 870 } },
  { id: 'dimethoxybenzene', name: '1,4-Dimethoxybenzene', smiles: 'COC1=CC=C(OC)C=C1', d: [3.75, 6.85], ir: { ring: 1510, ring2: 1595, co1: 1230, oop: 825 } },
  { id: 'ditbutylbenzene', name: '1,4-Di-tert-butylbenzene', smiles: 'CC(C)(C)C1=CC=C(C=C1)C(C)(C)C', d: [1.30, 7.30], ir: { ring: 1509, ring2: 1600, oop: 830 } },
  { id: 'dmterephthalate', name: 'Dimethyl terephthalate', smiles: 'COC(=O)C1=CC=C(C=C1)C(=O)OC', d: [3.95, 8.10], ir: { co: 1720, co1: 1280, ring: 1505, ring2: 1580, oop: 730 } },
  { id: 'terephthalaldehyde', name: 'Terephthalaldehyde', smiles: 'O=CC1=CC=C(C=O)C=C1', d: [10.10, 8.05], ir: { co: 1695, cho: 2825, ring: 1580, ring2: 1500, oop: 810 } },

  /* small compounds for Level 1, Level 4 and the Which spectrum? cards */
  { id: 'acetone', name: 'Acetone', smiles: 'CC(C)=O', d: [2.15], ir: { co: 1715 } },
  { id: 'diisopropylketone', name: '2,4-Dimethyl-3-pentanone', smiles: 'CC(C)C(=O)C(C)C', d: [1.10, 2.75], ir: { co: 1712 } },
  { id: 'propanal', name: 'Propanal', smiles: 'CCC=O', d: [1.15, 2.45, 9.80], ir: { co: 1730 } },
  { id: 'ethanol', name: 'Ethanol', smiles: 'CCO', d: [1.20, 3.70, 2.60], ir: { oh: 3340, co1: 1050 } },
  { id: 'aceticacid', name: 'Acetic acid', smiles: 'CC(=O)O', d: [2.10, 11.4], ir: { co: 1712 } },
  { id: 'propanoicacid', name: 'Propanoic acid', smiles: 'CCC(=O)O', d: [1.15, 2.40, 11.5], ir: { co: 1712 } },
  { id: 'methylacetate', name: 'Methyl acetate', smiles: 'COC(C)=O', d: [3.65, 2.05], ir: { co: 1745, co1: 1240 } },
  { id: 'propanenitrile', name: 'Propanenitrile', smiles: 'CCC#N', d: [1.30, 2.35], ir: { cn: 2250 } },
  { id: 'butanenitrile', name: 'Butanenitrile', smiles: 'CCCC#N', d: [1.05, 1.70, 2.35], ir: { cn: 2250 } },
  { id: 'isobutyronitrile', name: '2-Methylpropanenitrile', smiles: 'CC(C)C#N', d: [1.35, 2.70], ir: { cn: 2245 } },
  { id: 'bromoethane', name: 'Bromoethane', smiles: 'CCBr', d: [1.65, 3.45] },
  { id: 'bromopropane', name: '1-Bromopropane', smiles: 'CCCBr', d: [1.05, 1.90, 3.40] },
  { id: 'bromopropane2', name: '2-Bromopropane', smiles: 'CC(C)Br', d: [1.70, 4.20] }
];

if (typeof module !== 'undefined') module.exports = COMPOUNDS;
