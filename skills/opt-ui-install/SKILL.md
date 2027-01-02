---
name: opt-ui-install
description: |
  Install, migrate or upgrade @reopt-ai/opt-ui, set up Tailwind v4, OptThemeProvider and app.css, or add a Block or Surface with opt-cli. Includes opt-ui 4 migrations, SQL workspaces and replay. Triggers include "opt-ui 설치", "리옵트 UI 테마 설정", "opt-ui 블록 추가", "opt-ui 4 마이그레이션".
target: "@reopt-ai/opt-ui"
targetMinVersion: "3.0.0"
---

# opt-ui Install

**Read-only mode** applies to `--check`, `--dry-run` and analysis-only requests, even alongside write options. Inspect local files and report gaps, planned changes and unverified checks. Do not write files or markers, install packages, run generators or contact services. Stop before applying setup or verification steps.

For requested changes, edit only the selected app and preserve unrelated work. Keep troubleshooting and examples scoped to the request.

Inspect the installed package and lockfile before choosing a target. Read `node_modules/@reopt-ai/opt-ui/dist/docs/` and the target package's `CHANGELOG.md`. Never import monorepo source paths.

## Invocation

```
/opt-ui-install                  # Auto-branch (missing → init, installed → upgrade)
/opt-ui-install block <name>     # Add a page-template Block (Surface is a legacy alias)
/opt-ui-install --upgrade        # Explicit upgrade
/opt-ui-install --check          # Analyze only (no edits)
/opt-ui-install --dry-run        # Analyze only
```

## Pin rules during installation or upgrade

Use the installed package's `dist/agent-rules.md` when present, otherwise this skill's `agent-rules.md`. Prefer the consumer's `AGENTS.md`, fall back to `CLAUDE.md`, and create `AGENTS.md` only if neither exists. Insert once or replace only the block contents. Preserve outside text and report malformed or duplicate markers without rewriting them.

```
<!-- BEGIN:reopt/opt-ui-agent-rules -->
…content from source…
<!-- END:reopt/opt-ui-agent-rules -->
```

## Consumer setup

1. **Public npm registry** — no token or scoped `.npmrc` entry is required. Inspect the project `.npmrc` and `npm config get @reopt-ai:registry`; if the scope still resolves to GitHub Packages, remove only the legacy project entry `@reopt-ai:registry=https://npm.pkg.github.com`. Preserve unrelated registry/auth settings, and ask before changing user/global npm config.

2. **Prereqs** — Node 20+, React and React DOM 19, Tailwind CSS v4. opt-cli 1.4+ needs Node 22.12+. From opt-ui 3.0 the root and ordinary entries need neither Next nor CodeMirror. Install Next 16+ only for `/next` and the CodeMirror peers at the installed package's ranges only for `/sql-editor`. From 4.2 that entry also needs `@codemirror/language` and `@lezer/highlight`.

   **Choose the major before installing.** opt-shell 2.4+ and opt-devtool 1.1 depend on opt-ui `^4.2.0`, as does opt-workflow 0.1.5 (`^4.0.0` in 0.1.4). opt-shell 2.3.1 and opt-devtool 1.0.2 depend on `^3.2.0`, so an app staying on 3.x needs those for a single copy. Where both majors are needed, inspect the lockfile and test each provider, theme and overlay boundary. Do not force a single incompatible version via overrides.

3. **App-shell wiring** — properties of the consumer app:
   - Tailwind CSS v4: `@import "tailwindcss";` then `@import "@reopt-ai/opt-ui/tailwind.css";` in the root stylesheet plus `@source "../node_modules/@reopt-ai/opt-ui/dist";` (relative to the CSS file) so Tailwind scans the package.
   - Smaller CSS (4.3+): a page that uses only a few components can replace that `@source` with `@import "@reopt-ai/opt-ui/sources/<component>.css";` per component (kebab-case file name, nested components included). Never combine both, because the full scan cancels the saving. Add the file with each newly used component, or it renders unstyled. Keep the `dist` scan when the page also renders opt-shell, which uses opt-ui components internally.
   - Optional app-frame base layer (1.6+): `@import "@reopt-ai/opt-ui/app.css";` for focus-visible, cursor, reduced-motion, text-scale, shortcut-hint, and skip-link behavior. It is required when opt-shell policies should affect the whole document.
   - `<OptThemeProvider>` at the app root (Next.js: `app/layout.tsx` outermost).
   - **Blocks** — preview `opt block add <slug> --dry-run`, then add approved files. Check registry peer requirements yourself. `opt surface` is a deprecated alias. Use `opt block diff` before updating local copies and preserve user edits. See opt-cli `README.md` §§ Block Registry and Registry Scope for signed remote, fallback, strict and offline behavior.
   - **Match the CLI snapshot** — use `npx @reopt-ai/opt-cli@1.5.0` for the bundled opt-ui 4.2 registry and component metadata. For 4.0–4.1 use 1.4.4, for 3.3 use 1.4.3, for 3.0 use 1.4.0. Set `OPT_REGISTRY_OFFLINE=1` when a specific bundled registry is needed. Use `opt ids list` for the ID registry. Verify `opt component` and `opt catalog` results against the installed package. A CLI snapshot can miss newer props or target a different major.

4. **Upgrade by version** — scan consumer imports, saved layouts, selectors, tests and vendored Blocks before editing.
   - 1.x → 3.x — apply the two opt-ui sections in the breaking changes registry. Move `SidebarNav` / `RouteFocusManager` to `/next`, then `SqlEditor` and related types to `/sql-editor`. Upgrade opt-shell 1.x alongside opt-ui to a compatible 2.x. Check custom themes for danger-solid foreground and chart tokens.
   - 3.x → 4.x — read `CHANGELOG.md` § [4.0.0] first. The installed migration registry stops at 3.0 for opt-ui. Migrate Resizable object layouts to arrays in panel order, callbacks and panel refs to the new group contract. Account for a one-time reset of old hook saves. Distinguish Breadcrumb and Toast data types from their components and narrow toast content before string handling.
   - Inspect layout on real TabsRoot and DisclosureRoot elements, table/select wrappers, tooltip selectors, Accordion collapse and MegaMenu hover defaults. Recheck keyboard focus, disabled states, form associations and dialog roles. Use [4.1.0] for accent-solid theming and trailing SelectTrigger icons.
   - 4.1 → 4.2+ — a minor release that still changes behavior. Read `CHANGELOG.md` §§ [4.2.0] and [4.2.1], then search for hand-written `FormStoreInstance` objects and mocks (three new required methods), `CardFooter` dividers, `LogTable` row IDs and roles, `InlineEditTable` double-click tests, `WidgetGrid` with `editable` alone, `SqlEditor` Tab handling, theme overrides containing `;` or `url()`, and CI checks on `auditContrast`. Compare screenshots for themes generated from a seed. Skip 4.2.0 itself, since 4.2.1 fixes its `Badge` and `DropdownTrigger` regressions.

5. **CLI checks** — run `opt block doctor` for installed Blocks and `opt harness doctor` only for a configured harness with a resolvable shell peer. See `opt-shell-install` for the opt-cli peer conflict. There is no top-level `opt doctor`.

## Route to module docs

Start at `dist/docs/index.md`. Deprecated 1.16.0 omitted the tree. Upgrade it and use its `COMPONENT_CATALOG.md` in the meantime.

| Task signal | Read |
|---|---|
| Start here — doc index | `dist/docs/index.md`, or `npx @reopt-ai/opt-cli guide` (lists every shipped doc with component counts; `opt guide <slug>` prints one; needs `dist/docs/`) |
| Getting started / install / upgrade | `dist/docs/01-getting-started.md` |
| Core and shell props | `dist/docs/02-components/`, installed declarations and version-matched `opt component <Name>` |
| Charts and Blocks | The 4.x visuals and surfaces pages are empty. Read opt-charts `README.md` and `CHANGELOG.md` § [1.11.0] for series config, or use `opt block view <slug>` for a template. |
| 3.1–3.3 DatePicker, remote CommandPalette, DataTable selection, Kanban, dialog placement | `CHANGELOG.md` §§ [3.1.0]–[3.3.0], `dist/docs/02-components/01-core.md` and `dist/docs/02-components/03-shells.md` |
| 4.x controls (including inline Calendar), layout changes and theme overrides | `CHANGELOG.md` §§ [4.0.0]–[4.2.0] and `dist/docs/02-components/01-core.md`. Scheduling belongs to opt-calendar. |
| SQL query workspace (`QueryWorkspace`, `SchemaTree`, `QueryResultsTable`; `SqlEditor` imperative handle from `/sql-editor`, 3.0+), `CriteriaBuilder`, replay player (`ReplayScrubber` / `ReplayTransport` / `ReplayPlayerLayout`), `SidebarNav` (`/next`, 2.0+) | `dist/docs/02-components/03-shells.md`; query + replay shells from the root or `/shells`, `CriteriaBuilder` + SQL helpers from the root only |
| Recipes (forms, dashboards, layouts) | `dist/docs/03-recipes/` |
| Theme, styling, design tokens | `dist/docs/04-theming.md` |
| Import moves through 3.0 | `dist/docs/05-migration/01-breaking-changes.md` |
| FormStore migration | `dist/docs/05-migration/02-formstore.md` |
| Troubleshooting | `dist/docs/06-troubleshooting.md` |

## Mode selection

- Init covers the registry, dependencies, CSS and theme provider. Add Blocks on request.
- Upgrade also scans breaking changes and applies fixes by category. Deprecated cleanup is opt-in.
- Block mode verifies the existing app setup before previewing and adding a template. Report the changed paths and rollback steps.

## Safety

- Scan for affected code before an upgrade.
- Confirm before overwriting existing files.
- Apply breaking-change edits in logical groups — never bulk-apply across categories.
- Do not finish until `tsc --noEmit` passes.
- Always provide a rollback path (previous version pin + git revert range).

## Verify

1. Use the matching CLI for `block doctor` when Blocks are installed. Report any configured `harness doctor` that could not run.
2. `npx tsc --noEmit` passes.
3. App renders without OptThemeProvider warnings.
