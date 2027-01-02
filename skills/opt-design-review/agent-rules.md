# This is NOT the opt-ui you know

`@reopt-ai/opt-ui` ships frequent breaking changes that may differ from your training data. Read `node_modules/@reopt-ai/opt-ui/dist/docs/` before writing or reviewing any UI code. It is missing only in the deprecated 1.16.0 — upgrade, and meanwhile use `npx @reopt-ai/opt-cli@1.3.3 component <Name>` and the package's `COMPONENT_CATALOG.md`. Never guess props.

## Doc map

| Task                                               | Read (under `dist/docs/`, start at `index.md`)                                                                              |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Doc index                                          | `dist/docs/index.md`                                                                                                        |
| Core and shell props                               | `dist/docs/02-components/`                                                                                                  |
| Charts and Blocks                                  | 4.1 ships empty visuals and surfaces pages. Read opt-charts `README.md` and `CHANGELOG.md`, or run `opt block view <slug>`. |
| Recipes (forms, dashboards, layouts)               | `dist/docs/03-recipes/`                                                                                                     |
| Theme, styling, design tokens                      | `dist/docs/04-theming.md`                                                                                                   |
| 2.0 and 3.0 import moves, FormStore                | `dist/docs/05-migration/`                                                                                                   |
| 4.x breaking changes and accent-solid theme tokens | Package `CHANGELOG.md` §§ [4.0.0] and [4.1.0]. The migration registry still stops at opt-ui 3.0.                            |

## Hard rules

- Never import from `packages/opt-ui/src/...` in consumer code — monorepo-internal paths.
- `<OptThemeProvider>` must wrap the app root, not individual routes.
- Tailwind CSS v4 only (`@import "@reopt-ai/opt-ui/tailwind.css"`, after `@import "tailwindcss"`); v3 stylesheets are not supported.
- Point `@source` at `@reopt-ai/opt-ui/dist`, or import `@reopt-ai/opt-ui/sources/<component>.css` for each component the app uses. Do not do both. With `sources`, add the file whenever a new component is used.
- Import `@reopt-ai/opt-ui/app.css` when app-frame behavior or opt-shell document policies (motion, text scale, shortcut hints) are used.
- `@reopt-ai/*` installs from public npm — never add a GitHub Packages scope or token. Remove only the exact legacy project-level `@reopt-ai:registry=https://npm.pkg.github.com` entry; preserve unrelated registry/auth settings and ask before changing user/global npm config.
- Node 20+ and React 19+ required for opt-ui; opt-cli 1.3.4+ needs Node 22.12+. Older runtimes are outside the published package contract.
- Check direct dependencies before moving to 4.x. opt-shell 2.3.1 and opt-devtool 1.0.2 require opt-ui `^3.2.0`, opt-workflow 0.1.4 requires `^4.0.0`. Inspect duplicate copies, provider boundaries and CSS. Never override across incompatible majors.
- On 4.x review Resizable arrays, refs and saved layouts, BreadcrumbEntry / ToastActionDef data types and ReactNode toast content. Move parent layout onto TabsRoot / DisclosureRoot where necessary. Recheck disclosure defaults, hover, focus, ARIA roles and CSS selectors.
- Import paths: `SidebarNav` / `RouteFocusManager` from `@reopt-ai/opt-ui/next` (2.0+); `SqlEditor` and its `SqlEditor*` types from `@reopt-ai/opt-ui/sql-editor` (3.0+); the SQL query workspace and replay player shells from the root or `/shells`; `CriteriaBuilder`, the `criteriaBuilder*` helpers, `splitSqlStatements` and the SQL placeholder helpers **only from the root** `@reopt-ai/opt-ui`. The old paths fail with TS2305.
- From 3.0 the root, `./core`, `./shells`, `./visuals` and `./query` import neither `next` nor CodeMirror: install `next` only for `/next` and the `@codemirror/*` peers only for `/sql-editor`. On 1.x the root and `./shells` import `next/*` and `import()` CodeMirror, which webpack / Turbopack resolve at build time — upgrade rather than work around it.
- The CodeMirror packages are **optional** peers of `/sql-editor` only; `@codemirror/commands` (`^6.11.1` from 2.0) supplies undo/redo and line numbers. Since 2.0 the types are structural, so `skipLibCheck: false` works without them.
- Match bundled opt-cli metadata and Blocks to the installed major (1.4.4 for opt-ui 4.0, 1.4.3 for 3.3, 1.4.0 for 3.0). `opt block` can use a newer signed remote registry. Set `OPT_REGISTRY_OFFLINE=1` for the bundled copy. Check peers and preview before adding. Run `block doctor` for installed Blocks and `harness doctor` for configured harnesses.
- Apply breaking-change edits in logical groups (per category), never bulk.
