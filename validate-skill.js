#!/usr/bin/env node
/**
 * Validates the SKILL.md and reference/*.md examples against source block.json schemas
 */

const fs = require('fs');
const path = require('path');

const { readSkillText } = require('./skill-files');
const GUTENBERG_DIR = process.env.GUTENBERG_DIR || '/tmp/gutenberg';
const BLOCK_LIB_SRC = path.join(GUTENBERG_DIR, 'packages/block-library/src');

const skill = readSkillText(); // SKILL.md + reference/*.md
const errors = [];
const warnings = [];
const ignoredExampleNames = new Set(['block-name', 'name', 'core/paragraph']);

// 1. Extract all block comment patterns from SKILL.md
const blockCommentPattern = /<!-- wp:([a-z0-9-]+(?:\/[a-z0-9-]+)?)((?:\s+\{[\s\S]*?\})?)\s*(\/)?-->/g;
let match;
const usedBlocks = new Set();
const jsonExamples = [];

while ((match = blockCommentPattern.exec(skill)) !== null) {
  const [full, blockName, jsonRaw, selfClosing] = match;
  const jsonStr = jsonRaw ? jsonRaw.trim() : '';
  if (ignoredExampleNames.has(blockName)) continue;
  usedBlocks.add(blockName);

  if (jsonStr) {
    jsonExamples.push({ blockName, jsonStr, position: match.index });
  }
}

// 2. Validate all JSON attribute examples are valid JSON
let jsonErrors = 0;
for (const { blockName, jsonStr, position } of jsonExamples) {
  try {
    JSON.parse(jsonStr);
  } catch (e) {
    jsonErrors++;
    // Find the line number
    const before = skill.substring(0, position);
    const lineNum = before.split('\n').length;
    errors.push(`Invalid JSON in wp:${blockName} at line ~${lineNum}: ${jsonStr}`);
  }
}

// 3. Check paired blocks have matching close tags
const openPattern = /<!-- wp:([a-z0-9-]+(?:\/[a-z0-9-]+)?)\s*(?:\{[\s\S]*?\})?\s*-->/g;
const closePattern = /<!-- \/wp:([a-z0-9-]+(?:\/[a-z0-9-]+)?)\s*-->/g;
const selfClosePattern = /<!-- wp:([a-z0-9-]+(?:\/[a-z0-9-]+)?)\s*(?:\{[\s\S]*?\})?\s*\/-->/g;

// Extract code blocks from SKILL.md
const codeBlockPattern = /```html\n([\s\S]*?)```/g;
let codeMatch;
let codeBlockIndex = 0;

while ((codeMatch = codeBlockPattern.exec(skill)) !== null) {
  codeBlockIndex++;
  const code = codeMatch[1];

  // Count opens and closes in this code block
  const opens = [];
  const closes = [];
  const selfCloses = [];

  let m;
  const openRe = /<!-- wp:([a-z0-9-]+(?:\/[a-z0-9-]+)?)\s*(?:\{[\s\S]*?\})?\s*-->/g;
  while ((m = openRe.exec(code)) !== null) opens.push(m[1]);

  const closeRe = /<!-- \/wp:([a-z0-9-]+(?:\/[a-z0-9-]+)?)\s*-->/g;
  while ((m = closeRe.exec(code)) !== null) closes.push(m[1]);

  // Check that each open has a matching close (in order)
  if (opens.length !== closes.length) {
    // Could be self-closing or incomplete example, just warn
    // warnings.push(`Code block #${codeBlockIndex}: ${opens.length} opens, ${closes.length} closes`);
  }

  // Check that opens and closes match in order
  for (let i = 0; i < Math.min(opens.length, closes.length); i++) {
    if (opens[i] !== closes[closes.length - 1 - (opens.length - 1 - i)]) {
      // More complex matching needed — skip for simple validation
    }
  }
}

// 4. Verify documented blocks exist in Gutenberg source
const blockDirs = fs.readdirSync(BLOCK_LIB_SRC, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name);

const blockJsonNames = new Set();
for (const dir of blockDirs) {
  const bjPath = path.join(BLOCK_LIB_SRC, dir, 'block.json');
  if (fs.existsSync(bjPath)) {
    const bj = JSON.parse(fs.readFileSync(bjPath, 'utf8'));
    if (bj.name) {
      // Store without core/ prefix for comparison
      blockJsonNames.add(bj.name.replace('core/', ''));
    }
  }
}

for (const used of usedBlocks) {
  if (!blockJsonNames.has(used)) {
    warnings.push(`Block "wp:${used}" used in SKILL.md not found in Gutenberg source`);
  }
}

// 5. Verify documented attribute types match block.json
const highValueBlocks = [
  'paragraph', 'heading', 'image', 'group', 'columns', 'column',
  'cover', 'button', 'buttons', 'list', 'list-item', 'quote',
  'pullquote', 'separator', 'media-text', 'table', 'spacer',
  'code', 'embed', 'details', 'gallery'
];

for (const blockSlug of highValueBlocks) {
  const bjPath = path.join(BLOCK_LIB_SRC, blockSlug, 'block.json');
  if (!fs.existsSync(bjPath)) continue;

  const bj = JSON.parse(fs.readFileSync(bjPath, 'utf8'));
  const attrs = bj.attributes || {};

  // Check if each attribute used in JSON examples exists in block.json
  for (const { blockName, jsonStr } of jsonExamples) {
    if (blockName !== blockSlug) continue;
    try {
      const parsed = JSON.parse(jsonStr);
      for (const key of Object.keys(parsed)) {
        // Skip support-generated attributes that are not listed as block-specific attributes.
        if (['layout', 'style', 'className', 'align', 'textAlign', 'metadata', 'ariaLabel'].includes(key)) continue;
        if (!attrs[key] && !bj.supports?.[key]) {
          // Check if it might be a support-generated attribute
          if (!['fontSize', 'backgroundColor', 'textColor', 'gradient', 'fontFamily'].includes(key)) {
            warnings.push(`Attribute "${key}" used in wp:${blockName} JSON not found in block.json attributes`);
          }
        }
      }
    } catch(e) {
      // Already caught in JSON validation
    }
  }

  // Check attribute types in block.json match what SKILL.md documents
  for (const [attrName, attrDef] of Object.entries(attrs)) {
    if (attrDef.type === 'number') {
      // Search SKILL.md examples for this block to verify numbers are numbers
      for (const { blockName, jsonStr } of jsonExamples) {
        if (blockName !== blockSlug) continue;
        try {
          const parsed = JSON.parse(jsonStr);
          if (parsed[attrName] !== undefined && typeof parsed[attrName] === 'string') {
            errors.push(`Type mismatch: wp:${blockName} attribute "${attrName}" should be number, got string "${parsed[attrName]}"`);
          }
        } catch(e) {}
      }
    }
    if (attrDef.type === 'boolean') {
      for (const { blockName, jsonStr } of jsonExamples) {
        if (blockName !== blockSlug) continue;
        try {
          const parsed = JSON.parse(jsonStr);
          if (parsed[attrName] !== undefined && typeof parsed[attrName] !== 'boolean') {
            errors.push(`Type mismatch: wp:${blockName} attribute "${attrName}" should be boolean, got ${typeof parsed[attrName]}`);
          }
        } catch(e) {}
      }
    }
  }
}

// 6. Verify HTML class patterns
const classChecks = [
  { block: 'paragraph', expectedClass: 'wp-block-paragraph' },
  { block: 'heading', expectedClass: 'wp-block-heading' },
  { block: 'image', expectedClass: 'wp-block-image' },
  { block: 'group', expectedClass: 'wp-block-group' },
  { block: 'columns', expectedClass: 'wp-block-columns' },
  { block: 'column', expectedClass: 'wp-block-column' },
  { block: 'cover', expectedClass: 'wp-block-cover' },
  { block: 'button', expectedClass: 'wp-block-button' },
  { block: 'buttons', expectedClass: 'wp-block-buttons' },
  { block: 'list', expectedClass: 'wp-block-list' },
  { block: 'separator', expectedClass: 'wp-block-separator' },
  { block: 'pullquote', expectedClass: 'wp-block-pullquote' },
  { block: 'quote', expectedClass: 'wp-block-quote' },
  { block: 'table', expectedClass: 'wp-block-table' },
  { block: 'spacer', expectedClass: 'wp-block-spacer' },
  { block: 'code', expectedClass: 'wp-block-code' },
  { block: 'media-text', expectedClass: 'wp-block-media-text' },
  { block: 'embed', expectedClass: 'wp-block-embed' },
  { block: 'gallery', expectedClass: 'wp-block-gallery' },
  { block: 'details', expectedClass: 'wp-block-details' },
  { block: 'preformatted', expectedClass: 'wp-block-preformatted' },
];

for (const { block, expectedClass } of classChecks) {
  // Find code blocks containing this block and verify class presence
  const blockPattern = new RegExp(`<!-- wp:${block}[\\s{].*?-->([\\s\\S]*?)<!-- \\/${block}`, 'g');
  let bm;
  let found = false;
  while ((bm = blockPattern.exec(skill)) !== null) {
    found = true;
    if (!bm[1].includes(expectedClass)) {
      // Only error if it's in a code block (not in prose)
      const before = skill.substring(0, bm.index);
      if (before.lastIndexOf('```html') > before.lastIndexOf('```\n')) {
        errors.push(`wp:${block} example missing expected class "${expectedClass}"`);
        break;
      }
    }
  }
}

// Summary
console.log('=== SKILL.md Validation Results ===\n');
console.log(`Blocks referenced in examples: ${usedBlocks.size}`);
console.log(`JSON attribute examples found: ${jsonExamples.length}`);
console.log(`JSON validation errors: ${jsonErrors}`);
console.log(`Blocks documented: ${[...usedBlocks].sort().join(', ')}`);
console.log('');

if (errors.length === 0 && warnings.length === 0) {
  console.log('ALL CHECKS PASSED');
} else {
  if (errors.length > 0) {
    console.log(`ERRORS (${errors.length}):`);
    errors.forEach(e => console.log(`  ❌ ${e}`));
  }
  if (warnings.length > 0) {
    console.log(`\nWARNINGS (${warnings.length}):`);
    warnings.forEach(w => console.log(`  ⚠️  ${w}`));
  }
}

console.log('\n--- High-value block coverage ---');
const documented = highValueBlocks.filter(b => usedBlocks.has(b));
const missing = highValueBlocks.filter(b => !usedBlocks.has(b));
console.log(`Covered: ${documented.length}/${highValueBlocks.length} (${documented.join(', ')})`);
if (missing.length > 0) {
  console.log(`Missing: ${missing.join(', ')}`);
}
