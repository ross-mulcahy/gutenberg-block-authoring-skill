#!/bin/bash
# Tests the gutenberg-block-authoring skill against Gutenberg source.
# Requires: git clone --depth 1 --branch wp/7.2 https://github.com/WordPress/gutenberg.git /tmp/gutenberg

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
GUTENBERG_DIR="${GUTENBERG_DIR:-/tmp/gutenberg}"
export GUTENBERG_DIR

if [ ! -d "$GUTENBERG_DIR/packages/block-library/src" ]; then
  echo "Gutenberg source not found at $GUTENBERG_DIR"
  echo "Run: git clone --depth 1 --branch wp/7.2 https://github.com/WordPress/gutenberg.git $GUTENBERG_DIR"
  exit 1
fi

if [ -d "$GUTENBERG_DIR/.git" ]; then
  echo "Using Gutenberg source: $(git -C "$GUTENBERG_DIR" rev-parse --abbrev-ref HEAD) @ $(git -C "$GUTENBERG_DIR" rev-parse --short HEAD)"
fi

echo "=== 1. Extracting block schemas ==="
node "$SCRIPT_DIR/extract-blocks.js"

echo ""
echo "=== 2. Validating SKILL.md documentation ==="
node "$SCRIPT_DIR/validate-skill.js"

echo ""
echo "=== 3. Block markup parsing + schema validation ==="
node "$SCRIPT_DIR/validate-blocks.js" --skill

echo ""
echo "=== 4. Coverage report ==="
node "$SCRIPT_DIR/coverage-report.js"

# Round-trip test is opt-in (slower, needs npx @wp-playground/cli)
if [ "$1" = "--roundtrip" ]; then
  echo ""
  echo "=== 5. Round-trip validation via WordPress Playground ==="
  node "$SCRIPT_DIR/validate-roundtrip.js" --skill
fi
