---
name: data-sdk-diagnose
description: |
  Trace a specific reopt Data delivery or reporting symptom without changing the app. Use for missing, delayed, duplicated or misattributed events, ingest 404/429, quota holds, stuck queues, empty dashboards and missing error symbols. Triggers include "reopt event missing", "reopt-data quota_exceeded", "이벤트 안 들어와", "분석 데이터 누락", "이벤트 중복", "수집 지연", "전환 수치가 달라". For an overall audit use data-sdk-review.
target: "@reopt-ai/data-sdk-client"
targetMinVersion: "0.2.0"
---

# Diagnose reopt Data tracking

Start with one reported symptom. Use `data-sdk-review` for a general audit.
For requested fixes use `data-sdk-install` for transport, `data-sdk-integration` for call sites,
`data-event-catalog` for event definitions or `data-project-config` for settings, alerts and error rules.

## Bound the investigation

- Read-only by default. `--check` and `--dry-run` stay read-only. Inspect source, existing diagnostics
  and authorized read APIs. In `--check` or `--dry-run` skip scripts and API calls. Do not edit files,
  install packages, change consent, flush or replay a queue, emit test events, rotate keys, change
  settings or enable tracing. Apply these limits to linked skills too.
- Identify the exact environment, tenant, project, event name, approximate time and expected count.
  Compare the browser destination, server origin, query target and project time zone. Distinguish
  staging from production. Compare credential presence and correspondence without printing values.
- Resolve the installed SDK versions. Read `AGENTS.md` (fallback `CLAUDE.md`) for the existing `<!-- BEGIN:reopt/data-sdk-agent-rules -->`
  block through `<!-- END:reopt/data-sdk-agent-rules -->` when available. Prefer
  `@reopt-ai/data-sdk-client/dist/agent-rules.md`, then `@reopt-ai/data-sdk-server/dist/agent-rules.md`,
  then this skill's `agent-rules.md` for reference. Report malformed or duplicate markers without editing. Never write the marker during diagnosis.
- Keep raw payloads, cookies, personal identifiers, unredacted URLs and credentials out of reports.
  Missing credentials go through the install checklist. Report which observations remain unavailable.

## Trace only relevant stages

1. **Emission.** Locate the action, wrapper and SDK call. Check disabled or missing config, write-key
   scope, consent and pause state. On client 0.9.0+ the React provider initializes after commit.
   Admission to the pre-commit buffer does not guarantee queue admission or delivery.
2. **Queue.** Use existing payload-free `getDeliveryState()` snapshots when available (client 0.9.0+,
   server 0.10.0+). Compare pending, in-flight, held and persisted counts with failures, storage errors
   and drops. Separate validation, privacy filtering, expiry, capacity, consent denial and client closure.
   A skipped flush can mean a different tab owns delivery. Never create a second client to test this.
3. **Network.** Inspect recorded response status and reason, and where the proxy routed the request.
   A first-party request should reach `/ingest/api/track` and leave the proxy at the Data origin's
   `/api/track`. Check matchers, redirects, tenant routing and wrong deployment keys. Client 0.8.0+
   drops a batch after 404. Check `lastFailure.status` and `dropped.permanent_rejection` in recent
   clients. An idle queue alone does not confirm success. Network failures, 5xx and rate limits can
   delay delivery.
4. **Ingest.** Reconcile a successful response by row. Accepted plus duplicates plus the lengths of
   rejected and deferred arrays should equal the number sent. Rejections are permanent. Quota-deferred
   rows wait. Distinguish HTTP 429 `quota_exceeded` from `rate_limited`. For `quota_wait` compare
   `nextAttemptAt`, `Retry-After` and available allowance. A pending event may remain even after a
   failed flush. Native `forward()` can return all rows deferred.
5. **Reporting.** For accepted events check Traffic quality at
   `/dashboard/<orgId>/<projectId>/events/traffic` for bot or rule exclusions. Review internal status,
   project time zone, report range, property filters, segment and conversion definition. With the
   project's server credential, use the installed `reopt-data query timeseries --help` for an authorized
   bounded aggregate read. Check `cacheAgeSeconds` and `ingestLagSeconds` independently. Null lag with
   unknown status is inconclusive. Report dead-letter counts separately.

## Symptom-specific checks

- **Duplicates or missing conversions** — compare automatic and manual page views, browser and server
  owners, mixed success/failure events, repeated outbox attempts and changing or reused event UUIDs.
- **Wrong visitor or session** — compare bootstrap, cookie domain, consent synchronization, logout reset
  and server `getProfileId`. For forwarded sessions check device context and original event times.
- **Unresolved errors** — inspect capture opt-in, sampling or throttling, suppression/grouping rule
  order, release ID, source-map chunk URL and prior upload result. Do not upload maps to diagnose.
- **Server-only losses** — check request lifetime, `waitUntil`, flush on shutdown and outbox consent.

## Read by task

| Evidence | Installed source |
|---|---|
| Capture, privacy, queue and React | `@reopt-ai/data-sdk-client/README.md` → Delivery recovery and query privacy |
| Proxy, identity, native forwarding, server errors | `@reopt-ai/data-sdk-server/README.md` §§ 1–4, Plain Node, Forwarding for clients that cannot reach ingest |
| Acceptance, duplicates, deferrals and freshness | `@reopt-ai/data-contract/README.md` → Ingest modes, Reconciling a batch, Reading |
| Query commands, maps, alert and error rules | `@reopt-ai/data-cli/README.md` → Commands, Source maps in CI, Project as Code |

## Report

Identify the last confirmed stage and first failing or unobserved stage. Cite file locations and redacted
evidence. Separate the supported cause from alternatives, give the smallest next check or fix and state
how to verify recovery. Never mark a roundtrip confirmed from queue admission or a 2xx alone.
