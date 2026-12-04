# SavorAI — Web Labs

Semantic HTML and incremental SCSS development for a recipe finder, based on the supplied SavorAI design.

## Run

Use Node.js 22.12+ and npm. Run `npm ci`, then `npm run dev`.
Run `npm run build` for production and `npm run preview` to inspect `dist`.
Run `npm run lint` for ESLint. Run `npm run api` for the starter mock API (Lab 4).

## Pages

- `index.html`: Home, featured recipes, and introduction.
- `recipes.html`: Catalog with search and filter form.
- `collections.html`: Example favorites, weekly meal table, grocery checklist.
- `pantry.html`: Pantry form, meal preferences, and recipe inspiration.

## Lab 2 criteria

Four English-language pages have semantic landmarks, relative navigation, BEM classes,
skip links, labeled controls, native form validation, responsive WebP images,
and Recipe microdata. EJS partials share header, footer, and recipe cards.
`data-i18n` keys prepare common interface text for a later translation layer.
`src/data/recipes.json` is build-time sample content, not the Lab 4 API implementation.
Photos were extracted from the supplied SVG; no remote images are required.

EJS executes in Vite during development and build. Published pages are static HTML.
Lab 3 stage 1 connects a shared SCSS entry to all four pages and adds design tokens, reset, and typography.
Lab 4 will add API data, interactive filtering, pagination, saved state, and routing.
Current filters submit native GET forms; they do not filter the sample catalog yet.
Pantry image recognition and real AI services are outside the current prototype.

## GitHub Pages

Push to your own repository on `main`. Under Settings → Pages, choose GitHub Actions.
The included workflow publishes `dist`; relative asset URLs support repository subpaths.
The workflow has not been run remotely yet. A published preview is required for submission.
GitHub Pages hosts static files; json-server will require separate hosting for Lab 4.

## Structure

- `src/templates`: EJS header, footer, recipe card.
- `src/data`: sample content used to build the HTML.
- `public/images`: WebP in three widths (320, 640, 960), square WebP crops (320, 512) for art direction, and a 640px JPEG fallback per recipe.
- `src/styles`: SCSS 7-1 architecture for Lab 3 (see below).
- `src/js`: ES modules for Lab 4.
- `api`: starter json-server files, to be adapted to recipes in Lab 4.


## Lab 3 — Stage 1: style foundation

All four HTML entries link to `src/styles/main.scss`. Vite compiles Sass during
development and emits a shared CSS asset for production; JavaScript is not needed
to load the stylesheet. The Lab 2 state is preserved in Git history.

The 7-1 structure is:

- `abstracts`: color, spacing, type, radius, shadow, and breakpoint tokens; functions and mixins.
- `vendors`: reserved for third-party styles.
- `themes`: light palette exposed as CSS custom properties.
- `base`: reset, body typography, fluid headings, links, and visible keyboard focus.
- `layout`: reserved for the shared header, footer, and grid.
- `components`: reserved for buttons, fields, and cards.
- `pages`: reserved for page-specific compositions.
- `main.scss`: the single entry that loads the seven folders through their `_index.scss` modules.

The palette comes from the supplied SVG (coral `#e76f51`, teal `#006a60`,
background `#f9f9ff`, dark text `#111c2d`). Strong coral is used for readable links.
Typography currently uses a system font stack with no remote font dependency.
The spacing scale is 4/8/12/16/24/32/40/48/64/96px.

Base styles support narrow screens; named media-query tokens are `mobile` (390px),
`tablet` (768px), and `desktop` (1280px). Page layouts will be implemented later.

Functions: `rem(24)` or `rem(24px)`, `palette(primary)`, `space(4)`, and
`color-mix($first, $second, $weight)`. Invalid token names fail compilation.
Mixins: `container`, `flex`, `grid`, `typography`, and `respond`.
SCSS modules use `@use` and `@forward`; legacy Sass `@import` is not used.

This stage does not yet implement the final header, cards, page compositions,
responsive grid, animation, utilities, or print styles. Those belong to stages 2–6.


## Lab 3 — Stage 2: shared layout and components

Shared EJS partials now include a reusable inline-SVG brand, responsive header
navigation with a visible current-page state, and the footer with grouped links.
The page shell provides a container and spacing; page-specific compositions follow
in stages 3 and 4. Navigation stays visible on narrow screens and needs no JavaScript.

Reusable components include `.button` (primary, secondary, outline and disabled
states), `.form` (labels, controls, fieldsets, checkboxes and file input), and
`.recipe-card` (photo, category, recipe metadata and a native expandable guide).
The basic shared recipe grid uses one, two and three columns; the custom gutter
grid and final responsive pass remain part of stage 5.

Interactive controls have hover, active and visible keyboard focus states.
Invalid form styling uses `:user-invalid` to avoid showing errors before interaction.
Buttons use the stronger coral token for readable white text. Native checkboxes,
form validation, details behavior and accessibility semantics are preserved.
The skip link appears when focused; hover effects do not hide any content.


## Lab 3 — Stage 3: home page

The home page now composes the shared components into the supplied SavorAI design:
a centered ingredient-search hero, a featured recipe, three popular recipes,
three kitchen steps, flavor-profile links, and a pantry callout. Home-specific BEM
styles live in `src/styles/pages/_home.scss`, loaded through `pages/_index.scss`.

The featured card reuses the existing EJS card with `variant: 'featured'`. It puts
the recipe text beside its photo from the tablet breakpoint; the photo stacks
above the text on phones. Its image loads eagerly with high fetch priority;
other recipe cards retain lazy loading. Other pages keep the default card layout.

The search uses a native GET form and keeps the ingredient query in the URL;
dynamic filtering remains part of Lab 4. Flavor-profile links point to actual
recipe IDs in the catalog. Hero figures are derived from the local recipe data.
The home layout supports 360/390, 768, and 1280px viewports; the final responsive
review across the whole site remains stage 5.

EJS templates are stored in `src/templates/partials`. Page include paths have been
updated to match that directory, preserving the current repository structure.


## Lab 3 — Stage 4: catalog, collections, pantry, and spacing review

The catalog now has a filter panel and a recipe results grid. Collections include
summary figures, section navigation, aligned favorites, a weekly-plan table, and
a grocery checklist. Pantry Studio pairs its grouped form with an expiry panel
and recipe inspiration. The pages use separate SCSS modules, shared page/section
headings, panels, field wrappers, and action rows.

Recipe rows stretch cards to the same height, keep image ratios consistent, and
anchor metadata and guide buttons at the bottom. The shared summary control now
centers its text like other buttons while preserving native keyboard behavior.
Expanded guides grow naturally without clipping their content. Featured and
compact variants retain the same semantic recipe template.

Text groups have explicit gaps; labels stay with their fields; action rows reserve
space above buttons. The weekly table scrolls within its own focusable region on
small screens. Its contents are not hidden to force the page to fit.
The plan-name pattern escapes its literal hyphen for modern HTML validation.

Search/filter behavior, persistent grocery state, and Pantry API integration remain
part of Lab 4. The full custom grid, motion, utilities, and print styles remain
stages 5 and 6 of Lab 3.


## Responsive images

Every recipe photo is a `<picture>` built by `src/templates/partials/card.ejs`:

- a WebP `<source>` with `srcset` (320w, 640w, 960w) and `sizes` that match the real
  column width on each page (full width on phones, 2 or 3 grid columns on tablet,
  384px or 291px columns on desktop). Pages can pass their own `imageSizes`;
- art direction: where the photo column is nearly square (featured card on tablet,
  compact cards from 768px), a `media` source serves square WebP crops (320w, 512w);
- a JPEG `<img>` fallback for browsers without WebP, with `width`/`height` (640×480)
  so the browser reserves space before loading, and a meaningful English `alt`;
- the featured (LCP) image loads eagerly with `fetchpriority="high"`; the rest use
  `loading="lazy"` and `decoding="async"`.


## Lab 3 — Stages 5–6: grid, utilities, motion, print

Custom grid (bonus). `abstracts/_mixins.scss` provides `grid-container`,
`grid-row($gutter)` and `grid-col($span, (tablet: n, desktop: n))`. Gutters come from
the `$grid-gutters` map (none/small/base/large) and are stored in `--grid-gutter`;
the `col-width()` function calculates exact column widths with that gutter.
`layout/_grid.scss` exposes them as BEM classes: `.container`, `.grid`,
`.grid--gutter-*`, `.grid__col--tablet-*`, `.grid__col--desktop-*`
(used by the collections planning layout). The footer, collection stats and kitchen
steps use the mixins directly.

Utilities (`base/_utilities.scss`): spacing `.u-mt-*`, `.u-mb-*`, `.u-py-*` generated
from the spacing scale; visibility `.u-hidden`, `.u-visually-hidden`,
`.u-hidden-mobile`, `.u-hidden-tablet`, `.u-hidden-desktop`, `.u-print-hidden`,
`.u-print-only`; animation helpers `.u-animate-*`, `.u-delay-1…4`, `.u-reveal`
(scroll-driven reveal) and `.u-hover-lift`.

Animations (`base/_animations.scss`): `appear`, `fade`, `slide`, `slide-start`,
`zoom-in`, `pop` and `pulse-ring` keyframes applied through the `animate()` mixin
(token or raw duration, delay, iteration count). Motion mixins: `transition()` for
hover/focus states, `hover-lift()` for cards and tiles, `stagger()` for growing
delays, `reveal-on-scroll()` for scroll-driven entrance (`animation-timeline: view()`
inside `@supports`, so older browsers just show the content).

Where motion is used: the header slides down and the page fades in; hero lines and
recipe cards appear with a stagger, the hero badge zooms in and the featured label
pops; cards lift on hover while the photo zooms; the guide arrow rotates and the
guide slides open; nav links get an animated underline; home sections, callouts
and flavor tiles reveal on scroll; step icons tilt on hover; the main CTA pulses
three times; collection stats zoom in, pantry radar items slide in and "soon"
statuses pop. `prefers-reduced-motion: reduce` turns all of this off (scroll
reveals are not applied at all, other animations finish instantly).

Print (`base/_print.scss`): black on white, navigation, forms and callouts hidden,
single-column recipes that do not break across pages, cooking guides printed even
when collapsed, external link URLs shown.

Utilities and print styles are loaded last from `main.scss` so they override
components. Repeated declaration blocks were moved into mixins (`eyebrow`, `badge`,
`surface`, `muted-text`, `stack-to-row`, `visually-hidden`) and the `tint()` function.
