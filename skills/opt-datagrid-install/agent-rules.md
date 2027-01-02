# This is NOT the opt-datagrid you know

`@reopt-ai/opt-datagrid` ships frequent breaking changes that may differ from your training data. Read `node_modules/@reopt-ai/opt-datagrid/dist/docs/` before writing or reviewing any grid code.

## Doc map

| Task                                                           | Read (under `dist/docs/`, start at `index.md`)                                          |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| API reference (props, columns, editors, hooks, types)          | `dist/docs/02-api/`                                                                     |
| Column definition patterns                                     | `dist/docs/02-api/02-columns.md`                                                        |
| Recipes                                                        | `dist/docs/03-recipes/`                                                                 |
| Migration from glide-data-grid                                 | `dist/docs/04-migration/01-from-glide-data-grid.md`                                     |
| Upgrading from 1.x to 2.0                                      | `dist/docs/04-migration/02-v1-to-v2.md`                                                 |
| Getting started / troubleshooting                              | `dist/docs/01-getting-started.md`, `dist/docs/05-troubleshooting.md`                    |
| Large-grid performance / row-source design                     | `dist/docs/06-performance.md`, `dist/docs/07-design-columnar-source.md`                 |
| Toolbar (`/toolbar`)                                           | `dist/docs/index.md` → "Toolbar"                                                        |
| Row evaluation (`/evaluation`, server-only `/jev`, 1.7+)       | `dist/docs/02-api/06-evaluation.md`, `dist/docs/03-recipes/13-evaluation-quickstart.md` |
| Row split (1.8+) and generated tables (1.9+)                   | `dist/docs/03-recipes/16-row-split.md`, `dist/docs/03-recipes/17-ai-stream.md`          |
| Read-only lists, filters, grow columns and toolbar row heights | `CHANGELOG.md` §§ [1.10.0]–[1.11.0] and `README.md` § Toolbar                           |

## Hard rules

- `@reopt-ai/*` installs from public npm — never add a GitHub Packages scope or token. Remove only the exact legacy project-level `@reopt-ai:registry=https://npm.pkg.github.com` entry; preserve unrelated registry/auth settings and ask before changing user/global npm config.
- Node 20+ and React 19+ required.
- Use opt-ui CSS tokens when opt-ui is present; standalone fallbacks are supported. Don't override grid internals with raw colors.
- Import server-side streamed-invalidation helpers from `@reopt-ai/opt-datagrid/ai-stream`, the server-safe entry point, rather than crossing the client root boundary.
- For AI-generated tables from 1.9, pair server `/json-render` with client `/stream`. Keep the three json-render peers pinned together at 0.21.4. Preserve YAML newlines, review proposed changes and keep human edits on conflicts.
- Pass `getRowId` to every `DataGrid` and `ShellDataGridAdapter`; it is required from 2.0. Return a unique id stored on the row. Never use the row index, `row.id ?? index`, an editable field, an id numbered while mapping the rows (``id: `row-${i}` ``), or an id generated inside `getRowId` or during render. Only loading rows from `makePlaceholderRow` may use the index. See `dist/docs/04-migration/02-v1-to-v2.md`.
- Give expanding rows stable IDs. Hold split drafts above the grid because virtualization can unmount an expansion. Check opt-shell's peer range when using adapters.
- The value cache is bounded in 1.5+; tune `valueCacheMaxRows` (described in `dist/docs/02-api/01-props.md`) only after measuring the workload in `dist/docs/06-performance.md`.
- Import `@reopt-ai/opt-datagrid/jev` only in server code (it throws in a browser); never pass its API key through props, row data or a client bundle. Show evaluation scores only when the result `status` is `"success"`.
- Migration mode processes files **one at a time** — never bulk-rewrite multiple grids in one pass.
- Column IDs are stable identifiers — renaming them changes user state (column order, widths, visibility).
- Apply breaking-change edits in logical groups, never bulk.
