# Copilot instructions for this repository

## Build, preview, and checks

- Use **pnpm** in this repo. `.mise.toml` pins **Node 24** and `pnpm = latest`.
- Main commands from `package.json`:
    - `pnpm dev` - start the Nuxt app locally (`mise exec -- nuxt dev`)
    - `pnpm build` - production build
    - `pnpm generate` - generate the static site output
    - `pnpm preview` - preview the built app
- There is currently **no test script**, **no single-test command**, and **no lint script** in `package.json`.
- Prettier is configured in `.prettierrc`; VS Code is set to format on save with Prettier.

## High-level architecture

- This is a **Nuxt 4 portfolio site** built around file-based routing in `pages/` and a simple global shell in `app.vue` (`NavBar` + `NuxtPage` + `Footer`).
- The site has three main content shapes:
    - **Landing/about/listing pages** (`pages/index.vue`, `pages/About.vue`, `pages/Projects.vue`, `pages/Playground.vue`) that combine text content with the shared animated background.
    - **Project case studies** under `pages/projects/`, especially `osa.vue` and `reimagining-design.vue`. These pages are assembled from many section components in `components/osa/` and `components/rd/` rather than keeping all content in one file.
    - **Playground experiments** under `pages/playground/`. Some are page-local experiments, while others delegate the visualization to reusable components such as `components/playground/GaussianBlur.vue`.
- Interactive visual layers are mostly **client-only**:
    - Pages wrap `P5Background` in `<ClientOnly>` because it depends on browser APIs.
    - `components/P5Background.vue` is a custom canvas animation with debug UI; it uses the reactive config in `composables/useParticleConfig.ts`.
    - Real p5 is imported lazily by `components/playground/p5/P5Sketchpad.vue`, never from a plugin, so other pages do not download it. The homepage/background particle system is implemented directly on a `<canvas>` rather than as a p5 sketch.
- Data-heavy playground and research visualizations load **static assets from `public/`**:
    - CSV/JSON datasets live under `public/data/`
    - images and PDFs live under `public/img/` and `public/*.pdf`
    - D3-based components fetch these files client-side (for example the heatmap and internet-usage experiments)

## Key conventions

- **Rely on Nuxt auto-imports** for components/composables where possible. Many pages use components like `NavBar`, `Footer`, `OsaHeroSection`, and `RdHeatmapSection` without manual imports.
- **Prefer `NuxtImg` for site imagery** rather than raw `<img>` tags. Most project and playground visuals are served from `public/img/...`.
- **Keep browser-only visualizations behind client-only boundaries.** If a component reads from `window`, `document`, canvas APIs, `ResizeObserver`, or fetches visualization data for immediate rendering, follow the existing `ClientOnly`/`onMounted` pattern.
- **Use the shared SCSS design tokens instead of redefining colors.** `nuxt.config.ts` injects `assets/styles/_colors.scss` and `assets/styles/_mixins-fadein.scss` globally, so components can use tokens like `$primary`, `$secondary`, `$background`, and mixins like `@include fadein-default` without local imports.
- **Match the repo formatting config**: tabs, semicolons, double quotes, trailing commas where valid in ES5, and LF line endings.
- **Preserve the split between content pages and section components.** Large narrative pages are intentionally decomposed into thematic components (`components/osa/*`, `components/rd/*`) instead of growing a single monolithic page file.
- **Treat `public/data` as the source for demo/research datasets.** Existing D3 work fetches from static files rather than adding server routes or runtime APIs.
