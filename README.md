# SavorAI — Lab 2

Semantic, unstyled HTML for a recipe finder, based on the supplied SavorAI design.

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
Styles deliberately remain disconnected until Lab 3; existing SCSS is starter material.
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
- `public/images`: three WebP widths per image (320, 640, 960).
- `src/styles`: SCSS starter for Lab 3.
- `src/js`: ES modules for Lab 4.
- `api`: starter json-server files, to be adapted to recipes in Lab 4.
