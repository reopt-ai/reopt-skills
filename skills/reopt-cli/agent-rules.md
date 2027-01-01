# Reopt CLI

Use the installed `@reopt-ai/cli` package's `README.md`, `CHANGELOG.md` and `reopt <cmd> --help`. Its source-only docs and bundled plugin skills are separate from these rules.

For diagnostics, review, `--check` or `--dry-run`, skip setup and all writes, including rule refreshes. Use only supported previews. Stop on ambiguous targets or environment mismatches.

## Credentials and targeting

- Keep secrets, login codes, app-wide service JWTs and `~/.reopt/` out of client code, output and version control. Review executable `.reopt.config.mjs` before trusting it. Pass arguments as arrays.
- Use `reopt status --ping` to check the member session (0.11+). Prefer 0.11.1+ for the correct Studio host. Get workspace ids from `reopt workspace list`. Give writes an explicit `--workspace` where supported. It overrides `REOPT_WORKSPACE_ID` and the login default. A default is no access boundary.
- Brandapp EAV and sandbox commands use service credentials. Check the linked project and environment separately. `brandapp env use` edits .env.local and may leave credentials missing. The CLI reads .env. Keep unauthenticated `brandapp dev` local, especially with `--proxy-ai`.
- `workspace list/get` are ordinary lookups. RFC-0030 `workspace plan/apply/import/export/drift/rotate-secret` and MCP workspace planning require operator access. Never route consumers to them or ask for `workspace:admin`.

## Review writes

- **Brandapp schema** — see README § EAV (schema-as-code). Use `brandapp eav sync --dry-run` despite the operator-only replacement in help, or `migrate --dry-run` before migration. Inspect orphan deletion, required/unique promotions and option removal before authorizing `--force`. Respect workspace locks. For `records delete-where`, preview without `--force` (7 when matched), review the count and reuse the identical filter only when authorized. Empty `in` / `not_in` lists are invalid.
- **Member declarations** (0.11+) — README § Forms, Tables, Pipelines and Groups as code. Use `diff`, verify the resolved target and pin the revision on push. Import existing Studio forms and pipelines before managing them. Protect known form ids with `--expect-id`. Form batches can partially succeed. Publishing and destructive changes each need explicit intent.
- **CRM** (0.9+) — README § Customers (CRM). Preview imports with `--dry-run`, preserve idempotency keys and inspect every row. Omitted conflict policy can link existing contacts by email. Use `--on-conflict fail` to prevent it. Keep rosters masked, honor `pii`, limit audited unmasking to necessary single-record reads and never infer marketing consent.

## MCP

- Choose one overlapping server. Remote `https://mcp.reopt.ai` uses connector OAuth. Local `reopt mcp` uses the CLI session and adds checkout diagnostics. Both can mutate CRM. Discover authenticated `tools/list` and resolve ids via `reopt_workspace_list`. Never guess ids or silently select an ambiguous match.
- Remote CRM requires workspace binding and member permissions. `customer:read` covers reads, `customer:write` adds notes or queues proposals, `customer:manage` changes customers, links, tags, journeys and existing notes. Request re-consent for missing scopes. For feedback replies, check pending proposals first and leave approval to a human in Studio. A queued reply, note or social action still needs Studio approval. Social review can spend credits. Use the current post version and a human-confirmed URL for mark-published.
- Installed app reads depend on owner approval and separate app, order, production and sales scopes. Rediscover after permission changes. Never use another credential to route around a denial.
