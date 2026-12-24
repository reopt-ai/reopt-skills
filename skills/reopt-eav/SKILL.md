---
name: reopt-eav
description: |
  Use for Reopt Brandapp EAV schema status, sync, pull, migrations and record pruning. Triggers include "reopt brandapp eav", "--delete-orphans", "브랜드앱 EAV 마이그레이션", "EAV 레코드 삭제". For workspace app tables use reopt-declarations.
requires:
  - reopt-cli
  - reopt-brandapp
---

# reopt EAV

For checks, review, `--check` or `--dry-run`, stay read-only across prerequisites. Skip marker writes, generated files, repairs and remote changes. Use only supported non-mutating previews within the authorized target.

Check the installed CLI's `README.md` and `reopt brandapp eav <cmd> --help` before scripting. For schema authoring see Step 6.

For Brandapp consumers, keep using `brandapp eav sync` despite the deprecation label. The suggested `workspace plan/apply` requires operator access. Confirm the selected service credential, environment and target before applying any change. For a workspace app's tables use `reopt-declarations` and the member's `reopt table` commands.

Load `reopt-cli` and `reopt-brandapp` first. Their shared agent-rules block (`<!-- BEGIN:reopt/cli-agent-rules -->`) covers this skill too. On adoption only, refresh it once through `reopt-cli`, preserving surrounding text.

## Step 1 — Command map (refer to `--help` for flags)

| Command | Purpose | Mutates server | Status |
|---|---|---|---|
| `eav status` (alias `st`) | Diff local schema vs server | – | stable |
| `eav sync` (alias `up`) | Apply diff + generate types | ✓ | stable — CLI 0.8.0 marks it deprecated, but see the note above |
| `eav pull` | Generate schema file from server | – | stable |
| `eav diff` | Render schema diff vs server as a markdown report (preview) | – | stable |
| `eav plan <name>` | Scaffold a new migration file (`--from-diff` auto-fills `up()` from the live diff) | – | stable |
| `eav migrate` | Apply pending migrations sequentially behind an advisory lock (`--dry-run` to preview) | ✓ | stable |
| `eav history` | Show pending / applied / drift / missing-file state | – | stable |
| `eav verify` | CI-friendly checksum validation against applied migrations | – | stable |
| `eav records list` / `get <id>` / `count` | Read records of one entity (`--entity <name\|id>`, `--filter '<AttributeFilter[] JSON>'`, `--auth-user`, `--sort` / `--order`, `--select`, `--limit` / `--page`) | – | 0.7.0 |
| `eav records delete-where` | Delete every record matching a filter — exit `7` for matches without `--force` | ✓ (data) | 0.7.0 |

## Step 2 — Recommended workflow

```bash
reopt brandapp eav status --json                       # 1. check drift; skip if no diff
reopt brandapp eav sync --dry-run --json               # 2. preview (review deletes carefully)
reopt brandapp eav sync --json                         # 3. apply
reopt brandapp eav sync --watch                        # during active schema work
```

Since 0.4.0 a mutating `eav sync` takes the same advisory lock as `eav migrate` (exit `10` on contention); a no-op sync skips the lock (0.5.0). `--timeout` / `--max-retries` now apply to `eav` commands (0.5.0).

`eav diff` (separate from sync) — use when a schema change needs review (PR comment, design doc, change-control ticket). Renders the diff as markdown, grouping deletes / required-field additions in their own sections. Does **not** apply the diff; pair with `eav sync` after sign-off.

## Step 3 — Destructive guardrail (`--delete-orphans` + safe-mode)

`--delete-orphans` permanently removes server-side attributes and their values. Since CLI 0.4.0 `eav sync` runs in **safe-mode**: destructive changes — orphan deletes, `isRequired`/`isUnique` promotions, and select/multiselect option removals — are **blocked with exit `7`** unless you also pass `--force`. Required order:

1. `reopt brandapp eav status --delete-orphans --json` — inspect every planned deletion.
2. Verify every deletion is intentional.
3. Confirm no application code still depends on those fields.
4. `reopt brandapp eav sync --delete-orphans --dry-run --json` — preview (safe-mode reports what would be blocked).
5. Only then `reopt brandapp eav sync --delete-orphans --force --json` — apply (`--force` bypasses safe-mode; without it the run exits `7`).

**Never run `--delete-orphans --force` blindly in automation.**

## Step 4 — File-based migrations (`plan` → `migrate` → `history` / `verify`)

File-based migrations under `./eav-migrations/` (override with `--dir <path>`). Use when you need ordered, reviewable change files instead of live `sync`.

- `eav plan <name>` scaffolds a new migration file; `--from-diff` auto-fills `up()` from the live server diff.
- `eav migrate` applies pending migrations sequentially behind an advisory lock — two pipelines cannot apply the same migration concurrently. Surface this when scripting multi-region rollouts. `--dry-run` previews without executing.
- `eav history` shows pending / applied / drift / missing-file state.
- `eav verify` is the CI step — fails when an applied migration's checksum drifts from the file on disk.
- Keep `defineMigration` from `@reopt-ai/brandapp-sdk/eav/migrate` for authoring. CLI 0.10+ owns execution. Avoid the SDK admin runner deprecated in 4.7.0-rc.18. Sync and migrate share the workspace lock with operator apply. On contention (10) or 503 `LOCK_UNAVAILABLE`, stop and recheck drift once locking is available.

## Step 5 — Records (data, not schema; CLI 0.7.0+)

`eav records` is the only `eav` group that touches **data**. `--entity` and each filter's `attributeId` take the respective entity or attribute **name or UUID** (the CLI resolves names and lists the known ones on a miss), so the generated `ATTRIBUTE_IDS` map is not needed by hand. `--limit` is capped at **100** (default 50) by the server and by `@reopt-ai/brandapp-sdk` 4.4+, which rejects a larger value before the request instead of silently truncating — page with explicit `--page` rather than asking for 200. Operators: `eq`, `neq`, `contains`, `gt`, `lt`, `gte`, `lte`, `is_null`, `is_not_null`, `after`, `before`, `in`, `not_in` (`in` / `not_in` need a non-empty array of ≤100 scalars — an empty list is rejected, so stop if the intended scope is empty). Requests whose filter cannot narrow via an index (e.g. `neq` / `not_in` over a large entity) are refused with 422 `QUERY_TOO_BROAD` — lead with `eq` / `in` / `--auth-user`.

```bash
reopt brandapp eav records count -e sessions -f '[{"attributeId":"expires_at","operator":"before","value":"2026-01-01"}]'
reopt brandapp eav records delete-where -e sessions -f '<same filter>'          # exits 7 if matched, 0 if none
reopt brandapp eav records delete-where -e sessions -f '<same filter>' --force  # deletes; reports matched vs deleted
```

## Step 6 — Route to docs

| Task signal | Read |
|---|---|
| Schema authoring (`defineEntity`, `defineSchema`), typed entity client | `@reopt-ai/brandapp-sdk/README.md` and `@reopt-ai/brandapp-sdk/docs/api-reference.md` |
| Migration runner internals, lock behavior | `reopt brandapp eav migrate --help`, `reopt brandapp eav verify --help` |
| `eav diff` output format / risk classification | `reopt brandapp eav diff --help` |
| Migration scaffolding (`--from-diff`) | `reopt brandapp eav plan --help` |
| Record filters, sort, projection, `delete-where` semantics | `reopt brandapp eav records <cmd> --help`; filter shape + `QUERY_TOO_BROAD` limits in `@reopt-ai/brandapp-sdk/docs/api-reference.md` § EAV Client |

## Lock file

`eav sync` writes `eav.lock` alongside the schema. **Commit `eav.lock`** so rename detection and stable ID mapping continue to work across machines and CI.

## Safety

- Inherit all `reopt-cli` rules.
- Preview `sync` and `migrate` with `--dry-run`. For record deletion the preview is the command without `--force`.
- `--delete-orphans` is the destructive switch; `--force` bypasses safe-mode (exit `7`) — follow Step 3 in order, never shortcut.
- `eav records delete-where` deletes **data**: always run it once without `--force`, read the match count, and never script `--force` against a filter you have not counted in the same run. Compare matched and deleted counts, since records can change between requests.
- Treat `eav verify` failures as merge blockers in CI.
