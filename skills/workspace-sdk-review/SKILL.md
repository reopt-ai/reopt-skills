---
name: workspace-sdk-review
description: |
  Audit an existing @reopt-ai/workspace-sdk integration for staff access, machine credentials, public forms, webhooks, app tables, customer order and quote links or Bridge printing. Use for "workspace SDK review", "audit createConnectClient", "workspace permissions audit", "워크스페이스 SDK 점검", "직원 권한 검토" or "리옵트 주문 연동 리뷰". For kit deployment issues use workspace-kit-connect. For Brandapp accounts use brandapp-sdk-review.
target: "@reopt-ai/workspace-sdk"
targetMinVersion: "0.1.0-rc.43"
---

# Workspace SDK review

## Inspect without changing the project

Reviews are **read-only by default**. `--check` and `--dry-run` always mean report only, even if fixes are also requested. Inspect existing files only. Do not write files or markers, install, execute project or CLI commands, start services, issue tokens, call APIs or change keys. Keep linked skills read-only. Never include secret values, customer links or personal data in a finding.

Compare the consumer's `AGENTS.md` (fallback `CLAUDE.md`) with the installed `dist/agent-rules.md`, otherwise the bundled `agent-rules.md`. Report a missing, stale, malformed or duplicate block between `<!-- BEGIN:reopt/workspace-sdk-agent-rules -->` and `<!-- END:reopt/workspace-sdk-agent-rules -->`. Only if explicitly asked to sync rules in write mode, use the marker step in `workspace-sdk-install` and preserve all surrounding text.

## Establish the version and caller

- Resolve the package used by the app from its manifest, lockfile and installed `package.json`. Check Node 20+, ESM, selected exports and their actual optional peer imports. Use the peer map in `workspace-sdk-install` for rc.43. Inspect the app's direct dependency separately from any compatibility re-export through Brandapp SDK.
- The baseline is 0.1.0-rc.43. On earlier versions, report the version gap and verify each feature against the installed `CHANGELOG.md` and export declarations. In particular, Brandapp SDK 4.7.0-rc.40 pins workspace-sdk rc.40. Quote PDFs arrived in rc.41, seller brand on customer quotes in rc.42, and Bridge print tickets in rc.43.
- Resolve the docs below inside the **installed** `@reopt-ai/workspace-sdk/`. If unavailable, flag the missing evidence. Never infer production approval or a working login from emulator tests.

## Review the relevant paths

Trace each route from the initiating actor to its server handler and credential. Treat code matches as leads. Check only the features the app uses.

### Installation and staff access

| Check | Evidence and route |
|---|---|
| Installation | In `docs/installation.md`, match environment, kind, brand and approved clients. A console installation is owner-managed. A signed request alone does not mean approval. External AI tools need approval, connector scopes and member permissions. |
| Machine credential | In `docs/machine.md`, check server-only private keys, public-only JWKS, rotation order, audience, client purpose and explicit scopes. Flag shared secrets for workspace installations and keys reused across environments. |
| Staff login | In `docs/workspace.md` under Staff sign-in, check the registered callback, per-user server token and cookie rotation. For Next.js, `refreshInProxy` must propagate the request cookie and all response cookies. A Server Component cannot persist a refresh. |
| Authorization | Under Permissions, compare `/permissions` rules with the actor's current role and scopes. For Works, staff need delegated `workspace:read` or `workspace:write` and corresponding Works permission. A machine brand binding does not restrict staff. On denial never fall back to machine credentials. |
| App tables | Under The app's own tables, check staff row permissions separately from machine `tables:read`. Disregard the rc.43 schema example requesting `workspace:admin`. Workspace apps cannot request it. Use `reopt-declarations` with a member session for structure. |

### Public sites and business operations

- **Forms** — `docs/forms.md`. Check direct browser submissions against the intended Studio origin, published field names, consent IDs, uploads and error handling. Server relays pool visitor IPs. For a Studio draft or publication, review the declaration and target with `reopt-declarations`.
- **Customer links** — `docs/workspace.md` under Taking orders and Quotes. Use separate server-side tokens scoped to `orders:submit` alone or `quotes:respond` alone. Check access-token hashes at creation, link redaction, identical order retries and customer reconfirmation after price or edition conflicts.
- **Concurrency** — `docs/workspace.md` under Concurrency tokens and Errors. Check task and row `ifVersion`, post `baseVersion`, and explicit conflict resolution. Flag retries that overwrite intervening edits or duplicate side effects.
- **Webhooks** — `docs/workspace.md` under Hearing about changes, `/webhooks` declarations and `docs/testing.md`. Check signature verification, duplicate deliveries and revalidation after deletions or truncated changes. Deduplicate on event ID, never arrival order.
- **Files and messaging** — `docs/workspace.md` under Delegated access. Check permissions before forwarding bytes or links. Distinguish an attempted delivery with failed status from a sent message. Check opt-outs.
- **AI and Bridge** — `docs/workspace.md` under AI, `CHANGELOG.md` rc.36 and rc.43. Distinguish staff calls from machine evaluations. Pass only a short-lived print ticket to Bridge. Never forward a delegated access token.
- **Special integrations** — `docs/resource.md` for trusted public origins and shared replay protection, `docs/operator.md` for step-up guards, `docs/social.md` for proposal states. A proposal does not publish a post.
- **Local testing** — `docs/testing.md` and `README.md`. Check that unauthenticated emulation and seed data are unreachable from deployed routes. Verify tests cover denied scopes and retries.

## Report

Lead with credential exposure, cross-user access and data loss. Give each finding's severity, `file:line`, affected actor, evidence, impact, fix and installed doc section. State the resolved version, marker status, uncovered checks and recommended tests even when no issues are found. Only in write mode with explicitly requested fixes, apply the authorized changes and run the relevant local checks.
