# Gotchas, Migration and Quick References

WordPress 7.2 migration notes, WordPress VIP constraints, parent/child tables, container and self-closing block lists, color slugs and layout types.

## Contents

  - WordPress 7.2 Changes (migrating from 7.0/7.1)
- 8. WordPress VIP Constraints
  - Block Compatibility
  - Performance
  - Content Restrictions
  - Block Validation
- 9. Quick Reference: Parent/Child Constraints
- 10. Quick Reference: Container Blocks (Accept Inner Blocks)
- 11. Quick Reference: Self-Closing vs Paired Blocks
- 12. Common Default Color Slugs
- 13. Layout Types for wp:group

### WordPress 7.2 Changes (migrating from 7.0/7.1)

| Area | Change | Do this |
|------|--------|---------|
| Tabs | `tabs-menu`, `tabs-menu-item`, `tab` removed; `tab-list` and `tab-panels` added | See `wp:tabs` below |
| Forms | `core/form`, `form-input`, `form-submit-button`, `form-submission-notification` are no longer in the block library source | Do not generate `wp:form*`; use a forms plugin block or shortcode |
| Text alignment | `textAlign` is no longer a block attribute on `post-title`, `post-date`, `post-excerpt`, `site-title`, `site-tagline`, `query-title`, `pullquote`, `post-navigation-link`, `term-name` | Use `style.typography.textAlign` |
| Button width | `width` attribute removed | Use `style.dimensions.width` |
| Latest posts | `columns` and `postLayout` removed | Use block `layout`, e.g. `{"type":"grid","columnCount":3}` |
| Search | `isSearchFieldHidden` removed; `tagName` added | Drop `isSearchFieldHidden` |
| Page list | `isNested` removed | Drop it |
| Table of contents | `headings` attribute removed | Server-rendered; omit it |
| Image | `isDecorative` added | Use for purely decorative images (empty alt) |
| Cover / Gallery / Video | `allowedVideoProviders` (cover), `dynamicContent` (gallery), `width`/`height` (video) added | Only set when needed |
| Icon | `rotation`, `flipHorizontal`, `flipVertical` added | Optional |

---

## 8. WordPress VIP Constraints

When generating content for WordPress VIP environments:

### Block Compatibility
- Stick to core blocks. Third-party block plugins may not be available on VIP unless explicitly added to the project.
- `wp:html` blocks work but avoid inline `<script>` tags — VIP CSP policies may block them.
- `wp:shortcode` depends on the shortcode being registered in the VIP application. Verify availability before using.
- `wp:embed` works for allowlisted oEmbed providers. Custom embed URLs may be blocked.

### Performance
- Avoid deeply nested groups (more than 3-4 levels). Each nesting level adds DOM elements and increases parse time.
- Prefer `wp:columns` over nested `wp:group` blocks for layouts — columns are purpose-built for grid layouts.
- Minimize inline styles where possible. Use named colors and font size presets (`"fontSize":"large"`, `"backgroundColor":"pale-pink"`) instead of custom values — these map to CSS custom properties and are more cacheable.
- Large pages with 100+ blocks: consider breaking content into reusable patterns (`wp:pattern`) to improve editor performance.

### Content Restrictions
- Images should reference media uploaded to the VIP media library. External image URLs work but bypass VIP's image optimization CDN.
- File blocks (`wp:file`) are limited to VIP-allowed file types.
- Keep `wp:table` blocks under 100 rows for editor performance. For larger datasets, use a shortcode or custom block backed by a REST API.

### Block Validation
- VIP environments use the same Gutenberg validation as standard WordPress — all serialization rules in this document apply.
- VIP Go sites may run newer Gutenberg plugin versions than WordPress core includes. Check the site's Gutenberg version if using recently-added blocks or attributes.
- Content imported via WP-CLI or REST API still runs through block validation when edited in the block editor.

---

## 9. Quick Reference: Parent/Child Constraints

| Child Block | Required Parent |
|-------------|----------------|
| `wp:column` | `wp:columns` |
| `wp:list-item` | `wp:list` |
| `wp:button` | `wp:buttons` |
| `wp:navigation-link` | `wp:navigation` |
| `wp:navigation-submenu` | `wp:navigation` |
| `wp:page-list-item` | `wp:page-list` |
| `wp:social-link` | `wp:social-links` |
| `wp:comment-*` | Various comment parent blocks |
| `wp:query-pagination-*` | `wp:query-pagination` |
| `wp:comments-pagination-*` | `wp:comments-pagination` |
| `wp:accordion-item` | `wp:accordion` |
| `wp:accordion-heading` | `wp:accordion-item` |
| `wp:accordion-panel` | `wp:accordion-item` |
| `wp:tab-list` | `wp:tabs` |
| `wp:tab-panels` | `wp:tabs` |
| `wp:tab-panel` | `wp:tab-panels` |
| `wp:term-template` | `wp:terms-query` |
| `wp:term-name` | `wp:term-template` |
| `wp:term-count` | `wp:term-template` |
| `wp:term-description` | `wp:term-template` |

## 10. Quick Reference: Container Blocks (Accept Inner Blocks)

| Block | Allowed Children |
|-------|-----------------|
| `wp:group` | Any block |
| `wp:columns` | `wp:column` only |
| `wp:column` | Any block |
| `wp:cover` | Any block |
| `wp:buttons` | `wp:button` primarily |
| `wp:quote` | Any block (typically paragraphs) |
| `wp:list` | `wp:list-item` only |
| `wp:list-item` | `wp:list` (for nesting) |
| `wp:media-text` | Any block (in content area) |
| `wp:details` | Any block |
| `wp:gallery` | `wp:image` primarily |
| `wp:navigation` | `wp:navigation-link`, `wp:navigation-submenu`, `wp:page-list`, `wp:search`, `wp:social-links`, `wp:site-logo`, `wp:site-title`, `wp:spacer`, `wp:buttons`, `wp:loginout` |
| `wp:navigation-submenu` | `wp:navigation-link`, `wp:navigation-submenu`, `wp:page-list` |
| `wp:social-links` | `wp:social-link` |
| `wp:query` | `wp:post-template`, `wp:query-pagination`, `wp:query-no-results` and any block |
| `wp:post-template` | Any block (iterates over posts) |
| `wp:query-pagination` | `wp:query-pagination-previous`, `wp:query-pagination-numbers`, `wp:query-pagination-next` |
| `wp:query-no-results` | Any block |
| `wp:comments` | `wp:comments-title`, `wp:comment-template`, `wp:comments-pagination`, `wp:post-comments-form` |
| `wp:comment-template` | Any block (iterates over comments) |
| `wp:comments-pagination` | `wp:comments-pagination-previous`, `wp:comments-pagination-numbers`, `wp:comments-pagination-next` |
| `wp:accordion` | `wp:accordion-item` |
| `wp:accordion-item` | `wp:accordion-heading`, `wp:accordion-panel` |
| `wp:accordion-panel` | Any block |
| `wp:tabs` | `wp:tab-list`, `wp:tab-panels` |
| `wp:tab-panels` | `wp:tab-panel` |
| `wp:tab-panel` | Any block |
| `wp:terms-query` | `wp:term-template` and surrounding blocks |
| `wp:term-template` | Any block, typically `wp:term-name`, `wp:term-count`, `wp:term-description` |

## 11. Quick Reference: Self-Closing vs Paired Blocks

**Self-closing** (use `<!-- wp:name /-->`):
- `wp:pattern`, `wp:template-part`
- Server-rendered leaf blocks: `wp:breadcrumbs`, `wp:icon`, `wp:navigation-overlay-close`, `wp:home-link`, `wp:post-title`, `wp:post-featured-image`, `wp:post-excerpt`, `wp:post-date`, `wp:post-terms`, `wp:post-content`, `wp:post-author`, `wp:post-author-biography`, `wp:post-author-name`, `wp:post-comment`, `wp:post-comments-count`, `wp:post-comments-link`, `wp:post-navigation-link`, `wp:post-time-to-read`, `wp:post-comments-form`
- `wp:query-title`, `wp:query-total`, `wp:query-pagination-previous`, `wp:query-pagination-numbers`, `wp:query-pagination-next`
- `wp:comments-title`, `wp:avatar`, `wp:comment-author-avatar`, `wp:comment-author-name`, `wp:comment-date`, `wp:comment-content`, `wp:comment-reply-link`, `wp:comment-edit-link`, `wp:comments-pagination-previous`, `wp:comments-pagination-numbers`, `wp:comments-pagination-next`
- `wp:site-title`, `wp:site-tagline`, `wp:site-logo`, `wp:search`, `wp:loginout`, `wp:page-list`, `wp:page-list-item`
- `wp:navigation` (only when `ref` is set), `wp:navigation-link`, `wp:social-link`
- `wp:latest-posts`, `wp:latest-comments`, `wp:categories`, `wp:archives`, `wp:tag-cloud`, `wp:rss`, `wp:calendar`
- `wp:block`, `wp:footnotes`, `wp:math`, `wp:read-more`, `wp:table-of-contents`, `wp:term-count`, `wp:term-description`, `wp:term-name`

**Paired with inner blocks** (server-rendered containers):
- `wp:query`, `wp:post-template`, `wp:query-pagination`, `wp:query-no-results`
- `wp:terms-query`, `wp:term-template`
- `wp:navigation` (when `ref` is NOT set), `wp:navigation-submenu`
- `wp:comments`, `wp:comment-template`, `wp:comments-pagination`
- `wp:social-links`

**Paired with HTML content** (static blocks with save.js):
- All blocks that save HTML content: paragraph, heading, image, group, columns, column, cover, button, buttons, list, list-item, quote, pullquote, separator, media-text, table, html, shortcode, code, preformatted, verse, embed, gallery, spacer, details, file, audio, video, more, nextpage, accordion, accordion-item, accordion-heading, accordion-panel, tabs, tab-list, tab-panels, tab-panel, text-columns

## 12. Common Default Color Slugs

These are the standard WordPress color palette slugs available in most themes:

`black`, `cyan-bluish-gray`, `white`, `pale-pink`, `vivid-red`, `luminous-vivid-orange`, `luminous-vivid-amber`, `light-green-cyan`, `vivid-green-cyan`, `pale-cyan-blue`, `vivid-cyan-blue`, `vivid-purple`

Usage: `"backgroundColor":"pale-cyan-blue"` -> class `has-pale-cyan-blue-background-color has-background`

## 13. Layout Types for wp:group

| Layout Type | JSON | Behavior |
|-------------|------|----------|
| Flow (default) | `{"type":"default"}` or `{"type":"flow"}` | Block flow, full width |
| Constrained | `{"type":"constrained"}` | Centered with max-width |
| Flex Row | `{"type":"flex","flexWrap":"nowrap"}` | Horizontal flex layout |
| Flex Column/Stack | `{"type":"flex","orientation":"vertical"}` | Vertical flex layout |
| Grid | `{"type":"grid"}` | CSS grid layout |
