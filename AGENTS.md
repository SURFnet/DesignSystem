# AGENTS.md

Operational guide for AI agents working in **Curve** (SURF's design system). Humans should read
[README.md](README.md) first; this file captures the conventions and gotchas that are
easy to get wrong.

## What this repo is

A Turborepo + pnpm monorepo with five packages:

| Package                            | What                                                                                                                 | Build                               | Storybook                      |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------ |
| `@surfnet/curve-react`             | React components on shadcn/ui + **Base UI** (_published_)                                                            | Vite (lib mode) + `vite-plugin-dts` | `@storybook/react-vite`        |
| `@surfnet/curve-angular`           | Angular components on **Spartan** (`brain` + `helm`) (_published_)                                                   | `ng-packagr`                        | `@storybook/angular` (webpack) |
| `@surfnet/curve-tokens`            | DTCG JSON -> Style Dictionary -> `tokens.css` + typed TS map (_private_)                                             | Style Dictionary                    | —                              |
| `@surfnet/curve-contracts`         | Per-component `as const` specs: variant/size names, defaults, docs (_private, build-time only_)                      | `tsc --noEmit`                      | —                              |
| `@surfnet/curve-microcopy`         | Default UI texts in `en` + `nl` (labels, screen-reader texts, error messages) as JSON -> `microcopy` map (_private_) | `jiti scripts/build.ts`             | —                              |
| `@surfnet/curve-typescript-config` | Shared base `tsconfig`s                                                                                              | —                                   | —                              |

Both component packages style with **plain CSS in cascade layers** and source their design tokens from `@surfnet/curve-tokens`: React with co-located CSS Modules, Angular with a co-located `hlm-<name>.css` per component (`curve-*` classes). Neither published `styles.css` contains Tailwind; apps can still add their own Tailwind on top.

The workspace also has an `apps/*` glob with one demo app:

| App                        | What                                                                                           | Build        | Dev port |
| -------------------------- | ---------------------------------------------------------------------------------------------- | ------------ | -------- |
| `@surfnet/curve-react-app` | Demo Next.js (App Router) app for testing `@surfnet/curve-react` components in a real consumer | `next build` | 3000     |

It depends on `@surfnet/curve-react` via `workspace:*`, lists it under `transpilePackages` in
`apps/react-app/next.config.mjs`, and imports the package's compiled `@surfnet/curve-react/styles.css`.
Turbo wires `@surfnet/curve-react-app#build` after `@surfnet/curve-react#build` via `^build` automatically, so
build `@surfnet/curve-react` before running the app. Apps are consumers, not published packages —
keep library code in `packages/`.

The app also runs its own **Tailwind v4** build (`@tailwindcss/postcss` +
`apps/react-app/app/globals.css`) so app code can use Tailwind utilities. Because the package's
compiled CSS already ships Tailwind preflight + the design tokens, `globals.css` imports Tailwind
**granularly** (`tailwindcss/theme.css` + `tailwindcss/utilities.css`, no `preflight.css`) to avoid
a second base reset, and re-declares the token → `--color-*` mapping via `@theme inline` so app
utilities resolve to the same `@surfnet/curve-tokens` variables as the components.

## Environment

- **Node 24 LTS** (pinned in `.nvmrc`; `engines` also allows 22). Other versions only
  warn on install. Run `nvm use` first.
- **pnpm 11** (pinned via `packageManager`). Always use pnpm, never npm/yarn.

## Core commands

```bash
pnpm install                                   # whole workspace
pnpm build                                     # turbo: build both libraries
pnpm lint                                      # turbo: type-check
pnpm format                                    # prettier --write across the repo
pnpm storybook                                       # both Storybooks (React :6006, Angular :6007)
pnpm storybook:react                                 # React Storybook (port 6006)
pnpm storybook:angular                               # Angular Storybook (port 6007)
pnpm build-storybook && pnpm test:visual             # story screenshots vs baselines (React + Angular)
pnpm component:import <name> [--react|--angular]     # vendor a shadcn/Spartan component (contract, exports, stubs)
pnpm component:new <name> [--react|--angular]        # create a home-grown curve-<name> component (no upstream)
pnpm component:update <name>                         # 3-way merge upstream into a vendored component
pnpm check:conventions                               # repo conventions (runs in CI)
```

**Prefer the scripts over hand-following the skills.** `component:import`, `component:new` and
`component:update` do the mechanical steps deterministically; the skills cover what's left.
`check:conventions` enforces barrels, exports, stories, contracts, no leftover Tailwind and
story-title parity. Accepted exceptions live in `scripts/conventions.allowlist.json`.

Always run `pnpm lint` and `pnpm format` before considering a change done, and rebuild
the package you touched. Ask the user if they want to snapshot baselines with `pnpm test:visual:update`
(after `pnpm build-storybook`). Compare React to Angular when you want with `pnpm test:visual:parity`.

## MCP servers

The repo ships two MCP servers, configured in both `.mcp.json` (Claude Code, auto-detected)
and `.vscode/mcp.json` (VS Code / GitHub Copilot — open it and click **Start**):

- **`shadcn`** — browse/search/install shadcn + Base UI components for `@surfnet/curve-react`.
  Runs `npx shadcn@latest mcp --cwd packages/react`, **scoped to the React package**
  (that's where `components.json` lives). The standard shadcn/ui registry needs no setup;
  add private/third-party registries under `registries` in `packages/react/components.json`.
  Note: MCP `add` drops components **flat** — to keep the one-directory-per-component
  layout, prefer the `add-component` skill's `--path .../<name>/` flow.
- **`spartan-ui`** — read-only access to Spartan docs, component APIs, and examples for
  `@surfnet/curve-angular` (`npx -y @spartan-ng/mcp`). It fetches live from spartan.ng and caches
  on disk; it does not install code — use the Spartan CLI for that.

In Claude Code, `/mcp` should list both as `Connected`. Other clients (Cursor, Codex,
OpenCode): `npx shadcn@latest mcp init --client <name>` for shadcn, and add the
`spartan-ui` entry manually from the snippet in their MCP config.

## Conventions & gotchas (read before editing)

### React (`@surfnet/curve-react`)

- Components are **vendored** via the shadcn CLI. The package is configured for **Base
  UI** primitives (`components.json` → `"style": "base-vega"`) and **Phosphor** icons
  (`"iconLibrary": "phosphor"`). **Do not** switch `style` back to a Radix value.
- **One directory per component**: `src/components/ui/<name>/` holds `<name>.tsx`, its
  story, an `index.ts` barrel, and (later) tests. The barrel keeps `@/components/ui/<name>`
  imports resolving for other shadcn components.
- Add with `pnpm component:import` (see the **add-component** skill, `react.md`), or
  `pnpm component:new` for a home-grown `curve-*` component. Refresh with
  `pnpm component:update`, or **update-component** (`react.md`) for components without an
  `.upstream/` snapshot. Never `shadcn add --overwrite`.
- The shadcn registry lists `cn` as an npm dependency and imports it `from "cn"`;
  `component:import` removes the package and points the import at `@/lib/utils`.
- Library build externalises bare imports; relative + `@/` aliased imports are bundled
  (`vite.config.ts`). `.d.ts` files land under `dist/src/` — that's why `package.json`
  `types` points at `dist/src/index.d.ts`.

### Angular (`@surfnet/curve-angular`)

- Components are **vendored** via the Spartan CLI (`ng g @spartan-ng/cli:ui`): the `brain`
  primitive is installed from npm, the `helm` code is copied into `src/lib/ui/<name>/`.
- The CLI adds a `@spartan-ng/helm/<name>` path mapping in `tsconfig.json`; helm files
  import each other through it, and `ng-packagr` inlines those into the build.
- Runtime deps of the library must be listed in `ng-package.json` →
  `allowedNonPeerDependencies`, or `ng-packagr` fails the build.
- Add with `pnpm component:import` (see the **add-component** skill, `angular.md`), or
  `pnpm component:new` for a home-grown `curve-*` component. Refresh with
  `pnpm component:update`, or **update-component** (`angular.md`) for components without an
  `.upstream/` snapshot. Never re-run `ng g @spartan-ng/cli:ui` as an overwrite.
- `@spartan-ng/cli` is on 1.x but `@spartan-ng/brain` is still `0.0.1-alpha.720`. The CLI
  tries to bump brain on every `ng g`; `component:import` reverts that and refuses components
  whose helm needs brain 1.x (e.g. `message-scroller`). Upgrading brain is a separate change.

### Storybook

- React uses the Vite builder; Angular uses the **webpack** builder (official Angular +
  Vite Storybook isn't production-ready). The Angular library itself is still `ng-packagr`.
- **Do not remove `browserTarget: "angular:build"`** from the `storybook` /
  `build-storybook` targets in `packages/angular/angular.json` — the Angular dev server
  throws `AngularLegacyBuildOptionsError` without it. Keep the explicit `tsConfig`
  (compiles stories) and `styles` (the package CSS, the shared story chrome, docs CSS)
  alongside it.
- **No Tailwind in either Storybook.** Story templates use a small set of Tailwind-named
  layout classes from `@surfnet/curve-storybook-config/story-chrome.css` (`packages/storybook-config/src/story-chrome.css`), shared by both Storybooks (React imports it in
  `.storybook/preview.ts`, Angular lists it in `angular.json` `styles`). Add a class there
  when a story needs one; components never use these classes.
- Both Storybooks share `@storybook/addon-a11y` + `@storybook/addon-docs`, and both
  `.storybook/preview.ts` files set `tags: ['autodocs']` project-wide, so every story gets a
  generated **Docs** page. Keep the two packages' addon sets in sync.
- Ports are pinned in the configs so both can run at once: **React → 6006** (the
  `storybook` script's `-p 6006` in `packages/react/package.json`), **Angular → 6007**
  (the `storybook` target's `"port": 6007` in `packages/angular/angular.json`).

### Visual tests (Playwright)

- Screenshots come from the **built** Storybooks (`pnpm build-storybook`), not the
  Vite/webpack dev servers. Serve them on 6008/6009 so they don't collide with
  `pnpm storybook` on 6006/6007.
- React and Angular each have a `*.spec.ts` that `toHaveScreenshot`s every story (light + dark).
  Baselines live in separate folders: `tests/visual/__screenshots__/react/` and
  `.../angular/` (same story ids, different PNGs — never share one flat directory).
- Refresh baselines with `pnpm test:visual:update`. Optional parity: `pnpm test:visual:parity`.

### Shared packages (`@surfnet/curve-tokens` + `@surfnet/curve-contracts`)

- **Token source of truth is DTCG JSON only.** All color and other semantic token values
  live in `packages/tokens/src/tokens*.json`. Never hand-edit `:root` or `.dark` blocks in
  a framework stylesheet — change the DTCG JSON and rebuild `@surfnet/curve-tokens` instead.
- **Local tokens:** tokens that are not in Figma yet live in `packages/tokens/src/local/tokens[.dark].json`
  (light + dark only, the same for every theme). `sync:figma` leaves them alone. The build puts them
  under the Figma tokens, so once Figma has a token with the same name, Figma's value wins: then
  delete it from `local/`. A `{token-name}` value becomes `var(--token-name)`, so it follows the theme.
- **Figma sync:** `pnpm sync:figma` (`scripts/sync-figma.ts`, root, run via `jiti`) pulls variables from
  the Figma Variables API and (re)writes the DTCG JSON: `tokens.json` / `tokens.dark.json`
  for the default theme plus `tokens.<class>.json` / `tokens.<class>.dark.json` per extra
  theme. It writes JSON only — no CSS. Needs `FIGMA_TOKEN` + `FIGMA_FILE_ID` in `.env`
  (see `.env.example`). The JSON is committed, so syncing is optional for a normal build.
- **Token flow:** Figma -> `sync:figma` -> DTCG JSON -> Style Dictionary build ->
  `dist/tokens.css` (`:root` default light, `.dark` diff, `.theme-<class>` /
  `.dark.theme-<class>` per-theme diffs) + `dist/index.{js,d.ts}` (typed token map). Both
  component packages `@import` the CSS; Vite (React) and Lightning CSS (Angular,
  `packages/angular/scripts/build-css.ts`) inline it into each published `styles.css`. Switch themes by adding a class to `<html>` (e.g. `class="dark theme-surf-green"`).
- **Parity mechanism:** `@surfnet/curve-contracts` exports an `as const` spec (e.g.
  `buttonContract`) that declares the canonical variant names, size names, defaults, and
  docs. Both frameworks enforce this at compile time with
  `satisfies Record<ButtonVariantName, string>` on their variant → class maps. A mismatch (stray
  variant in one framework, missing size in another) fails `pnpm lint` immediately.
- **Microcopy is the source of every default text.** Never hard-code a label, screen-reader text or
  error message in a component: add it to `packages/microcopy/src/microcopy.json` with both an `en`
  and an `nl` text. The microcopy build writes `dist/index.ts` (`microcopy.en` / `microcopy.nl`);
  each component package copies it to `src/lib/microcopy.generated.ts` (`scripts/copy-microcopy.ts`,
  run before build/lint/Storybook, git-ignored), so the texts are compiled in and the published types
  never point at the private package. Components read the current language, not the constant:
  React `const texts = useMicrocopy()` then `prop ?? texts['key']`; Angular
  `input<string>(injectMicrocopy()['key'])`. English is the default; apps switch with
  `CurveMicrocopyProvider` / `provideCurveMicrocopy()`.
- **Contracts are build-time only.** `@surfnet/curve-contracts` is private and must not appear
  in any published `dist`. `import type` only erases from the JavaScript: a contract type used in a
  prop or input still lands in the published `.d.ts`. So component code never imports the
  contracts package (stories may). The contracts build writes `dist/names.ts`, every `*Name` type
  as a plain string union; each component package copies it to `src/lib/contract-names.generated.ts`
  (`scripts/copy-contract-names.ts`, run before build/lint/Storybook, git-ignored), and components
  import their names from there. `pnpm check:conventions` enforces this (`contracts-not-published`).
  Each framework exports its own plain variant option types (e.g. `ButtonVariants`) and
  `buttonVariants()` helpers.
- **Do not add runtime utils to the shared packages.** `cn` stays in React; `hlm` stays
  in Angular. The shared packages are intentionally thin.

## Releasing & versioning (Changesets)

Versioning and npm publishing run through [Changesets](https://changesets.dev). Config
lives in `.changeset/config.json`; the release automation is
`.github/workflows/release.yml`. Human-facing docs are in the README's
**Releasing & versioning** section.

**The one rule for agents: when you change a publishable package, add a changeset.**

```bash
pnpm changeset            # interactive: pick packages, bump type, write summary
```

This writes a markdown file under `.changeset/` — **commit it alongside the code change**.
Pick the bump type by [semver](https://semver.org): `patch` (fixes), `minor` (additive,
backwards-compatible — e.g. a new component or variant), `major` (breaking API/token
changes). The summary becomes the public changelog entry, so write it for consumers.

Gotchas:

- **Don't run `pnpm version-packages` or `pnpm release` yourself**, and don't hand-edit any
  `version` field or `CHANGELOG.md`. CI owns that: pending changesets on `main` open a
  "Version Packages" PR, and merging it builds + publishes. Your job ends at committing the
  changeset file.
- **`@surfnet/curve-react` and `@surfnet/curve-angular` are the public packages today.** The
  rest (`@surfnet/curve-tokens`, `@surfnet/curve-contracts`, `@surfnet/curve-storybook-config`,
  `@surfnet/curve-typescript-config`) are `"private": true`, so Changesets versions them but
  never publishes them. Adding a changeset for a private package is fine (it bumps the
  version + changelog); it just won't reach npm.
- **The two public packages are versioned independently.** `@surfnet/curve-react` and
  `@surfnet/curve-angular` follow semver on their own changesets, so their version numbers
  may differ — that's expected. Only list the packages a change actually touches in the
  changeset; never add a no-op changeset for the other package to "keep versions in sync".
  (The old shared version came from a `fixed` group in `.changeset/config.json`; it was
  removed on purpose.)
- **Non-publishing changes** (docs, CI, repo tooling) don't need a changeset. CI does not
  fail when one is missing, so use judgement rather than adding empty noise.
- When a changeset bumps `@surfnet/curve-tokens`, packages that depend on it get a `patch` bump
  automatically (`updateInternalDependencies: "patch"`) — you don't list them yourself.

## Definition of done for a new component

1. Component vendored via the framework's CLI (don't hand-write primitives), preferably with
   `pnpm component:import`, which also keeps the `.upstream/` snapshot (home-grown
   components: `pnpm component:new`).
2. Exported from the package entry (`src/index.ts` / `src/public-api.ts`).
3. A Storybook story covering the component's full surface (variants, sizes, states).
4. `pnpm check:conventions`, `pnpm build`, `pnpm lint`, `pnpm format`, and `pnpm test:visual`
   all pass.
5. A changeset added (`pnpm changeset`) if a publishable package changed.

## Skills

Task-specific playbooks live in `.agents/skills/` (symlinked to `.claude/skills`):

- **add-component** — (repo-authored) add a component to `@surfnet/curve-react`,
  `@surfnet/curve-angular`, or both in parity. The `SKILL.md` index routes to the per-framework
  playbooks `react.md` and `angular.md`.
- **accessibility** — (repo-authored) persona-based a11y review for agents. Canonical source:
  `.agents/skills/accessibility/` (`SKILL.md`, `personas.md`, `reference.md`). Storybook serves
  the same files under `/downloads/accessibility/` and ships a zip at
  `packages/storybook-config/static/accessibility.zip`. Regenerate the zip after editing the skill:
  `pnpm --filter @surfnet/curve-storybook-config bundle:accessibility-skill`.
- **update-component** — (repo-authored) merge upstream shadcn / Spartan changes into an
  already-vendored component without overwriting Curve design or accessibility edits.
  Routes to `react.md` and `angular.md`. Never re-run the add CLIs as a refresh.
- **shadcn** — (upstream, from `shadcn/ui`) deep reference for shadcn components, registries,
  presets, and Base-vs-Radix.
- **spartan** — (upstream, from `spartan-ng/spartan`) deep reference for spartan/ui, the
  Brain/Helm layers, the CLI generators, and component APIs.

The two upstream skills are vendored as plain files in `.agents/skills/` (the same place as
our own skills); they reach Claude Code through the `.claude/skills` symlink. To refresh them,
re-fetch from their repos — do **not** use `skills add` without scoping it, as it scatters
copies into ~20 unrelated agent directories.
