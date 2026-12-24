/* load.js: runs the activity's model files in this Node process, as the
 * browser does, so the validator and the answer key use exactly the logic
 * students see. */
'use strict';
var fs = require('fs'), path = require('path'), vm = require('vm');

var SRC = path.join(__dirname, '..', 'src', 'js');
var FILES = ['data.js', 'mol.js', 'compounds.js', 'model.js', 'nmrplot.js'];

FILES.forEach(function (f) {
  var file = path.join(SRC, f);
  if (!fs.existsSync(file)) return;
  vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
});

module.exports = {
  SRC: SRC, Mol: Mol, Model: Model, COMPOUNDS: COMPOUNDS, ZONES: ZONES, ZONE_OF: ZONE_OF, IR_GROUPS: IR_GROUPS,
  IR_FAMILIES: IR_FAMILIES, BONDS: BONDS, READS: READS, CLASSES: CLASSES, TERMS: TERMS, RIVALS: RIVALS, MULTIPLICITY: MULTIPLICITY,
  NMRPlot: typeof NMRPlot !== 'undefined' ? NMRPlot : null
};
