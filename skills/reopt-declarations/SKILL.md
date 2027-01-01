---
name: reopt-declarations
description: |
  Manage Reopt forms, workspace app table structure, Works pipelines, post groups and product groups as code with the member CLI. Use for "reopt form", "reopt table", "reopt pipeline", "reopt post-group", "reopt product-group", "reopt inventory", "reopt limits", "폼 선언", "앱 테이블 구조", "업무 파이프라인 동기화". For Brandapp EAV use reopt-eav.
target: "@reopt-ai/cli"
targetMinVersion: "0.11.0"
requires:
  - reopt-cli
---

# Reopt resource declarations

For checks, review, `--check` or `--dry-run`, stay read-only across prerequisites. Skip marker writes, generated files, repairs and remote changes. Use only supported non-mutating previews within the authorized target.

Load `reopt-cli`. On adoption only, refresh its shared `<!-- BEGIN:reopt/cli-agent-rules -->` block once. Use a member session with the specific editor permission. Runtime credentials, the operator's `workspace apply` and MCP tools cannot substitute for this workflow.

## Identify the target

1. Prefer CLI 0.11.1+ (fixes the default Studio host). Check `reopt status --ping` and `reopt workspace list`. Pass `--workspace <id>` for each supported command. Check the installed CLI's `README.md` sections below and `reopt <kind> <action> --help`.
2. Read `reopt limits` for plan constraints. A null limit means unlimited, null usage means unknown, and unavailable means the feature is excluded. For workspace managers, `reopt inventory --app <slug>` shows installation state, granted scopes, pending changes and resource counts. A null kind is unknown, an empty list is a real zero.
3. Match the resolved Studio host, workspace, brand and installation slug against the project's intended environment and any saved ids. Keep revisions and ids scoped to that target. Stop on a mismatch.

## Pick the declaration

Use the installed `@reopt-ai/workspace-sdk` entry below for authoring when available (all five helpers ship in 0.1.0-rc.43). Check its exports and types. Give the CLI the resulting JSON via `--file <path>` or stdin (`--file -`). Never pass executable TypeScript as the declaration file.

| CLI README section | Command and selector | SDK entry | Write permission |
|---|---|---|---|
| Forms as code | `form` with `--brand` | `/form-declaration` | Edit forms |
| Tables as code | `table` with `--app <installation-slug>` | `/table-declaration` | `eav:manage` |
| Pipelines as code | `pipeline` at workspace level | `/pipeline-declaration` | `works:write` |
| Groups as code | `post-group` or `product-group` with optional `--brand` | `/group-declaration` | `post:write` or `product:write` |

- **Forms** — `form list` shows only code-managed forms. For a Studio-only form, confirm its id in Studio or the bound brand’s inventory. Once adoption is authorized, run `form import <key> <formId>`, then `form pull <key>`. Extract `.declaration` from JSON output or use `--format table` for bare declaration JSON. Save target and revision separately. An unknown key can create a duplicate. For a known id, use single-declaration `diff` and `push` with `--expect-id`. Resolve `not_imported` or `form_mismatch` before continuing. A push writes the draft. Publish only when requested. Keep pages, branching, theme and notifications in Studio.
- **Tables** — these commands manage schema only. Avoid the stale machine `workspace:admin` example in the SDK. Use `renamedFrom` to retain values when renaming a column. Fix missing or duplicate values before tightening constraints. Removing a populated column deletes its values.
- **Pipelines** — import an existing Studio board by key and id. Order stages as the board should display them. Use `renamedFrom` to keep tasks attached. Removing a populated stage also requires `works:delete` and leaves those tasks unstaged. `release` returns a pipeline or form to Studio without deleting it.
- **Groups** — use `pull` for the target brand. The older `post-group list` spans workspaces. Omitting `--brand` targets unbranded groups. A new slug creates a new group. Leave custom fields absent or identical to the pulled definition (`FIELDS_NOT_SUPPORTED` blocks the whole push).

## Review, apply and verify

1. Read the current state with `list` or `pull`. Run `diff --format json` with the same target and file intended for push. Inspect affected records, submissions or tasks, unmanaged items and plan headroom. For a CI comparison add `--exit-code` (6 when different).
2. Apply only the requested changes. Bind `push --if-revision` to the reviewed revision when available (one form at a time). Exit 6 on push means refetch and compare again. Exit 7 means review the refusal. Use `--allow-destructive` only for a supported, explicitly authorized removal. A lock (10) requires waiting and a fresh comparison.
3. Table, pipeline and group batches are atomic within each request. Form batches are separate requests and may partially succeed. Inspect each result and retry only failed declarations after re-reading state. Run the same diff again and report any remaining drift. Verify publication separately from draft state.
