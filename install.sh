#!/bin/bash
# Install the gutenberg-block-authoring skill for Claude Code.
# Usage: ./install.sh [--project]
#
#   Default:    Installs to ~/.claude/skills/ (available in all projects)
#   --project:  Installs to .claude/skills/ in current directory (project-scoped)

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SOURCE="$SCRIPT_DIR/gutenberg-content"

if [ ! -f "$SOURCE/SKILL.md" ] || [ ! -d "$SOURCE/reference" ]; then
  echo "Error: SKILL.md or reference/ not found in $SOURCE"
  exit 1
fi

if [ "$1" = "--project" ]; then
  DEST=".claude/skills/gutenberg-block-authoring"
  echo "Installing project-scoped skill to $DEST"
else
  DEST="$HOME/.claude/skills/gutenberg-block-authoring"
  echo "Installing global skill to $DEST"
fi

mkdir -p "$DEST"
rm -rf "$DEST/reference"
cp "$SOURCE/SKILL.md" "$DEST/SKILL.md"
cp -R "$SOURCE/reference" "$DEST/reference"
cp "$SOURCE/block-reference.json" "$DEST/block-reference.json"

echo "Done. Skill installed to $DEST"
echo ""
echo "Claude Code will automatically activate this skill when you work on Gutenberg content."
echo "You can also invoke it directly with: /gutenberg-block-authoring"
