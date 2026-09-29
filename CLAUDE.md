# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio site (https://philippklein.at) — Nuxt 4 + TypeScript + SCSS, Bootstrap 5 for layout/grid, Nuxt UI for select components, and D3/p5/three.js for data-driven and generative visualizations. Deployed on Vercel. Modules (`nuxt.config.ts`): `nuxt-bootstrap-icons`, `@nuxt/image`, `@nuxt/ui`, `@vercel/analytics`.

## Commands

Use **pnpm**. `.mise.toml` pins Node 24 and pnpm latest.

- `pnpm dev` — dev server (`mise exec -- nuxt dev`)
- `pnpm build` — production build
- `pnpm generate` — static site output
- `pnpm preview` — preview a build
- `node scripts/playground/monicet/build-monicet-data.mjs` — regenerates `public/data/playground/monicet/monicet-map-data.json` from local Darwin Core Archive source files (paths default to `~/Desktop`, not in the repo). Only needed when updating the MONICET dataset.

There is **no test script and no lint script**. Type safety is enforced by `typescript.typeCheck: true` in `nuxt.config.ts`, so `vue-tsc` runs as part of `dev`/`build` — a type error breaks the build. Formatting is Prettier only (`.prettierrc`): tabs (width 4), semicolons, double quotes, ES5 trailing commas, LF, 80 cols. VS Code formats on save.

## Architecture

`app.vue` is the whole shell: `NavBar` + `NuxtPage` + `Footer` in a CSS grid. Everything else is file-based routing under `pages/`.

Three content shapes:

1. **Listing/landing pages** — `pages/index.vue`, `About.vue`, `Projects.vue`, `Playground.vue`, `Blog.vue` (posts under `pages/blog/*`). Each is a header with `P5Background` behind it plus a Bootstrap grid of `TheBaseCard` links. These pages are the routing table: adding a project or experiment means adding a `TheBaseCard` here *and* the page file. `linkTo` is hand-written, so it must match the `pages/` filename.
2. **Project case studies** — `pages/projects/osa.vue` and `reimagining-design.vue`. Deliberately decomposed into thematic section components (`components/osa/*`, `components/rd/*`) rather than one long file; `osa.vue` is little more than a list of `<OsaXSection />`. Keep that split when adding narrative content.
3. **Playground experiments** — `pages/playground/*`. Some are self-contained pages, others delegate to reusable components (`components/playground/GaussianBlur.vue`; the MONICET map explorer `components/playground/MonicetMapExplorer.vue` plus `components/playground/monicet/*`; the p5 lab `components/playground/p5/*`).

### Client-only visual layer

Anything touching the DOM/canvas is behind `<ClientOnly>` or `onMounted`:

- `components/P5Background.vue` — the animated particle/grid background used on every top-level page. Despite the name it is **not** a p5 sketch: it's a hand-written 2D `<canvas>` render loop with an offscreen grid canvas. It reads the reactive `cfg` object from `composables/useParticleConfig.ts` and `watch`es specific keys to rebuild the grid/particles. Its debug UI (`components/p5/DebugStats|DebugChart|DebugPanel.vue`) mutates `cfg` live.
- `plugins/p5.js` injects real p5 on the client (`$p5`) for experiments that want it.
- Pages can pass `:content-refs` to `P5Background` — element refs whose bounding boxes fade out particles behind text (see `pages/index.vue`).

### Data

Demo/research datasets are **static files under `public/data/`** fetched client-side (`d3.csv(...)` or plain `fetch('/data/...')`). There are no server routes or runtime APIs — `server/` contains only a tsconfig. Keep it that way unless there's a reason not to. To share one dataset across sibling components, front the fetch with a module-level singleton/promise cache — see `composables/useMonicetData.ts` (shared refs + a memoized `_loadPromise` so only the first caller fetches).

## Conventions

- **Rely on Nuxt auto-imports.** Components in `components/` (including nested — `components/osa/HeroSection.vue` → `<OsaHeroSection />`) and composables resolve without imports. Some files import siblings explicitly; both work, but prefer auto-import for new page-level usage.
- **`NuxtImg`, not `<img>`** for site imagery; assets live in `public/img/...`.
- **Use the global SCSS tokens.** `nuxt.config.ts` injects `assets/styles/_colors.scss` and `_mixins-fadein.scss` into every SCSS block, so `$primary`, `$secondary`, `$background`, `$surface`, `$text-primary`, and `@include fadein-default` are available with no import. `assets/styles/_colors.scss` is the source of truth for color — the hex values in `README.md` are out of date. The tokens file also defines radius (`$radius-sm|md|lg`), shadow (`$shadow-sm|md|lg`), `$border`, `$text-secondary` and motion (`$ease-standard`, `$transition-fast`, `$transition-base`); chart colors for D3 live in `utils/chartTokens.ts`. Global element styles (headings, links, `.page-summary`) live in `assets/styles/main.scss`, loaded last in the `css` array so it beats Bootstrap without `!important`; component styles are `<style scoped lang="scss">`. Fonts: Space Grotesk for headings, Lato for body.
- **`@nuxt/ui` is installed** with `primary: teal` / `secondary: red` in `app.config.ts`, but most UI is hand-rolled Bootstrap + scoped SCSS. Don't assume a component is a Nuxt UI component.
- `.github/copilot-instructions.md` covers the same ground for Copilot; keep the two in sync when conventions change.

## Other

- `.github/agents/ideate.promt.agent.md` defines a VS Code custom chat agent ("Ideate") for design-thinking ideation sessions — unrelated to normal implementation work, not something to invoke while coding.
