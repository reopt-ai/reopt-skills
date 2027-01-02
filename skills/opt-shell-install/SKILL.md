---
name: opt-shell-install
description: |
  Install or upgrade @reopt-ai/opt-shell (formerly opt-harness). Configure workspace recipes, document policy, shortcuts, side panels, route tabs and shell adapters. Triggers include "opt-shell 설치", "리옵트 앱 셸 설정", "워크스페이스 레이아웃 연동", "opt-harness 이전".
target: "@reopt-ai/opt-shell"
targetMinVersion: "2.0.0"
---

# opt-shell Install

**Read-only mode** applies to `--check`, `--dry-run` and analysis-only requests, even alongside write options. Inspect local files and report gaps, planned changes and unverified checks. Do not write files or markers, install packages, run generators or contact services. Stop before applying setup or verification steps.

For requested changes, edit only the selected app and preserve unrelated work. Keep troubleshooting and examples scoped to the request.

`@reopt-ai/opt-shell` (formerly `@reopt-ai/opt-harness`) is the runtime product-frame layer between opt-ui and product screens. It ships **no** `dist/docs/` — read `node_modules/@reopt-ai/opt-shell/shell-llms.txt` (agent guide) and `README.md` before writing code.

## What opt-shell provides

| Area | Pattern |
|---|---|
| Workspace recipes | `DashboardWorkspace`, `ListWorkspace`, `DetailWorkspace`, `EditorWorkspace`, landing — pick via the decision tree in `shell-llms.txt` |
| Non-recipe surface | `ShellFullscreenToolSurface` (full-viewport tools — code editor, canvas) |
| Policy | density, contentWidth, navigationMode, motionPolicy, textScale, sidebarMode, shortcutHints |
| Adapters | data-engine wrappers supplying loading / empty / error chrome — from 2.0 each on its own entry (`/datagrid`, `/editor`, `/calendar`) |
| State UX | shared state boundaries; every recipe requires `content`, and all but `landing` require `header` (`header={null}` there) |
| Authoring audit | `@reopt-ai/opt-cli/audit` + `opt harness` commands; opt-shell 2.x exports neither `./audit` nor `./dev` |

## Invocation

```
/opt-shell-install              # Auto-branch (missing → init, installed → upgrade)
/opt-shell-install --upgrade    # Explicit upgrade
/opt-shell-install --check      # Analyze only
```

## Pin rules during installation or upgrade

Use the installed package's `dist/agent-rules.md` when present, otherwise this skill's `agent-rules.md`. Prefer the consumer's `AGENTS.md`, fall back to `CLAUDE.md`, and create `AGENTS.md` only if neither exists. Insert once or replace only the block contents. Preserve outside text and report malformed or duplicate markers without rewriting them.

```
<!-- BEGIN:reopt/opt-shell-agent-rules -->
…content from source…
<!-- END:reopt/opt-shell-agent-rules -->
```

## Consumer setup

1. **Public npm registry** — no token or scoped `.npmrc` entry is required. Inspect the project `.npmrc` and `npm config get @reopt-ai:registry`; if the scope still resolves to GitHub Packages, remove only the legacy project entry `@reopt-ai:registry=https://npm.pkg.github.com`. Preserve unrelated registry/auth settings, and ask before changing user/global npm config.

2. **Runtime / peers** — Node 20+, React and React DOM 19 and required peer `@reopt-ai/opt-palette` (`^1.3.0` from 2.4, `^1.2.0` in 2.3). Upgrade it together with opt-shell. Palette 1.3 changes some colors in themes generated from a seed, so compare screenshots.
   - opt-shell depends directly on opt-ui: `^4.2.0` from 2.4, `^3.2.0` in 2.3.1. A host on another range gets a second nested copy. For a single copy choose matching versions. Check provider and theme boundaries before upgrading. Never force incompatible majors via aliases or overrides.
   - Install adapter peers only as needed. On 2.5 use `@reopt-ai/opt-shell/datagrid` with opt-datagrid `^1.12.0 || ^2.0.0`, `/editor` with opt-editor `^2.3.0`, and `/calendar` with opt-calendar `^1.1.0`. Before 2.5 the grid peer accepts only 1.x. Check the selected version's `package.json` even for already installed optional peers because npm rejects incompatible versions. Pass `ShellDataGridAdapter` a `getRowId` that returns a unique ID stored on the row, never its index. It is required with opt-datagrid 2.x.
   - On 2.3 → 2.4+ tokens move from `<style data-harness-theme>` to the `[data-harness]` element, and a preset theme with `scope: "override"` now applies inside the shell. Read `CHANGELOG.md` § [2.4.0].
   - On 1.x → 2.x move all adapter imports from the root to those entries. The root and `/core` no longer need adapter peers, Next or Zod. `useShellEditorAI` uses the editor's root hook without the optional AI peers. `CHANGELOG.md` § [2.0.0] describes the move but still mentions an unavailable `/dev` entry.

3. **App wiring** — properties of the consumer app:
   - A workspace recipe at the screen root (`content` is mandatory; `header` too, except `landing`, which takes `header={null}`).
   - A shell manifest / policy config (density, contentWidth, navigationMode, motionPolicy, textScale, sidebarMode, shortcutHints).
   - `@reopt-ai/opt-ui/app.css` in global CSS when document policies (motion, text scale, shortcut hints) should take effect.
   - Adapters wired to your data engines wherever loading / empty / error chrome is needed.
   - From 2.2 supply the router's link component for client navigation. For sorted lists consume selected rows directly. Selection indices follow displayed order, so indexing the original rows can act on the wrong records.
   - Prefer `useShellPreferences()` for localStorage/cross-tab policy persistence and the Shell shortcut registry for global shortcuts; do not duplicate either layer in app code.

## Route to module docs

opt-shell ships **no** `dist/docs/`. Route to `shell-llms.txt` (agent guide) and `README.md`.

| Task signal | Read |
|---|---|
| Recipe decision tree, slot rules, policy | `shell-llms.txt` |
| Component / prop API, exports (`.`, `./core`, `./meta`, `./datagrid`, `./editor`, `./calendar`) | `README.md` §§ "Module map", "Which component do I need?", "Hooks" — before 2.5.1 its "Entry points" list omits the adapter entries, so trust the installed `package.json` |
| Slot rules, z-index, theme wiring | `README.md` §§ "Slot contract", "z-index scale", "Theme configuration" |
| Console top bar, shortcut help, read-only and sortable lists, grid height (2.1+) | `CHANGELOG.md` §§ [2.1.0] and [2.2.0], `dist/datagrid.d.ts` |
| Router link slot and selected rows (2.2+) | `README.md` § Getting Started, `CHANGELOG.md` § [2.2.0] |
| Secondary nav, icon rail, route links vs in-page tabs, right side panel (2.3+) | `CHANGELOG.md` § [2.3.0], `dist/index.d.ts` and `/meta` examples from 2.3.1 |
| Authoring audit / scoring | `@reopt-ai/opt-cli/audit` and opt-cli `README.md` § Harness Contracts. opt-cli needs Node 22.12+. Version 1.5.0 accepts opt-shell 1.x and 2.x. 1.4.4 peers on `^1.0.0`, so local npm installs beside 2.x fail with ERESOLVE. A standalone npx invocation can also lack the shell peer. Report that limitation if the audit cannot run. `opt harness doctor` flags a CLI ↔ runtime version mismatch whenever the two numbers differ. They are versioned separately, so do not change either to match. |
| Breaking changes per version | `CHANGELOG.md` |

For init, add the manifest, policy config and first workspace recipe. For upgrade, inspect the existing manifest, lockfile and adapter imports first. Keep the app's recipe and persisted preferences intact.

## Safety

- Never upgrade without an impact scan.
- Confirm before overwriting existing files.
- Apply breaking-change edits in logical groups, never bulk.
- Do not finish until `tsc --noEmit` passes.
- **Never commit** — do not commit or push without an explicit request.

## Verify

1. `npx tsc --noEmit` passes.
2. App boots into the chosen workspace recipe (`header` + `content` slots filled); policy applies, including expected `<html>` `data-density` / `data-motion` / `data-text-scale` / `data-shortcut-hints` attributes.
3. When present, test drawer fallback on narrow layouts and confirm selection after sorting.
4. (If an adapter is used) the grid, editor or calendar adapter, imported from `/datagrid` / `/editor` / `/calendar`, renders the peer's content with shell chrome (loading / empty / error states).
