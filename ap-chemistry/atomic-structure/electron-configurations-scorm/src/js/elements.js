/* elements.js: symbols, names and places of elements 1 to 86 on the periodic
 * table (57 to 71 are not drawn: no f subshell is ever needed here). */
var El = (function () {
  'use strict';
  var RAW = 'H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,' +
    'Al Aluminum,Si Silicon,P Phosphorus,S Sulfur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium,Sc Scandium,Ti Titanium,V Vanadium,Cr Chromium,' +
    'Mn Manganese,Fe Iron,Co Cobalt,Ni Nickel,Cu Copper,Zn Zinc,Ga Gallium,Ge Germanium,As Arsenic,Se Selenium,Br Bromine,Kr Krypton,' +
    'Rb Rubidium,Sr Strontium,Y Yttrium,Zr Zirconium,Nb Niobium,Mo Molybdenum,Tc Technetium,Ru Ruthenium,Rh Rhodium,Pd Palladium,Ag Silver,' +
    'Cd Cadmium,In Indium,Sn Tin,Sb Antimony,Te Tellurium,I Iodine,Xe Xenon,Cs Cesium,Ba Barium,' +
    'La Lanthanum,Ce Cerium,Pr Praseodymium,Nd Neodymium,Pm Promethium,Sm Samarium,Eu Europium,Gd Gadolinium,Tb Terbium,Dy Dysprosium,' +
    'Ho Holmium,Er Erbium,Tm Thulium,Yb Ytterbium,Lu Lutetium,Hf Hafnium,Ta Tantalum,W Tungsten,Re Rhenium,Os Osmium,Ir Iridium,Pt Platinum,' +
    'Au Gold,Hg Mercury,Tl Thallium,Pb Lead,Bi Bismuth,Po Polonium,At Astatine,Rn Radon';
  var LIST = RAW.split(',').map(function (s, i) { var p = s.split(' '); return { Z: i + 1, sym: p[0], name: p[1] }; });
  var BY = {};
  LIST.forEach(function (e) { BY[e.sym] = e; });

  /* row and column on the periodic table */
  function place(Z) {
    if (Z === 1) return { row: 1, col: 1 };
    if (Z === 2) return { row: 1, col: 18 };
    var starts = [[3, 2], [11, 3], [19, 4], [37, 5], [55, 6]];
    var s = starts.filter(function (x) { return Z >= x[0]; }).pop();
    var k = Z - s[0];
    if (s[1] <= 3) return { row: s[1], col: k < 2 ? k + 1 : k + 11 };
    if (s[1] <= 5) return { row: s[1], col: k + 1 };
    if (k < 2) return { row: 6, col: k + 1 };
    return Z < 72 ? null : { row: 6, col: Z - 68 };
  }
  /* the block a place belongs to; helium is an s-block element */
  function block(Z) {
    if (Z === 2) return 's';
    var p = place(Z);
    return !p ? 'f' : p.col <= 2 ? 's' : p.col <= 12 ? 'd' : 'p';
  }
  function get(Z) { return LIST[Z - 1]; }
  return { LIST: LIST, get: get, Z: function (sym) { return BY[sym].Z; }, place: place, block: block };
})();
