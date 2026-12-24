---
name: data-sdk-review
description: |
  Audit an existing reopt Data SDK integration for versions, credentials, identity, consent, gateway and proxy behavior, delivery, error tracking and privacy risks. Use for "data-sdk review", "reopt analytics audit", "SDK tracking review", "reopt error tracking review", "데이터 SDK 리뷰", "분석 연동 점검", "에러 트래킹 점검". For a specific missing or duplicate event use data-sdk-diagnose.
target: "@reopt-ai/data-sdk-client"
targetMinVersion: "0.2.0"
---

# reopt Data SDK Review

Read-only by default. Do not edit code, dependencies, env files or markers unless the user explicitly requests fixes. `--check` and `--dry-run` always stay read-only and skip project scripts and API calls. Carry these restrictions into linked skills.

## Step 1 — Ground the review

1. Detect installed versions and every import of `@reopt-ai/data-sdk*` / `@reopt-ai/data-contract`, plus any `reopt-data` CLI call in build scripts and which package provides that bin (`@reopt-ai/data-cli`, or the server package's bin that existed only through `0.4.x`).
2. Read the installed client/server/devtool READMEs (and the data-cli README when it is installed) before judging behavior. Supported floor: client/server `0.2.0`, optional devtool `0.2.0`, contract `0.7.0`; verified against client `0.9.0`, server `0.12.0`, contract `0.19.0`, devtool `0.3.0`, data-cli `0.2.0`, adapter `0.2.4`. A `0.1.x` client is a finding when the project relies on error tracking: it sends flat `$exception_*` keys only.
3. Inspect `AGENTS.md` (fallback `CLAUDE.md`) for an existing `<!-- BEGIN:reopt/data-sdk-agent-rules -->` through `<!-- END:reopt/data-sdk-agent-rules -->` block. Use the first available source in this order — `@reopt-ai/data-sdk-client/dist/agent-rules.md`, `@reopt-ai/data-sdk-server/dist/agent-rules.md`, this skill's `agent-rules.md`. Both SDK packages share one marker. Report duplicate or malformed markers. A missing block is informational. Pin via `data-sdk-install` only for authorized setup.

## Step 2 — Review categories

- **Packages** — versions below the supported floor, unsupported combinations (client `0.9.0` and server `0.12.0` are compatible, with separate contract `0.17.0` and `0.19.0` dependencies), invalid entrypoint for the runtime, use of the deprecated `@reopt-ai/data-sdk` meta-package for direct Data instrumentation, server `>= 0.5.0` with a build script still calling the server bin (no `@reopt-ai/data-cli` dev dependency), data-cli on a Node `< 22` CI image, `@reopt-ai/data-adapter-apps-in-toss` whose required `@reopt-ai/data-sdk-client` peer range does not cover the installed client (0.2.2 stops at `^0.6.0`; 0.2.3 adds `^0.7.0 || ^0.8.0`; 0.2.4 adds `^0.9.0`; a pair that only installs through `--legacy-peer-deps`, `overrides` or an ignored pnpm peer warning is a finding) or with reopt auto-capture left on beside Toss Analytics, a client `0.7.0` or server `0.8.0` still in place (the page-hide flush and `waitUntil` regressions are fixed in client `0.8.0` / server `0.9.0`), or a script invoking a `reopt-data` subcommand the installed version lacks. Check `--help` and the installed README for commands and optional dependencies including `@vercel/blob` for direct uploads.
- **Brandapp analytics** — if the installed `@reopt-ai/brandapp-sdk/analytics` entry requires `@reopt-ai/data-sdk`, preserve that peer. Flag a missing or substituted peer. Never substitute `@reopt-ai/data-sdk-client` for it.
- **Secrets** — `clientSecret`, `REOPT_DATA_ORG_KEY` or `REOPT_DATA_API_KEY` in `NEXT_PUBLIC_*`, client components, RSC props, logs, fixtures, source control, browser-visible devtools, or a runtime env that only catalogue/source-map CI needs; an env file holding them that is not gitignored; a Preview/staging build wired to production keys.
- **Lifecycle** — `createReopt()` inside a request/component, duplicate clients, fire-and-forget Node work, missing `flush()` / `close()`, treating a client `≥ 0.7.0` `flush()` result of `skipped` (another tab owns delivery) as a failure or retrying it in a loop.
- **Next boundary** — server package in client code, functions crossing RSC props, `getBootstrap()` under `use cache` / request cache, bootstrap invented instead of `null`.
- **Proxy** — `/ingest` omitted from matcher, wrong prefix/origin, open custom rewrite, reopt before redirect/tenant routing, dropped existing response headers/cookies.
- **Page capture** — `ReoptPageView` plus manual pageview, unbounded dynamic paths, missing web-vitals/path context where intended.
- **Outcomes** — a `conversion` event that also records failures, the same conversion emitted from both browser and server, an outbox `eventId` minted per attempt instead of stored or derived from the business key, outbox delivery that ignores the consent recorded with the row.
- **Forwarding** (server `0.11.0`+ `/node`) — untrusted identities, skipped consent or sanitization before `forward()`, regenerated IDs or timestamps, sessions without a device, lost deferred rows, repeated permanent rejections or assuming earlier chunks failed when a later chunk throws.
- **Visitor erasure** (server `0.12.0`+ `/node`) — missing subject and project authorization, caller-supplied IDs without ownership checks, live sends or outbox retries after deletion, assuming logout or exclusions erase history, or treating an all-zero result as proof a visitor existed. Inspect mocks only.
- **Identity** — hand-built cookie names, write-key mismatch, trusted browser profile/session id, logout without `reset()`, delayed conversions losing `deviceId`, a server `≥ 0.8.0` `getProfileId` that returns `null` for signed-in users while the code expects the browser `identify()` cookie to attribute server events.
- **Consent** — external manager uses `persist: false` without synchronizing the proxy cookie, opt-out retains identity, server events ignore the request decision.
- **Session replay** — on client `< 0.5.0` any `sessionReplay` config, `setConsent("replay", …)` or `flushReplay()` is a **defect** (replay ships from `0.5.0`). On `0.5.0`+: `"replay"` in `consent.categories` without `defaultConsent: false`, an "accept all" path calling `setAllConsent(true)`, recording enabled without a separate visitor decision, `flushReplay` imported from the package root, bypassed masks or block selectors, public-asset manifests holding visitor uploads / avatars / personalized or authenticated files, replay bodies or the `reopt-replay-token` grant in logs, and no consent-revocation or reset test. Judge support by the installed version, not the README heading (it still says "npm release pending").
- **Error tracking** — `capture.exceptionRateLimit: false` in production (or the key placed at the config root, where it is silently ignored); `addExceptionStep` imported from the package root instead of called on the client instance; `captureException` in loops/retries or with credentials, tokens, or PII in properties, breadcrumb `data`, or step messages; a client-computed group id instead of a `fingerprint` suggestion; `beforeCapture` that can throw; `onRequestError` missing where server tracking exists (or its multi-project `resolve` returning credentials without the matching `writeKey`); `release` hand-typed or absent while regressions are expected (on the server, a `release` key passed to `createOnRequestError` does nothing — it needs `beforeCapture` returning `$release_id`); maps uploaded by map filename instead of chunk URL, `--url-prefix` not matching the served asset origin, `sourcemap inject` running after upload, a CI gate that treats only exit `1` (not `6`, partial failure) as failure, or browser source maps published without a decision recorded (no `--delete-after-upload` and no explicit choice).
- **Catalogue** — use [data-event-catalog](../data-event-catalog/SKILL.md) for requested remediation; for JSON-managed catalogues check for `reopt-data.events.json` committed without its `reopt-data.events.lock.json`; `event push --apply --force` in CI; `event verify` absent from CI while the file is the declared truth; `conversion: true` on events that are not business outcomes; high-cardinality keys in `rollupProperties`; a `track()` wrapper that ignores the `event types` output while the project generates it.
- **Project settings** — check for environment/lock mismatches, literal alert destinations and unattended destructive overrides. Use `data-project-config` for requested remediation.
- **Measurement model** — a `model` command assumed present on published data-cli `0.2.0`, parallel JSON writes on a code-managed project, a release without a reviewed plan and `expectedRelease`, or automatic destructive/rollback overrides. For contract `0.18.0`+, flag v1 segment readers and writing legacy `timeseries` report specs. `query timeseries` remains valid.
- **Burst delivery** — relying on `queued: true` as proof of delivery. Check queue capacity drops under synchronous bursts. Published client `0.9.0` and server `0.10.0` default to 2 MB. Server `0.11.0`+ defaults to 50 MB.
- **Missing events** — distinguish ingest acceptance from analytics. Check time zone, query cache and lag, then Traffic quality (`/dashboard/<orgId>/<projectId>/events/traffic`). Bots and excluded events can be stored without being counted or billed. Inspect project filters, including forwarded app/build metadata, before changing delivery.
- **AI telemetry** (server `0.6.0`+ `./ai`) — `captureContent: true` without a recorded decision, or `captureErrorMessages` left on where provider/tool errors echo prompts or tool input.
- **Quota** — code that treats a 429 `quota_exceeded` (or a `deferred[]` row, client `0.7.0`+) as a permanent disable or drops the batch, or that conflates it with the `rate_limited` 429. The transport preserves the batch and does not trip the circuit breaker; honor `Retry-After` (up to an hour). An organization that exhausts its monthly data points is rejected until the next month, and the rejection threshold is the purchased quota **plus** any platform-granted grace, so a warning banner at 80% or 100% is not the same line as the hard stop.
- **Privacy & delivery** (client `0.9.0`+ / server `0.10.0`+) — `searchParamsAllowList` listing ids, tokens, emails or other personal keys; on `< 0.9.0`, automatic page views on routes whose query carries secrets with no sanitized manual page view; a `privacy.beforePersist` that is async, non-deterministic, throws or depends on mutable state; relying on the built-in filter as a PII detector for custom property names; delivery snapshots or devtool output logged next to event payloads; a hand-written `/ingest` proxy that forwards site cookies / `Authorization`, forwards more than the three ingest paths, or drops the `reopt-sdk` header; render-time use of `useReoptClient()` that assumes non-`null`, or a pre-commit `queued: true` treated as delivery; a quota hold (from client `0.8.0` nothing sends until `Retry-After`) treated as a hang and worked around with a new client.
- **Fail-open** — analytics errors break checkout/render/auth, while application validation or authorization incorrectly fails open.
- **Devtool/testing** — forced production devtool, raw batches exposed publicly, tests mock ingest before checking the SDK-built payload, no accepted-batch or roundtrip evidence.

## Canonical sources

| Finding area | Read |
|---|---|
| Browser, React, Next client config/capture/consent | installed `@reopt-ai/data-sdk-client/README.md` |
| Exceptions, throttling, breadcrumbs, `captureException` options, `release` | installed `@reopt-ai/data-sdk-client/README.md` → "`$exception_list`" and "Release tracking" |
| Request scope, bootstrap, proxy, identity, `onRequestError`, Node; AI telemetry (§ 7); replay forwarding | installed `@reopt-ai/data-sdk-server/README.md` |
| Native forwarding and erasure | installed server `README.md` → “Forwarding for clients that cannot reach ingest” and “Erasing a visitor” |
| Measurement model, report migration, segment definitions, exclusions and erasure | installed `@reopt-ai/data-contract/README.md` → “Subpaths”, “Segments”, “The measurement model” and “Deleting a visitor's data” |
| Session replay options, consent, masking, public assets | installed `@reopt-ai/data-sdk-client/README.md` → "Session replay" |
| Source map CLI, credentials, exit codes, `postbuild` shape | installed `@reopt-ai/data-cli/README.md` → "Source maps in CI"; `@reopt-ai/data-sdk-server/README.md` § 4-1 |
| Event catalogue as code; what the installed CLI actually has (`reopt-data --help` — published `0.1.0` is a subset of the README, `0.2.0` supports catalogue v2) | installed `@reopt-ai/data-cli/README.md` → "Event catalogue as code"; remediation via [data-event-catalog](../data-event-catalog/SKILL.md) |
| Privacy filter, queue bounds, delivery diagnostics, `searchParamsAllowList`, post-commit provider | installed client `README.md` → "Delivery recovery and query privacy"; server `README.md` → "Privacy, queue bounds and delivery diagnostics" |
| Recorder, panel, exposure and production behavior | installed `@reopt-ai/data-sdk-devtool/README.md` |
| Assembled reference app (multi-tenant + proxy + consent + devtool + `/debug/errors` lab) | `reopt-ai/reopt-data-sdk-example` README — its `postbuild` may predate the data-cli move |

## Report contract

Order findings by severity. For every finding provide:

1. severity and short pattern name;
2. exact file and line;
3. concrete evidence from the code;
4. user/runtime/security impact;
5. canonical installed README section and a scoped remediation.

Separate confirmed defects from suggestions and unverified live behavior. End with checks run, checks skipped, and residual risks. If no findings exist, say so explicitly and still report coverage gaps.

## Safety

- Never print env values, credential headers, stored identity cookies, captured personal data, or exception payloads verbatim.
- Do not create or rotate Data resources during a review.
- Do not recommend production devtool exposure as an observability solution.
- Do not commit or push without explicit authorization.
