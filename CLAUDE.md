# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Use **pnpm**. `.mise.toml` pins Node 24 and pnpm `latest`; `pnpm dev` runs through `mise exec --`.

```bash
pnpm dev        # start Nuxt dev server (mise exec -- nuxt dev)
pnpm build      # production build
pnpm generate   # generate static site output
pnpm preview    # preview the built app
```

There is no test script, no single-test command, and no lint script configured. `.prettierrc` defines the style (tabs, semicolons, double quotes, ES5 trailing commas, LF endings) and VS Code is set to format on save — match it when editing by hand.

## Architecture

Nuxt 4 site using file-based routing in `pages/` with a minimal global shell in `app.vue` (`NavBar` + `NuxtPage` + `Footer`).

- **Landing/listing pages** (`pages/index.vue`, `pages/About.vue`, `pages/Projects.vue`, `pages/Playground.vue`) combine text content with the shared animated background.
- **Project case studies** live under `pages/projects/` (`osa.vue`, `reimagining-design.vue`) and are intentionally decomposed into many thematic section components rather than kept as monolithic files — `components/osa/*` for the OSA case study, `components/rd/*` for the "reimagining design" one. Preserve this split when editing: add a new section component rather than growing a page file.
- **Playground experiments** live under `pages/playground/`, one page per experiment. Some are self-contained; others delegate to reusable components such as `components/playground/GaussianBlur.vue`.
- **Client-only visual layers**: `components/P5Background.vue` is a custom canvas animation (not an actual p5 sketch, despite the name and the `plugins/p5.js` injection) driven by the reactive config in `composables/useParticleConfig.ts`. Pages wrap it in `<ClientOnly>`. Follow the same `ClientOnly` / `onMounted` pattern for anything touching `window`, `document`, canvas, or `ResizeObserver`.
- **Static datasets**: data-heavy playground/research visualizations (e.g. the heatmap and internet-usage experiments) fetch CSV/JSON client-side from `public/data/`, with supporting images/PDFs in `public/img/` and `public/*.pdf`, rather than going through server routes.

## Conventions

- Rely on **Nuxt auto-imports** for components and composables — most pages reference components like `NavBar`, `Footer`, `OsaHeroSection`, `RdHeatmapSection` without explicit imports.
- Prefer `NuxtImg` over raw `<img>` for site imagery.
- Use the global SCSS design tokens instead of redefining colors: `nuxt.config.ts` globally injects `assets/styles/_colors.scss` and `assets/styles/_mixins-fadein.scss`, so tokens like `$primary`, `$secondary`, `$background` and mixins like `@include fadein-default` are available without local imports.
- `public/data` is the source of truth for demo/research datasets — extend it there rather than adding a server API route.

## Other

- `.github/agents/ideate.promt.agent.md` defines a VS Code custom chat agent ("Ideate") for design-thinking ideation sessions — unrelated to normal implementation work, not something to invoke while coding.
