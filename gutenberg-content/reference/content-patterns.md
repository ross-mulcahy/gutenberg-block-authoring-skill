# Content Patterns

Copy-paste page sections (hero, CTA, FAQ, pricing, feature grids) and validated real-world patterns.

## Contents

- 4. Content Patterns
  - Hero Section
  - Two-Column Text Layout
  - Image with Caption and Pull Quote
  - CTA Section
  - Ordered and Unordered Lists
  - Data Table
  - FAQ Section with Details Blocks
- 4b. Validated Real-World Patterns
  - Eyebrow / Label Paragraph (small all-caps text above headings)
  - White Heading on Dark Background
  - Stat / Number Card Column
  - Feature Card (icon + heading + body + list)
  - Dark Section with Readable Body Text
  - Styled Button Pair (fill + outline) — Confirmed Working

## 4. Content Patterns

### Hero Section

Cover block with heading and paragraph:

```html
<!-- wp:cover {"url":"https://example.com/hero.jpg","id":10,"dimRatio":60,"overlayColor":"black","isUserOverlayColor":true,"minHeight":500,"minHeightUnit":"px","align":"full"} -->
<div class="wp-block-cover alignfull" style="min-height:500px"><img class="wp-block-cover__image-background wp-image-10" alt="" src="https://example.com/hero.jpg" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-black-background-color has-background-dim-60 has-background-dim"></span><div class="wp-block-cover__inner-container">
<!-- wp:heading {"level":1,"style":{"typography":{"textAlign":"center"}}} -->
<h1 class="wp-block-heading has-text-align-center">Welcome to Our Site</h1>
<!-- /wp:heading -->

<!-- wp:paragraph {"style":{"typography":{"textAlign":"center"}}} -->
<p class="has-text-align-center">Discover amazing content and join our community.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"}} -->
<div class="wp-block-buttons">
<!-- wp:button {"backgroundColor":"white","textColor":"black"} -->
<div class="wp-block-button"><a class="wp-block-button__link has-black-color has-white-background-color has-text-color has-background wp-element-button" href="https://example.com/start">Get Started</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
</div></div>
<!-- /wp:cover -->
```

### Two-Column Text Layout

```html
<!-- wp:columns {"align":"wide"} -->
<div class="wp-block-columns alignwide">
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Left Column Title</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Content for the left column goes here. This creates a balanced two-column text layout suitable for comparison or side-by-side information.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Right Column Title</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Content for the right column goes here. Each column can contain any combination of blocks including images, lists, and more.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
```

### Image with Caption and Pull Quote

```html
<!-- wp:image {"id":42,"sizeSlug":"large","linkDestination":"none","align":"wide"} -->
<figure class="wp-block-image alignwide size-large"><img src="https://example.com/landscape.jpg" alt="Mountain landscape at sunset" class="wp-image-42"/><figcaption class="wp-element-caption">A breathtaking view of the mountain range at golden hour</figcaption></figure>
<!-- /wp:image -->

<!-- wp:pullquote -->
<figure class="wp-block-pullquote"><blockquote><p>Nature always wears the colors of the spirit.</p><cite>Ralph Waldo Emerson</cite></blockquote></figure>
<!-- /wp:pullquote -->
```

### CTA Section

Group with heading, paragraph, and button:

```html
<!-- wp:group {"backgroundColor":"pale-cyan-blue","layout":{"type":"constrained"}} -->
<div class="wp-block-group has-pale-cyan-blue-background-color has-background">
<!-- wp:heading {"style":{"typography":{"textAlign":"center"}}} -->
<h2 class="wp-block-heading has-text-align-center">Ready to Get Started?</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"style":{"typography":{"textAlign":"center"}}} -->
<p class="has-text-align-center">Join thousands of satisfied customers and transform your workflow today.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"}} -->
<div class="wp-block-buttons">
<!-- wp:button {"backgroundColor":"vivid-cyan-blue"} -->
<div class="wp-block-button"><a class="wp-block-button__link has-vivid-cyan-blue-background-color has-background wp-element-button" href="https://example.com/signup">Sign Up Free</a></div>
<!-- /wp:button -->

<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="https://example.com/demo">Watch Demo</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
```

### Ordered and Unordered Lists

```html
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Features</h3>
<!-- /wp:heading -->

<!-- wp:list -->
<ul class="wp-block-list">
<!-- wp:list-item -->
<li>Lightning-fast performance</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Enterprise-grade security</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>24/7 customer support</li>
<!-- /wp:list-item -->
</ul>
<!-- /wp:list -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Getting Started Steps</h3>
<!-- /wp:heading -->

<!-- wp:list {"ordered":true} -->
<ol class="wp-block-list">
<!-- wp:list-item -->
<li>Create your account</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Configure your workspace</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Invite your team members</li>
<!-- /wp:list-item -->

<!-- wp:list-item -->
<li>Start collaborating</li>
<!-- /wp:list-item -->
</ol>
<!-- /wp:list -->
```

### Data Table

```html
<!-- wp:table {"hasFixedLayout":true,"className":"is-style-stripes"} -->
<figure class="wp-block-table is-style-stripes"><table class="has-fixed-layout"><thead><tr><th>Plan</th><th>Price</th><th>Storage</th><th>Users</th></tr></thead><tbody><tr><td>Starter</td><td>$9/mo</td><td>10 GB</td><td>1</td></tr><tr><td>Pro</td><td>$29/mo</td><td>100 GB</td><td>5</td></tr><tr><td>Enterprise</td><td>$99/mo</td><td>Unlimited</td><td>Unlimited</td></tr></tbody></table><figcaption class="wp-element-caption">Pricing comparison as of 2025</figcaption></figure>
<!-- /wp:table -->
```

### FAQ Section with Details Blocks

**On a light background (default, no color needed):**

```html
<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group">
<!-- wp:heading -->
<h2 class="wp-block-heading">Frequently Asked Questions</h2>
<!-- /wp:heading -->

<!-- wp:details {"style":{"border":{"bottom":{"color":"#e2e8f0","width":"1px"}},"spacing":{"padding":{"top":"24px","bottom":"24px"}}}} -->
<details class="wp-block-details" style="border-bottom-color:#e2e8f0;border-bottom-width:1px;padding-top:24px;padding-bottom:24px"><summary>What payment methods do you accept?</summary>
<!-- wp:paragraph -->
<p>We accept all major credit cards, PayPal, and bank transfers.</p>
<!-- /wp:paragraph -->
</details>
<!-- /wp:details -->

<!-- wp:details {"style":{"border":{"bottom":{"color":"#e2e8f0","width":"1px"}},"spacing":{"padding":{"top":"24px","bottom":"24px"}}}} -->
<details class="wp-block-details" style="border-bottom-color:#e2e8f0;border-bottom-width:1px;padding-top:24px;padding-bottom:24px"><summary>Can I cancel my subscription?</summary>
<!-- wp:paragraph -->
<p>Yes, you can cancel at any time from your account settings. No cancellation fees apply.</p>
<!-- /wp:paragraph -->
</details>
<!-- /wp:details -->
</div>
<!-- /wp:group -->
```

**On a dark background — MUST use `style.color.text` hex on each `wp:details` block:**

The `<summary>` element inherits `color` from the `<details>` wrapper via CSS cascade. `style.color.text` hex is the ONLY method confirmed to render `color:#hex` inline on `<details>`, making the summary readable. `textColor` named slugs output only a CSS class and do NOT reliably cascade to `<summary>` across themes.

```html
<!-- wp:group {"style":{"color":{"background":"#0f172a"},"spacing":{"padding":{"top":"80px","bottom":"80px"}}}} -->
<div class="wp-block-group has-background" style="background-color:#0f172a;padding-top:80px;padding-bottom:80px">

<!-- wp:heading {"textColor":"white"} -->
<h2 class="wp-block-heading has-white-color has-text-color">Frequently Asked Questions</h2>
<!-- /wp:heading -->

<!-- wp:details {"style":{"color":{"text":"#f1f5f9"},"elements":{"link":{"color":{"text":"#f1f5f9"}}},"border":{"bottom":{"color":"#334155","width":"1px"}},"spacing":{"padding":{"top":"24px","bottom":"24px"}}}} -->
<details class="wp-block-details has-text-color has-link-color" style="border-bottom-color:#334155;border-bottom-width:1px;color:#f1f5f9;padding-top:24px;padding-bottom:24px"><summary>What payment methods do you accept?</summary>
<!-- wp:paragraph {"style":{"typography":{"lineHeight":"1.7"}}} -->
<p style="line-height:1.7">We accept all major credit cards, PayPal, and bank transfers.</p>
<!-- /wp:paragraph -->
</details>
<!-- /wp:details -->

<!-- wp:details {"style":{"color":{"text":"#f1f5f9"},"elements":{"link":{"color":{"text":"#f1f5f9"}}},"border":{"bottom":{"color":"#334155","width":"1px"}},"spacing":{"padding":{"top":"24px","bottom":"24px"}}}} -->
<details class="wp-block-details has-text-color has-link-color" style="border-bottom-color:#334155;border-bottom-width:1px;color:#f1f5f9;padding-top:24px;padding-bottom:24px"><summary>Can I cancel my subscription?</summary>
<!-- wp:paragraph {"style":{"typography":{"lineHeight":"1.7"}}} -->
<p style="line-height:1.7">Yes, you can cancel at any time from your account settings. No cancellation fees apply.</p>
<!-- /wp:paragraph -->
</details>
<!-- /wp:details -->

</div>
<!-- /wp:group -->
```

---

## 4b. Validated Real-World Patterns

These patterns are **confirmed working** — derived from real WordPress editor recovery output during live testing. Use these as authoritative references when unsure.

### Eyebrow / Label Paragraph (small all-caps text above headings)

Custom hex color uses `style.color.text` which renders as `color:#hex` + `has-text-color` class in HTML.

```html
<!-- wp:paragraph {"style":{"color":{"text":"#2563eb"},"typography":{"fontSize":"13px","fontWeight":"700","letterSpacing":"3px","textTransform":"uppercase","textAlign":"center"}}} -->
<p class="has-text-align-center has-text-color" style="color:#2563eb;font-size:13px;font-weight:700;letter-spacing:3px;text-transform:uppercase">Section Label</p>
<!-- /wp:paragraph -->
```

### White Heading on Dark Background

Use named `textColor` — outputs `has-white-color has-text-color` classes which reliably render white:

```html
<!-- wp:heading {"textColor":"white","style":{"typography":{"fontSize":"clamp(2rem,4vw,3rem)","fontWeight":"800","textAlign":"center"}}} -->
<h2 class="wp-block-heading has-text-align-center has-white-color has-text-color" style="font-size:clamp(2rem,4vw,3rem);font-weight:800">Heading text</h2>
<!-- /wp:heading -->
```

### Stat / Number Card Column

```html
<!-- wp:column {"style":{"spacing":{"padding":{"top":"40px","bottom":"40px","left":"40px","right":"40px"}},"color":{"background":"#ffffff"}}} -->
<div class="wp-block-column has-background" style="background-color:#ffffff;padding-top:40px;padding-right:40px;padding-bottom:40px;padding-left:40px">
<!-- wp:heading {"style":{"color":{"text":"#2563eb"},"typography":{"fontSize":"2.75rem","fontWeight":"900"}}} -->
<h2 class="wp-block-heading has-text-color" style="color:#2563eb;font-size:2.75rem;font-weight:900">99.99%</h2>
<!-- /wp:heading -->
<!-- wp:paragraph {"style":{"color":{"text":"#0f172a"},"typography":{"fontWeight":"600","fontSize":"1rem"}}} -->
<p class="has-text-color" style="color:#0f172a;font-size:1rem;font-weight:600">Uptime SLA</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"style":{"color":{"text":"#64748b"},"typography":{"fontSize":"0.9rem"}}} -->
<p class="has-text-color" style="color:#64748b;font-size:0.9rem">Supporting description text.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
```

Note: Custom hex text color always uses `style.color.text` which renders as `color:#hex` inline style + `has-text-color` class.

### Feature Card (icon + heading + body + list)

```html
<!-- wp:group {"style":{"border":{"radius":"12px","color":"#e2e8f0","width":"1px"},"spacing":{"padding":{"top":"40px","bottom":"40px","left":"36px","right":"36px"}}}} -->
<div class="wp-block-group has-border-color" style="border-color:#e2e8f0;border-width:1px;border-radius:12px;padding-top:40px;padding-right:36px;padding-bottom:40px;padding-left:36px">
<!-- wp:paragraph {"style":{"typography":{"fontSize":"2.25rem"}}} -->
<p style="font-size:2.25rem">⚡</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3,"style":{"color":{"text":"#0f172a"},"typography":{"fontSize":"1.25rem","fontWeight":"700"}}} -->
<h3 class="wp-block-heading has-text-color" style="color:#0f172a;font-size:1.25rem;font-weight:700">Feature Title</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"style":{"color":{"text":"#475569"},"typography":{"lineHeight":"1.7"}}} -->
<p class="has-text-color" style="color:#475569;line-height:1.7">Feature description paragraph.</p>
<!-- /wp:paragraph -->
<!-- wp:separator {"style":{"color":{"background":"#e2e8f0"}}} -->
<hr class="wp-block-separator has-text-color has-alpha-channel-opacity has-background" style="background-color:#e2e8f0;color:#e2e8f0"/>
<!-- /wp:separator -->
<!-- wp:list {"style":{"color":{"text":"#475569"},"typography":{"fontSize":"0.9rem"}}} -->
<ul class="wp-block-list has-text-color" style="color:#475569;font-size:0.9rem">
<!-- wp:list-item -->
<li>First bullet point</li>
<!-- /wp:list-item -->
<!-- wp:list-item -->
<li>Second bullet point</li>
<!-- /wp:list-item -->
</ul>
<!-- /wp:list -->
</div>
<!-- /wp:group -->
```

### Dark Section with Readable Body Text

For body text on dark backgrounds, use `style.color.text` so color renders inline:

```html
<!-- wp:group {"style":{"color":{"background":"#0f172a"},"spacing":{"padding":{"top":"96px","bottom":"96px"}}}} -->
<div class="wp-block-group has-background" style="background-color:#0f172a;padding-top:96px;padding-bottom:96px">
<!-- wp:heading {"textColor":"white","style":{"typography":{"fontSize":"2rem","fontWeight":"800"}}} -->
<h2 class="wp-block-heading has-white-color has-text-color" style="font-size:2rem;font-weight:800">Section heading</h2>
<!-- /wp:heading -->
<!-- wp:paragraph {"style":{"color":{"text":"#94a3b8"},"typography":{"fontSize":"1.1rem","lineHeight":"1.7"}}} -->
<p class="has-text-color" style="color:#94a3b8;font-size:1.1rem;line-height:1.7">Body text that must be readable on dark background.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
```

Note: `style.color.text` and `style.typography.*` coexist in the same `style` object. Color renders as `color:#hex` + `has-text-color` class; typography properties render as their respective CSS properties.

### Styled Button Pair (fill + outline) — Confirmed Working

This exact pattern was tested in Gutenberg and loads without block recovery. Note the class list and CSS property order on each `<a>`:

```html
<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"}} -->
<div class="wp-block-buttons">
<!-- wp:button {"style":{"color":{"background":"#22c55e","text":"#0c1f0e"},"border":{"radius":"8px"},"spacing":{"padding":{"top":"18px","bottom":"18px","left":"40px","right":"40px"}},"typography":{"fontWeight":"700","fontSize":"1.05rem"}}} -->
<div class="wp-block-button"><a class="wp-block-button__link has-text-color has-background has-custom-font-size wp-element-button" style="border-radius:8px;color:#0c1f0e;background-color:#22c55e;padding-top:18px;padding-right:40px;padding-bottom:18px;padding-left:40px;font-size:1.05rem;font-weight:700">Primary Action</a></div>
<!-- /wp:button -->

<!-- wp:button {"className":"is-style-outline","style":{"color":{"text":"#4ade80"},"border":{"radius":"8px","color":"#4ade80","width":"2px"},"spacing":{"padding":{"top":"18px","bottom":"18px","left":"40px","right":"40px"}},"typography":{"fontWeight":"700","fontSize":"1.05rem"}}} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link has-text-color has-border-color has-custom-font-size wp-element-button" style="border-color:#4ade80;border-width:2px;border-radius:8px;color:#4ade80;padding-top:18px;padding-right:40px;padding-bottom:18px;padding-left:40px;font-size:1.05rem;font-weight:700">Secondary Action</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
```

Key points confirmed from this test:
- `has-custom-font-size` required when `style.typography.fontSize` is set
- `has-border-color` required when `style.border.color` is set
- Style order: `border-color → border-width → border-radius → color → background-color → padding-* → font-size → font-weight`
- Missing any of these causes immediate block recovery on every button
