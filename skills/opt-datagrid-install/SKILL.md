---
name: opt-datagrid-install
description: |
  Install, tune or migrate @reopt-ai/opt-datagrid, including glide-data-grid, ag-grid, react-data-grid and MUI migrations. Covers split rows, valueCacheMaxRows, row evaluation and AI tables. Triggers include "데이터그리드 설치", "AG Grid에서 opt-datagrid로 이전", "리옵트 그리드 성능 개선".
target: "@reopt-ai/opt-datagrid"
targetMinVersion: "1.7.0"
---

# opt-datagrid Install

**Read-only mode** applies to `--check`, `--dry-run`, `verify` and analysis-only requests, even alongside write options. Inspect local files and report gaps, planned changes and unverified checks. Do not write files or markers, install packages, run generators or contact services. Stop before applying setup or verification steps.

For requested changes, edit only the selected app and preserve unrelated work. Keep troubleshooting and examples scoped to the request.

Read `node_modules/@reopt-ai/opt-datagrid/dist/docs/` before writing code.

## Invocation

```
/opt-datagrid-install                  # Auto-branch (missing → init, installed → upgrade)
/opt-datagrid-install install          # Explicit install only
/opt-datagrid-install verify           # Verify existing installation
/opt-datagrid-install --upgrade        # Explicit upgrade
/opt-datagrid-install --check          # Analyze only
/opt-datagrid-install --target=2.2.0   # Pin a specific version
/opt-datagrid-install migrate          # Convert existing grid usage
/opt-datagrid-install migrate <file>   # Convert a single file
/opt-datagrid-install migrate --dry-run
/opt-datagrid-install example <pattern>
```

## Pin rules during installation or upgrade

Use the installed package's `dist/agent-rules.md` when present, otherwise this skill's `agent-rules.md`. Prefer the consumer's `AGENTS.md`, fall back to `CLAUDE.md`, and create `AGENTS.md` only if neither exists. Insert once or replace only the block contents. Preserve outside text and report malformed or duplicate markers without rewriting them.

```
<!-- BEGIN:reopt/opt-datagrid-agent-rules -->
…content from source…
<!-- END:reopt/opt-datagrid-agent-rules -->
```

## Consumer setup

1. **Public npm registry** — no token or scoped `.npmrc` entry is required. Inspect the project `.npmrc` and `npm config get @reopt-ai:registry`; if the scope still resolves to GitHub Packages, remove only the legacy project entry `@reopt-ai:registry=https://npm.pkg.github.com`. Preserve unrelated registry/auth settings, and ask before changing user/global npm config.
2. **Prereqs** — Node 20+, React and React DOM 19. Keep the host package manager.
3. **Import path** — use the published package entry points; an npm install needs no `tsconfig.json` path alias. Remove aliases into monorepo `packages/opt-datagrid/src` paths.
4. **Theme** — opt-datagrid reads opt-ui CSS tokens when present and has standalone fallbacks. Run `/opt-ui-install` only when the project wants the shared design-system theme; do not make opt-ui a requirement for a standalone grid.
5. **Chrome (1.6+)** — column visibility, row density, and fullscreen ship as `DataGridToolbar` / `useDataGridToolbar` from the dedicated `@reopt-ai/opt-datagrid/toolbar` entry point (controlled or uncontrolled, with locked identity columns). Wire it instead of hand-building toolbar state; column hooks cover resize / reorder / visibility chrome.
6. **Sizing** — `height` defaults to `420` and the grid does **not** fill its container when it is omitted; pass an explicit height or a measured container size. Row backgrounds from `getRowThemeOverride` are plain CSS applied through the `--opt-surface` custom property, not `DataGridTheme` keys (docs corrected in 1.6.1 — older getting-started text said the opposite).
7. **Row evaluation (1.7+)** — `useDataGridRowEvaluation` comes from the client entry `@reopt-ai/opt-datagrid/evaluation`. `createDataGridJevEvaluator` from `/jev` is **server-only** (it throws `configuration` in a browser and calls an external evaluation API): call it from a route handler or server action behind `import "server-only"`, keep its API key in server env — never in grid props, row data or a client bundle — and ask before wiring a third-party evaluation call into a customer app.
8. **Adapter peers** — check opt-shell's optional peer range before changing either dependency. opt-shell 2.5 and opt-deck 1.3 accept `^1.12.0 || ^2.0.0`. Earlier releases accept only 1.x, so upgrade them together with the grid to 2.0 or npm fails with `ERESOLVE`.
9. **Row split (1.8+)** — use persistent row IDs and keep drafts above the virtualized grid so scrolling cannot discard local edits. Reserve `height="auto"` for small nested grids. Enable `keyboardFlow.imeInput` deliberately because its hidden input changes screen-reader focus.
10. **AI tables (1.9+)** — use `/json-render` on the server and `/stream` on the client. For the full pair install `@json-render/core`, `@json-render/directives` and `@json-render/yaml` at exactly `0.21.4`, plus `yaml ^2.8.2` and `zod ^4.3.6`. Ordinary grids and invalidation-only `/ai-stream` need none of them.
    - Preserve newline-only chunks through the transport. The recipe calls out BrandApp SDK versions before 4.7.0-rc.10. Limit prompt samples to authorized fields, keep model edits to existing values reviewable and preserve human edits on conflict.
11. **Row IDs (required from 2.0)** — pass `getRowId` to every `DataGrid`, including read-only grids, grids inside `renderRowExpansion` and opt-shell's `ShellDataGridAdapter`. Without it 2.0 fails type checking and throws at runtime. Return a unique ID stored on the row that never changes, such as `getRowId={(row) => String(row.id)}`. Pass the same function to `useDataGridRemoteDataSource`.
    - Never use the row index, including as a fallback (`row.id ?? index`), a field that can be edited in the grid, an ID numbered while mapping the rows (``id: `row-${i}` ``), or an ID generated in `getRowId` or during render. Only `makePlaceholderRow` may build IDs from the index, such as `loading-${rowIndex}`, because unloaded rows have no ID yet.
    - For rows without an ID, create a key once when they enter state and keep it through edits. With server rendering, create it on the server and send it with the rows. For new rows that get a server ID later, return a separate `key` that never changes and update only `id`. For combined IDs use `(row) => JSON.stringify([row.orderId, row.lineNumber])`.
    - From 2.1 the cursor, range and selected rows follow these IDs when rows move, and selection callbacks also fire then. Remove app code that corrects the indices itself. Selected rows that leave the page or filter are deselected, so store row IDs in the app to keep them.

## Route to module docs

| Task signal | Read |
|---|---|
| Start here — doc index | `dist/docs/index.md` |
| Getting started / install / upgrade | `dist/docs/01-getting-started.md` |
| Props, columns, editors, hooks and types | `dist/docs/02-api/` and `dist/index.d.ts`. Some recent props appear only in the declarations and changelog. |
| Toolbar chrome (`@reopt-ai/opt-datagrid/toolbar`) | `dist/docs/index.md` → "Toolbar" (`dist/docs/02-api/04-hooks.md` does not cover it) |
| Column patterns, checkbox cells changed by one click or Space (`toggleOnClick`, 2.2+) | `dist/docs/02-api/02-columns.md`, `dist/docs/02-api/03-editors.md` |
| Recipes (basic / editable / remote-data) | `dist/docs/03-recipes/` |
| Migration from glide-data-grid, or from 1.x to 2.0 | `dist/docs/04-migration/01-from-glide-data-grid.md`, `dist/docs/04-migration/02-v1-to-v2.md` (2.0+) |
| Troubleshooting, including missing `getRowId` and selection changes (2.1+) | `dist/docs/05-troubleshooting.md` |
| Large-grid performance / value caching (`valueCache`, `valueCacheStrategy`), future row-source design | `dist/docs/06-performance.md`; `valueCacheMaxRows` is only in `dist/docs/02-api/01-props.md`. Design boundary: `dist/docs/07-design-columnar-source.md` |
| Row evaluation (1.7+) | `dist/docs/03-recipes/13-evaluation-quickstart.md` → `dist/docs/02-api/06-evaluation.md` |
| Expandable split rows, nested editing and IME input (1.8+) | `dist/docs/03-recipes/16-row-split.md`, `CHANGELOG.md` § [1.8.0] |
| Streamed invalidations vs model-written tables | `README.md` § AI stream invalidations for `/ai-stream`. For generated tables use `dist/docs/03-recipes/17-ai-stream.md` (1.9+). |
| Read-only focus, marker labels and filters (1.10.x), column grow, row lines and header menus (1.11+) | `CHANGELOG.md` §§ [1.10.0]–[1.11.0], `dist/docs/02-api/02-columns.md` and `README.md` §§ Toolbar, Advanced hooks |
| Embedded list look (`DataGridTheme` `frameBorderColor` / `columnBorderColor` / `borderRadius` / `boxShadow`; 1.7+) | `README.md` § "Embedded list appearance" — not in `dist/docs/` |
| Theme integration (opt-ui tokens) | `@reopt-ai/opt-ui/dist/docs/04-theming.md` |

## Mode selection

- For install, verify peer compatibility, theme and imports before generating a requested example.
- For upgrade, scan breaking changes first. Before 2.0, list every grid and adapter without `getRowId` and every ID built from an index, including in data code that maps rows. Type checking and the development check miss numbered IDs, and JavaScript files need a search. Apply deprecated cleanup only on request.
- For migration, compare source behavior file by file, including row IDs and selection. Carry over the source's row ID logic, but adapt its signature: AG Grid's `getRowId` receives `{ data }`, and react-data-grid calls it `rowKeyGetter`. Verify mode only reports findings.

## Safety

- Scan for affected code before an upgrade.
- **Migrate processes files one at a time** — convert one, wait for approval, then continue.
- Apply breaking-change edits in logical groups, never bulk.
- Do not finish until `tsc --noEmit` passes.
- **Never commit** — do not commit or push without an explicit request.

## Verify

1. `npx tsc --noEmit` passes.
2. Grid renders with either opt-ui tokens or the supported standalone fallbacks (no raw-color overrides of grid internals).
3. Every grid has a `getRowId` that follows the row ID rules above. For editable grids, sort or refetch during an edit and confirm that the edit and undo stay on the same row (1.12+).
4. For split rows test draft retention after scrolling away. For generated tables test conflict review and undo while preserving local edits.
5. (Migrate) the converted file renders the same rows + columns as the source; spot-check sorting / selection / editing.
