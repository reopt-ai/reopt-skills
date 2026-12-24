---
name: reopt-cli
description: |
  Use for reopt CLI authentication, customer CRM imports and management, Reopt MCP connectors, global flags, CI credentials and command selection. Load before reopt-brandapp, reopt-eav or reopt-declarations. Triggers include "reopt login", "reopt status", "reopt customer", "reopt cu", "리옵트 고객 등록", "고객 일괄 등록", "리옵트 MCP".
target: "@reopt-ai/cli"
targetMinVersion: "0.8.0"
---

# Reopt CLI

Resolve the actual `@reopt-ai/cli` installation (project, global or temporary). Read its `README.md` and `CHANGELOG.md` and run `reopt <command> --help`. The npm package omits the source checkout's `docs/`. Avoid deprecated 0.9.0 (missing peer on fresh installs). Prefer 0.11.1+ for session commands.

## Pin the shared rules

Use the installed CLI's `dist/agent-rules.md` if present, otherwise this skill's `agent-rules.md`. In the consumer's AGENTS.md (fallback CLAUDE.md), insert once or replace only the contents between these markers. Preserve all surrounding text. Downstream CLI skills reuse this block.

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
| CRM | `reopt customer --help` (alias `cu`, 0.9+) and README § Customers (CRM) |
| Interactive settings, automation | README § Preferences, § Shell completion, § Output and global flags, § Exit codes |
| MCP | README § MCP server, § Agent plugin (skills + MCP server), then discover the connected tools |
| Workspace provisioning | README § Workspace as code (RFC-0030), restricted as described below |

`workspace list/get` are ordinary session lookups. **`workspace plan/apply/import/export/drift/rotate-secret` require operator credentials** with `workspace:admin`. A workspace app cannot request this scope. Never route a consumer to this workflow or `reopt_workspace_plan`. For authorized operators, plan before apply and direct one-time OAuth and webhook secrets to protected storage (`--secrets-out`, avoid logging JSON).

## CRM operations

1. Use masked results. Request a single audited `customer get --unmask` only when required. Notes, feedback and search strings may contain private data. Resolve custom fields through `customer field list`. CLI `--attributes` uses field names, while MCP `customData` and segment conditions use attribute ids. On ambiguous names use the person's chosen id.
2. Before importing, run `customer import --file <path> --workspace <id> --dry-run` with the intended options. Use stable keys, required without email or phone. From 0.10 the workspace policy can link a unique email match even when help says “fail (default)”. To forbid linking, pass `--on-conflict fail` on both preview and apply. This overrides file defaults. Use `link` only when attaching to existing customers is intended. Never match by name.
3. A batch has at most 200 rows, one transaction each. Inspect per-row outcomes even on exit 3. Preserve successful keys on retry. Registration can trigger workflows and does not grant messaging consent. Prefer 0.9.2+ for `customer list --page-all` (25-row cap).

## MCP selection and authorization

- Register one server per context. The plugin's `mcp.json` selects `https://mcp.reopt.ai` (OAuth). The Studio alias can fail with `invalid_target`. Use `reopt mcp` (stdio, CLI session) for local doctor, schema validation and SDK inspection. Names overlap, including customer writes since 0.9. The bundled `skills/` are separate from these marker rules.
- Discover via authenticated `tools/list`, then use `reopt_workspace_list` for workspace ids. Tools vary by version, binding and installation. Prefer `structuredContent` when available, with JSON text as fallback. Resolve `input_required` / `unresolved` choices with the person. A choice does not authorize a destructive write.
- **Remote CRM** requires a bound workspace, current member permissions and separate OAuth grants. `customer:read` for reads, `customer:write` for adding a note or proposing a note/reply, `customer:manage` for registration, import, updates, relationship changes and note edits/deletes. On 403 `insufficient_scope`, use connector re-consent. Never switch to a broader credential to bypass a refusal.
- **Remote proposals** queue Studio review. Check `pendingProposals` before drafting feedback replies. A direct note addition is an immediate write. Social reads use `workspace:read`. `reopt_social_review_run` records a verdict and can spend AI credits without changing post status. For approval, cancellation or marking published, use the current `expectedVersion` and only a human-confirmed publication URL. Never report a queued proposal as applied or posted.
- **Installed app tools** are owner-approved reads. Use the bound connector with the relevant `mcp-app:read`, `mcp-order:read`, `mcp-production:read` or `mcp-sales:read` grant and rediscover after changes. See `@reopt-ai/workspace-sdk/docs/installation.md` where available. Report truncation and distinguish estimated dispatch from a promised date.

## Scripting

- Use argument arrays, `--no-interactive` and explicit `--format json`. Registry JSON preserves raw ids. `--page-all` streams NDJSON on paginated registry commands and defaults to ten pages. Check the command's actual pagination.
- Exit 1–5 cover API, auth, validation, config and internal errors. Read command help for 6–10 (drift, refusals, checksums or lock contention). Re-read state before retrying writes.
- Never print credentials, log login codes, commit `~/.reopt/` or expose secret-bearing files. Review executable `.reopt.config.mjs` before trusting it. Set `REOPT_TRUST_CONFIG=1` only for reviewed code in CI.
