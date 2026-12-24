# This is NOT the opt-editor you know

`@reopt-ai/opt-editor` ships frequent breaking changes that may differ from your training data. Read `node_modules/@reopt-ai/opt-editor/dist/docs/` before writing or reviewing any editor code.

## Doc map

| Task                                                 | Read (under `dist/docs/`, start at `index.md`)                                |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| API (components, hooks, store, serialization, types) | `dist/docs/02-api/`                                                           |
| AI streaming integration                             | `dist/docs/02-api/04-ai-stream.md`, `dist/docs/03-recipes/03-ai-streaming.md` |
| Schema-only server catalog (2.2+)                    | `CHANGELOG.md` § [2.2.0], `dist/server.d.ts`                                  |
| Recipes (custom blocks, markdown, diff-review, …)    | `dist/docs/03-recipes/`                                                       |
| Getting started / troubleshooting                    | `dist/docs/01-getting-started.md`, `dist/docs/05-troubleshooting.md`          |

## Hard rules

- `@reopt-ai/*` installs from public npm — never add a GitHub Packages scope or token. Remove only the exact legacy project-level `@reopt-ai:registry=https://npm.pkg.github.com` entry; preserve unrelated registry/auth settings and ask before changing user/global npm config.
- Node 20+ and React 19+ required.
- AI SDK integration requires optional peers `ai >= 7` and `zod >= 3`; do not require them for non-AI editor usage.
- `EditorSpec` is the canonical content schema — do not hand-parse the stored JSON. Rich text lives in each element's `content` field, not `attrs`.
- In 2.0, import runtime Zod schema values from `@reopt-ai/opt-editor/schemas`; `/server` loads no zod at runtime and retains only related type exports (its `.d.ts` still imports `zod`, so `skipLibCheck: false` needs zod installed). `/ai-sdk` is client-only (`"use client"`): route handlers import `createEditorHandler` / `createEditorTools` / `defineCatalog` from `/server`.
- In 2.2+ keep `defaultCatalog` on the client. Import `serverDefaultCatalog` or rebuild custom schema data with `catalogFromSchema` from `@reopt-ai/opt-editor/server` for server handlers, prompts and tools. opt-shell 2.3 requires opt-editor `^2.2.0` when installed.
- Use at least 2.1.2 for Markdown imports to avoid an infinite loop on empty list items.
- Persist canonical V2 only. Migrate V1 `props` / rich-text `attrs.text` with a backup and dry run before upgrade; the README's `migrate-spec-v1-to-v2.ts` is a source-repo maintainer script, not present in the published tarball.
- `<Editor>` uses browser APIs (contentEditable/Selection) — it must live in a `"use client"` component (Next.js App Router). For RSC or server code call `specToHtml` / `specToMarkdown` from `@reopt-ai/opt-editor/server`; the root entry is a `"use client"` module, so the root `StaticRenderer` renders as a client component and the root `specToHtml` cannot be called from a Server Component (the README's "works as RSC" line is wrong). Don't swap them.
- `EditorMode` is `"stream" | "edit" | "diff"` — any exhaustive mode handling (e.g. `switch (mode)`) must cover the review-only `"diff"` branch or it silently breaks.
- Catalog block IDs are stable identifiers — renaming them is a breaking change for stored content.
- AI streaming requires a Vercel AI SDK–compatible endpoint. Don't roll your own SSE protocol.
- Apply breaking-change edits in logical groups (per category), never bulk.
