---
name: opt-project-sync
description: |
  Link a reopt Creative (Builder) project to a repository using @reopt-ai/opt-cli. Inspect opt-project.json, preview or pull pages, resolve node document conflicts or push approved edits with opt project. Triggers include "opt project sync", "리옵트 크리에이티브 프로젝트 연결", "빌더 페이지 동기화", "노드 변경사항 푸시".
target: "@reopt-ai/opt-cli"
targetMinVersion: "1.4.4"
---

# Sync a Creative project

Use `/opt-project-sync` for Creative page documents. For registry Blocks use `opt-ui-install`. This workflow uses the `opt` binary, separate from the `reopt` CLI.

## Decide the direction before running commands

- Default to read-only inspection. For an ambiguous “sync” request report drift and recommended direction by page. Do not infer permission to overwrite local edits or upload pages.
- `--check` and `--dry-run` are read-only skill modes, even alongside write options. Never write files or markers, install dependencies, link, push or force. Use local evidence first. Only for an authorized remote comparison, run status or preview a pull with the installed CLI. The CLI itself supports `--dry-run` only on pull.
- For missing tooling, report the version needed. On requested setup use public npm and Node 22.12+. opt-cli 1.4.4 has an optional opt-shell 1.x peer that conflicts with 2.x. Version 1.5.0 accepts both. Project commands do not need a shell installation. Avoid forced dependency overrides.

## Trust and credentials

Read the installed opt-cli `README.md` § Project Sync and `opt project --help`, then check the selected subcommand's help. Resolve the intended repo, project ID, pages directory and origin first. Verify any existing `opt-project.json` before using it. Keep paths inside the intended repository and reject unexpected symlink destinations.

`link` uses `--origin`, then `OPT_PROJECT_ORIGIN`, then `http://localhost:5001`. Other commands use the saved origin. Confirm the trusted HTTPS origin before sending credentials. Keep remote credentials out of local tests. Use `OPT_PROJECT_TOKEN` from Creative project settings via the user's secret environment. It takes precedence over the legacy `OPT_PROJECT_COOKIE`. Never print credentials, request a session cookie, or put secrets in config or version control.

## Pin rules only on requested setup

For a requested link or explicit rules refresh outside read-only mode, prefer opt-cli's `dist/agent-rules.md`, otherwise this skill's `agent-rules.md`. Use `AGENTS.md`, fall back to `CLAUDE.md`, and create `AGENTS.md` only if neither exists. Insert once or replace only the block contents. Preserve outside text and report malformed or duplicate markers without rewriting them.

```
<!-- BEGIN:reopt/opt-cli-agent-rules -->
…content from source…
<!-- END:reopt/opt-cli-agent-rules -->
```

## Execute only the requested operation

| Intent | Procedure |
|---|---|
| Link | `opt project link <projectId> --origin <url> --pages-dir <dir>` writes `opt-project.json`. Reuse a matching link. From 1.5 relinking the same project and origin keeps the sync history, and changing project, origin or directory requires `--force`, which resets it. In 1.4.4 relinking can reset project-file tracking. Preserve local work and obtain explicit relink authorization. |
| Inspect | `opt project status --json` compares the last pull, local files and the remote manifest. Inspect file presence and actual diffs separately. A missing local file can appear up to date and a modified generated TSX can count as local drift. |
| Pull | Preview `opt project pull <slug> --dry-run --json` first. Review both page paths and project files. Even a single-page pull can write shared `theme.css` and `data-sources.json`. Apply only the requested scope. From 1.5 prefer `--atomic` in both the preview and the pull when pages and shared files must match: any blocked file fails the whole batch and nothing is replaced. Never use `--force` without explicit approval for affected overwrites. |
| Push | Only on explicit authorization to update the named remote pages, review changes to `<slug>.nodes.json`, then run `opt project push <slug> --json`. Omitted slugs target all pulled pages. A push regenerates local TSX and updates the ledger. Preserve hand edits first. There is no push dry run. |

Treat the node document as the source. Never edit `<slug>.generated.tsx` to make a remote change or hand-edit ledger hashes. Unsupported nodes can survive in the sidecar even when missing from TSX.

- For `remote-updated` or `not-pulled`, preview before pulling. For `local-modified`, distinguish node edits from generated-file drift. For `remote-missing`, preserve local files pending an explicit decision.
- On `conflict` or HTTP 409, preserve both versions, compare in a separate working copy and reconcile the node edits on a fresh base. Never force a pull as automatic conflict recovery.
- If an atomic pull was interrupted, keep `.opt-project-pull/` and confirm no `opt` command is running. Preview `opt project pull --recover --dry-run --json`, which works offline, and run it without `--dry-run` only after approval. Never delete the directory or its backups on your own.
- On 401 verify origin and token setup without exposing values. For 402 `plan_recheck_required` the owner can reopen Creative to refresh eligibility. `plan_upgrade_required` requires a plan with CLI sync.

## Verify

Inspect per-page results and `projectFiles.blocked`. Multi-page operations can partially succeed. After an authorized write, inspect changed files and rerun status. Reconcile ambiguous failures before any retry. Report what moved locally and remotely, unsupported node types and remaining conflicts. A canvas update does not publish a site.
