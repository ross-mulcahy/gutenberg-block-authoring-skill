# Theme and Template Blocks

Server-rendered blocks used in templates, template parts and query loops: query, post-template, post-*, navigation, site-*, search, comments, widgets, breadcrumbs, icon, terms query.

## Contents

- 5. Theme & Template Blocks (Server-Rendered)
  - wp:query (Query Loop)
  - wp:post-template
  - wp:post-title
  - wp:post-featured-image
  - wp:post-excerpt
  - wp:post-date
  - wp:post-terms
  - wp:post-content
  - wp:post-author-name
  - wp:post-navigation-link
  - wp:query-pagination
  - wp:query-no-results
  - wp:query-title
  - wp:breadcrumbs
  - wp:navigation
  - wp:navigation-link
  - wp:navigation-overlay-close
  - wp:social-links
  - wp:social-link
  - wp:site-title
  - wp:site-tagline
  - wp:site-logo
  - wp:search
  - wp:comments
  - wp:comments-title
  - wp:avatar
  - wp:comment-author-name, wp:comment-date, wp:comment-content, wp:comment-reply-link, wp:comment-edit-link
  - wp:post-comments-form
  - wp:latest-posts
  - wp:categories
  - wp:archives
  - wp:tag-cloud
  - wp:rss
  - wp:loginout
  - wp:page-list
  - wp:icon

## 5. Theme & Template Blocks (Server-Rendered)

These blocks are rendered by PHP on the server. They use self-closing format OR paired format with inner blocks. Their JSON attributes must still be valid types and names — errors cause block recovery in the editor. No HTML content appears between delimiters for self-closing blocks.

### wp:query (Query Loop)

The primary loop block. Contains `wp:post-template` which iterates over matching posts.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| queryId | number | — | Auto-assigned unique ID |
| query | object | (see below) | Query parameters object |
| tagName | string | "div" | Wrapper HTML tag |
| namespace | string | — | Custom query namespace |
| enhancedPagination | boolean | false | Client-side pagination |

**query object defaults:**

```json
{
  "perPage": null,
  "pages": 0,
  "offset": 0,
  "postType": "post",
  "order": "desc",
  "orderBy": "date",
  "author": "",
  "search": "",
  "exclude": [],
  "sticky": "",
  "inherit": true,
  "taxQuery": null,
  "parents": [],
  "format": []
}
```

**Serialized markup:**

Standard blog loop (inherits from template context):

```html
<!-- wp:query {"queryId":1,"query":{"perPage":10,"pages":0,"offset":0,"postType":"post","order":"desc","orderBy":"date","author":"","search":"","exclude":[],"sticky":"","inherit":true}} -->
<div class="wp-block-query">
<!-- wp:post-template -->
<!-- wp:post-title {"isLink":true} /-->
<!-- wp:post-date /-->
<!-- wp:post-excerpt /-->
<!-- /wp:post-template -->

<!-- wp:query-pagination -->
<!-- wp:query-pagination-previous /-->
<!-- wp:query-pagination-numbers /-->
<!-- wp:query-pagination-next /-->
<!-- /wp:query-pagination -->

<!-- wp:query-no-results -->
<!-- wp:paragraph -->
<p>No posts found.</p>
<!-- /wp:paragraph -->
<!-- /wp:query-no-results -->
</div>
<!-- /wp:query -->
```

Custom query for a specific category:

```html
<!-- wp:query {"queryId":2,"query":{"perPage":6,"postType":"post","order":"desc","orderBy":"date","inherit":false,"taxQuery":{"category":[5]}}} -->
<div class="wp-block-query">
<!-- wp:post-template {"layout":{"type":"grid","columnCount":3}} -->
<!-- wp:post-featured-image {"isLink":true,"aspectRatio":"16/9"} /-->
<!-- wp:post-title {"isLink":true,"level":3} /-->
<!-- wp:post-date /-->
<!-- wp:post-excerpt {"excerptLength":20} /-->
<!-- /wp:post-template -->
</div>
<!-- /wp:query -->
```

**Gotchas:**
- `wp:query` is a paired block with a `<div>` wrapper (it has a save.js that renders inner blocks)
- `wp:post-template` is the iterator — it must be a descendant of `wp:query` (has `ancestor: ["core/query"]`)
- Set `"inherit": true` in templates to inherit the main query; set `"inherit": false` for custom loops
- `taxQuery` uses `{"taxonomy_name": [term_id_array]}` format — term IDs are numbers
- `queryId` should be unique per page when using multiple query loops

---

### wp:post-template

Iterates over query results. Must be inside `wp:query`. Contains the blocks that render each post.

**Serialized markup:**

```html
<!-- wp:post-template -->
<!-- wp:post-title {"isLink":true} /-->
<!-- wp:post-date /-->
<!-- wp:post-excerpt /-->
<!-- /wp:post-template -->
```

Grid layout:

```html
<!-- wp:post-template {"layout":{"type":"grid","columnCount":2}} -->
<!-- wp:post-featured-image {"isLink":true} /-->
<!-- wp:post-title {"isLink":true,"level":3} /-->
<!-- /wp:post-template -->
```

**Gotchas:**
- Paired block — inner blocks go between delimiters (it saves InnerBlocks.Content)
- Has `ancestor: ["core/query"]` — must be a descendant of query loop
- Layout support: can use grid or default flow

---

### wp:post-title

Displays the post title. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| level | number | 2 | Heading level 1–6 |
| isLink | boolean | false | Wrap title in permalink |
| rel | string | "" | Link rel attribute |
| linkTarget | string | "_self" | Link target |

**Serialized markup:**

```html
<!-- wp:post-title /-->
```

As linked H3:

```html
<!-- wp:post-title {"level":3,"isLink":true} /-->
```

**Gotchas:**
- `level` must be a number, not a string
- No HTML between delimiters — fully server-rendered

---

### wp:post-featured-image

Displays the post's featured image. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| isLink | boolean | false | Link image to post |
| aspectRatio | string | — | e.g., "16/9", "4/3", "1" |
| width | string | — | CSS width |
| height | string | — | CSS height |
| scale | string | "cover" | CSS object-fit |
| sizeSlug | string | — | Image size |
| rel | string | "" | |
| linkTarget | string | "_self" | |
| dimRatio | number | 0 | Overlay opacity |
| overlayColor | string | — | Named overlay color |
| gradient | string | — | Named gradient |
| useFirstImageFromPost | boolean | false | Fallback to first content image |

**Serialized markup:**

```html
<!-- wp:post-featured-image {"isLink":true,"aspectRatio":"16/9"} /-->
```

With overlay:

```html
<!-- wp:post-featured-image {"isLink":true,"dimRatio":30,"overlayColor":"black"} /-->
```

---

### wp:post-excerpt

Displays the post excerpt. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| textAlign | — | — | Not an attribute in 7.2; it is a typography support. Use `style.typography.textAlign` |
| moreText | string | — | "Read more" link text |
| showMoreOnNewLine | boolean | true | |
| excerptLength | number | 55 | Word count |

**Serialized markup:**

```html
<!-- wp:post-excerpt /-->
```

With custom length and read more:

```html
<!-- wp:post-excerpt {"excerptLength":25,"moreText":"Continue reading"} /-->
```

---

### wp:post-date

Displays the post date. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| format | string | — | PHP date format string |
| isLink | boolean | false | Link date to post |
| textAlign | — | — | Not an attribute in 7.2; it is a typography support. Use `style.typography.textAlign` |

**Serialized markup:**

```html
<!-- wp:post-date /-->
```

Linked, custom format:

```html
<!-- wp:post-date {"format":"F j, Y","isLink":true} /-->
```

---

### wp:post-terms

Displays taxonomy terms (categories, tags). Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| term | string | — | Taxonomy slug: `"category"` or `"post_tag"` |
| separator | string | ", " | Separator between terms |
| prefix | string | "" | Text before terms |
| suffix | string | "" | Text after terms |

**Serialized markup:**

Categories:

```html
<!-- wp:post-terms {"term":"category"} /-->
```

Tags with prefix:

```html
<!-- wp:post-terms {"term":"post_tag","prefix":"Tags: "} /-->
```

---

### wp:post-content

Renders the full post content. Server-rendered — self-closing. Used in single post/page templates.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| tagName | string | — | Optional wrapper tag |

**Serialized markup:**

```html
<!-- wp:post-content {"layout":{"type":"constrained"}} /-->
```

---

### wp:post-author-name

Displays the author's name. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| isLink | boolean | false | Link to author archive |
| linkTarget | string | — | |

**Serialized markup:**

```html
<!-- wp:post-author-name {"isLink":true} /-->
```

---

### wp:post-navigation-link

Previous/next post navigation. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| type | string | — | `"previous"` or `"next"` |
| label | string | — | Custom link text |
| showTitle | boolean | false | Show post title in link |
| linkLabel | boolean | false | |
| arrow | string | — | `"none"`, `"arrow"`, `"chevron"` |
| taxonomy | string | — | Restrict to same taxonomy term |

**Serialized markup:**

```html
<!-- wp:post-navigation-link {"type":"previous","showTitle":true,"arrow":"arrow"} /-->
<!-- wp:post-navigation-link {"type":"next","showTitle":true,"arrow":"arrow"} /-->
```

---

### wp:query-pagination

Pagination wrapper. Paired block with inner blocks. Must be inside `wp:query`.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| paginationArrow | string | — | `"none"`, `"arrow"`, `"chevron"` |
| showLabel | boolean | true | |

**Serialized markup:**

```html
<!-- wp:query-pagination {"paginationArrow":"chevron","layout":{"type":"flex","justifyContent":"space-between"}} -->
<!-- wp:query-pagination-previous /-->
<!-- wp:query-pagination-numbers /-->
<!-- wp:query-pagination-next /-->
<!-- /wp:query-pagination -->
```

**Gotchas:**
- Saves `InnerBlocks.Content` — use paired format
- Children are self-closing: `wp:query-pagination-previous`, `wp:query-pagination-numbers`, `wp:query-pagination-next`
- `wp:query-pagination-next` and `wp:query-pagination-previous` accept an optional `"label"` attribute

---

### wp:query-no-results

Content shown when the query has no results. Paired block with inner blocks.

**Serialized markup:**

```html
<!-- wp:query-no-results -->
<!-- wp:paragraph -->
<p>Sorry, no posts matched your criteria.</p>
<!-- /wp:paragraph -->
<!-- /wp:query-no-results -->
```

**Gotchas:**
- Saves `InnerBlocks.Content` — paired format
- Only renders when query returns zero results

---

### wp:query-title

Displays archive/search query title. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| type | string | — | `"archive"`, `"search"` |
| level | number | 1 | Heading level |
| showPrefix | boolean | true | Show "Search results for:" etc. |
| showSearchTerm | boolean | true | |

**Serialized markup:**

Archive page:

```html
<!-- wp:query-title {"type":"archive"} /-->
```

Search results:

```html
<!-- wp:query-title {"type":"search","level":1,"showPrefix":true} /-->
```

---

### wp:breadcrumbs

WordPress 7.0 breadcrumb trail block. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| prefersTaxonomy | boolean | false | Prefer taxonomy trail for applicable single content |
| separator | string | "/" | Separator rendered between items |
| showHomeItem | boolean | true | |
| showCurrentItem | boolean | true | |
| showOnHomePage | boolean | false | |

**Serialized markup:**

```html
<!-- wp:breadcrumbs /-->
```

Custom separator without current item:

```html
<!-- wp:breadcrumbs {"separator":"|","showCurrentItem":false} /-->
```

**Gotchas:**
- The saved content is self-closing; PHP renders the `<nav>`, ordered list, links, current item, and separator style.
- Breadcrumb output depends on query context (`postId`, `postType`, `templateSlug`) and current request.
- `separator` is stored as an attribute, not as hand-written list markup.

---

### wp:navigation

Navigation menu block. Can reference a saved `wp_navigation` post via `ref` (self-closing) or contain inline links (paired).

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| ref | number | — | `wp_navigation` post ID |
| overlayMenu | string | "mobile" | `"mobile"`, `"always"`, `"never"` |
| showSubmenuIcon | boolean | true | |
| submenuVisibility | string | "hover" | `"hover"`, `"click"`, `"always"` |
| hasIcon | boolean | true | Mobile toggle icon |
| icon | string | "handle" | Icon style |
| maxNestingLevel | number | 5 | |

**Serialized markup:**

Reference to saved navigation (most common in templates):

```html
<!-- wp:navigation {"ref":42} /-->
```

Inline navigation links:

```html
<!-- wp:navigation -->
<!-- wp:navigation-link {"label":"Home","url":"/","kind":"custom","isTopLevelLink":true} /-->
<!-- wp:navigation-link {"label":"About","url":"/about","kind":"custom","isTopLevelLink":true} /-->
<!-- wp:navigation-link {"label":"Blog","url":"/blog","kind":"custom","isTopLevelLink":true} /-->
<!-- wp:navigation-submenu {"label":"Services","url":"/services","kind":"custom"} -->
<!-- wp:navigation-link {"label":"Consulting","url":"/services/consulting","kind":"custom"} /-->
<!-- wp:navigation-link {"label":"Development","url":"/services/development","kind":"custom"} /-->
<!-- /wp:navigation-submenu -->
<!-- /wp:navigation -->
```

**Gotchas:**
- When `ref` is set, no inner blocks are saved — block returns `undefined` from save. Use self-closing format.
- When `ref` is NOT set, inner blocks are saved as `InnerBlocks.Content` — use paired format.
- Allowed inner blocks: `navigation-link`, `search`, `social-links`, `page-list`, `spacer`, `home-link`, `site-title`, `site-logo`, `navigation-submenu`, `loginout`, `buttons`
- `wp:navigation-link` uses `kind` for link type: `"custom"`, `"post-type"`, `"taxonomy"`
- `wp:navigation-submenu` is a paired block containing nested `wp:navigation-link` blocks

---

### wp:navigation-link

A single navigation menu link. Self-closing. Must be inside `wp:navigation` or `wp:navigation-submenu`.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| label | string | — | Display text |
| url | string | — | Link URL |
| kind | string | — | `"custom"`, `"post-type"`, `"taxonomy"` |
| type | string | — | Post type or taxonomy slug |
| id | number | — | Post/term ID for dynamic links |
| opensInNewTab | boolean | false | |
| title | string | — | Title attribute |
| rel | string | — | |
| isTopLevelLink | boolean | — | |

**Serialized markup:**

```html
<!-- wp:navigation-link {"label":"Contact","url":"/contact","kind":"custom","isTopLevelLink":true} /-->
```

Link to a specific page by ID:

```html
<!-- wp:navigation-link {"label":"About Us","type":"page","id":42,"url":"/about-us","kind":"post-type"} /-->
```

---

### wp:navigation-overlay-close

WordPress 7.0 close button for customizable navigation overlays. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| displayMode | string | "icon" | `"icon"`, `"text"`, or `"both"` |
| text | string | "Close" | Used when displayMode includes text |

**Serialized markup:**

```html
<!-- wp:navigation-overlay-close /-->
```

With text and icon:

```html
<!-- wp:navigation-overlay-close {"displayMode":"both","text":"Close menu"} /-->
```

**Gotchas:**
- The saved post content is self-closing; PHP renders the `<button>`, close icon, optional text span, and wrapper attributes.
- Use inside navigation overlay templates or patterns. Do not hand-author the rendered button HTML inside the block.

---

### wp:social-links

Container for social media icon links. Paired block with inner blocks.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| iconColor | string | — | Named color slug |
| iconBackgroundColor | string | — | Named color slug |
| openInNewTab | boolean | false | |
| showLabels | boolean | false | |
| size | string | — | `"has-small-icon-size"`, `"has-normal-icon-size"`, `"has-large-icon-size"`, `"has-huge-icon-size"` |

### wp:social-link

A single social icon. Self-closing. Must be inside `wp:social-links`.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| url | string | — | Profile URL |
| service | string | — | Service name (see list below) |
| label | string | — | Accessible label |
| rel | string | — | |

**Services:** `amazon`, `bandcamp`, `behance`, `bluesky`, `chain`, `codepen`, `deviantart`, `dribbble`, `dropbox`, `etsy`, `facebook`, `feed`, `fivehundredpx`, `flickr`, `foursquare`, `github`, `goodreads`, `google`, `gravatar`, `instagram`, `lastfm`, `linkedin`, `mail`, `mastodon`, `meetup`, `medium`, `patreon`, `phone`, `pinterest`, `pocket`, `reddit`, `skype`, `snapchat`, `soundcloud`, `spotify`, `telegram`, `threads`, `tiktok`, `tumblr`, `twitch`, `twitter`, `vimeo`, `vk`, `whatsapp`, `wordpress`, `x`, `yelp`, `youtube`

**Serialized markup:**

```html
<!-- wp:social-links {"iconColor":"white","iconBackgroundColor":"black","openInNewTab":true,"className":"is-style-default"} -->
<ul class="wp-block-social-links has-icon-color has-icon-background-color is-style-default">
<!-- wp:social-link {"url":"https://twitter.com/example","service":"twitter"} /-->
<!-- wp:social-link {"url":"https://github.com/example","service":"github"} /-->
<!-- wp:social-link {"url":"https://linkedin.com/in/example","service":"linkedin"} /-->
<!-- wp:social-link {"url":"mailto:hello@example.com","service":"mail"} /-->
</ul>
<!-- /wp:social-links -->
```

**Gotchas:**
- `wp:social-links` renders a `<ul>` wrapper — it's a paired block
- `wp:social-link` children are self-closing
- Color attributes: `iconColor`/`iconBackgroundColor` are named slugs; `customIconColor`/`customIconBackgroundColor` for hex values
- Styles: `default` (with background), `logos-only`, `pill-shape`

---

### wp:site-title

Displays the site title. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| level | number | 1 | Heading level (0 = `<p>`) |
| isLink | boolean | true | Link to home |
| linkTarget | string | — | |

**Serialized markup:**

```html
<!-- wp:site-title /-->
```

As non-linked paragraph:

```html
<!-- wp:site-title {"level":0,"isLink":false} /-->
```

---

### wp:site-tagline

Displays the site tagline/description. Server-rendered — self-closing.

**Serialized markup:**

```html
<!-- wp:site-tagline /-->
```

---

### wp:site-logo

Displays the site logo. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| width | number | — | Logo width in px |
| isLink | boolean | true | Link to home |
| linkTarget | string | — | |
| shouldSyncIcon | boolean | — | Sync with site icon |

**Serialized markup:**

```html
<!-- wp:site-logo {"width":200} /-->
```

---

### wp:search

Search form block. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| label | string | — | Form label text |
| showLabel | boolean | true | |
| placeholder | string | "" | Input placeholder |
| buttonText | string | — | Submit button text |
| buttonPosition | string | "button-outside" | `"button-outside"`, `"button-inside"`, `"no-button"`, `"button-only"` |
| buttonUseIcon | boolean | false | Icon instead of text |
| width | number | — | Input width |
| widthUnit | string | — | Width unit |

**Serialized markup:**

```html
<!-- wp:search {"label":"Search","buttonText":"Search"} /-->
```

Icon button, no label:

```html
<!-- wp:search {"showLabel":false,"placeholder":"Search...","buttonText":"Search","buttonUseIcon":true} /-->
```

---

### wp:comments

Comments section container. Paired block with inner blocks for the comment structure.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| tagName | string | "div" | |
| legacy | boolean | false | Use legacy comments template |

**Serialized markup:**

```html
<!-- wp:comments -->
<div class="wp-block-comments">
<!-- wp:comments-title {"level":2} /-->

<!-- wp:comment-template -->
<!-- wp:columns -->
<div class="wp-block-columns">
<!-- wp:column {"width":"40px"} -->
<div class="wp-block-column" style="flex-basis:40px">
<!-- wp:avatar {"size":40} /-->
</div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:comment-author-name /-->
<!-- wp:comment-date {"format":"F j, Y"} /-->
<!-- wp:comment-content /-->
<!-- wp:comment-reply-link /-->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
<!-- /wp:comment-template -->

<!-- wp:comments-pagination -->
<!-- wp:comments-pagination-previous /-->
<!-- wp:comments-pagination-numbers /-->
<!-- wp:comments-pagination-next /-->
<!-- /wp:comments-pagination -->

<!-- wp:post-comments-form /-->
</div>
<!-- /wp:comments -->
```

**Gotchas:**
- `wp:comments` renders inner blocks — paired format with `<div>` wrapper
- `wp:comment-template` iterates over each comment — paired format
- Inside `wp:comment-template`, use self-closing blocks: `wp:avatar`, `wp:comment-author-name`, `wp:comment-date`, `wp:comment-content`, `wp:comment-reply-link`, `wp:comment-edit-link`
- `wp:comments-title` is self-closing with optional `level` (number)
- `wp:comments-pagination` is a paired block like `wp:query-pagination`
- `wp:post-comments-form` is self-closing

---

### wp:comments-title

Displays the "X Comments" heading. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| showPostTitle | boolean | — | Include post title |
| showCommentsCount | boolean | — | |
| level | number | 2 | Heading level |

---

### wp:avatar

Displays a user avatar. Server-rendered — self-closing. Used in comment templates and author blocks.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| userId | number | — | User ID |
| size | number | 96 | Avatar size in px |
| isLink | boolean | false | |
| linkTarget | string | — | |

**Serialized markup:**

```html
<!-- wp:avatar {"size":40} /-->
```

---

### wp:comment-author-name, wp:comment-date, wp:comment-content, wp:comment-reply-link, wp:comment-edit-link

Comment detail blocks. All server-rendered — self-closing.

```html
<!-- wp:comment-author-name {"isLink":true} /-->
<!-- wp:comment-date {"format":"F j, Y \\a\\t g:i a"} /-->
<!-- wp:comment-content /-->
<!-- wp:comment-reply-link /-->
<!-- wp:comment-edit-link /-->
```

---

### wp:post-comments-form

Displays the comment submission form. Server-rendered — self-closing.

```html
<!-- wp:post-comments-form /-->
```

---

### wp:latest-posts

Displays recent posts. Server-rendered — self-closing.

**Key Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| postsToShow | number | 5 | |
| displayPostContent | boolean | false | |
| displayPostContentRadio | string | "excerpt" | `"excerpt"` or `"full_post"` |
| excerptLength | number | 55 | |
| displayAuthor | boolean | false | |
| displayPostDate | boolean | false | |
| displayFeaturedImage | boolean | false | |
| featuredImageAlign | string | — | `"left"`, `"center"`, `"right"` |
| featuredImageSizeSlug | string | "thumbnail" | |
| layout | object | — | Block `layout` support (7.2). Grid: `{"type":"grid","columnCount":3}`. `columns`/`postLayout` were removed |
| order | string | "desc" | |
| orderBy | string | "date" | |
| categories | array | — | Category filter |

**Serialized markup:**

```html
<!-- wp:latest-posts {"postsToShow":3,"displayPostDate":true,"displayFeaturedImage":true,"featuredImageSizeSlug":"medium","layout":{"type":"grid","columnCount":3}} /-->
```

---

### wp:categories

Displays taxonomy categories. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| taxonomy | string | — | Taxonomy slug |
| displayAsDropdown | boolean | false | |
| showHierarchy | boolean | false | |
| showPostCounts | boolean | false | |
| showOnlyTopLevel | boolean | false | |
| showEmpty | boolean | false | |

**Serialized markup:**

```html
<!-- wp:categories {"showPostCounts":true,"showHierarchy":true} /-->
```

---

### wp:archives

Archive links. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| displayAsDropdown | boolean | false | |
| showLabel | boolean | true | |
| showPostCounts | boolean | false | |
| type | string | — | `"monthly"`, `"yearly"`, `"weekly"`, `"daily"` |

**Serialized markup:**

```html
<!-- wp:archives {"showPostCounts":true} /-->
```

---

### wp:tag-cloud

Tag cloud widget. Server-rendered — self-closing.

```html
<!-- wp:tag-cloud {"numberOfTags":30,"showTagCounts":true} /-->
```

---

### wp:rss

RSS feed display. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| feedURL | string | — | RSS feed URL |
| itemsToShow | number | 5 | |
| displayExcerpt | boolean | false | |
| displayAuthor | boolean | false | |
| displayDate | boolean | false | |
| columns | number | — | |
| blockLayout | string | "list" | `"list"` or `"grid"` |

**Serialized markup:**

```html
<!-- wp:rss {"feedURL":"https://example.com/feed","itemsToShow":5,"displayDate":true,"displayExcerpt":true} /-->
```

---

### wp:loginout

Login/logout link. Server-rendered — self-closing.

```html
<!-- wp:loginout {"displayLoginAsForm":false,"redirectToCurrent":true} /-->
```

---

### wp:page-list

Auto-generated page navigation. Server-rendered — self-closing.

```html
<!-- wp:page-list /-->
```

---

### wp:icon

WordPress 7.0 registered SVG icon block. Server-rendered — self-closing.

**Attributes:**

| Attribute | Type | Default | Notes |
|-----------|------|---------|-------|
| icon | string | — | Registered icon name |
| ariaLabel | string | — | Accessible label; omit for decorative icons |

**Serialized markup:**

```html
<!-- wp:icon {"icon":"wordpress"} /-->
```

With an accessible label and custom size/color:

```html
<!-- wp:icon {"icon":"wordpress","ariaLabel":"WordPress","style":{"color":{"text":"#3858e9"},"dimensions":{"width":"32px"}}} /-->
```

**Gotchas:**
- The icon must exist in the WordPress icon registry or render output is empty.
- The saved block is self-closing; PHP injects the `<svg>` and wrapper `<div>`.
- For decorative icons, omit `ariaLabel`; WordPress renders the SVG with `aria-hidden="true"`.
