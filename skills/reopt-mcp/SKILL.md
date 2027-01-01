---
name: reopt-mcp
description: |
  Connect or diagnose the Reopt MCP server, connector OAuth, stdio, tool discovery, insufficient_scope, installed app reads, proposals and social review. Use for "Reopt MCP", "리옵트 MCP", "리옵트 커넥터 권한", "리옵트 피드백 답변". For CRM operations use reopt-customer.
---

# Reopt MCP

For remote use, an existing connector and its live schema are sufficient. For local stdio, consult `reopt-cli`, the installed CLI's `README.md` § MCP server and § Agent plugin, and `mcp.json` for the plugin default. The CLI's MCP fast path starts the server even with `--help`.

## Read-only discovery

For diagnostics, `--check` or `--dry-run`, stay read-only and inspect existing configuration with secrets redacted. Use only authorized discovery and reads. Skip marker changes, registration, OAuth renewal, writes, proposals and billable reviews. Never log bearer tokens or authorization codes. If disconnected, explain the human sign-in or approval step.

## Choose the connection and verify permission

- Register one server per context. The plugin's `mcp.json` selects `https://mcp.reopt.ai` (OAuth). The Studio alias can fail with `invalid_target`. Use `reopt mcp` (stdio, CLI session) for local doctor, schema validation and SDK inspection. Names overlap, including customer writes since 0.9. The bundled `skills/` are separate from these marker rules.
- Discover via authenticated `tools/list`, then use `reopt_workspace_list` for workspace ids. Tools vary by version, binding and installation. Prefer `structuredContent` when available, with JSON text as fallback. Resolve `input_required` / `unresolved` choices with the person. A choice does not authorize a destructive write.
- **Remote CRM** requires a bound workspace, current member permissions and separate OAuth grants. `customer:read` for reads, `customer:write` for adding a note or proposing a note/reply, `customer:manage` for registration, import, updates, relationship changes and note edits/deletes. On 403 `insufficient_scope`, use connector re-consent. Never switch to a broader credential to bypass a refusal.
- **Remote proposals** queue Studio review. Check `pendingProposals` before drafting feedback replies. A direct note addition is an immediate write. Social reads use `workspace:read`. `reopt_social_review_run` records a verdict and can spend AI credits without changing post status. For approval, cancellation or marking published, use the current `expectedVersion` and only a human-confirmed publication URL. Never report a queued proposal as applied or posted.
- **Installed app tools** are owner-approved reads. Use the bound connector with the relevant `mcp-app:read`, `mcp-order:read`, `mcp-production:read` or `mcp-sales:read` grant and rediscover after changes. See `@reopt-ai/workspace-sdk/docs/installation.md` where available. Report truncation and distinguish estimated dispatch from a promised date.

## Completion

Use `reopt-customer` for CRM changes. For feedback replies, stop at a pending proposal for human approval in Studio, or leave a draft when the proposal tool is absent. Do not approve on behalf of the user. Report the binding, tool, result, pending approvals and unresolved choices without personal data. Never invoke operator-only workspace provisioning for consumers.
