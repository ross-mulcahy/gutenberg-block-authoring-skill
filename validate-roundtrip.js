#!/usr/bin/env node
/**
 * Full round-trip block validation using WordPress Playground.
 *
 * Creates a post with the markup, then reads it back via the REST API
 * and checks if WordPress flagged any blocks as needing recovery.
 *
 * Usage:
 *   node validate-roundtrip.js --skill         # test all SKILL.md examples
 *   node validate-roundtrip.js --file test.html # test a single file
 *
 * Requires: npx @wp-playground/cli
 */

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');

const PLAYGROUND_PORT = 9400;
const { readSkillFiles } = require('./skill-files');

function extractCodeBlocks(markdown) {
  const pattern = /```html\n([\s\S]*?)```/g;
  const blocks = [];
  let match, index = 0;
  while ((match = pattern.exec(markdown)) !== null) {
    index++;
    if (!match[1].includes('<!-- wp:')) continue;
    const before = markdown.substring(0, match.index);
    const lineNum = before.split('\n').length;
    blocks.push({ code: match[1].trim(), index, lineNum });
  }
  return blocks;
}

function httpRequest(method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: PLAYGROUND_PORT,
      path: urlPath,
      method,
      headers: {
        'Content-Type': 'application/json',
        // Playground runs without auth by default
        'Authorization': 'Basic ' + Buffer.from('admin:password').toString('base64'),
      },
    };
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (e) {
          resolve({ status: res.statusCode, body: data });
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function waitForPlayground(maxWait = 30000) {
  const start = Date.now();
  while (Date.now() - start < maxWait) {
    try {
      const res = await httpRequest('GET', '/wp-json/wp/v2/posts?per_page=1');
      if (res.status === 200) return true;
    } catch (e) { /* not ready */ }
    await new Promise(r => setTimeout(r, 500));
  }
  return false;
}

async function validateViaRoundtrip(markup, label) {
  // Create a post with the raw block markup
  const createRes = await httpRequest('POST', '/wp-json/wp/v2/posts', {
    title: `Validation: ${label}`,
    content: markup,
    status: 'draft',
  });

  if (createRes.status !== 201) {
    return { label, error: `Failed to create post: ${createRes.status}`, raw: createRes.body };
  }

  const postId = createRes.body.id;
  const storedContent = createRes.body.content?.raw || '';

  // Read it back via block parsing endpoint
  // WordPress validates blocks when rendering — check for recovery markers
  const readRes = await httpRequest('GET', `/wp-json/wp/v2/posts/${postId}?context=edit`);

  if (readRes.status !== 200) {
    return { label, error: `Failed to read post: ${readRes.status}` };
  }

  const rawContent = readRes.body.content?.raw || '';

  // Compare: if WordPress modified the content, blocks needed recovery
  const inputNormalized = markup.replace(/\s+/g, ' ').trim();
  const outputNormalized = rawContent.replace(/\s+/g, ' ').trim();
  const matched = inputNormalized === outputNormalized;

  // Clean up
  await httpRequest('DELETE', `/wp-json/wp/v2/posts/${postId}?force=true`);

  return {
    label,
    postId,
    matched,
    inputLength: markup.length,
    outputLength: rawContent.length,
    // Show diff hint if they don't match
    diff: matched ? null : { input: markup.substring(0, 200), output: rawContent.substring(0, 200) },
  };
}

async function main() {
  const args = process.argv.slice(2);

  let codeBlocks;
  if (args.includes('--skill')) {
    codeBlocks = [];
    for (const { file, text } of readSkillFiles()) {
      for (const cb of extractCodeBlocks(text)) {
        codeBlocks.push({ ...cb, index: codeBlocks.length + 1, file });
      }
    }
  } else if (args.includes('--file')) {
    const filePath = args[args.indexOf('--file') + 1];
    codeBlocks = [{ code: fs.readFileSync(filePath, 'utf8'), index: 1, lineNum: 1 }];
  } else {
    console.log('Usage:');
    console.log('  node validate-roundtrip.js --skill         # test SKILL.md examples');
    console.log('  node validate-roundtrip.js --file test.html # test a file');
    console.log('');
    console.log('Starts a WordPress Playground instance and round-trips each block');
    console.log('through the REST API to detect block recovery errors.');
    process.exit(0);
  }

  console.log('=== Round-Trip Block Validation ===\n');
  console.log(`Starting WordPress Playground on port ${PLAYGROUND_PORT}...`);

  // Playground serves over plain HTTP, so Application Password (Basic) auth is
  // rejected with 401. A blueprint mu-plugin authenticates REST requests as admin.
  const blueprintPath = path.join(require('os').tmpdir(), `gba-blueprint-${process.pid}.json`);
  fs.writeFileSync(blueprintPath, JSON.stringify({
    steps: [{
      step: 'writeFile',
      path: '/wordpress/wp-content/mu-plugins/roundtrip-auth.php',
      data: "<?php add_filter( 'determine_current_user', function () { return 1; }, 99 );",
    }],
  }));

  // Start Playground
  const playground = spawn('npx', [
    '@wp-playground/cli', 'server',
    '--port', String(PLAYGROUND_PORT),
    '--wp', 'latest',
    '--blueprint', blueprintPath,
  ], {
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: false,
  });

  let playgroundOutput = '';
  playground.stdout.on('data', d => playgroundOutput += d.toString());
  playground.stderr.on('data', d => playgroundOutput += d.toString());

  const ready = await waitForPlayground();
  if (!ready) {
    console.error('Failed to start WordPress Playground. Output:');
    console.error(playgroundOutput);
    playground.kill();
    process.exit(1);
  }

  console.log('Playground ready.\n');
  console.log(`Testing ${codeBlocks.length} code blocks...\n`);

  let passed = 0;
  let failed = 0;
  const failures = [];

  for (const { code, index, lineNum, file } of codeBlocks) {
    const label = `#${index} (${file ? file + ' ' : ''}line ${lineNum})`;
    try {
      const result = await validateViaRoundtrip(code, label);
      if (result.error) {
        failed++;
        failures.push(result);
        process.stdout.write('E');
      } else if (result.matched) {
        passed++;
        process.stdout.write('.');
      } else {
        failed++;
        failures.push(result);
        process.stdout.write('F');
      }
    } catch (e) {
      failed++;
      failures.push({ label, error: e.message });
      process.stdout.write('E');
    }
  }

  console.log('\n');

  if (failures.length > 0) {
    console.log(`FAILURES (${failures.length}):\n`);
    for (const f of failures) {
      console.log(`--- ${f.label} ---`);
      if (f.error) {
        console.log(`  Error: ${f.error}`);
      } else {
        console.log(`  Content mismatch (block recovery likely occurred)`);
        console.log(`  Input:  ${f.diff?.input}...`);
        console.log(`  Output: ${f.diff?.output}...`);
      }
      console.log('');
    }
  }

  console.log(`Results: ${passed} passed, ${failed} failed, ${codeBlocks.length} total`);

  playground.kill();
  process.exit(failed > 0 ? 1 : 0);
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
