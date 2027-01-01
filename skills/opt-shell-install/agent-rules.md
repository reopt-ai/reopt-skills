# This is NOT the opt-shell you know

`@reopt-ai/opt-shell` (formerly `@reopt-ai/opt-harness`) is the runtime product-frame layer between opt-ui and product screens. It ships frequent breaking changes that may differ from your training data, and **no** `dist/docs/` — read `node_modules/@reopt-ai/opt-shell/shell-llms.txt` and `README.md` before writing or reviewing any shell code.

## Doc map

| Task                                                                                                                     | Read                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| Recipe decision tree, slot rules, policy                                                                                 | `shell-llms.txt`                                                                           |
| Component / prop API, published exports (`.`, `./core`, `./meta`, `./datagrid`, `./editor`, `./calendar`)                | `README.md` + installed `package.json`                                                     |
| Authoring audit / scoring                                                                                                | `@reopt-ai/opt-cli/audit`; `npx @reopt-ai/opt-cli harness check` (also `test` or `doctor`) |
| Console and list grids (2.1), router links and selected rows (2.2), side panel, rail, subnavigation and route tabs (2.3) | `CHANGELOG.md` and the installed entry declarations                                        |
| Breaking changes per version                                                                                             | `CHANGELOG.md`                                                                             |

## Hard rules

- `@reopt-ai/opt-harness` was renamed to `@reopt-ai/opt-shell`; the `Harness*` components are now `*Workspace` / `Shell*`. Migrate the dependency before writing new code.
- `@reopt-ai/*` installs from public npm — never add a GitHub Packages scope or token. Remove only the exact legacy project-level `@reopt-ai:registry=https://npm.pkg.github.com` entry; preserve unrelated registry/auth settings and ask before changing user/global npm config.
- Use Node 20+, React and React DOM 19, and the required opt-palette peer. Read `dependencies` and `peerDependencies` in the installed `node_modules/@reopt-ai/opt-shell/package.json` for the supported ranges. opt-ui is a direct dependency: when the host's opt-ui falls outside that range, the package manager installs a second copy with its own theme and provider contexts. Keep one copy (`npm ls @reopt-ai/opt-ui`).
- From 2.0 import adapters through `@reopt-ai/opt-shell/datagrid`, `/editor` and `/calendar`. Each needs its optional peer (opt-datagrid, opt-editor, opt-calendar) in the range the installed manifest gives.
- With sortable grids use `onSelectedRowsChange` from 2.2. Selection indices refer to the displayed order. Use `ShellSectionTabs` for route links from 2.3 and opt-ui Tabs for panels on one screen.
- Authoring checks live in opt-cli. opt-shell exports neither `/audit` nor `/dev`. The audit needs opt-shell as a peer of opt-cli. Check that the installed CLI's `peerDependencies` range covers your opt-shell and upgrade the CLI if it does not. A standalone CLI missing that peer cannot complete the harness audit.
- Every workspace recipe requires `content`; all but `landing` also require `header` (`LandingWorkspace` still types `header` as required — pass `header={null}`). Other slots are recipe-specific.
- Pick a recipe via the decision tree in `shell-llms.txt`; for full-viewport tools use `ShellFullscreenToolSurface`, not a workspace recipe.
- `ShellProvider` 1.1 applies density/motion/text-scale/shortcut-hint policy on `<html>` by default; import opt-ui `app.css` so document policies have CSS effects. The motion default is `system`, not `reduced`.
- Use `useShellPreferences()` for persisted/cross-tab policy overrides and the Shell shortcut registry for global shortcuts; don't rebuild those layers per app.
- opt-shell consumes opt-ui tokens directly — don't override chrome with raw colors.
- Apply breaking-change edits in logical groups, never bulk.
