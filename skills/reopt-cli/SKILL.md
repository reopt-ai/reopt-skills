---
name: reopt-cli
description: |
  Use for Reopt CLI authentication, workspace selection, CI tokens, global flags and command discovery. Triggers include "reopt login", "reopt status", "리옵트 CLI 로그인", "리옵트 워크스페이스 선택". Load as shared context for CLI commands. Delegate CRM tasks to reopt-customer and connectors to reopt-mcp.
target: "@reopt-ai/cli"
targetMinVersion: "0.8.0"
---

# Reopt CLI

For inspection, review, `--check` or `--dry-run`, stay read-only throughout dependent skills. Skip marker writes, installs, login, refresh, repairs, token minting and mutations. These are skill modes. Only pass flags supported by that command. If a preview contacts a server or changes local state, explain it and check the scope first.

Resolve the actual `@reopt-ai/cli` installation (project, global or temporary). Read its `README.md` and `CHANGELOG.md` and consult `reopt <command> --help` for ordinary commands. The `mcp` entry starts stdio even with help flags. The npm package omits the source checkout's `docs/`. Avoid deprecated 0.9.0 (missing peer on fresh installs). Prefer 0.11.1+ for session commands.

## Pin the shared rules

On adoption or requested refresh only, use the installed CLI's `dist/agent-rules.md` if present, otherwise this skill's `agent-rules.md`. In the consumer's AGENTS.md (fallback CLAUDE.md), insert once or replace only the contents between these markers. Create AGENTS.md if both files are absent. Preserve all surrounding text. Report incomplete or duplicate markers and leave them unchanged. Downstream CLI skills reuse this block.

```
<!-- BEGIN:reopt/cli-agent-rules -->
…rules…
<!-- END:reopt/cli-agent-rules -->
```

## Choose the credential and target

- **Member session** — see README § Authentication and § Status and diagnostics. Use `reopt login` for browser approval and `reopt status --ping` before writes. From 0.11, check `auth.session` for valid, rejected (sign in again) or unreachable (check connectivity and host). 0.11.1 corrects the old homepage host to `https://studio.reopt.ai`. Inspect explicit `REOPT_CLI_SERVER` overrides if session commands return 404. `reopt logout` attempts server revocation. Check warnings. `--all` also removes stored Brandapp credentials.
- **Workspace selection** — get ids from `reopt workspace list`. On 0.11+ commands that support it, `--workspace` wins over `REOPT_WORKSPACE_ID`, then the login default. Pass the intended id explicitly for writes. The default does not restrict account access or select a workspace in MCP.
- **Brandapp** — for EAV, token minting and sandbox operations check the actual service credentials, link and `--env`. A CLI login alone grants none of these. See README § Environment variables. Keep the SDK's `REOPT_BASE_URL` separate from the session server.
- **CI** — `reopt token mint --help` for a short-lived Brandapp JWT. Capture `--quiet` output directly into protected `BRANDAPP_CLIENT_TOKEN` with shell tracing disabled. Use the minimum scopes. Even a scoped JWT grants app-wide access within those scopes. Keep it on the server and authorize each end user's actions there.

## Route to installed docs

| Task | Route |
|---|---|
| Linking, doctor, local dev, sandbox | `reopt-brandapp` and README § Brandapp setup, § Local dev server, § Sandbox environments |
| Brandapp schema, migration, record operations | `reopt-eav` and README § Schema-as-Code, § EAV (schema-as-code) |
| Forms, app table structure, Works pipelines, post/product groups, inventory, limits | `reopt-declarations` (0.11+ member session) |
| CRM | `reopt-customer` and `reopt customer --help` (alias `cu`, 0.9+) and README § Customers (CRM) |
| Interactive settings, automation | README § Preferences, § Shell completion, § Output and global flags, § Exit codes |
| MCP | `reopt-mcp` and README § MCP server, § Agent plugin (skills + MCP server), then discover the connected tools |
| Workspace provisioning | README § Workspace as code (RFC-0030), restricted as described below |

`workspace list/get` are ordinary session lookups. **`workspace plan/apply/import/export/drift/rotate-secret` require operator credentials** with `workspace:admin`. A workspace app cannot request this scope. Never route a consumer to this workflow or `reopt_workspace_plan`. For authorized operators, plan before apply and direct one-time OAuth and webhook secrets to protected storage (`--secrets-out`, avoid logging JSON).

For existing CRM and MCP requests, use the dedicated workflow above. If installed alone, use the matching README section and the shared rules. Keep output masked, preview imports, and confirm the target and permissions before writes.

## Scripting

- Use argument arrays, `--no-interactive` and explicit `--format json`. Registry JSON preserves raw ids. `--page-all` streams NDJSON on paginated registry commands and defaults to ten pages. Check the command's actual pagination.
- Exit 1–5 cover API, auth, validation, config and internal errors. Read command help for 6–10 (drift, refusals, checksums or lock contention). Re-read state before retrying writes.
- Never print credentials, log login codes, commit `~/.reopt/` or expose secret-bearing files. Review executable `.reopt.config.mjs` before trusting it. Set `REOPT_TRUST_CONFIG=1` only for reviewed code in CI.
