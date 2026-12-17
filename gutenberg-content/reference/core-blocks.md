# Core Blocks Reference

Attributes, serialized markup and gotchas for the high-value static core blocks (paragraph, heading, image, gallery, group, columns, cover, buttons, list, quote, table, details, embed and more). Read the section for the block you are writing.

## Contents

- 2. High-Value Block Reference
  - wp:paragraph
  - CRITICAL: `<p>` tag NEVER gets `wp-block-paragraph` class
  - CRITICAL: Custom hex text color uses `style.color.text` — NOT `style.typography.color`
  - wp:heading
  - wp:image
  - wp:gallery
  - wp:group
  - wp:columns
  - wp:column
  - wp:cover
  - wp:buttons
  - wp:button
  - CRITICAL: Button `<a>` class and style rules
  - wp:list
  - wp:list-item
  - wp:quote
  - wp:pullquote
  - wp:separator
  - wp:media-text
  - wp:table
  - wp:html
  - wp:shortcode
  - wp:pattern
  - wp:template-part
  - wp:spacer
  - wp:code
  - wp:preformatted
  - wp:details
  - CRITICAL: `<summary>` text color — use `style.color.text` hex on the block
  - wp:embed

## 2. High-Value Block Reference

### wp:paragraph

Plain text paragraph. The most common block.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| content | rich-text | — | Sourced from `<p>` innerHTML |
| dropCap | boolean | false | |
| direction | string | — | `"ltr"` or `"rtl"` |

### CRITICAL: `<p>` tag NEVER gets `wp-block-paragraph` class

The paragraph block's `save()` function does **NOT** add `wp-block-paragraph` to the `<p>` element. Adding it causes every paragraph to fail validation and require block recovery.

The `<p>` tag only gets:
- Alignment class (`has-text-align-center`, etc.) when `style.typography.textAlign` is set
- Named color classes (`has-white-color has-text-color`) when `textColor` attribute is used
- Inline styles from `style` attribute values
- `has-drop-cap` when `dropCap` is true

**Serialized markup:**

Plain paragraph:
```html
<!-- wp:paragraph -->
<p>Hello world</p>
<!-- /wp:paragraph -->
```

With named textColor + alignment:
```html
<!-- wp:paragraph {"style":{"typography":{"textAlign":"center"}},"textColor":"white"} -->
<p class="has-text-align-center has-white-color has-text-color">Centered white text</p>
<!-- /wp:paragraph -->
```

With custom typography styles (fontSize, fontWeight, lineHeight, letterSpacing, textTransform):
```html
<!-- wp:paragraph {"style":{"typography":{"fontSize":"1.25rem","fontWeight":"600","lineHeight":"1.7"}}} -->
<p style="font-size:1.25rem;font-weight:600;line-height:1.7">Styled paragraph</p>
<!-- /wp:paragraph -->
```

With custom hex color AND typography styles:
```html
<!-- wp:paragraph {"style":{"color":{"text":"#38bdf8"},"typography":{"fontSize":"13px","fontWeight":"700","letterSpacing":"3px","textTransform":"uppercase","textAlign":"center"}}} -->
<p class="has-text-align-center has-text-color" style="color:#38bdf8;font-size:13px;font-weight:700;letter-spacing:3px;text-transform:uppercase">Eyebrow text</p>
<!-- /wp:paragraph -->
```

With drop cap:
```html
<!-- wp:paragraph {"dropCap":true} -->
<p class="has-drop-cap">Once upon a time in a land far away, there lived a brave adventurer.</p>
<!-- /wp:paragraph -->
```

### CRITICAL: Custom hex text color uses `style.color.text` — NOT `style.typography.color`

`style.typography.color` does **NOT exist** in Gutenberg. Using it will cause block recovery. Custom hex text color is always set via `style.color.text`, which renders as `color:#hex` inline style + `has-text-color` class in HTML.

```
❌ WRONG — style.typography.color does not exist, causes block recovery:
<!-- wp:paragraph {"style":{"typography":{"color":"#0f172a"}}} -->

✅ CORRECT — use style.color.text, color appears in HTML:
<!-- wp:paragraph {"style":{"color":{"text":"#0f172a"},"typography":{"fontSize":"1rem","fontWeight":"600"}}} -->
<p class="has-text-color" style="color:#0f172a;font-size:1rem;font-weight:600">text</p>
<!-- /wp:paragraph -->
```

This rule applies to **all blocks**: paragraphs, headings, groups, and any block with custom hex text color.

**Color storage rules:**

| How color is set | JSON attribute | HTML output |
|---|---|---|
| Named theme color | `"textColor":"white"` | `class="has-white-color has-text-color"` |
| Custom hex | `"style":{"color":{"text":"#fff"}}` | `class="has-text-color" style="color:#fff"` |

**Gotchas:**
- **NEVER add `wp-block-paragraph` class to `<p>`** — this is the #1 cause of mass block recovery
- **NEVER use `style.typography.color`** — this path does not exist in Gutenberg and causes block recovery
- Drop cap class is `has-drop-cap` on the `<p>` tag
- `content` is rich-text: supports `<strong>`, `<em>`, `<a href="">`, `<code>`, `<mark>` inline elements
- Named `textColor` attribute → `has-{slug}-color has-text-color` classes on `<p>`
- Text alignment via `style.typography.textAlign` → `has-text-align-{value}` class on `<p>`
- `style.typography` properties that go in HTML: `fontSize`, `fontWeight`, `lineHeight`, `letterSpacing`, `textTransform`, `textAlign` (as class)
- `style.color.text` renders as `color:#hex` in HTML + `has-text-color` class

---

### wp:heading

Heading levels 1–6.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| content | rich-text | — | Sourced from heading tag innerHTML |
| level | integer | 2 | 1–6, determines tag: h1–h6 |

**Serialized markup:**

```html
<!-- wp:heading -->
<h2 class="wp-block-heading">Section Title</h2>
<!-- /wp:heading -->
```

H3 with custom level:

```html
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Subsection</h3>
<!-- /wp:heading -->
```

With anchor:

```html
<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading" id="my-anchor">Anchored Heading</h2>
<!-- /wp:heading -->
```

**Gotchas:**
- `level` must be an integer, not a string
- The HTML tag MUST match the level: `"level":3` → `<h3>`, never `<h2>`
- Default level is 2 — omit from JSON when using `<h2>`
- Class is `wp-block-heading` (not `wp-block-h2` or similar)
- **NEVER use `style.typography.color`** — this path does not exist. Use `style.color.text` for custom hex color
- Example: `{"style":{"color":{"text":"#2563eb"},"typography":{"fontSize":"2rem","fontWeight":"900"}}}` → `<h2 class="wp-block-heading has-text-color" style="color:#2563eb;font-size:2rem;font-weight:900">`
- Text alignment uses `style.typography.textAlign`, NOT a top-level `textAlign` attribute

---

### wp:image

Image with optional caption and link.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| url | string | — | Sourced from `<img src>` |
| alt | string | "" | Sourced from `<img alt>` |
| caption | rich-text | — | Sourced from `<figcaption>` |
| id | number | — | WordPress attachment ID |
| width | string | — | CSS width value |
| height | string | — | CSS height value |
| sizeSlug | string | — | e.g., "large", "medium", "thumbnail" |
| href | string | — | Link URL, sourced from `<figure > a href>` |
| linkTarget | string | — | Sourced from `<figure > a target>` |
| linkDestination | string | — | "none", "media", "attachment", "custom" |
| aspectRatio | string | — | CSS aspect-ratio value |
| scale | string | — | CSS object-fit value |

**Serialized markup:**

Basic image:

```html
<!-- wp:image {"id":42,"sizeSlug":"large","linkDestination":"none"} -->
<figure class="wp-block-image size-large"><img src="https://example.com/photo.jpg" alt="A photo" class="wp-image-42"/></figure>
<!-- /wp:image -->
```

Image with caption:

```html
<!-- wp:image {"id":42,"sizeSlug":"large","linkDestination":"none"} -->
<figure class="wp-block-image size-large"><img src="https://example.com/photo.jpg" alt="A photo" class="wp-image-42"/><figcaption class="wp-element-caption">Photo caption here</figcaption></figure>
<!-- /wp:image -->
```

Image linked to URL:

```html
<!-- wp:image {"id":42,"sizeSlug":"large","linkDestination":"custom"} -->
<figure class="wp-block-image size-large"><a href="https://example.com"><img src="https://example.com/photo.jpg" alt="" class="wp-image-42"/></a></figure>
<!-- /wp:image -->
```

Image with custom dimensions:

```html
<!-- wp:image {"id":42,"width":"300px","height":"auto","sizeSlug":"large","linkDestination":"none"} -->
<figure class="wp-block-image size-large is-resized"><img src="https://example.com/photo.jpg" alt="" class="wp-image-42" style="width:300px;height:auto"/></figure>
<!-- /wp:image -->
```

**Gotchas:**
- `<figure>` is required wrapper with class `wp-block-image`
- `<img>` class must include `wp-image-{id}` when `id` is set
- `sizeSlug` adds `size-{slug}` to figure class
- `<figcaption>` class must be `wp-element-caption`
- `id` must be a number, not a string
- `url` in JSON and `src` in `<img>` must match exactly
- `is-resized` class added to figure when `width` or `height` is set
- Styles: `default` (no class) and `rounded` (add `is-style-rounded` to figure)

---

### wp:gallery

Container for image blocks with gallery layout.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| columns | integer | — | Number of columns |
| imageCrop | boolean | true | Crop images to uniform size |
| caption | rich-text | — | Gallery caption |
| linkTo | string | — | "none", "media", "attachment" |
| randomOrder | boolean | false | |

**Serialized markup:**

```html
<!-- wp:gallery {"linkTo":"none","columns":2} -->
<figure class="wp-block-gallery has-nested-images columns-2 is-cropped">
<!-- wp:image {"id":1,"sizeSlug":"large","linkDestination":"none"} -->
<figure class="wp-block-image size-large"><img src="https://example.com/a.jpg" alt="" class="wp-image-1"/></figure>
<!-- /wp:image -->

<!-- wp:image {"id":2,"sizeSlug":"large","linkDestination":"none"} -->
<figure class="wp-block-image size-large"><img src="https://example.com/b.jpg" alt="" class="wp-image-2"/></figure>
<!-- /wp:image -->
</figure>
<!-- /wp:gallery -->
```

**Gotchas:**
- Gallery is a `<figure>` containing `wp:image` inner blocks
- Classes: `wp-block-gallery has-nested-images columns-{n}`
- Add `is-cropped` class when `imageCrop` is true (the default)
- `columns-default` class when columns is not specified
- Caption goes inside the `<figure>` after all images with class `blocks-gallery-caption wp-element-caption`

---

### wp:group

Generic container for any blocks. Layout wrapper.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| tagName | string | "div" | HTML tag: div, section, aside, main, header, footer |
| templateLock | string\|boolean | — | "all", "insert", "contentOnly", false |

**Serialized markup:**

Basic group (uses default `<div>` tag):

```html
<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group">
<!-- wp:paragraph -->
<p>Content inside group</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
```

Group with background color:

```html
<!-- wp:group {"backgroundColor":"pale-pink","layout":{"type":"constrained"}} -->
<div class="wp-block-group has-pale-pink-background-color has-background">
<!-- wp:paragraph -->
<p>Pink background content</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
```

Row layout (horizontal):

```html
<!-- wp:group {"layout":{"type":"flex","flexWrap":"nowrap"}} -->
<div class="wp-block-group">
<!-- wp:paragraph -->
<p>Left</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Right</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
```

Stack layout (vertical with gap):

```html
<!-- wp:group {"layout":{"type":"flex","orientation":"vertical"}} -->
<div class="wp-block-group">
<!-- wp:paragraph -->
<p>Top</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Bottom</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
```

**Gotchas:**
- Always include `layout` in JSON attributes — group needs it to define constrained, flex, or flow behavior
- `layout.type` options: `"constrained"` (centered max-width), `"flex"` (flexbox), `"default"` / `"flow"` (block flow)
- Color classes follow pattern: `has-{slug}-background-color has-background` and `has-{slug}-color has-text-color`
- `tagName` defaults to `"div"` — only include in JSON when using a different tag

---

### wp:columns

Multi-column layout container. Only accepts `wp:column` children.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| verticalAlignment | string | — | "top", "center", "bottom" |
| isStackedOnMobile | boolean | true | |

**Serialized markup:**

Two equal columns:

```html
<!-- wp:columns -->
<div class="wp-block-columns">
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:paragraph -->
<p>Column 1</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:paragraph -->
<p>Column 2</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
```

Three columns with custom widths:

```html
<!-- wp:columns -->
<div class="wp-block-columns">
<!-- wp:column {"width":"25%"} -->
<div class="wp-block-column" style="flex-basis:25%">
<!-- wp:paragraph -->
<p>Sidebar</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"width":"50%"} -->
<div class="wp-block-column" style="flex-basis:50%">
<!-- wp:paragraph -->
<p>Main content</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"width":"25%"} -->
<div class="wp-block-column" style="flex-basis:25%">
<!-- wp:paragraph -->
<p>Sidebar</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
```

**Gotchas:**
- `wp:columns` ONLY accepts `wp:column` as direct children
- `wp:column` MUST be inside `wp:columns` (has `parent: ["core/columns"]`)
- Column `width` is a string percentage (e.g., `"25%"`) rendered as `style="flex-basis:25%"`
- `is-not-stacked-on-mobile` class added when `isStackedOnMobile` is false
- Vertical alignment: `are-vertically-aligned-{value}` on the columns wrapper

---

### wp:column

Single column inside `wp:columns`. Must be a direct child of columns.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| verticalAlignment | string | — | |
| width | string | — | e.g., "33.33%" |

See columns examples above.

---

### wp:cover

Image/video background with overlay and inner content.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| url | string | — | Background media URL |
| id | number | — | Attachment ID |
| alt | string | "" | Alt text for background image |
| dimRatio | number | 100 | Overlay opacity 0–100 |
| overlayColor | string | — | Named color slug |
| customOverlayColor | string | — | Hex color |
| backgroundType | string | "image" | "image" or "video" |
| hasParallax | boolean | false | |
| isRepeated | boolean | false | |
| isDark | boolean | true | Dark/light scheme toggle |
| minHeight | number | — | |
| minHeightUnit | string | — | "px", "vh", etc. |
| focalPoint | object | — | `{x: 0.5, y: 0.5}` |
| gradient | string | — | Named gradient slug |
| customGradient | string | — | CSS gradient value |
| contentPosition | string | — | e.g., "top left", "center center" |
| tagName | string | "div" | |

**Serialized markup:**

Cover with background image:

```html
<!-- wp:cover {"url":"https://example.com/hero.jpg","id":10,"dimRatio":50,"overlayColor":"black","isUserOverlayColor":true} -->
<div class="wp-block-cover"><img class="wp-block-cover__image-background wp-image-10" alt="" src="https://example.com/hero.jpg" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-black-background-color has-background-dim-50 has-background-dim"></span><div class="wp-block-cover__inner-container">
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Hero Title</h1>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Subtitle text over the image</p>
<!-- /wp:paragraph -->
</div></div>
<!-- /wp:cover -->
```

Cover with solid color (no image):

```html
<!-- wp:cover {"overlayColor":"vivid-purple","isUserOverlayColor":true,"isDark":true} -->
<div class="wp-block-cover"><span aria-hidden="true" class="wp-block-cover__background has-vivid-purple-background-color has-background-dim-100 has-background-dim"></span><div class="wp-block-cover__inner-container">
<!-- wp:paragraph -->
<p>Content on purple background</p>
<!-- /wp:paragraph -->
</div></div>
<!-- /wp:cover -->
```

**Gotchas:**
- **Element order inside wrapper**: `<img>` (or `<video>`) FIRST, then `<span>` overlay, then `<div class="wp-block-cover__inner-container">`. Getting this order wrong causes block recovery.
- **No `<span>` before `<img>`**: The overlay span always comes AFTER the media element, not before.
- `dimRatio` maps to class `has-background-dim-{value}` (e.g. `has-background-dim-60`) PLUS `has-background-dim`. Never use `style="opacity:0.6"` — use the CSS class.
- When `isDark` is false, add `is-light` class to outer div
- Image element: class `wp-block-cover__image-background wp-image-{id}`, with `data-object-fit="cover"`
- Video element: class `wp-block-cover__video-background`, with `autoplay muted loop playsinline`
- Default `dimRatio` is 100 (fully opaque overlay) when no image URL is set

---

### wp:buttons

Container for button blocks.

**Serialized markup:**

```html
<!-- wp:buttons -->
<div class="wp-block-buttons">
<!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button">Click Me</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
```

---

### wp:button

Single button. Must be inside `wp:buttons`.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| url | string | — | Button link URL |
| title | string | — | Title attribute (soft-deprecated) |
| text | rich-text | — | Button label |
| linkTarget | string | — | `"_blank"` for new tab |
| rel | string | — | Link rel attribute |
| tagName | string | "a" | `"a"` or `"button"` |

**Serialized markup:**

Link button (default):

```html
<!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="https://example.com">Learn More</a></div>
<!-- /wp:button -->
```

Button with style (fill is default):

```html
<!-- wp:button {"backgroundColor":"vivid-cyan-blue","textColor":"white"} -->
<div class="wp-block-button"><a class="wp-block-button__link has-white-color has-vivid-cyan-blue-background-color has-text-color has-background wp-element-button" href="https://example.com">Get Started</a></div>
<!-- /wp:button -->
```

Outline style:

```html
<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="https://example.com">Outline Button</a></div>
<!-- /wp:button -->
```

Multiple buttons in a row:

```html
<!-- wp:buttons -->
<div class="wp-block-buttons">
<!-- wp:button {"backgroundColor":"vivid-cyan-blue"} -->
<div class="wp-block-button"><a class="wp-block-button__link has-vivid-cyan-blue-background-color has-background wp-element-button" href="https://example.com">Primary</a></div>
<!-- /wp:button -->

<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="https://example.com/about">Secondary</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
```

Button with custom colors, font size, border, and padding:

```html
<!-- wp:button {"style":{"color":{"background":"#22c55e","text":"#0c1f0e"},"border":{"radius":"8px"},"spacing":{"padding":{"top":"18px","bottom":"18px","left":"40px","right":"40px"}},"typography":{"fontWeight":"700","fontSize":"1.05rem"}}} -->
<div class="wp-block-button"><a class="wp-block-button__link has-text-color has-background has-custom-font-size wp-element-button" style="border-radius:8px;color:#0c1f0e;background-color:#22c55e;padding-top:18px;padding-right:40px;padding-bottom:18px;padding-left:40px;font-size:1.05rem;font-weight:700">Get Started</a></div>
<!-- /wp:button -->
```

Outline button with custom border color and font size:

```html
<!-- wp:button {"className":"is-style-outline","style":{"color":{"text":"#4ade80"},"border":{"radius":"8px","color":"#4ade80","width":"2px"},"spacing":{"padding":{"top":"18px","bottom":"18px","left":"40px","right":"40px"}},"typography":{"fontWeight":"700","fontSize":"1.05rem"}}} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link has-text-color has-border-color has-custom-font-size wp-element-button" style="border-color:#4ade80;border-width:2px;border-radius:8px;color:#4ade80;padding-top:18px;padding-right:40px;padding-bottom:18px;padding-left:40px;font-size:1.05rem;font-weight:700">Learn More</a></div>
<!-- /wp:button -->
```

### CRITICAL: Button `<a>` class and style rules

Buttons are the most error-prone block. Every styled button MUST follow these rules exactly or it will trigger block recovery.

**Step 1 — Build the `<a>` class list in this exact order:**

| Condition | Class to add | Where |
|-----------|-------------|-------|
| Always | `wp-block-button__link` | `<a>` |
| `textColor` named slug | `has-{slug}-color has-text-color` | `<a>` |
| `style.color.text` hex | `has-text-color` | `<a>` |
| `backgroundColor` named slug | `has-{slug}-background-color has-background` | `<a>` |
| `style.color.background` hex | `has-background` | `<a>` |
| `borderColor` named slug OR `style.border.color` hex | `has-border-color` | `<a>` |
| `fontSize` named preset | `has-{slug}-font-size` | `<a>` |
| `fontSize` preset OR `style.typography.fontSize` | `has-custom-font-size` | `<a>` |
| Always (last) | `wp-element-button` | `<a>` |

**Step 2 — Build the `<a>` inline `style` in this exact property order:**

```
border-color → border-width → border-radius → color → background-color → padding-* → font-size → font-weight
```

The order is: **border → color → spacing → typography**. Gutenberg's save.js spreads styles as `...borderProps, ...colorProps, ...spacingProps, ...typographyProps`. Mismatched order causes block recovery.

**Step 3 — Wrapper `<div>` classes:**

| Condition | Class on wrapper `<div>` |
|-----------|------------------------|
| Always | `wp-block-button` |
| Outline style | `is-style-outline` |

**Gotchas:**
- `wp:button` should be direct child of `wp:buttons`
- `url` attribute in JSON maps to `href` on the `<a>` element
- Color classes go on the `<a>` element, NOT the wrapper div
- **NEVER forget `has-custom-font-size`** when any font size is set — this is the #1 cause of button block recovery
- **NEVER forget `has-border-color`** when any border color is set — this is the #2 cause of button block recovery

---

### wp:list

Ordered or unordered list. Only accepts `wp:list-item` children.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| ordered | boolean | false | true = `<ol>`, false = `<ul>` |
| type | string | — | List style type (e.g., "lower-alpha") |
| start | integer | — | Start number for ordered lists |
| reversed | boolean | — | Reverse numbering |

### wp:list-item

Single list item. Must be inside `wp:list`.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| content | rich-text | — | Sourced from `<li>` innerHTML |

**Serialized markup:**

Unordered list:

```html
<!-- wp:list -->
<ul class="wp-block-list">
<!-- wp:list-item -->
<li>First item</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Second item</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Third item</li>
<!-- /wp:list-item -->
</ul>
<!-- /wp:list -->
```

Ordered list:

```html
<!-- wp:list {"ordered":true} -->
<ol class="wp-block-list">
<!-- wp:list-item -->
<li>Step one</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Step two</li>
<!-- /wp:list-item -->
</ol>
<!-- /wp:list -->
```

Nested list:

```html
<!-- wp:list -->
<ul class="wp-block-list">
<!-- wp:list-item -->
<li>Parent item
<!-- wp:list -->
<ul class="wp-block-list">
<!-- wp:list-item -->
<li>Nested child</li>
<!-- /wp:list-item -->
</ul>
<!-- /wp:list -->
</li>
<!-- /wp:list-item -->
</ul>
<!-- /wp:list -->
```

**Gotchas:**
- `wp:list` wraps `<ul>` or `<ol>` with class `wp-block-list`
- `wp:list-item` renders `<li>` — content is inline in the `<li>`, NOT wrapped in `<p>`
- Nested lists: a `wp:list` goes inside a `wp:list-item` as an inner block, between the text content and `</li>`
- `wp:list-item` has `parent: ["core/list"]`
- `ordered` must be boolean, not string

---

### wp:quote

Block quote with optional citation. Contains inner blocks for the quoted content.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| value | rich-text | — | (deprecated — content uses inner blocks now) |
| citation | rich-text | — | Sourced from `<cite>` |

**Serialized markup:**

```html
<!-- wp:quote -->
<blockquote class="wp-block-quote">
<!-- wp:paragraph -->
<p>The only way to do great work is to love what you do.</p>
<!-- /wp:paragraph -->
<cite>Steve Jobs</cite></blockquote>
<!-- /wp:quote -->
```

Without citation:

```html
<!-- wp:quote -->
<blockquote class="wp-block-quote">
<!-- wp:paragraph -->
<p>To be or not to be, that is the question.</p>
<!-- /wp:paragraph -->
</blockquote>
<!-- /wp:quote -->
```

**Gotchas:**
- Quote content uses inner blocks (typically `wp:paragraph`) — NOT a single `value` attribute
- `<cite>` goes inside `<blockquote>` after the inner blocks
- Styles: `default` and `plain` (`is-style-plain`)
- The `<cite>` is only rendered when `citation` attribute has content

---

### wp:pullquote

Styled pull quote. Does NOT use inner blocks — has its own `value` and `citation`.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| value | rich-text | — | Quote text, rendered as `<p>` |
| citation | rich-text | — | Attribution |

**Serialized markup:**

```html
<!-- wp:pullquote -->
<figure class="wp-block-pullquote"><blockquote><p>This is the highlighted quote text.</p><cite>Author Name</cite></blockquote></figure>
<!-- /wp:pullquote -->
```

**Gotchas:**
- Wrapper is `<figure class="wp-block-pullquote">` -> `<blockquote>` -> `<p>` + optional `<cite>`
- Unlike `wp:quote`, pullquote does NOT use inner blocks — it has its own `value` attribute rendered as `<p>`
- `<cite>` only rendered when citation is non-empty

---

### wp:separator

Horizontal rule / divider.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| opacity | string | — | `"css"` or `"alpha-channel"` |
| tagName | string | "hr" | `"hr"` or `"div"` |

**Serialized markup:**

Default:

```html
<!-- wp:separator -->
<hr class="wp-block-separator has-alpha-channel-opacity"/>
<!-- /wp:separator -->
```

Wide style:

```html
<!-- wp:separator {"className":"is-style-wide"} -->
<hr class="wp-block-separator has-alpha-channel-opacity is-style-wide"/>
<!-- /wp:separator -->
```

Dots style:

```html
<!-- wp:separator {"className":"is-style-dots"} -->
<hr class="wp-block-separator has-alpha-channel-opacity is-style-dots"/>
<!-- /wp:separator -->
```

**Gotchas:**
- Default renders `<hr>` (self-closing HTML element) but uses paired block comment syntax (NOT self-closing block)
- Styles: `default` (short line), `wide` (`is-style-wide`), `dots` (`is-style-dots`)
- Always include `has-alpha-channel-opacity` class
- The element is `<hr/>` — self-closing in HTML5

---

### wp:media-text

Side-by-side media and text layout.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| mediaAlt | string | "" | |
| mediaPosition | string | "left" | `"left"` or `"right"` |
| mediaType | string | — | `"image"` or `"video"` |
| mediaUrl | string | — | |
| mediaId | number | — | |
| mediaWidth | number | 50 | Percentage width of media side |
| isStackedOnMobile | boolean | true | |
| verticalAlignment | string | — | |
| imageFill | boolean | false | |

**Serialized markup:**

```html
<!-- wp:media-text {"mediaId":42,"mediaType":"image","mediaPosition":"left"} -->
<div class="wp-block-media-text is-stacked-on-mobile"><figure class="wp-block-media-text__media"><img src="https://example.com/photo.jpg" alt="Description" class="wp-image-42 size-full"/></figure><div class="wp-block-media-text__content">
<!-- wp:paragraph -->
<p>Text content next to the image.</p>
<!-- /wp:paragraph -->
</div></div>
<!-- /wp:media-text -->
```

Media on right:

```html
<!-- wp:media-text {"mediaId":42,"mediaType":"image","mediaPosition":"right"} -->
<div class="wp-block-media-text has-media-on-the-right is-stacked-on-mobile"><div class="wp-block-media-text__content">
<!-- wp:paragraph -->
<p>Text on the left side.</p>
<!-- /wp:paragraph -->
</div><figure class="wp-block-media-text__media"><img src="https://example.com/photo.jpg" alt="" class="wp-image-42 size-full"/></figure></div>
<!-- /wp:media-text -->
```

**Gotchas:**
- Structure: `<div>` wrapper with `<figure class="wp-block-media-text__media">` and `<div class="wp-block-media-text__content">`
- When `mediaPosition` is `"right"`, content comes BEFORE figure in DOM, and class `has-media-on-the-right` is added
- `is-stacked-on-mobile` class added when `isStackedOnMobile` is true (the default)
- Custom widths: `gridTemplateColumns` style applied when `mediaWidth` differs from 50
- Image class: `wp-image-{id} size-{slug}`

---

### wp:table

Data table with optional head, body, and foot sections.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| hasFixedLayout | boolean | true | Fixed table layout |
| caption | rich-text | — | Table caption |
| head | array | [] | Array of rows, each with cells |
| body | array | [] | Array of rows, each with cells |
| foot | array | [] | Array of rows, each with cells |

Each cell: `{ content: string, tag: "td"|"th", scope: string, align: string, colspan: string, rowspan: string }`

**Serialized markup:**

```html
<!-- wp:table -->
<figure class="wp-block-table"><table class="has-fixed-layout"><thead><tr><th>Name</th><th>Role</th></tr></thead><tbody><tr><td>Alice</td><td>Engineer</td></tr><tr><td>Bob</td><td>Designer</td></tr></tbody></table></figure>
<!-- /wp:table -->
```

With caption and stripes style:

```html
<!-- wp:table {"className":"is-style-stripes"} -->
<figure class="wp-block-table is-style-stripes"><table class="has-fixed-layout"><tbody><tr><td>Row 1</td><td>Data</td></tr><tr><td>Row 2</td><td>Data</td></tr></tbody></table><figcaption class="wp-element-caption">Table caption</figcaption></figure>
<!-- /wp:table -->
```

**Gotchas:**
- Wrapped in `<figure class="wp-block-table">`
- `has-fixed-layout` class on `<table>` when `hasFixedLayout` is true (default)
- Head uses `<th>` tags with optional `scope` attribute
- Body uses `<td>` tags
- Caption uses `<figcaption class="wp-element-caption">` inside the `<figure>`
- Styles: `regular` (default), `stripes` (`is-style-stripes`)
- Cell alignment: `has-text-align-{left|center|right}` class and `data-align` attribute

---

### wp:html

Raw HTML block. Content is not validated against a schema.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| content | string | — | Raw HTML string |

**Serialized markup:**

```html
<!-- wp:html -->
<div class="custom-embed">
  <iframe src="https://example.com/widget" width="100%" height="400"></iframe>
</div>
<!-- /wp:html -->
```

**Gotchas:**
- NO `wp-block-html` class on the content — the HTML is rendered as-is
- Content goes directly between the block delimiters with no wrapper element
- This block has `"className": false` and `"html": false` in supports

---

### wp:shortcode

WordPress shortcode block.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| text | string | — | Raw shortcode text |

**Serialized markup:**

```html
<!-- wp:shortcode -->
[contact-form-7 id="123" title="Contact Form"]
<!-- /wp:shortcode -->
```

**Gotchas:**
- No wrapper HTML element — shortcode text goes directly between delimiters
- Shortcode is processed server-side during rendering
- No class names, no wrapper elements

---

### wp:pattern

Synced pattern (reusable block) reference.

**Serialized markup:**

```html
<!-- wp:pattern {"slug":"my-theme/hero-section"} /-->
```

**Gotchas:**
- Self-closing block — no inner content
- `slug` is the pattern identifier (e.g., `"theme-name/pattern-name"`)
- Content is resolved server-side
- Not available in inserter when `"inserter": false` in supports

---

### wp:template-part

Theme template part reference. Used in block theme templates.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| slug | string | — | Template part slug |
| theme | string | — | Theme slug |
| tagName | string | — | Wrapper tag |
| area | string | — | "header", "footer", "uncategorized" |

**Serialized markup:**

```html
<!-- wp:template-part {"slug":"header","theme":"my-theme","tagName":"header","area":"header"} /-->
```

**Gotchas:**
- Self-closing block format
- Content is loaded from the database or theme files at render time
- `area` helps the editor categorize the template part

---

### wp:spacer

Vertical or horizontal space.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| height | string | "100px" | CSS height value or spacing preset |
| width | string | — | CSS width value |

**Serialized markup:**

```html
<!-- wp:spacer -->
<div style="height:100px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->
```

Custom height:

```html
<!-- wp:spacer {"height":"50px"} -->
<div style="height:50px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->
```

**Gotchas:**
- Always has `aria-hidden="true"`
- Height/width can be spacing presets like `"var:preset|spacing|50"` which map to `var(--wp--preset--spacing--50)` in CSS

---

### wp:code

Preformatted code block.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| content | rich-text | — | Code content |

**Serialized markup:**

```html
<!-- wp:code -->
<pre class="wp-block-code"><code>function hello() {
  console.log("Hello world");
}</code></pre>
<!-- /wp:code -->
```

**Gotchas:**
- Structure: `<pre class="wp-block-code"><code>...</code></pre>`
- HTML entities in the content must be escaped (`<` -> `&lt;`, `>` -> `&gt;`, `&` -> `&amp;`)
- Preserve whitespace and line breaks exactly as intended

---

### wp:preformatted

Preformatted text (preserves whitespace).

**Serialized markup:**

```html
<!-- wp:preformatted -->
<pre class="wp-block-preformatted">  Indented text
  preserving all    spaces
  and line breaks</pre>
<!-- /wp:preformatted -->
```

---

### wp:details

Disclosure/accordion element.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| summary | string | "Details" | Summary/toggle text |
| showContent | boolean | — | Whether open by default |
| textColor | string | — | Named color slug — applied to `<details>` wrapper, inherited by `<summary>` |

**Serialized markup:**

```html
<!-- wp:details -->
<details class="wp-block-details"><summary>Click to expand</summary>
<!-- wp:paragraph -->
<p>Hidden content revealed on click.</p>
<!-- /wp:paragraph -->
</details>
<!-- /wp:details -->
```

Open by default:

```html
<!-- wp:details {"showContent":true} -->
<details class="wp-block-details" open><summary>Already expanded</summary>
<!-- wp:paragraph -->
<p>This content is visible by default.</p>
<!-- /wp:paragraph -->
</details>
<!-- /wp:details -->
```

### CRITICAL: `<summary>` text color — use `style.color.text` hex on the block

WordPress strips arbitrary `style` attributes from `<summary>` elements. Named `textColor` slugs (like `"white"`) do NOT reliably cascade to `<summary>` text across themes. The only approach **confirmed to work** (from real WordPress recovered output) is setting `style.color.text` with a hex value directly on the `wp:details` block. This renders as `color:#hex` inline style on the `<details>` element, which the `<summary>` inherits via CSS cascade.

**Correct pattern — confirmed from WordPress editor output:**

```html
<!-- wp:details {"style":{"color":{"text":"#f1f5f9"},"border":{"bottom":{"color":"#334155","width":"1px"}},"spacing":{"padding":{"top":"24px","bottom":"24px"}},"elements":{"link":{"color":{"text":"#f1f5f9"}}}}} -->
<details class="wp-block-details has-text-color has-link-color" style="border-bottom-color:#334155;border-bottom-width:1px;color:#f1f5f9;padding-top:24px;padding-bottom:24px"><summary>Question text here</summary>
<!-- wp:paragraph {"style":{"typography":{"lineHeight":"1.7"}}} -->
<p style="line-height:1.7">Answer text here in a readable color.</p>
<!-- /wp:paragraph -->
</details>
<!-- /wp:details -->
```

**Key rules:**
- `style.color.text` (hex) → outputs `color:#hex` inline on `<details>` → `<summary>` inherits ✅
- `textColor` named slug → outputs only a CSS class → does NOT reliably cascade to `<summary>` ❌
- **NEVER add `style="color:..."` to the `<summary>` tag** — WordPress strips it on save
- Body paragraph text inside `<details>` inherits the color too, so you usually don't need to set it separately
- Always include `"elements":{"link":{"color":{"text":"#hex"}}}` to match what WordPress itself generates

---

### wp:embed

Embeds from external services (YouTube, Twitter, etc.).

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| url | string | — | Embed URL |
| caption | rich-text | — | |
| type | string | — | e.g., "video", "rich" |
| providerNameSlug | string | — | e.g., "youtube", "twitter" |
| allowResponsive | boolean | true | |
| responsive | boolean | — | |

**Serialized markup:**

YouTube embed:

```html
<!-- wp:embed {"url":"https://www.youtube.com/watch?v=dQw4w9WgXcQ","type":"video","providerNameSlug":"youtube","responsive":true,"className":"wp-embed-aspect-16-9 wp-has-aspect-ratio"} -->
<figure class="wp-block-embed is-type-video is-provider-youtube wp-block-embed-youtube wp-embed-aspect-16-9 wp-has-aspect-ratio"><div class="wp-block-embed__wrapper">
https://www.youtube.com/watch?v=dQw4w9WgXcQ
</div></figure>
<!-- /wp:embed -->
```

**Gotchas:**
- The URL goes as plain text inside `<div class="wp-block-embed__wrapper">` on its own line
- URL must be on its own line with newlines before and after
- Classes on figure: `wp-block-embed is-type-{type} is-provider-{slug} wp-block-embed-{slug}`
- WordPress oEmbed processes the URL server-side to generate the actual embed HTML
