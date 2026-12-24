# reopt Data SDK integration rules

Read the installed `@reopt-ai/data-sdk-client/README.md` for browser, React and Next client work, and `@reopt-ai/data-sdk-server/README.md` for request scope, proxy, instrumentation and Node. Releases advance independently. Respect each package's declared contract dependency. Use public npm. Never install or import the deprecated `@reopt-ai/data-sdk` meta-package for direct Data instrumentation. If the installed `@reopt-ai/brandapp-sdk/analytics` entry requires that peer, preserve it and never substitute `@reopt-ai/data-sdk-client` for it.

## Identity, credentials and consent

- Configure existing project values separately for production and staging. Keep missing integrations disabled and give the user the project settings → API client checklist. Never ask another agent for keys, request secrets in chat, mint replacements or rotate credentials to obtain them.
- Give the browser only the public write key. Keep `clientId`, `clientSecret`, organization keys, credential headers and private tokens out of client components, RSC props, logs and version control. For multi-tenant hosting resolve the authorized project per request.
- Create the server factory once at module scope. Match the browser and server write keys. Let the SDK derive cookie names. Keep request bootstrap outside cached work and never reuse it across visitors. With a configured `getProfileId` on server 0.8.0+, a null result means anonymous.
- Synchronize consent before capture on each host. With `persist: false`, also synchronize the proxy's consent cookie. On withdrawal stop collection and remove analytics identity. Client 0.7.0+ purges withdrawn categories from the queue. Pausing preserves the queue. Use `reset()` on logout. Derive authenticated identity on the server.
- Opt into exceptions, breadcrumbs, session replay, AI content and public source maps separately. Recording needs the project setting and explicit analytics and replay grants. Avoid default replay grants and blanket `setAllConsent(true)`. Preserve masks and block selectors. Limit replay assets to reviewed public static files. Never log replay bodies or grants.

## Routing and measurement

- Use `/ingest` in the browser for first-party ingest. Include `/ingest/:path*` in the matcher. Compose `reoptProxy` after routing and preserve existing response headers and cookies. Forward only `/api/track`, `/api/replay/start` and `/api/replay/chunk` to the configured Data origin. Strip site credentials and preserve `reopt-sdk`. A 404 on `/ingest/api/track` can permanently drop the batch.
- Give each page view one owner. Normalize dynamic paths. Before client 0.9.0 use sanitized manual page views on routes with sensitive query strings. Client 0.9.0+ allows reviewed keys via `searchParamsAllowList` and creates its React client after commit. Guard `useReoptClient()` when null.
- Keep custom properties free of personal data. On supported versions `privacy.beforePersist` must be synchronous, deterministic and idempotent. It runs again on restored events. Report each exception once per failure path. Keep throttling on, prevent `beforeCapture` from throwing and keep credentials and personal data out of errors and breadcrumbs. Set `captureErrorMessages: false` if AI provider errors may echo customer inputs.
- Emit a conversion exactly once after confirmed success. Write delayed outcomes in the business transaction with the SDK device ID, authenticated profile, consent and a stable UUID for retries. Respect consent in the worker. Analytics failure must never undo the host operation.
- The Apps-in-Toss adapter needs a matching client peer, injected Toss sender and automatic capture disabled. Read the installed adapter README before enabling it.

## Delivery and troubleshooting

- Use payload-free delivery counters when available. Queue admission is not delivery. Pace large bursts, inspect capacity and age drops, and await flush or host lifetime extension for short-lived work. Close long-lived Node clients at shutdown. A skipped browser flush can mean another tab owns delivery.
- Honor `Retry-After`. Distinguish a quota hold from rate limiting. Keep deferred rows for later and avoid looping on permanent rejections. Check project Traffic quality (`/dashboard/<orgId>/<projectId>/events/traffic`), query filters, time zone, cache and ingest lag before assuming loss. Exclusions can retain raw records.
- For `/node` forwarding on server 0.11.0+, authenticate, validate, apply consent and sanitize before `forward()`. It bypasses queue privacy hooks. Preserve original event IDs and timestamps, and bind session context to a device. Acknowledge duplicates as done. On retryable errors keep the same IDs because prior chunks may have landed.
- Use `deleteVisitors` on server 0.12.0+ with the project's server credential and explicit authorization for that project and those subjects. Test only with mocks. Resolve IDs from trusted records and stop queued retries and future sends first. Report counts without IDs. Erasure leaves usage accounting and does not prevent future ingestion.
- For regressions use the build's release ID. Server `createOnRequestError` needs `beforeCapture` returning `$release_id`. Inject chunk IDs before uploading source maps with `@reopt-ai/data-cli` and remove maps from the served build unless public access was approved. Treat partial failures as failed uploads.
- Read `@reopt-ai/data-sdk-devtool/README.md` before recording batches. Keep devtools off public production pages. For a symptom trace delivery before proposing changes. Never replay production batches, bypass consent, expose identifiers or change settings during diagnosis.

## Related package docs

- Read the installed `@reopt-ai/data-cli/README.md` and command help before scripting. Never provision, rotate or delete resources via CLI or MCP without explicit authorization. For event catalogues and models check ownership first. Never push JSON over a code-managed catalogue. Project settings, error rules and alerts use the separate `definition` workflow.
- See `@reopt-ai/data-contract/README.md` for ingest reconciliation, erasure and measurement models. From contract 0.18.0, use v2 segments and read stored timeseries reports with `parseStoredReportSpec` before writing trend reports.
