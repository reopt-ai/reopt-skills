---
name: opt-editor-install
description: |
  Install or upgrade @reopt-ai/opt-editor in a consumer app. Migrate EditorSpec storage, wire AI streaming with serverDefaultCatalog, or diagnose Markdown import, list styling and theme regressions.
target: "@reopt-ai/opt-editor"
targetMinVersion: "2.1.0"
---

# opt-editor Install

> This is NOT the opt-editor you know. Read `node_modules/@reopt-ai/opt-editor/dist/docs/` before writing code.

## When to apply

Consumer project depends on `@reopt-ai/opt-editor`. Triggers: "install", "init", "setup", "upgrade", "update" — with or without an `opt-` / `editor` prefix.

## Invocation

```
/opt-editor-install              # Auto-branch (missing → init, installed → upgrade)
/opt-editor-install --with-ai    # Init + AI streaming integration
/opt-editor-install 2.2.0        # Upgrade to a specific version
/opt-editor-install --dry-run    # Analyze only
```

## Step 1 — Pin agent rules into AGENTS.md / CLAUDE.md

Source: the module's own agent-rules file once it ships one (`@reopt-ai/opt-editor` does not, as of 2.2.0). Fallback: `agent-rules.md` bundled with this skill. Wrap content between:

```
<!-- BEGIN:reopt/opt-editor-agent-rules -->
…content from source…
<!-- END:reopt/opt-editor-agent-rules -->
```

Skip all edits in dry-run mode. Otherwise insert once or replace only the marked block.

## Step 2 — Consumer-side setup (this skill owns; docs cannot)

1. **Public npm registry** — no token or scoped `.npmrc` entry is required. Inspect the project `.npmrc` and `npm config get @reopt-ai:registry`; if the scope still resolves to GitHub Packages, remove only the legacy project entry `@reopt-ai:registry=https://npm.pkg.github.com`. Preserve unrelated registry/auth settings, and ask before changing user/global npm config.

2. **Prereqs** — Node 20+, React and React DOM 19. Keep the host package manager. AI integration uses optional peers `ai >= 7` and `zod >= 3`; do not install them for a non-AI editor. Since 2.1 a client that needs only `useEditorAI` imports it from the package root without either peer. Check the installed opt-shell peer range. It rose from `^2.1.0` in 2.0 to `^2.2.0` in 2.3.

3. **App wiring** — properties of the consumer app:
   - `import "@reopt-ai/opt-editor/styles.css"` at the app root.
   - Catalog file (`catalog.ts` or similar) — block-definition registry.
   - AI endpoint (when `--with-ai`): a Vercel AI SDK–compatible route.
   - From 2.2 import the schema-only `serverDefaultCatalog` from `@reopt-ai/opt-editor/server` in route handlers. For custom catalogs pass serialized schema data into `catalogFromSchema`. Keep the component-bearing `defaultCatalog` on the client.

4. **2.0 upgrade gate** — move runtime Zod schema values (`patchOpSchema`, `patchOpsArraySchema`, `createEditorOperationSchema`, catalog schema builders) from `@reopt-ai/opt-editor/server` to `/schemas`; type-only imports may stay on `/server`. `/ai-sdk` is a `"use client"` bundle for client hooks only — route handlers import `createEditorHandler` / `createEditorTools` / `defineCatalog` from `/server` (the 2.0.0 recipes that import them from `/ai-sdk` were wrong; 2.1.0 docs fix them). Before loading persisted V1 JSON, migrate `props` → `attrs` and rich-text `attrs.text` → canonical `content`, with a backup and a data-level dry run. The README's `bun packages/opt-editor/scripts/migrate-spec-v1-to-v2.ts` is a maintainer script run from a checkout of the source repo and is not shipped in the npm tarball; do not invoke it as a consumer command.

5. **2.1 → 2.2** — check selection styling and list markers under host resets. Use at least 2.1.2 when parsing Markdown with empty list items, which could hang earlier builds. Verify heading styles and explicit dark/light themes on 2.2 before keeping local CSS workarounds.

## Step 3 — Route to module docs

| Task signal | Read |
|---|---|
| Start here — doc index | `dist/docs/index.md` |
| Getting started / install / upgrade | `dist/docs/01-getting-started.md` |
| API (components, hooks, store, serialization, types) | `dist/docs/02-api/` |
| AI streaming integration | `dist/docs/02-api/04-ai-stream.md`, `dist/docs/03-recipes/03-ai-streaming.md` |
| Server-side catalogs for AI handlers, prompts and tools (2.2+) | `CHANGELOG.md` § [2.2.0] and `dist/server.d.ts`. The generated docs omit this entry's new catalog exports. |
| Markdown imports and empty lists | `dist/docs/03-recipes/04-markdown.md`, `CHANGELOG.md` § [2.1.2] |
| 2.0 canonical V2 storage migration | `README.md` § Input Contract (the one-shot source script itself is not published) |
| High-level AI ops / agent-mode tools (EditorOperation, OperationCompiler) | `dist/docs/03-recipes/08-editor-operations.md` |
| Diff-mode suggestion review (`mode="diff"`) | `dist/docs/03-recipes/09-diff-review-integration.md` |
| Recipes (basic, custom blocks, markdown, image, …) | `dist/docs/03-recipes/` |
| Troubleshooting | `dist/docs/05-troubleshooting.md` |

## Pipeline (auto-branch)

| # | Step | Init | Upgrade |
|---|---|---|---|
| 1 | Detect current state | ✓ | ✓ |
| 2 | Public-registry preflight + legacy override cleanup | ✓ | ✓ |
| 3 | Install / update package | ✓ | ✓ |
| 4 | CSS import check | ✓ | ✓ |
| 5 | Catalog generation | ✓ | – |
| 6 | Editor component generation | ✓ | – |
| 7 | Breaking-change edits | – | ✓ |
| 8 | Deprecated fixes (opt-in) | – | ✓ |
| 9 | 2.0 import/data migration gate + summary | – | ✓ |

Detailed procedure lives in module docs — start at `dist/docs/index.md`, then `dist/docs/01-getting-started.md`. Read before acting.

## Safety

- Never upgrade without an impact scan (run `--dry-run` first).
- Confirm before overwriting existing files.
- Apply breaking-change edits in logical groups — never bulk-apply.
- Do not finish until `tsc --noEmit` passes.
- Always provide a rollback path.

## Verify

1. `npx tsc --noEmit` passes, including server imports of runtime schemas from `/schemas`.
2. Editor mounts and `StaticRenderer` renders a stored canonical V2 `EditorSpec` (rich text in `content`) without console warnings.
3. An AI-enabled setup completes one streamed patch through the AI SDK v7 route.
