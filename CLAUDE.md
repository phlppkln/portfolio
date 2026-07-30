# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Philipp Klein's personal portfolio site, built with Nuxt 4 + TypeScript + SCSS, using Bootstrap for layout/icons, Nuxt UI for select components, and D3/p5/three.js for data-driven and generative visualizations. Deployed on Vercel.

## Commands

- Use **pnpm** (`.mise.toml` pins Node 24 and latest pnpm; `mise exec` wraps the dev script).
- `pnpm dev` — start Nuxt dev server
- `pnpm build` — production build
- `pnpm generate` — generate static site output
- `pnpm preview` — preview the built app
- There is currently **no test script, no single-test command, and no lint script**. Prettier (`.prettierrc`: tabs, double quotes, ES5 trailing commas, LF) is the only formatting tool, and VS Code is set to format on save.
- `node scripts/playground/monicet/build-monicet-data.mjs` regenerates `public/data/playground/monicet/monicet-map-data.json` from local Darwin Core Archive source files (paths default to a local `~/Desktop` location, not checked into the repo) — only relevant when updating the MONICET playground dataset.

## Architecture

### Routing and shell

File-based routing under `pages/`. `app.vue` is the global shell: `NavBar` + `NuxtPage` + `Footer` in a CSS grid layout. Nuxt auto-imports components and composables — most pages reference components like `NavBar`, `Footer`, `OsaHeroSection`, `RdHeatmapSection` without explicit imports.

### Three content shapes

- **Landing/listing pages** — `pages/index.vue`, `pages/About.vue`, `pages/Projects.vue`, `pages/Playground.vue`, `pages/Blog.vue` — combine text content with the shared animated canvas background.
- **Project case studies** — `pages/projects/osa.vue` and `pages/projects/reimagining-design.vue` are assembled from many thematic section components rather than one monolithic file: `components/osa/*` (e.g. `HeroSection`, `ApproachSection`, `UserStudySection`, `OutcomeSection`) and `components/rd/*` (e.g. `RdHeatmapSection`, `RdDataFlowPipeline`, `RdAppFlowDiagram`). Preserve this split when extending a case study — add a new section component rather than growing the page file.
- **Playground experiments** — `pages/playground/*`. Some are self-contained; others delegate to reusable visualization components, e.g. `components/playground/GaussianBlur.vue` and the MONICET map explorer (`components/playground/MonicetMapExplorer.vue` plus `components/playground/monicet/D3SpeciesAsCharacter.vue`, `D4FieldJournal.vue`).

### Client-only visual layers

Interactive canvas/DOM-dependent visuals are wrapped in `<ClientOnly>` and initialized in `onMounted`:
- `components/P5Background.vue` is a custom canvas particle animation (not an actual p5 sketch) driven by the reactive config in `composables/useParticleConfig.ts`, with debug UI in `components/p5/{DebugPanel,DebugChart,DebugStats}.vue`.
- `plugins/p5.js` injects p5 client-side for playground experiments that do use real p5 sketches.
- Any component touching `window`, `document`, canvas APIs, or `ResizeObserver`, or that fetches visualization data for immediate rendering, should follow this same `ClientOnly`/`onMounted` pattern.

### Data flow for visualizations

Datasets are static files under `public/data/`, fetched client-side rather than served via server routes/APIs (e.g. D3 heatmap and internet-usage experiments, MONICET map data + `azores.geojson`). Composables can front a fetch with a module-level singleton/promise cache to dedupe requests across sibling components on the same page — see `composables/useMonicetData.ts` for the pattern (shared refs + a memoized `_loadPromise` so only the first caller fetches). Images/PDFs live under `public/img/` and `public/*.pdf`; prefer `NuxtImg` over raw `<img>` for site imagery.

### Styling system

`nuxt.config.ts` globally injects `assets/styles/_colors.scss` and `assets/styles/_mixins-fadein.scss` via Vite's `additionalData`, so SCSS variables/mixins are available in every component without local `@use`/`@import`. Use the existing tokens instead of hardcoding values:
- Colors: `$primary`, `$secondary`, `$background`, `$text-primary`/`$text-secondary`, `$surface`, `$border`
- Radius: `$radius-sm`/`$radius-md`/`$radius-lg`; Shadow: `$shadow-sm`/`$shadow-md`/`$shadow-lg`; Motion: `$ease-standard`, `$transition-fast`, `$transition-base`
- `assets/styles/main.scss` holds global element styles (headings, links, `.page-summary`, etc.) and is loaded last in the `css` array in `nuxt.config.ts` so it wins the cascade over Bootstrap's defaults without `!important`.
- Fonts: Space Grotesk for headings, Lato for body text (loaded via Google Fonts `@import` in `main.scss`).
- `app.config.ts` sets Nuxt UI's theme colors (`primary: teal`, `secondary: red`) for `@nuxt/ui` components like `USelectMenu`.

### Nuxt modules

`nuxt-bootstrap-icons`, `@nuxt/image`, `@nuxt/ui`, `@vercel/analytics` — configured in `nuxt.config.ts` under `modules`.
