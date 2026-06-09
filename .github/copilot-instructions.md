# Copilot instructions

## Commands

- Use `pnpm` in this repo. `.mise.toml` pins Node 24 and `pnpm = "latest"`.
- `pnpm dev` starts the Nuxt dev server.
- `pnpm build` creates the production build.
- `pnpm generate` generates the static site.
- `pnpm preview` previews the built site.
- `pnpm exec prettier --write <paths>` formats files with the repo's Prettier settings.
- There is currently no `test`, `lint`, or standalone `typecheck` script in `package.json`, and there are no test runner config files in the repo, so there is no single-test command.

## High-level architecture

- This is a Nuxt 4 personal portfolio site. `app.vue` is a thin shell that renders the shared `NavBar`, the routed `NuxtPage`, and the shared `Footer`.
- Top-level routes in `pages/` are landing pages (`index.vue`, `About.vue`, `Projects.vue`, `Playground.vue`). Detailed case studies live in `pages/projects/`, and exploratory demos live in `pages/playground/`.
- The long-form project pages are assembled from section components instead of large page-level scripts:
  - `pages/projects/osa.vue` composes `components/osa/*`
  - `pages/projects/reimagining-design.vue` composes `components/rd/*`
- Overview pages reuse shared presentation components such as `TheBaseCard`, `TheProjectEntry`, and `TheBaseProjectInfo`.
- The animated background is centralized in `components/P5Background.vue`. It draws directly to a `<canvas>`, can fade around passed `contentRefs`, and exposes live-tunable settings through the reactive `cfg` object in `composables/useParticleConfig.ts` plus the debug components in `components/p5/`.
- Browser-only behavior is intentionally isolated. Pages wrap `P5Background` in `<ClientOnly>`, and `plugins/p5.js` only loads p5 on the client. There are currently no custom server routes; `server/` only contains TypeScript config.
- Vercel branch mapping matters for deployment-sensitive changes: `main` deploys to production, and `dev` deploys to the development environment.

## Key conventions

- SCSS design tokens and fade-in mixins are globally injected through `nuxt.config.ts`. Components use `$primary`, `$secondary`, `@include fadein-default`, etc. without local SCSS imports.
- Global typography, link styling, and shared content classes live in `assets/styles/main.scss`. Check there before adding one-off heading, paragraph, or summary styles.
- Nuxt auto-imports are used heavily. Section components are referenced by their folder-prefixed names (`OsaHeroSection`, `RdPhaseSection`, `P5Background`, etc.) without manual imports, so keep related components in the matching folder.
- Most content pages are template-heavy and keep script logic minimal. Prefer adding another focused section component over growing a single page component with lots of inline content and styling.
- Use `NuxtImg` for images. Existing project and playground pages rely on it for page media and card previews.
- Keep interactive DOM/canvas/D3 logic in mounted client-side code paths. `P5Background.vue` is the pattern to follow for `ResizeObserver`, `requestAnimationFrame`, and other browser APIs.
- Match the existing formatting config in `.prettierrc`: tabs, semicolons, double quotes, trailing commas where valid in ES5, and `printWidth: 80`.
