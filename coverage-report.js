const ref = require('./gutenberg-content/block-reference.json');
const fs = require('fs');
const skill = require('./skill-files').readSkillText(); // SKILL.md + reference/*.md

const allBlocks = Object.keys(ref.blocks).sort();
const total = allBlocks.length;

// Find blocks that have a dedicated '### wp:' section in SKILL.md
const sectionPattern = /^### wp:([a-z-]+)/gm;
const documented = new Set();
let m;
while ((m = sectionPattern.exec(skill)) !== null) {
  documented.add('core/' + m[1]);
}

// Find blocks referenced in code examples
const codePattern = /<!-- wp:([a-z-]+)[\s{\/]/g;
const referenced = new Set();
while ((m = codePattern.exec(skill)) !== null) {
  if (!['block-name','name'].includes(m[1])) {
    referenced.add('core/' + m[1]);
  }
}

// Categorize
const fullDoc = [];
const exampleOnly = [];
const notCovered = [];

for (const block of allBlocks) {
  if (documented.has(block)) {
    fullDoc.push(block);
  } else if (referenced.has(block)) {
    exampleOnly.push(block);
  } else {
    notCovered.push(block);
  }
}

console.log('=== SKILL.md Block Coverage Report ===\n');
console.log('Total core blocks in Gutenberg source: ' + total);
console.log('');
console.log('FULL DOCUMENTATION (dedicated section + examples): ' + fullDoc.length + '/' + total + ' (' + Math.round(fullDoc.length/total*100) + '%)');
fullDoc.forEach(b => console.log('  ✅ ' + b));
console.log('');
console.log('REFERENCED IN EXAMPLES (no dedicated section): ' + exampleOnly.length + '/' + total + ' (' + Math.round(exampleOnly.length/total*100) + '%)');
exampleOnly.forEach(b => console.log('  📎 ' + b));
console.log('');
console.log('NOT COVERED: ' + notCovered.length + '/' + total + ' (' + Math.round(notCovered.length/total*100) + '%)');

const byCat = {};
for (const b of notCovered) {
  const cat = ref.blocks[b] ? ref.blocks[b].category : 'Unknown';
  if (!byCat[cat]) byCat[cat] = [];
  byCat[cat].push(b);
}
for (const [cat, blocks] of Object.entries(byCat).sort()) {
  console.log('  [' + cat + ']');
  blocks.forEach(b => {
    const isDynamic = ref.blocks[b] && ref.blocks[b].isDynamic ? ' (dynamic/server-rendered)' : '';
    console.log('    ⬜ ' + b + isDynamic);
  });
}

console.log('');
console.log('--- Summary ---');
console.log('Fully documented:    ' + fullDoc.length + ' blocks (' + Math.round(fullDoc.length/total*100) + '%)');
console.log('In examples:         ' + exampleOnly.length + ' blocks (' + Math.round(exampleOnly.length/total*100) + '%)');
console.log('Total touched:       ' + (fullDoc.length + exampleOnly.length) + ' blocks (' + Math.round((fullDoc.length+exampleOnly.length)/total*100) + '%)');
console.log('Not covered:         ' + notCovered.length + ' blocks (' + Math.round(notCovered.length/total*100) + '%)');
console.log('  - Dynamic/server:  ' + notCovered.filter(b => ref.blocks[b] && ref.blocks[b].isDynamic).length);
console.log('  - Static/save.js:  ' + notCovered.filter(b => !ref.blocks[b] || !ref.blocks[b].isDynamic).length);
