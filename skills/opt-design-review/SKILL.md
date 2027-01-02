---
name: opt-design-review
description: |
  Review an existing @reopt-ai/opt-* design integration for broken imports, peer conflicts, theme and accessibility regressions, unsafe client/server boundaries, or upgrade risks across UI, shell, grid, editor, charts, calendar, chat, files, workflow and deck. Triggers include "opt-ui review", "opt design audit", "리옵트 디자인 시스템 점검", "opt 패키지 호환성 검토", "opt-ui 접근성 리뷰".
target: "@reopt-ai/opt-ui"
targetMinVersion: "3.0.0"
---

# Review an OPT design integration

`/opt-design-review` is **read-only by default**. Honor the requested app, diff or feature scope. `--check` and `--dry-run` always prohibit writes, even when combined with a fix request. Inspect local evidence only. Do not install dependencies, edit files or markers, run generators or build scripts, perform sync, or contact live services.

For implementation requests, use the matching package installer only for the requested changes. Keep unrelated versions and files intact. A request to review is insufficient to apply fixes.

## Establish what the app uses

1. Resolve actual versions per workspace from the lockfile and installed package manifests. Trace the app entry points, provider tree, CSS build inputs and imported subpaths. Check `exports`, engines, required and optional peers. Read the installed declarations when generated docs lag.
2. Use opt-ui 3.0+ as the reference for UI-specific checks. Skip those checks for standalone packages without opt-ui. A transitive dependency alone does not establish a requirement for host opt-ui setup.
3. Separate unsupported peer ranges from possible runtime effects. For example, opt-shell 2.3.1 pulls UI 3.x while opt-shell 2.4+ and opt-workflow 0.1.4+ pull UI 4.x. Check provider identity, overlay behavior and CSS scanning before calling coexistence a defect. Do not suggest a forced major override.

## Inspect the relevant paths

Paths are relative to each installed package. Skip unrelated rows. Use the installed version's `CHANGELOG.md` to gate findings.

| Package | Evidence and checks |
|---|---|
| opt-ui | `dist/docs/index.md`, `dist/docs/01-getting-started.md`, `dist/docs/04-theming.md`. Inspect Tailwind v4 source coverage (from 4.3 either the `dist` scan or `sources/*.css` for every component used, not both), import order, root OptThemeProvider and app.css policies. For 4.x read the changelog for Resizable state, tab and disclosure wrappers, renamed data types and changes to keyboard and ARIA behavior. |
| opt-shell | `shell-llms.txt`, `README.md`, adapter declarations and manifest. Check palette, adapter subpath peers, route links, responsive nav and interactions with global shortcuts. With sorted tables, trace selected records through each bulk action. |
| opt-cli | `README.md` §§ Harness Contracts and Block Registry. Compare vendored imports to the host version. A CLI catalog describes its own snapshot. A missing audit peer is a verification gap. |
| opt-datagrid | `dist/docs/02-api/01-props.md` and applicable `dist/docs/03-recipes/`. Check that every grid passes `getRowId` (required from 2.0) with a unique ID stored on the row (no index, number added while mapping rows, editable field or ID generated during render), virtualized drafts, server-only evaluators, stream conflicts and undo. Distinguish invalidation from model-generated data. |
| opt-editor | `README.md` § Input Contract, `dist/docs/02-api/05-serialization.md` and `dist/server.d.ts`. Inspect persisted schema migrations and keep client catalogs out of server handlers. |
| opt-chat | `README.md` §§ Styles, Optional peers and References. Check code-block CSS, `katex.css` where formulas can appear (2.5+), IME and draft recovery, tool approval and server authorization of referenced documents. |
| opt-calendar | `README.md` §§ Booking selector and Production readiness checklist. Check timezone handling, booking access, AI review and remote save behavior. |
| opt-charts | `README.md` §§ Install, Exports and Toggle series with an accessible legend. Check theme variables, dimensions, keyboard access, accessible names and missing data. |
| opt-filemanager | `README.md` §§ Connectors and Uploads that outlive the page. Check backend authorization, pagination, signed URLs and upload isolation between accounts. |
| opt-workflow | `README.md`, `dist/index.d.ts` and `dist/simulate.d.ts`. Check host persistence, sizing, stream subscription order and separation of real execution from simulation. |
| opt-deck | `README.md` §§ Install and host assets, Files and exports. Check runtime assets, controlled updates, format registration and concurrent edits. |

Trace keyboard focus through dialogs and drawers, Escape, disabled controls and shortcuts. Check whether theme switches cover portaled content. Report behavior requiring runtime evidence as unverified unless the request supplies a reproduction, trace or test.

## Shared opt-ui rules

Inspect only when the app uses opt-ui. Compare the consumer's `AGENTS.md` (fallback `CLAUDE.md`) with opt-ui's `dist/agent-rules.md` when present, otherwise this skill's `agent-rules.md`. The block is shared with `opt-ui-install`.

```
<!-- BEGIN:reopt/opt-ui-agent-rules -->
…content from source…
<!-- END:reopt/opt-ui-agent-rules -->
```

Only an explicit rules update outside read-only mode may write this block. Create `AGENTS.md` only if neither file exists. Append once or replace only the contents of a single intact marker pair. Report duplicates or malformed markers without rewriting them.

## Report

Lead with confirmed findings ordered by severity. Include the file and line, affected version, trigger, user impact, installed source, smallest fix and a focused verification step. Redact credentials, private documents and signed URLs. Separate assumptions, unavailable packages and unrun checks from defects. If no findings are supported, state what was covered and what remains unverified.
