---
name: data-sdk-install
description: |
  Install or upgrade the reopt Data SDK, set up Next.js first-party ingest, React, vanilla browser or Node transport, or enable error tracking and source maps. Use for "data-sdk install", "reopt analytics setup", "reopt data tracking setup", "reopt-data CLI setup", "data SDK upgrade", "reopt error tracking setup", "upload source maps to reopt", "데이터 SDK 설치", "리옵트 분석 연동", "에러 트래킹 연동", "소스맵 업로드". Route product event design to data-sdk-integration and specific delivery failures to data-sdk-diagnose.
target: "@reopt-ai/data-sdk-client"
targetMinVersion: "0.2.0"
---

# reopt Data SDK Install

Read the installed package READMEs first. Use `@reopt-ai/data-sdk-client` for browsers, `@reopt-ai/data-sdk-server` for server code and the optional `@reopt-ai/data-sdk-devtool` for tests. The `reopt-data` bin ships in `@reopt-ai/data-cli`. Never install or import the deprecated `@reopt-ai/data-sdk` meta-package for direct Data instrumentation. If the installed `@reopt-ai/brandapp-sdk/analytics` entry requires that peer, preserve it and never substitute `@reopt-ai/data-sdk-client` for it.

**Read-only mode** — `--check`, `--dry-run` or an inspection request overrides the steps below. Inspect existing files and report versions, peers, marker drift and proposed changes. Do not write files or markers, install packages, run project scripts, start services, call APIs or change credentials. Carry this restriction into linked skills.

## Step 1 — Inspect before changing

1. Detect package manager, framework and versions, existing SDK imports, env names, `proxy.ts` / `middleware.ts`, provider/layout, server tracking, consent owner, tenant model, and whether a build step already emits source maps.
2. Read installed manifests. Floors are client/server `0.2.0`, optional devtool `0.2.0` and contract `0.7.0`. Checked with client `0.9.0`, server `0.12.0`, devtool `0.3.0`, data-cli `0.2.0`, adapter `0.2.4`. Versions advance independently. Client and CLI depend on contract `0.17.0`, server on `0.19.0`. Preserve both resolutions.
3. From client `0.7.0`, the per-key queue leaves any unsent pre-0.7 events behind. Check shared rules for changes to `getProfileId` and delivery. Recommend client `0.8.0`+ / server `0.9.0`+ for page-hide flush and Next `waitUntil` fixes. Client `0.9.0` / server `0.10.0` add payload filtering, queue bounds and diagnostics. Automatic Next page views now omit query strings. Use `searchParamsAllowList` only for reviewed keys. The React client can be `null` before commit.
4. Budget for bursts. Published client `0.9.0` and server `0.10.0` default to 2 MB queues. Server `0.11.0`+ defaults to 50 MB in memory. Queued events can still be evicted. Check delivery counters and pace large backfills.

## Step 2 — Pin agent rules

After package installation or upgrade, use the first available source in this order — `@reopt-ai/data-sdk-client/dist/agent-rules.md`, `@reopt-ai/data-sdk-server/dist/agent-rules.md`, this skill's `agent-rules.md`. Both SDK packages share one marker. The published client 0.9.0 and server 0.12.0 need the fallback. Insert the selected rules once in the consumer's `AGENTS.md` (fallback `CLAUDE.md`, otherwise create `AGENTS.md`).

```
<!-- BEGIN:reopt/data-sdk-agent-rules -->
…rules…
<!-- END:reopt/data-sdk-agent-rules -->
```

Replace only content inside existing markers. Preserve surrounding text and avoid duplicates. Stop and report malformed, nested or duplicate markers without editing.

## Step 3 — Consumer setup

1. **Registry** — packages are public npm. Remove only a project-level `@reopt-ai:registry=https://npm.pkg.github.com` override; preserve unrelated config and ask before user/global npm changes.
2. **Packages** — install the client for browsers and the server for Next.js server code or Node. Next peers are optional (client `>=14`, server `>=15`). React bindings need React `>=18`. Add the devtool only when requested. Use data-cli as a dev dependency for source maps and catalogue sync on Node 22+. For Apps-in-Toss only, match the adapter's required client peer (`0.2.4` covers `^0.9.0`). Never force a mismatch. Follow `@reopt-ai/data-adapter-apps-in-toss/README.md` to disable automatic capture and inject Toss `send`.
3. **Credentials** — connect an existing project. Do not create an Organization, Project, or API client. A browser receives only its public write key. Keep `clientId` + `clientSecret` in server-only code and gitignored env files. Credentials come from the user, never from another agent session: if they are missing, finish the integration fail-open and hand the user this checklist instead of asking in chat. (a) The project's console page `/dashboard/<orgId>/<projectId>/settings` → API client shows the write key and client ID to any project member. (b) The client secret is shown only when issued; reuse the stored copy. Rotating the write key or reissuing the secret (owners/admins) rejects the current value at once for every deployment using it — only on the user's explicit decision. (c) Production (`https://data.reopt.ai`) and staging (`https://data.reopt.io`) are separate deployments with separate projects and keys; a Preview build pointing at staging needs the staging project's values or stays disabled. (d) A Free organization includes no data points, so its events are refused; the project must belong to a plan with an ingest allowance. (e) The user writes the values into the gitignored env file (and the host's secret store); the agent then verifies without printing them.
4. **Next.js App Router default** — create one module-scope `createReopt()` factory. Pass `getBootstrap()` to the client provider outside cached work or omit bootstrap for static rendering. Mount `ReoptPageView` and optional `ReoptWebVitals`. Use `baseUrl: "/ingest"` in the browser with an absolute Data origin on the server.
5. **Proxy** — compose `reoptProxy` after host/auth routing for responses rendered by this app. Preserve existing headers/cookies and ensure `/ingest/:path*` reaches the proxy even with a whitelist matcher — from client `0.8.0` a 404 there is a permanent refusal and the batch is dropped, not retried. From server `0.9.0` the proxy forwards only `/api/track`, `/api/replay/start` and `/api/replay/chunk`, strips the site's `Cookie` / `Authorization` headers and passes the `reopt-sdk` header through; a hand-written proxy must match.
6. **Tenant shape** — static env values are fine for one project. For multi-tenant hosts, resolve write key and credentials per request on the server and pass only the resolved public key across the client boundary.
7. **Fail-open** — missing analytics config may yield a disabled client, but application security and input validation remain fail-closed. Missing credentials block live verification, not app startup.

## Step 4 — Error tracking (explicit opt-in)

Use client `0.2.0`+ for structured exceptions. Enable only requested features.

1. **Browser capture** — `capture: { exceptions: true }` sends `$exception` for uncaught errors and unhandled rejections; the parsers load as their own chunk. Keep the default per-type rate limit (`capture.exceptionRateLimit`, a token bucket of 10 / one back every 10s; it nests under `capture`, not at the config root) unless the user names a reason; never set it to `false` in production.
2. **Handled errors** — `captureException(error, { level?, fingerprint?, properties? })` inside existing `catch` blocks that matter (checkout, auth, data loading). Do not wrap every call site; the server groups by stack, so one report per failure path is enough.
3. **Server errors** — Next: `createOnRequestError()` in `instrumentation.ts`; add a `beforeCapture` hook when request context may carry PII. The plain Node client (`createReoptNode`) has no exception helper (checked through server 0.12.0) — do not hand-build one; report it as a gap.
4. **Breadcrumbs** — `capture.exceptionSteps: true` records a `navigation` step per page view; the host adds `client.addExceptionStep({ category, message, data })` at meaningful actions (`category` is the closed union `fetch | navigation | click | console | custom`; ≤20 steps, 200-char message, 1 KB `data`). It is an **instance method** (reach the client via `getInstance()` / `getClient()` in vanilla code or `useReoptClient()` / `useReopt()` in React) — there is no root `addExceptionStep` export, so an import of that name fails `tsc`. Off by default because navigation history on every error is a privacy decision the host makes.
5. **Release** — `init({ release })` or inject `__REOPT_RELEASE__` at build (commit sha / build id; from client `0.8.0` it is read as a bare identifier, so a bundler `define` works); on the server `createReopt({ release })` stamps only `track()` events — `createOnRequestError` takes no `release` key, so return it from the hook instead: `beforeCapture: () => ({ $release_id: <build id> })` (server README § 4; its options are `writeKey` / `baseUrl` / `clientId` / `clientSecret` / `resolve` / `disabled` / `beforeCapture`). This is what lets the dashboard mark regressions. Wire it before source maps.
6. **Source maps** — production stacks are minified until maps are uploaded. The uploader is `@reopt-ai/data-cli` (`reopt-data`), **not** the server package (its bin was removed in server 0.5.0). Add a `postbuild`: `reopt-data sourcemap inject --dir <static dir>` then `reopt-data sourcemap upload --dir <static dir> --url-prefix <public asset URL> --project-id <id> --release <id>`; the organization key comes from `REOPT_DATA_ORG_KEY` (legacy `REOPT_DATA_API_KEY` / `--api-key` still accepted) — CI/server only. One deployment serving many projects uploads once per host app with `--path-prefix` + `--host-app` + `--organization-id` instead of `--url-prefix` + `--project-id`. The uploader keys maps by each chunk's `//# sourceMappingURL`; do not upload maps by their own filenames. Enabling browser source maps publishes them — confirm with the user first, and add `--delete-after-upload` when the maps must not stay in the served build (from data-cli `0.2.0` it also deletes the local maps the server already had, which `0.1.0` left behind). `--dry-run` needs no key: ship it in the committed script when the repo builds without credentials. A partial upload exits `6` (the old bin used `1`) — CI gates must treat both as failure.
7. **Repository link** — optional: set the project's repository URL + default branch in Data project settings so frames deep-link to source.

Maps resolve frames for events arriving after upload. Leave any historical backfill to the deployment operator.

## Session replay (client `0.5.0`+, explicit opt-in)

Client `< 0.5.0` has no replay: a `sessionReplay` block, `setConsent("replay", …)` or `flushReplay()` there fails `tsc`. From `0.5.0` it ships (lazy `@rrweb/record` chunk), but the installed README still heads the section "npm release pending" — **gate on the installed version or on `sessionReplay` in the installed types, never on that heading.**

Recording needs the project setting **and** both `analytics` and `replay` consent. Configure `sessionReplay: { enabled: true }`, grant `replay` only from the visitor's own recording decision, and keep it out of default grants: `consent.defaultConsent` is `true` for every listed category, so listing `"replay"` needs `defaultConsent: false`, and `setAllConsent(true)` flips every known category — an "accept all" button then grants recording. `flushReplay()` is an **instance** method (no root export). Built-in masks and blocks (`data-reopt-replay-block`, `data-reopt-private`, passwords, iframes; masked inputs/text) are additive only — never work around them; `blockSelector` adds more. `publicAssets` holds reviewed application-owned static files only (never visitor uploads, avatars, or personalized/authenticated resources — pixels and font metadata are not masked). Never log replay bodies or the `reopt-replay-token` upload grant.

## Docs routing

| Task | Read |
|---|---|
| Vanilla, React, Next provider/hooks, config, capture, consent, path normalization | `@reopt-ai/data-sdk-client/README.md` |
| Exceptions: `$exception_list`, throttling, breadcrumbs, `captureException` options | `@reopt-ai/data-sdk-client/README.md` → "`$exception_list` — the structured form" |
| `release` / `__REOPT_RELEASE__` build injection | `@reopt-ai/data-sdk-client/README.md` → "Release tracking" |
| Request-scoped tracking, bootstrap, proxy composition, multi-tenant resolvers, `onRequestError`, Node | `@reopt-ai/data-sdk-server/README.md` |
| Native client or gateway forwarding (server `0.11.0`+), visitor erasure (`0.12.0`+) | server `README.md` → “Forwarding for clients that cannot reach ingest” and “Erasing a visitor” (`@reopt-ai/data-sdk-server/node`). Use [data-sdk-integration](../data-sdk-integration/SKILL.md) for the consent and authorization boundaries. |
| Session replay options, limits, public assets; proxy forwarding | client `README.md` → "Session replay"; server `README.md` → "Browser session replay forwarding" |
| AI SDK (`ai@7`) telemetry — `createReoptAiTelemetry` from `@reopt-ai/data-sdk-server/ai` (server `0.6.0`+) | server `README.md` → "7. AI observability" |
| Source map CLI (`reopt-data sourcemap inject` / `upload`, credentials, exit codes, `--dry-run`) | installed `@reopt-ai/data-cli/README.md` → "Source maps in CI" (canonical); `@reopt-ai/data-sdk-server/README.md` § 4-1 for the Next.js shape |
| Repository defaults for the CLI (`reopt-data config link` writes a committed `reopt-data.config.mjs` with project id, events file, sourcemap dir / prefixes — ids only, never keys) | `reopt-data config link --help` |
| Event catalogue as code (`reopt-data event init` / `pull` / `diff` / `push` / `verify` / `types` / `history`) | installed `@reopt-ai/data-cli/README.md` → "Event catalogue as code"; hand the workflow to [data-event-catalog](../data-event-catalog/SKILL.md) |
| CLI commands and optional dependencies | Check installed `reopt-data --help` and data-cli `README.md` → “Credentials”. Published `0.2.0` adds catalogue v2, account reads, segments and Project as Code but lacks `model`. Use `data-event-catalog` for TypeScript models and `data-project-config` for settings, alerts and error rules. Platform commands require `@reopt-ai/brandapp-sdk@^4.7.0-rc.6` + `@better-auth/core@>=1.7.7`. Direct source-map uploads require `@vercel/blob`. |
| Payload privacy (`privacy.redactKeys` / `beforePersist`), queue bounds (`maxQueueBytes` / `maxEventAgeMs`), delivery state (`getDeliveryState` / `subscribeDelivery` / `useDeliveryState`), `searchParamsAllowList`, post-commit provider — client `0.9.0`+ / server `0.10.0`+ | client `README.md` → "Delivery recovery and query privacy"; server `README.md` → "Privacy, queue bounds and delivery diagnostics" |
| Recording transport, panel, E2E store, production gating | `@reopt-ai/data-sdk-devtool/README.md` |
| Assembled reference app (multi-tenant + proxy + consent + devtool + `/debug/errors` lab) | `reopt-ai/reopt-data-sdk-example` README — its `postbuild` may still show the pre-0.5.0 server bin; the data-cli README wins |

## Safety

- Never expose `clientSecret`, `REOPT_DATA_ORG_KEY` / `REOPT_DATA_API_KEY`, raw credential headers, captured PII, or a devtools batch on a public production page.
- Do not invent cookie names, trust a browser-provided profile/session id, cache request bootstrap data, or create a server factory per request.
- Do not enable the devtool in production unless the user explicitly identifies a controlled demo/staging environment.
- Do not enable exception capture, breadcrumbs, session replay, or public source maps on a customer site without the user's explicit go-ahead; each changes what leaves the browser.
- AI telemetry sends no prompt/response bodies by default; never set `captureContent: true` without an explicit request, and set `captureErrorMessages: false` where provider or tool errors can echo inputs.
- Do not commit or push without explicit user authorization.

## Verify

1. Run the project's format/lint/type/build gates. Restrict live tests to authorized non-production targets.
2. Confirm `/ingest/api/track` passes through the real proxy and an accepted batch appears without exposing secrets.
3. Verify one navigation pageview, identify/reset across login/logout, consent withdrawal, and one server event when those surfaces are installed.
4. With error tracking on: throw one test error in a non-production environment and confirm an issue appears under the project's **Errors** page with `$exception_list` (and steps / release when enabled); after a maps upload, confirm a frame shows the original file:line. Use synthetic fixtures. Never erase visitor history as an automatic cleanup step.
5. With query credentials and project ID, verify a distinct test event through the Query API. Check `/dashboard/<orgId>/<projectId>/events/traffic` for exclusions if it is missing. Report any skipped live checks.
