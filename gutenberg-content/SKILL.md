---
name: gutenberg-block-authoring
description: >
  Use when generating WordPress Gutenberg block markup for posts, pages, templates,
  or patterns for WordPress 7.2 and compatible Gutenberg releases. Produces valid
  serialized block content that never triggers block recovery or validation errors.
  Covers all core blocks, attributes, nesting rules,
  color/style patterns, content patterns (hero, CTA, FAQ), query loops, template
  blocks, and WordPress VIP constraints.
allowed-tools: Read, Grep, Glob, Bash
---

# Gutenberg Block Content Authoring

Generate valid WordPress Gutenberg block markup that never triggers block recovery or validation errors.

**Compatibility baseline:** WordPress 7.2. The bundled `block-reference.json` is generated from the Gutenberg `wp/7.2` branch at commit `9398b25cb607f9c089d09612bd87bd594d3f0398`. Content written for 7.0/7.1 that uses `wp:tabs`, `wp:form*`, or the attributes listed under "WordPress 7.2 Changes" in `reference/gotchas-and-constraints.md` must be migrated.

---

## 1. Block Serialization Grammar

Every Gutenberg post is stored as HTML with block delimiter comments.

### Paired Blocks (have visible HTML content or inner blocks)

```
<!-- wp:block-name {"attr":"value"} -->
<tag class="wp-block-block-name">Content here</tag>
<!-- /wp:block-name -->
```

### Self-Closing Blocks (no HTML content between delimiters)

```
<!-- wp:block-name {"attr":"value"} /-->
```

### Rules

1. **Block name**: Always `namespace/block-name`. Core blocks use `core/` but the `core/` prefix is **omitted** in the comment delimiter. Write `<!-- wp:paragraph -->` not `<!-- wp:core/paragraph -->`.
2. **JSON attributes**: Valid JSON object immediately after the block name, separated by a single space. No trailing commas, no JS comments, no single quotes. Omit the JSON object entirely (not even `{}`) when all attributes are at their defaults.
3. **Opening/closing names must match exactly**: `<!-- wp:heading -->` must close with `<!-- /wp:heading -->`.
4. **Self-closing blocks**: Use `<!-- wp:block-name /-->` (space before `/-->`) only for blocks with no inner HTML content. Dynamically rendered blocks (archives, latest-posts, search, etc.) and blocks like `shortcode` and `pattern` use self-closing format.
5. **HTML content must match attributes**: For blocks where attributes are sourced from HTML (e.g., `wp:image` sources `url` from `<img src>`), the HTML attribute values must match the JSON comment attributes exactly. Mismatches cause validation errors.
6. **Attribute source types**:
   - `"source": "attribute"` — value is read from an HTML attribute on the `selector` element
   - `"source": "rich-text"` — value is read from innerHTML of the `selector` element
   - No source — value is stored only in the JSON comment and NOT in the HTML
7. **Class names**: Block wrapper elements get `wp-block-{name}` class (hyphens replace slashes, e.g., `wp-block-image`). The block editor adds this automatically via `useBlockProps`. When writing raw serialized markup, you MUST include it.
8. **Nesting**: Inner blocks go between the opening and closing delimiters of the parent. Maintain proper indentation for readability but whitespace between blocks is not significant for parsing.

### What Causes Block Recovery (Validation Errors)

| Error | Cause |
|-------|-------|
| Mismatched delimiters | `<!-- wp:heading -->...<!-- /wp:paragraph -->` |
| Invalid JSON | Trailing comma, single quotes, unquoted keys |
| Missing required HTML structure | `wp:image` without `<figure>` wrapper or `<img>` tag |
| Wrong attribute types | String where number expected (e.g., `"level": "2"` instead of `"level": 2`) |
| Attribute/HTML mismatch | JSON says `"url":"a.jpg"` but `<img src="b.jpg">` |
| Wrong nesting | `wp:column` outside of `wp:columns` |
| Missing block class | `<figure>` instead of `<figure class="wp-block-image">` |
| Deprecated attributes | Using old attribute names from previous block API versions |
| Extra/missing HTML elements | Adding elements the block's save function doesn't render |
| Wrong tag name | `<div>` where block expects `<p>`, or `<section>` where block expects `<div>` |
| Non-Gutenberg HTML comments | Any `<!-- comment -->` that is not a `<!-- wp:block-name -->` delimiter — see rule below |
| Missing conditional class on button | `has-custom-font-size` missing when fontSize is set, or `has-border-color` missing when border color is set |
| Wrong CSS property order | Button `<a>` style must follow: border → color → spacing → typography. Gutenberg's save.js enforces this exact order |

### CRITICAL: No Freestanding HTML Comments

**Never insert any HTML comment that is not a valid Gutenberg block delimiter.**

The normal valid comment syntax in Gutenberg serialized content is:
- `<!-- wp:block-name {"attr":"value"} -->` — block opening
- `<!-- /wp:block-name -->` — block closing
- `<!-- wp:block-name {"attr":"value"} /-->` — self-closing block

Only two core blocks intentionally save non-delimiter comments inside their own paired block content:
- `wp:more` saves `<!--more-->` or `<!--more Custom text-->`
- `wp:nextpage` saves `<!--nextpage-->`

Any other HTML comment — including section separators, labels, or dividers — is **invalid** and will break the block editor:

```html
<!-- ❌ NEVER DO THIS — breaks Gutenberg -->
<!-- ── HERO SECTION ──────────────────── -->
<!-- Section: Features -->
<!-- TODO: update this -->

<!-- ✅ ONLY valid comments are block delimiters -->
<!-- wp:group -->
<!-- /wp:group -->
```

This applies everywhere in the output: top-level, nested, inline. No exceptions.

---

## Where to Find Things

Read **only** the reference file you need. Each file is self-contained and has a `## Contents` list near the top.

| You are writing... | Read |
|---|---|
| A static core block: paragraph, heading, image, gallery, group, columns, cover, buttons, list, quote, table, details, embed | [reference/core-blocks.md](reference/core-blocks.md) |
| Color, typography, spacing, visibility or custom-CSS attributes; accordion, tabs, audio, video, file, playlist, other static blocks | [reference/styles-and-static-blocks.md](reference/styles-and-static-blocks.md) |
| A query loop, navigation, site title/logo, search, comments, post-* or other server-rendered block | [reference/theme-blocks.md](reference/theme-blocks.md) |
| A hero, CTA, FAQ, pricing table, feature grid or other page section | [reference/content-patterns.md](reference/content-patterns.md) |
| A full template or template part (single, archive, search, 404, header, footer) | [reference/template-patterns.md](reference/template-patterns.md) |
| A recovery error, a 7.0/7.1 → 7.2 migration, WordPress VIP rules, parent/child or self-closing lookups, color slugs, layout types | [reference/gotchas-and-constraints.md](reference/gotchas-and-constraints.md) |

For exact attribute names, types and defaults of any block, search `block-reference.json` instead of guessing.

## Top Gotchas Checklist

1. **No wrapper class on paragraphs.** `<p>` never gets `wp-block-paragraph`.
2. **Custom text color is `style.color.text`.** `style.typography.color` does not exist.
3. **Text alignment is `style.typography.textAlign`.** Top-level `align` is only for `wide`/`full`; top-level `textAlign` is not an attribute.
4. **Heading tag must match `level`** (`"level":3` → `<h3>`); level is a number.
5. **Buttons:** add `has-custom-font-size` when `fontSize` is set and `has-border-color` when a border color is set; inline style order is border → color → spacing → typography; the inner `<a>` needs `wp-element-button`.
6. **Block-level custom CSS** (`style.css`) needs the `has-custom-css` class on the saved HTML.
7. **JSON must be strict:** no trailing commas, no single quotes, no comments; omit the attribute object when all values are defaults.
8. **Tabs, forms (7.2):** use `tab-list` / `tab-panels` / `tab-panel`; `wp:tabs-menu`, `wp:tab` and `wp:form*` no longer exist.
9. **Never emit freestanding HTML comments** (see the critical rule above).
10. **Prefer `block-reference.json`** over memory for attribute names; they change between WordPress releases.
