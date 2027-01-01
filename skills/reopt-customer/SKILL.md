---
name: reopt-customer
description: |
  Use for Reopt CRM customer search, registration, updates, links, tags, notes, journeys, masked lookup and batch imports via "reopt customer", "reopt cu" or connected CRM tools. Includes "리옵트 고객 등록", "고객 일괄 등록", "리옵트 고객 메모". For connector permissions use reopt-mcp.
target: "@reopt-ai/cli"
targetMinVersion: "0.9.2"
requires:
  - reopt-cli
---

# Reopt customers

Load `reopt-cli` for shared safety and CLI targeting. Its `<!-- BEGIN:reopt/cli-agent-rules -->` block is shared. Stay read-only for inspection, `--check` or `--dry-run`, including prerequisites. Skip pinning in these modes and on connector-only tasks. Never install or sign in just to inspect a request.

## Choose the surface

- CLI 0.9.2+ avoids the broken 0.9.0 install and fixes pagination. Read the installed `README.md` § Customers (CRM) and `reopt customer <command> --help`. Check the member session and explicit workspace. Do not use a Brandapp JWT.
- For an existing MCP connection use `reopt-mcp` to verify the bound workspace, member permissions, live schema and grants. Never infer access from CLI login. Stop on denial.
- On inspection, use masked reads only. Never mutate records, upload a roster for an offline check, or add notes to test access. Use a supported preview only for the intended workspace and authorized data.

## Identify, preview and verify

1. Use masked results. Request a single audited `customer get --unmask` only when required. Notes, feedback and search strings may contain private data. Resolve custom fields through `customer field list`. CLI `--attributes` uses field names, while MCP `customData` and segment conditions use attribute ids. On ambiguous names use the person's chosen id.
2. Before importing, run `customer import --file <path> --workspace <id> --dry-run` with the intended options. Use stable keys, required without email or phone. From 0.10 the workspace policy can link a unique email match even when help says “fail (default)”. To forbid linking, pass `--on-conflict fail` on both preview and apply. This overrides file defaults. Use `link` only when attaching to existing customers is intended. Never match by name.
3. A batch has at most 200 rows, one transaction each. Inspect per-row outcomes even on exit 3. Preserve successful keys on retry. Registration can trigger workflows and does not grant messaging consent. Prefer 0.9.2+ for `customer list --page-all` (25-row cap).
4. A direct note is a write. For a feedback reply, check pending proposals and queue a proposal for human Studio review. If unavailable, return a draft. Confirm identity, destination and change before linking, deleting or overwriting anything.
5. Report masked counts of created, linked, skipped, unresolved and failed rows as available. Inspect current state after a timeout. Retry only unresolved work with the original keys and conflict policy. Never echo input rows, private attributes or credentials.
