---
name: data-project-config
description: |
  Manage reopt Data Project as Code with reopt-data definition commands. Use for project settings, retention, time zones, keyed error rules and alerts, environment-specific locks, drift and recovery. Triggers include "reopt-data definition push", "reopt-data.lock.json", "reopt-data/alerts.json", "데이터 프로젝트 설정 동기화", "보관 기간 변경", "오류 규칙 관리", "알림 설정 코드화". Event catalogues and TypeScript measurement models belong to data-event-catalog.
target: "@reopt-ai/data-cli"
targetMinVersion: "0.2.0"
---

# reopt Data Project as Code

Use for existing projects. This workflow is independent of SDK installation and event delivery.
For a delivery incident use `data-sdk-diagnose`. For event metadata and models use `data-event-catalog`.

## Scope and target

- Treat `--check`, `--dry-run` and inspection requests as read-only. No installs, file or marker edits,
  pull, import, unlink, apply or recovery writes. For these skill flags also skip project scripts and
  API calls. Report a local plan only. Carry the restriction into linked skills.
- Resolve `@reopt-ai/data-cli` in the workspace. Published 0.2.0 requires Node 22+ and ships
  `reopt-data definition`. Version 0.1.0 lacks this group. Read the installed `README.md` under
  “Project as Code”, “Environments” and “Project as Code concurrency”, plus relevant subcommand help.
  Use explicit `definition` commands to distinguish them from `event` and `model`.
  For requested setup, install from public npm with the repository's package manager. Remove only
  an obsolete project `@reopt-ai:registry=https://npm.pkg.github.com` line. Preserve other settings.
- Inspect trusted repository config, files, locks, CI and local edits. Confirm API origin, environment,
  project and directory before a remote call. A selected `--env` or `REOPT_DATA_ENV` sets the project.
  Shared files omit `projectId`. Otherwise file IDs precede supported `--project-id` and config defaults.
  Verify API overrides separately. Never redirect a production declaration to a test project.
- Remote commands require `REOPT_DATA_ORG_KEY` in a CI/server secret store. Login and project
  credentials cannot authorize this workflow. Never print, mint or rotate keys, ask another agent
  for them or put them in command arguments. Without a stored key, finish local checks and report
  remote operations as unverified.

## Pin only for adoption

Use `@reopt-ai/data-cli/dist/project-config-agent-rules.md` when present, else the bundled
`agent-rules.md`. The CLI's `dist/agent-rules.md` belongs to the event catalogue.
Insert one block in the consumer's `AGENTS.md` (fallback `CLAUDE.md`, otherwise create `AGENTS.md`).
Replace only the body on subsequent setup and preserve surrounding text. Stop and report malformed, nested or duplicate markers without editing.

```
<!-- BEGIN:reopt/data-project-config-agent-rules -->
…rules…
<!-- END:reopt/data-project-config-agent-rules -->
```

## Reconcile declarations

1. Inspect the definition directory (`./reopt-data`, `definition.dir` or `--dir`) and sibling
   `reopt-data.lock.json` or `reopt-data.<env>.lock.json`. Check for `<lock-path>.pending.json`
   before changing inputs. If present, follow recovery below.
2. For adoption or an authorized refresh, protect existing edits before `definition pull`.
   It writes `project.json`, `error-rules.json`, `alerts.json`, `.schemas/` and the lock.
   Preserve all of them together. Do not discard local changes via automatic `--force`.
3. Keep setting defaults explicit where they matter. Omitting a setting resets its value.
   Preserve error-rule evaluation order. Alert order is immaterial. Removing a managed key
   deletes that item on push. Unkeyed resources remain console-owned.
4. Only on authorized ownership changes, `definition import` assigns an existing item a key.
   `definition unlink` returns it to console ownership without deleting it. Both change server
   state and local files immediately without `--apply`. Reconcile both sides after interruption.
5. Declare destinations as `${env:NAME}`. Pull can write plaintext and alert import writes it.
   Inspect `secretsWritten`, replace literals immediately with references and avoid exposing them
   in diffs or logs. Missing variables stop diff, verify and push before sync with exit 3. Rotating a
   secret counts as a change because the lock hashes its resolved value. Keep declarations, schemas
   and lock together in version control.

## Plan, apply and recover

- Read `definition diff` for three-way changes and warnings. A successful diff can contain drift.
  Review the plan from `definition push` without `--apply`. Identify omissions, console edits,
  affected keys, grades, retention impact and the exact environment.
- Apply only a reviewed, authorized plan with `definition push --apply`. Metric-changing, expensive
  and destructive changes require `--yes`. Destructive plans also need `--allow-destructive`.
  Time zone changes and suppression or grouping edits can change metrics. Review rule order.
  Setting, reducing or clearing retention can purge rows. Require specific authorization for that risk.
- On conflicting edits or HTTP 409 preserve files and lock. Reconcile before retrying. Missing
  baselines require care before pulling over local work. Never automate `--force` or
  `--prune-imported`. The latter separately authorizes deleting imported keys.
- Push applies settings, rules and alerts atomically. After an uncertain result, preserve the private
  pending file and original files, lock, target, flags and environment values. Under the same write
  authorization rerun the identical apply command to recover its receipt before retrying. Stop on
  mismatch or repeated failure. Never commit pending or temporary files.
- Run `definition verify` for drift after sync and in requested CI gates. Exit 8 means drift.
  Report validation, auth and network errors separately. State target, files, plan, applied or
  recovered changes and unverified steps. Never commit without authorization.
