#!/usr/bin/env node
/**
 * Extracts block schemas from Gutenberg block.json files
 * and produces a condensed block-reference.json
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const GUTENBERG_DIR = process.env.GUTENBERG_DIR || '/tmp/gutenberg';
const BLOCK_LIBRARY_SRC = path.join(GUTENBERG_DIR, 'packages/block-library/src');
const OUTPUT_PATH = path.join(__dirname, 'gutenberg-content', 'block-reference.json');

function gitValue(args) {
  try {
    return execFileSync('git', ['-C', GUTENBERG_DIR, ...args], { encoding: 'utf8' }).trim();
  } catch (e) {
    return null;
  }
}

// Category mapping — override Gutenberg's categories into our groupings
const CATEGORY_MAP = {
  text: 'Text',
  media: 'Media',
  design: 'Design',
  widgets: 'Widgets',
  embed: 'Embeds',
  theme: 'Theme',
};

// Blocks known to accept inner blocks (container blocks)
// Determined by: having InnerBlocks in save.js, or allowedBlocks in block.json, or being known containers
const KNOWN_CONTAINERS = new Set([
  'core/group', 'core/columns', 'core/column', 'core/cover',
  'core/buttons', 'core/quote', 'core/list', 'core/list-item',
  'core/media-text', 'core/details', 'core/comment-template',
  'core/comments', 'core/navigation', 'core/post-template',
  'core/query', 'core/query-no-results', 'core/form',
  'core/form-submission-notification', 'core/gallery',
  'core/accordion', 'core/accordion-item', 'core/accordion-panel',
  'core/tabs', 'core/tab-panel', 'core/playlist',
]);

// Blocks that are dynamically rendered (no save.js output, rendered server-side)
const DYNAMIC_BLOCKS = new Set([
  'core/archives', 'core/avatar', 'core/block', 'core/calendar',
  'core/categories', 'core/comment-author-avatar', 'core/comment-author-name',
  'core/comment-content', 'core/comment-date', 'core/comment-edit-link',
  'core/comment-reply-link', 'core/comments-pagination',
  'core/comments-pagination-next', 'core/comments-pagination-numbers',
  'core/comments-pagination-previous', 'core/comments-title',
  'core/home-link', 'core/latest-comments', 'core/latest-posts',
  'core/loginout', 'core/navigation', 'core/navigation-link',
  'core/navigation-submenu', 'core/page-list', 'core/page-list-item',
  'core/pattern', 'core/post-author', 'core/post-author-biography',
  'core/post-author-name', 'core/post-comment', 'core/post-comments-count',
  'core/post-comments-form', 'core/post-comments-link',
  'core/post-content', 'core/post-date', 'core/post-excerpt',
  'core/post-featured-image', 'core/post-navigation-link',
  'core/post-template', 'core/post-terms', 'core/post-time-to-read',
  'core/post-title', 'core/query', 'core/query-no-results',
  'core/query-pagination', 'core/query-pagination-next',
  'core/query-pagination-numbers', 'core/query-pagination-previous',
  'core/query-title', 'core/query-total', 'core/read-more',
  'core/rss', 'core/search', 'core/site-logo', 'core/site-tagline',
  'core/site-title', 'core/social-link', 'core/social-links',
  'core/tag-cloud', 'core/template-part', 'core/term-description',
  'core/breadcrumbs', 'core/footnotes',
  'core/comment-template', 'core/comments',
  'core/table-of-contents', 'core/term-count',
  'core/term-name', 'core/term-template', 'core/terms-query',
  'core/icon', 'core/math',
]);

function findBlockJsonFiles(srcDir) {
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const blockJsonPath = path.join(srcDir, entry.name, 'block.json');
      if (fs.existsSync(blockJsonPath)) {
        files.push(blockJsonPath);
      }
    }
  }
  return files.sort();
}

function extractAttributes(attrs) {
  if (!attrs) return {};
  const result = {};
  for (const [name, def] of Object.entries(attrs)) {
    const extracted = { type: def.type };
    if (def.default !== undefined) extracted.default = def.default;
    if (def.enum) extracted.enum = def.enum;
    if (def.source) extracted.source = def.source;
    if (def.selector) extracted.selector = def.selector;
    if (def.attribute) extracted.attribute = def.attribute;
    if (def.role) extracted.role = def.role;
    result[name] = extracted;
  }
  return result;
}

function extractSupports(supports) {
  if (!supports) return {};
  const relevant = {};
  const keys = ['align', 'anchor', 'className', 'html', 'layout', 'shadow', 'allowedBlocks'];
  for (const key of keys) {
    if (supports[key] !== undefined) {
      relevant[key] = supports[key];
    }
  }
  // Color support
  if (supports.color) {
    relevant.color = {};
    for (const [k, v] of Object.entries(supports.color)) {
      if (!k.startsWith('__')) relevant.color[k] = v;
    }
  }
  // Spacing support
  if (supports.spacing) {
    relevant.spacing = {};
    for (const [k, v] of Object.entries(supports.spacing)) {
      if (!k.startsWith('__')) relevant.spacing[k] = v;
    }
  }
  // Typography support
  if (supports.typography) {
    relevant.typography = {};
    for (const [k, v] of Object.entries(supports.typography)) {
      if (!k.startsWith('__')) relevant.typography[k] = v;
    }
  }
  return relevant;
}

function processBlock(filePath) {
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const name = raw.name;
  if (!name) return null;

  const block = {
    name,
    title: raw.title || '',
    category: CATEGORY_MAP[raw.category] || raw.category || 'Uncategorized',
    description: raw.description || '',
    attributes: extractAttributes(raw.attributes),
    supports: extractSupports(raw.supports),
    isContainer: KNOWN_CONTAINERS.has(name),
    isDynamic: DYNAMIC_BLOCKS.has(name),
  };

  if (raw.parent) block.parent = raw.parent;
  if (raw.allowedBlocks) block.allowedBlocks = raw.allowedBlocks;
  if (raw.styles) block.styles = raw.styles.map(s => ({ name: s.name, label: s.label, isDefault: s.isDefault || false }));

  return block;
}

// Main
const blockFiles = findBlockJsonFiles(BLOCK_LIBRARY_SRC);
const blocks = {};
const skipped = [];
let processed = 0;

for (const file of blockFiles) {
  try {
    const block = processBlock(file);
    if (block) {
      blocks[block.name] = block;
      processed++;
    } else {
      skipped.push(path.basename(path.dirname(file)));
    }
  } catch (err) {
    skipped.push(`${path.basename(path.dirname(file))} (${err.message})`);
  }
}

// Group by category
const byCategory = {};
for (const block of Object.values(blocks)) {
  if (!byCategory[block.category]) byCategory[block.category] = [];
  byCategory[block.category].push(block.name);
}

const output = {
  _meta: {
    generatedFrom: 'WordPress 7.0 Gutenberg block-library/src block.json files',
    gutenbergDir: GUTENBERG_DIR,
    sourceBranch: gitValue(['rev-parse', '--abbrev-ref', 'HEAD']),
    sourceCommit: gitValue(['rev-parse', 'HEAD']),
    wordpressVersion: '7.0',
    totalBlocks: processed,
    skipped: skipped.length,
    skippedNames: skipped,
    categories: byCategory,
  },
  blocks,
};

fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2));

console.log(`Processed: ${processed} blocks`);
console.log(`Skipped: ${skipped.length} (${skipped.join(', ') || 'none'})`);
console.log(`Categories: ${Object.entries(byCategory).map(([k,v]) => `${k}(${v.length})`).join(', ')}`);
console.log(`Output: ${OUTPUT_PATH}`);
