# Style Patterns and Remaining Static Blocks

Color, typography, spacing, visibility and custom-CSS attribute patterns, followed by the remaining static blocks that have a `save.js` (accordion, tabs, audio, video, file, verse, preformatted, playlist and others).

## Contents

- 3. Color and Style Attribute Patterns
  - Named Colors
  - Custom (Hex) Colors
  - CRITICAL: Two ways to set text color — both render in HTML
  - Font Size
  - Alignment
  - WordPress 7.0 Visibility Metadata
  - WordPress 7.0 Block-Level Custom CSS
  - WordPress 7.0 Dimensions and Typography Additions
  - Spacing
- 6. Remaining Static Blocks (with save.js)
  - wp:accordion
  - wp:tabs
  - wp:audio
  - wp:video
  - wp:file
  - wp:verse
  - wp:more
  - wp:nextpage
  - wp:playlist and wp:playlist-track
- 6b. Math, Legacy and Internal Blocks
  - wp:math
  - wp:text-columns
  - wp:freeform
  - wp:missing
- 6c. Sub-block Reference (accordion, tabs, playlist)
  - wp:accordion-item
  - wp:accordion-heading
  - wp:accordion-panel
  - wp:tab-list
  - wp:tab-panels
  - wp:tab-panel
  - wp:playlist-track

## 3. Color and Style Attribute Patterns

### Named Colors

WordPress ships with a default color palette. When using named colors, apply both the JSON attribute and the corresponding class:

```html
<!-- wp:paragraph {"backgroundColor":"pale-pink","textColor":"vivid-red"} -->
<p class="has-vivid-red-color has-pale-pink-background-color has-text-color has-background">Colored text</p>
<!-- /wp:paragraph -->
```

Pattern: `has-{slug}-color` + `has-text-color` for text, `has-{slug}-background-color` + `has-background` for background.

### Custom (Hex) Colors

`style.color.text` renders as `color:#hex` inline style + `has-text-color` class. Use this when hex text color MUST appear in the HTML (e.g. on dark backgrounds):

```html
<!-- wp:paragraph {"style":{"color":{"text":"#f1f5f9"}}} -->
<p class="has-text-color" style="color:#f1f5f9">Light text on dark background</p>
<!-- /wp:paragraph -->
```

With background color too:

```html
<!-- wp:paragraph {"style":{"color":{"text":"#ff0000","background":"#000000"}}} -->
<p class="has-text-color has-background" style="color:#ff0000;background-color:#000000">Custom colors</p>
<!-- /wp:paragraph -->
```

### CRITICAL: Two ways to set text color — both render in HTML

| Method | JSON | HTML output | Use when |
|---|---|---|---|
| Named slug | `"textColor":"white"` | `class="has-white-color has-text-color"` | Theme palette colors |
| Custom hex | `"style":{"color":{"text":"#fff"}}` | `class="has-text-color" style="color:#fff"` | Custom hex colors |

**`style.typography.color` does NOT exist in Gutenberg — never use it. Always use `style.color.text` for custom hex text colors.**

### Font Size

Named preset:

```html
<!-- wp:paragraph {"fontSize":"large"} -->
<p class="has-large-font-size">Large text</p>
<!-- /wp:paragraph -->
```

Custom size:

```html
<!-- wp:paragraph {"style":{"typography":{"fontSize":"22px"}}} -->
<p style="font-size:22px">Custom sized text</p>
<!-- /wp:paragraph -->
```

### Alignment

Block alignment (via `align` support):

```html
<!-- wp:image {"align":"wide"} -->
<figure class="wp-block-image alignwide">...</figure>
<!-- /wp:image -->
```

Alignment classes: `alignleft`, `aligncenter`, `alignright`, `alignwide`, `alignfull`.

### WordPress 7.0 Visibility Metadata

WordPress 7.0 supports viewport-specific visibility through `metadata.blockVisibility`. This is stored only in the JSON comment; the saved HTML stays the same.

```html
<!-- wp:paragraph {"metadata":{"blockVisibility":{"viewport":{"mobile":false}}}} -->
<p>Hidden on mobile.</p>
<!-- /wp:paragraph -->
```

Rules:
- Hide everywhere: `"metadata":{"blockVisibility":false}`
- Hide by viewport: `"metadata":{"blockVisibility":{"viewport":{"mobile":false,"tablet":true,"desktop":true}}}`
- Supported viewport keys in WordPress 7.0: `mobile`, `tablet`, `desktop`
- Do not treat `blockVisibility` as boolean-only; in 7.0 it may be `false` or an object.

### WordPress 7.0 Block-Level Custom CSS

Custom CSS for one block instance is stored in `style.css`. When present, the saved wrapper/outer element must include `has-custom-css`.

```html
<!-- wp:heading {"level":3,"style":{"css":"color: blue;\n"}} -->
<h3 class="wp-block-heading has-custom-css">Styled by block CSS</h3>
<!-- /wp:heading -->
```

Rules:
- `style.css` contains declarations only. Do not include `<style>` tags.
- Use `&` for nested selectors when needed, e.g. `"& a { text-decoration: underline; }\n"`.
- Always include `has-custom-css` on the block's saved outer element when `style.css` is present.

### WordPress 7.0 Dimensions and Typography Additions

WordPress 7.0 adds standard `dimensions.width`, `dimensions.height`, and dimension presets for blocks that opt in. Use only the dimension keys supported by that block's `block.json`.

```html
<!-- wp:group {"style":{"dimensions":{"minHeight":"50vh"}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group" style="min-height:50vh">
<!-- wp:paragraph -->
<p>Tall section content.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
```

Paragraph also supports text columns and text indent in WordPress 7.0:

```html
<!-- wp:paragraph {"style":{"typography":{"textColumns":2,"textIndent":"2em"}}} -->
<p style="column-count:2;text-indent:2em">Multi-column paragraph text with an indented first line.</p>
<!-- /wp:paragraph -->
```

### Spacing

Padding and margin use the style object:

```html
<!-- wp:group {"style":{"spacing":{"padding":{"top":"2em","bottom":"2em","left":"2em","right":"2em"}}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group" style="padding-top:2em;padding-right:2em;padding-bottom:2em;padding-left:2em">
...
</div>
<!-- /wp:group -->
```

Spacing presets: `"var:preset|spacing|50"` -> `var(--wp--preset--spacing--50)`.

---

## 6. Remaining Static Blocks (with save.js)

### wp:accordion

Accordion container introduced in WordPress 7.0. Paired block with `wp:accordion-item` children.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| iconPosition | string | "right" | `"left"` or `"right"` |
| showIcon | boolean | true | |
| autoclose | boolean | false | Close other items when one opens |
| headingLevel | number | 3 | Default heading level passed to headings |

**Serialized markup:**

```html
<!-- wp:accordion -->
<div class="wp-block-accordion" role="group">
<!-- wp:accordion-item -->
<div class="wp-block-accordion-item">
<!-- wp:accordion-heading {"title":"What is included?"} -->
<h3 class="wp-block-accordion-heading"><button type="button" class="wp-block-accordion-heading__toggle"><span class="wp-block-accordion-heading__toggle-title">What is included?</span><span class="wp-block-accordion-heading__toggle-icon" aria-hidden="true">+</span></button></h3>
<!-- /wp:accordion-heading -->
<!-- wp:accordion-panel -->
<div class="wp-block-accordion-panel" role="region">
<!-- wp:paragraph -->
<p>Everything needed to publish valid block content.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:accordion-panel -->
</div>
<!-- /wp:accordion-item -->
</div>
<!-- /wp:accordion -->
```

**Gotchas:**
- `wp:accordion` only allows `wp:accordion-item`.
- `wp:accordion-item` only allows `wp:accordion-heading` and `wp:accordion-panel`.
- `wp:accordion-heading` saves a heading tag containing a `<button>`; do not replace it with a plain `wp:heading`.
- Open items add `is-open` to the `wp:accordion-item` wrapper and use `"openByDefault":true`.

---

### wp:tabs

Tabbed interface. **Restructured in WordPress 7.2** — the 7.0 `tabs-menu`, `tabs-menu-item` and `tab` blocks no longer exist. Prefer editor-generated markup when possible.

**Serialized markup:**

```html
<!-- wp:tabs -->
<div class="wp-block-tabs">
<!-- wp:tab-list -->
<div class="wp-block-tab-list" role="tablist"><button type="button" role="tab">Overview</button><button type="button" role="tab">Details</button></div>
<!-- /wp:tab-list -->
<!-- wp:tab-panels -->
<div class="wp-block-tab-panels">
<!-- wp:tab-panel {"label":"Overview"} -->
<section class="wp-block-tab-panel" role="tabpanel" tabindex="0">
<!-- wp:paragraph -->
<p>Overview tab content.</p>
<!-- /wp:paragraph -->
</section>
<!-- /wp:tab-panel -->
<!-- wp:tab-panel {"label":"Details"} -->
<section class="wp-block-tab-panel" role="tabpanel" tabindex="0">
<!-- wp:paragraph -->
<p>Details tab content.</p>
<!-- /wp:paragraph -->
</section>
<!-- /wp:tab-panel -->
</div>
<!-- /wp:tab-panels -->
</div>
<!-- /wp:tabs -->
```

**Gotchas:**
- `wp:tabs` accepts only `wp:tab-list` and `wp:tab-panels`.
- `wp:tab-list` saves one `<button type="button" role="tab">` per tab; the labels live in the HTML (`tabs` attribute, sourced from the buttons), so keep them in sync with each `wp:tab-panel` `label`.
- `wp:tab-panels` accepts only `wp:tab-panel`; each panel takes any inner blocks.
- `wp:tab-panel` stores its tab name in the `label` JSON attribute.
- Migration from 7.0/7.1: `tabs-menu` + `tabs-menu-item` → `tab-list`; `tab-panel` wrapper → `tab-panels`; `tab` → `tab-panel`.
- Still treated as an evolving block family; avoid for long-lived hand-authored content unless the project accepts that risk.

---

### wp:audio

Audio player block.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| src | string | — | Audio file URL |
| caption | rich-text | — | |
| id | number | — | Attachment ID |
| autoplay | boolean | — | |
| loop | boolean | — | |
| preload | string | — | `"none"`, `"metadata"`, `"auto"` |

**Serialized markup:**

```html
<!-- wp:audio {"id":50} -->
<figure class="wp-block-audio"><audio controls src="https://example.com/podcast.mp3"></audio></figure>
<!-- /wp:audio -->
```

With caption:

```html
<!-- wp:audio {"id":50} -->
<figure class="wp-block-audio"><audio controls src="https://example.com/podcast.mp3"></audio><figcaption class="wp-element-caption">Episode 12: The Future of Web Development</figcaption></figure>
<!-- /wp:audio -->
```

---

### wp:video

Video player block.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| src | string | — | Video file URL |
| caption | rich-text | — | |
| id | number | — | |
| autoplay | boolean | — | |
| controls | boolean | true | |
| loop | boolean | — | |
| muted | boolean | — | |
| poster | string | — | Poster image URL |
| preload | string | "metadata" | |
| playsInline | boolean | — | |

**Serialized markup:**

```html
<!-- wp:video {"id":60} -->
<figure class="wp-block-video"><video controls src="https://example.com/video.mp4"></video></figure>
<!-- /wp:video -->
```

With poster and autoplay:

```html
<!-- wp:video {"id":60,"autoplay":true,"loop":true,"muted":true} -->
<figure class="wp-block-video"><video autoplay controls loop muted src="https://example.com/bg-video.mp4"></video></figure>
<!-- /wp:video -->
```

---

### wp:file

File download block.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| href | string | — | File URL |
| fileName | rich-text | — | Display name |
| textLinkHref | string | — | Text link URL |
| textLinkTarget | string | — | |
| showDownloadButton | boolean | true | |
| downloadButtonText | string | — | |
| displayPreview | boolean | false | |
| previewHeight | number | 600 | PDF preview height |
| id | number | — | |

**Serialized markup:**

```html
<!-- wp:file {"id":70,"href":"https://example.com/report.pdf"} -->
<div class="wp-block-file"><a id="wp-block-file--media-70" href="https://example.com/report.pdf">Annual Report 2025</a><a href="https://example.com/report.pdf" class="wp-block-file__button wp-element-button" download aria-describedby="wp-block-file--media-70">Download</a></div>
<!-- /wp:file -->
```

**Gotchas:**
- The text link `<a>` gets `id="wp-block-file--media-{id}"` where `{id}` is the attachment ID
- The download button `<a>` MUST have `aria-describedby="wp-block-file--media-{id}"` matching the text link's `id` — missing this causes block recovery
- Download button classes: `wp-block-file__button wp-element-button`
- The `download` attribute (no value) is required on the button `<a>`

---

### wp:verse

Preformatted poetry/verse block. Identical structure to `wp:preformatted`.

**Serialized markup:**

```html
<!-- wp:verse -->
<pre class="wp-block-verse">Two roads diverged in a yellow wood,
And sorry I could not travel both
And be one traveler, long I stood
And looked down one as far as I could
To where it bent in the undergrowth;</pre>
<!-- /wp:verse -->
```

---

### wp:more

"Read More" separator. Outputs `<!--more-->` WordPress comment.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| customText | string | — | Custom "more" text |
| noTeaser | boolean | false | Hide content before more tag |

**Serialized markup:**

```html
<!-- wp:more -->
<!--more-->
<!-- /wp:more -->
```

With custom text:

```html
<!-- wp:more {"customText":"Continue reading"} -->
<!--more Continue reading-->
<!-- /wp:more -->
```

**Gotchas:**
- Output is a raw HTML comment `<!--more-->`, NOT a visible element
- No wrapper class or element
- Paired block format despite minimal output

---

### wp:nextpage

Page break for multi-page posts.

**Serialized markup:**

```html
<!-- wp:nextpage -->
<!--nextpage-->
<!-- /wp:nextpage -->
```

---

### wp:playlist and wp:playlist-track

Audio/video playlist. `wp:playlist` is paired and accepts only `wp:playlist-track`; `wp:playlist-track` is a self-closing block that must sit inside a playlist. Prefer editor-generated markup (tracks come from the media library).

Playlist attributes: `type` ("audio"), `order` ("asc"), `showTracklist`, `showImages`, `showArtists`, `showNumbers`, `showTrackLength` (all true by default), `showPlayButtonArtwork` (false), `waveformStyle` ("bars"), `caption`. Track attributes: `id`, `src`, `title`, `artist`, `album`, `image`, `imageAlt`, `length`.

```html
<!-- wp:playlist {"showNumbers":false} -->
<figure class="wp-block-playlist"><ol class="wp-block-playlist__tracklist"><!-- wp:playlist-track {"id":12,"src":"https://example.com/track.mp3","title":"Track One","artist":"Artist","length":"3:21"} /--></ol></figure>
<!-- /wp:playlist -->
```

- Default `showNumbers` is true and adds `wp-block-playlist__tracklist-show-numbers` to the `<ol>`; with `"showNumbers":false` the class is omitted.
- `showTracklist:false`, `showArtists:false`, `showTrackLength:false` add `...-is-hidden`, `...-artist-is-hidden`, `...-length-is-hidden` classes.


---

## 6b. Math, Legacy and Internal Blocks

### wp:math

LaTeX equation. Paired block with a MathML `<math>` element.

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| latex | string | — | LaTeX source (sourced from the `<annotation>`) |
| mathML | string | — | Rendered MathML; the editor fills this in |

```html
<!-- wp:math -->
<div class="wp-block-math"><math display="block"><semantics><annotation encoding="application/x-tex">E = mc^2</annotation></semantics></math></div>
<!-- /wp:math -->
```

- Without `mathML` only the LaTeX annotation is saved (as above); the editor adds the rendered MathML when the block is edited.
- `<` and `&` in the LaTeX must be HTML-escaped in the annotation.

---

### wp:text-columns

**Deprecated** (not in the inserter). Use `wp:columns` with `wp:column` children. Legacy attributes: `columns` (default 2), `width`, `content`. Do not generate it.

---

### wp:freeform

Classic editor block. It saves its raw HTML **without block delimiters**, so there is no `<!-- wp:freeform -->` form to write. For hand-written HTML use `wp:html`; for text use paragraph, heading and list blocks.

---

### wp:missing

Placeholder the editor creates for a block type that is not registered; it preserves the original markup. Never generate it.


---

## 6c. Sub-block Reference (accordion, tabs, playlist)

Short entries for child blocks whose full markup is in the parent section above. Prefer editor-generated markup for these.

### wp:accordion-item

One accordion entry. Parent must be `wp:accordion`; contains exactly `wp:accordion-heading` then `wp:accordion-panel`.

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| openByDefault | boolean | false | Also adds `is-open` to the wrapper |

---

### wp:accordion-heading

Clickable heading saved as a heading tag containing a `<button>`. Parent must be `wp:accordion-item`.

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| title | rich-text | — | Heading text |
| level | number | — | Heading level; tag must match |
| showIcon | boolean | true | |
| iconPosition | string | "right" | `"left"` or `"right"` |
| openByDefault | boolean | false | Keep in sync with the item |

---

### wp:accordion-panel

Collapsible content region (`role="region"`). Parent must be `wp:accordion-item`; accepts any inner blocks.

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| templateLock | string \| boolean | false | |

---

### wp:tab-list

The row of tab buttons. Parent must be `wp:tabs`. Saves one `<button type="button" role="tab">` per tab; labels live in the HTML and must match each `wp:tab-panel` `label`.

---

### wp:tab-panels

Container for the panels. Parent must be `wp:tabs`; accepts only `wp:tab-panel`. No attributes.

---

### wp:tab-panel

One tab's content (`<section role="tabpanel" tabindex="0">`). Parent must be `wp:tab-panels`; accepts any blocks.

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| label | string | "" | Tab name; must match the button in `wp:tab-list` |

---

### wp:playlist-track

One track. Parent must be `wp:playlist`. Self-closing (no saved HTML).

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| src | string | — | Media URL |
| id | number | — | Attachment ID |
| title / artist / album | string | — | |
| image / imageAlt | string | — | Artwork URL and alt text |
| length | string | — | e.g. `"3:21"` |
| type | string | "audio" | |

```html
<!-- wp:playlist-track {"src":"https://example.com/track.mp3","title":"Track One","artist":"Artist","length":"3:21"} /-->
```
