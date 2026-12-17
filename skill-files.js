// Collects the skill's markdown files: SKILL.md plus everything in reference/.
const fs = require('fs');
const path = require('path');

const SKILL_DIR = path.join(__dirname, 'gutenberg-content');

function skillFiles() {
  const files = [path.join(SKILL_DIR, 'SKILL.md')];
  const refDir = path.join(SKILL_DIR, 'reference');
  if (fs.existsSync(refDir)) {
    for (const f of fs.readdirSync(refDir).sort()) {
      if (f.endsWith('.md')) files.push(path.join(refDir, f));
    }
  }
  return files;
}

// [{ file: 'reference/core-blocks.md', text }]
function readSkillFiles() {
  return skillFiles().map(p => ({
    file: path.relative(SKILL_DIR, p),
    text: fs.readFileSync(p, 'utf8'),
  }));
}

// All files concatenated, for checks that do not need per-file line numbers.
function readSkillText() {
  return readSkillFiles().map(f => f.text).join('\n');
}

module.exports = { skillFiles, readSkillFiles, readSkillText };
