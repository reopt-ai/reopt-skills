---
name: data-sdk-integration
description: |
  Design or instrument reopt Data product events, funnels, typed event contracts, server-confirmed conversions, native forwarding or visitor erasure. Use for "instrument events", "analytics measurement plan", "reopt event taxonomy", "data SDK integration", "reopt forward events", "reopt deleteVisitors", "방문자 데이터 삭제", "이벤트 설계", "이벤트 심기", "데이터 SDK 연동", "전환 이벤트 구현". Route existing delivery failures to data-sdk-diagnose and catalogue or model files to data-event-catalog.
requires:
  - data-sdk-install
---

# reopt Data SDK Integration

Load `data-sdk-install` first for transport setup. Change only the requested integration surfaces.
For `--check`, `--dry-run` or inspection keep linked skills read-only. Skip edits, installs, scripts, API calls and live tests.
For a general audit use `data-sdk-review`. Project settings, error rules and alerts use `data-project-config`.

## 1. Check existing instrumentation

1. Inspect auth, routes, providers, server outcomes, consent and tests. Extend existing contracts.
2. Read installed SDK READMEs and avoid the deprecated `@reopt-ai/data-sdk`.
3. Confirm the target project. For missing credentials use the `data-sdk-install` checklist. Keep analytics fail-open. Never invent IDs or ask another agent
   for keys.

## 2. Plan measurement before adding call sites

- Plan acquisition, activation, engagement, retention, sharing and conversion. Define a short funnel for each journey
  and state what question every event answers.
- Use stable snake_case names and properties. Prefer durable IDs, enums, booleans, counts, durations, and bounded categories. Reject free text, full URLs with
  sensitive query parameters, direct PII, and high-cardinality rollup keys.
- Record attempts and outcomes separately. Emit authoritative outcomes only after the server or durable store confirms them. Use mixed `*_result` events for
  diagnosis. The conversion is a separate success-only event, emitted from exactly one place (prefer the server).
- Give page views, web vitals, and lifecycle events one owner to prevent duplicates.

## 3. Make the contract executable

1. Create or extend one typed event registry containing description, required properties, conversion intent, and useful dimensions. Validate before delivery
   in development and cover required-property rules with tests.
2. Build one privacy sanitizer and event-envelope builder. Fan the same payload to existing providers and remove provider-only fields at adapter boundaries.
3. For standalone segments, use the console. Published data-cli `0.2.0` supports list/get/preview. For code-managed dynamic segments use
   `@reopt-ai/data-contract/model`. Contract `0.18.0`+ reads only v2 segments. Migrate v1 before upgrading.
4. Use [data-event-catalog](../data-event-catalog/SKILL.md) for catalogue files, generated types, or model releases. Check ownership before choosing a writer.
   For saved reports read `@reopt-ai/data-contract/README.md` → “Subpaths”. From `0.18.0`, use `/measure` and `/time-range` with `trend` reports. Read stored
   `timeseries` via `parseStoredReportSpec` from `/report`. The CLI's `query timeseries` still works.

## 4. Instrument browser journeys

- Use one SDK client per write key. In React, allow for `useReoptClient()` returning `null` before commit.
- Default hosted server/proxy traffic to `https://data.reopt.ai`. Reserve an env override for other deployments and keep browsers on `/ingest`.
- Let the SDK own `$pageview`, `$pageleave`, and `$web_vitals`, or map the existing router reporter to them. Never run both owners.
- Normalize dynamic paths before automatic events. Attach global context with initial properties/register, then emit semantic actions from shared domain hooks
  rather than duplicating calls across every template.
- Preserve SDK retry, batching, unload delivery, and fail-open behavior.

## 5. Instrument authoritative server outcomes

- Create the server factory once at module scope. Keep client ID/secret server-only and bind request events to the SDK-managed device/session.
- Track only after validation and the business operation succeeds. Await or schedule delivery using the installed SDK. Analytics failure must
  not roll back the host operation.
- For delayed jobs, persist the SDK device ID with the outbox record. Never trust a browser-supplied profile or session ID. On server/client `0.6.0`+, store a
  UUID derived from the business key (e.g. UUIDv5) and reuse it as `eventId` on retries and re-enqueues.
- Write the outbox row in the same transaction as the business change, with the device ID, the visitor's analytics consent at that moment, and a `profileId`
  computed by the same function the client passes to `identify()`. Skip delivery when consent was denied, and stop emitting that conversion from the browser.

## 6. Native forwarding and visitor erasure (when requested)

Read `@reopt-ai/data-sdk-server/README.md` → “Forwarding for clients that cannot reach ingest” and “Erasing a visitor”. Both use the `/node` entry.

- For a gateway (server `0.11.0`+), authenticate the sender, verify identity, apply consent, sanitize and validate before `forward()`. It bypasses the normal
  queue and privacy hooks. Preserve each original UUID and epoch-ms timestamp. Supply the validated device ID with `context.sessionId` to build a native
  session. Resolve country at the edge and omit client IP.
- Await the result. Acknowledge accepted and duplicate rows, drop permanent rejections and retain deferred rows by original index, even on full quota refusal.
  On retryable `ForwardError`, honor `retryAfterMs` and resend with the same IDs. Earlier chunks may already have been stored.
- For erasure (server `0.12.0`+), require authorization for the exact project and subjects. Resolve IDs from trusted records and stop future sends and queued
  retries first. Use `deleteVisitors` with that project's server credential and up to 100 IDs of each kind per call. Report counts without IDs. Retry only
  retryable errors. Deletion does not block future ingestion. See contract `0.19.0` README → “Deleting a visitor's data” for retained usage records and
  in-flight events. Test with mocks and never perform a live deletion just to verify integration.

## 7. Identity, consent and rendering

- Synchronize the app's consent source of truth before tracking. Withdrawal must stop events and remove analytics identity.
- One codebase shipped into hosts with different consent owners (an embedded WebView vs. a standalone web or app build) needs a decision per host. Where a
  host has none, raise opt-in vs. notice-plus-opt-out as a product decision. Never enable collection silently.
- Call identify only for an authenticated, server-verifiable product identity. Call reset on logout. Use anonymous session IDs only as event properties.
- `getBootstrap()` reads request cookies. With Cache Components or a static root layout, keep that read outside cached work or omit bootstrap and rely on
  proxy cookie seeding. Never cache bootstrap data across visitors.

## 8. Verify delivery

1. Run format, lint, types, unit tests, and the production build.
2. Test payload shape, provider-field stripping, one pageview owner, consent denial, reset, and server-confirmed outcomes with recording transport or mocks.
3. With non-production credentials, verify an accepted first-party ingest batch, then verify a distinct test event through the Query API. Exercise a full
   funnel and confirm no PII in payloads. If accepted events are missing, check project time zone, cache age, ingest lag and
   `/dashboard/<orgId>/<projectId>/events/traffic`. Excluded rows can persist outside analytics and billing. Exclusion rules cannot enforce consent or erase stored data.
4. If credentials or project ID are absent, report live ingest, catalogue sync, and roundtrip verification as not run.

## Safety

- Never expose credentials, identity cookies, personal payloads, or production batches.
- Exceptions, breadcrumbs, tracing, public source maps, and production devtools are separate opt-ins. Instrumentation does not authorize them.
- Do not commit, push, provision, or apply catalogue mutations without authorization.
