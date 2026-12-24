---
name: brandapp-sdk-review
description: |
  Review an existing @reopt-ai/brandapp-sdk integration for credential leaks, Better Auth, EAV correctness, React caching, AI billing, checkout, analytics, Files or webhook issues. Use for "brandapp sdk review", "Brandapp security audit", "브랜드앱 SDK 점검", "브랜드앱 인증 검토" or "EAV 최적화" in a Brandapp. For delegated workspace access use workspace-sdk-review.
target: "@reopt-ai/brandapp-sdk"
targetMinVersion: "4.6.0"
---

# Brandapp SDK Review

## Inspect without changing the project

Reviews are **read-only by default**. `--check` and `--dry-run` always mean report only, even if fixes are also requested. Inspect existing files only. Do not write files or markers, install, run project scripts, start services, call APIs or change credentials. Apply this restriction to linked skills too.

Compare the project's `AGENTS.md` (fallback `CLAUDE.md`) with the installed `dist/agent-rules.md`, falling back to this skill's `agent-rules.md` when absent. Report a missing, duplicate or stale block between `<!-- BEGIN:reopt/brandapp-sdk-agent-rules -->` and `<!-- END:reopt/brandapp-sdk-agent-rules -->`. Only if explicitly asked to sync rules in write mode, use `brandapp-sdk-install`'s marker step alone and preserve surrounding text.

## Resolve versions first

Read the versions resolved **from the consumer app** in its lockfile or `node_modules`. The CLI may use a different SDK. Paths below are relative to the corresponding installed `@reopt-ai/brandapp-sdk/`. Use its `CHANGELOG.md` for versions after 3.0. Respect prerelease pins.

- Stable 4.6.0 needs `better-auth ^1.7.4` for auth. On 4.7.0-rc.40 (`next`), check `better-auth ^1.7.7` and matching `@better-auth/core >=1.7.7` for auth. The latter is also needed by `/machine`, `/installation`, `/workspace`, `/social` and `/resource` even without login. Check `zod >=4` for `/workspace` and the rc.40 `/social` and `/installation` exports.
- For earlier releases, gate advice by availability. 4.5 added the legacy platform client, 4.4 the page limit check, 4.3 `resolved` feedback, 4.2 record concurrency and TTL, 4.1 analytics, 4.0 Better Auth 1.7, 3.6 projections, 3.5 folder APIs, 3.4 subscription webhooks and feedback, 3.2 OIDC logout, 3.1 checkout. Before 3.0 check W2 and Cfg5. Before 2.0 migrate old env names.
- RC numbers below refer to 4.7.0 only. On stable and early RCs, document the mitigation first. Never assume a later RC fix is on `latest`.

## Review findings

Use matches as leads. Trace the calling code, auth boundary and data flow. Only report a finding when it applies to the installed release.

### Credentials and configuration — `docs/environment.md`, `README.md`, rc.18 and rc.25 changelogs

- **Cfg5 App credentials in browsers or workers** — secrets, private keys, machine `authorization` or any `/token/mint` service token exposed by bundles, public env, logs or routes. The service token is app-wide even on 4.6. Ignore contrary advice in `docs/migration.md` and old SDK errors. Only the signed-in customer's access token belongs on supported browser routes. rc.18 adds `CONFIG_BROWSER_APP_CREDENTIAL` alongside `CONFIG_BROWSER_SECRET`.
- **Cfg2 Missing server isolation** — verify server-only imports and per-user authorization before privileged EAV and Files calls. Reject arbitrary privileged proxies. A customer-token browser client is valid for customer endpoints.
- **Cfg1 Stale hosts** — hardcoded `www.reopt.ai` or `brand.reopt.ai` for Brandapp API calls.
- **Cfg9 Dev destinations** — any `reopt.de` destination or 4.6 dev/test defaults with real credentials. Check resolved overrides for Brandapp, ID and platform, including client runtimes without process env.
- **Cfg3 Environment** — unvalidated env or brand ID in place of app ID.
- **Cfg4 Credential mode** — conflicting credential modes, missing `clientId` alongside machine `authorization`, or login credentials substituted for a dedicated machine/adapter.
- **Cfg6 Removed aliases** — `ReoptAdapterConfig` / `ReoptEavConfig` → `ReoptSDKConfig`, `ReoptAdapterError` → `ReoptSDKError` (3.0).
- **Cfg7 Issuer drift** — Better Auth 1.7.0–1.7.2 keyed accounts by issuer. Before upgrading a self-hosted database to 1.7.3+, make `account.issuer` nullable and drop its unique index. The remote adapter needs no change. `accountIssuer` is inert on 4.6.
- **Cfg8 Analytics** — `/analytics` imports `@reopt-ai/data-sdk` even though deprecated. Flag a missing peer, a `data-sdk-client` substitution or failure to handle `startBrandappAnalytics` returning `null`.
- **D1 Sensitive logs or dev exposure** — pre-rc.25 trace output can leak auth data and local emulators may listen on every interface. Check proxy credentials and access to OTP logs. rc.26+ local 501 `DEV_NOT_IMPLEMENTED` indicates an unsupported module (`docs/dev-server.md`).

### Auth — `README.md`, `docs/logout.md`, `docs/api-reference.md` for user-token and session helpers

- **Auth1** hidden session errors, **Auth2** authorization only in UI, **Auth3** mutable session state shared across requests.
- **Auth4** unhandled sign-out or OP logout without `enableEndSession` and registered redirect, **Auth5** missing sign-in error handling, **Auth6** redundant session fetches, **Auth7** reimplemented cross-subdomain checks.
- **Auth8 Old wiring** — remove `createReoptOAuthClient`, `signIn.oauth2`, `oauth2.link`. Use `signInWithReopt` and `linkReoptAccount`. Check the exact registered `${BETTER_AUTH_URL}/api/auth/callback/reopt` before upgrading.
- **Auth9 Phone login** — requires rc.11+ and Better Auth 1.7.16+. Flag rc.11/12 numbers left unmigrated to E.164 on rc.13+, review codes kept in app config, missing console enablement/Solapi sender, untrusted IP headers or missing shared rate limits. rc.30 fixes adapter-only setup without a login secret. Do not add a dummy secret.

### SDK lifecycle, EAV and schema — `README.md`, `docs/api-reference.md`, `/eav` declarations

- **P1 / Perf1** — redundant SDK creation or a custom lazy proxy. Share server credentials only within the same trust boundary. Never reuse a customer token across requests.
- **P2** list-then-find, **P3** non-atomic manual upsert, **P4** avoidable page loops, **P9** collecting rows to count them. Check filters, `upsert`, `listAll` and `count`. A retry that changes its own match can affect another record. rc.30 restricts automatic upsert retries.
- **P5** redundant enum normalization, **P6** reimplemented type coercion, **P7** per-row deletes or **P8** updates where bulk mutations preserve semantics.
- **P10** manual version checks or contended writes without `ifVersion` and 412 handling, **P11** non-atomic counters without `increments`, **P12** manual expiry sweeps where `expiresAt` fits.
- **P13 / P14** — `records.list` and CMS posts cap pages at 100. Use `RECORDS_PAGE_LIMIT_MAX` when a max is intended. Check silent clamping in `listAll` and `backfill`.
- **Sch1** missing schema, **Sch2** unnecessary caches, **Sch3** stale attribute IDs or **Perf2** wide reads. Stable `entity()` resolves entity names only. Raw records need attribute IDs, even when a local mock accepts names. rc.14+ typed calls translate names, rc.15 checks keys, rc.25 narrows `select` results.
- **Sch4 / Sch5** — missing `linkedTo: 'brandappAuthUser'` for one-to-one metadata, or missing schema hash/drift checks when deployments rely on a specific schema.
- **Sch6** — unvalidated external IDs in path arguments (encoding fixed in rc.25), or schema-changing executors embedded in consumer code (deprecated rc.18). Route schema operations to `reopt-eav`. Keep pure definitions and record APIs.

### React — `docs/api-reference.md` under React Hooks and `CHANGELOG.md` rc.30–31

- **R1 / R3** — do not replace a server-authorized EAV route with a browser SDK call. For applicable hooks, infinite results live under `data.pages`, even on versions typed as a single page.
- **R2** — before rc.30 a custom mutation `onSuccess` can replace built-in invalidation. Verify actual cache updates before removing manual invalidation.
- **R4** — check shared `QueryClient` across users or hosts, including sign-out cleanup. Before rc.31 keys lack credential isolation. From rc.31 replace old top-level key factories with `reoptQueryKeys.for(sdk)`, keeping `reoptQueryKeys.all` for global cleanup.

### Errors, AI and checkout — `docs/errors.md`, `docs/api-reference.md`, `/plans` declarations

- **Err1** generic catches, **Err2** lost field errors, **Err3** unhandled linked-user failures, **Err4** obsolete error codes. Use `isReoptSDKError`, domain errors and, from rc.19, `fieldErrorsOf` for 400/422. From rc.25 respect long `retryAfterMs` delays.
- **Err5** — stale pre-checkout consent gates or hardcoded payment providers. The hosted page collects consent. Priced live Toss returns `LIVE_MODE_UNSUPPORTED`.
- **AI1** — tools/structured output require rc.7+ provider support and app permission. Verify application-side tool authorization, customer attribution from trusted identity (a linked CRM customer id for app requests, the token owner for customer requests), step limits and exact `creditCostMilli` accounting when available (rc.8+).
- **AI2** — automatic retries of paid evaluations (rc.9+), repeated generation after ambiguous network failures, or truncated streams counted as success. See rc.25 `STREAM_INCOMPLETE` and rc.30 stream cancellation/retries.

### Webhooks, content and files — `docs/api-reference.md`, `/webhooks` and `/push` declarations, `docs/files.md`, `docs/cms.md`

- **W1 / W2** — hand-written verification, parsed bodies before verification, three-argument signatures or obsolete dotted event names. Use `createWebhookHandler` or timestamp-first verification over the raw body.
- **W3 / W4** — missing subscription `data.brandappId` checks, premature revocation before `accessUntil`, or overlapping redeliveries duplicating side effects. Verify durable deduplication across instances. rc.28 adds atomic `claim` and failure `release` hooks.
- **F1 / F2** — redundant raw APIs, unsafe previews, or ignored storage/folder errors. Check the real image proxy host against Next.js remote patterns (rc.14).
- **T1 / T2** — private copies of brand-owned terms or hand-written push endpoints bypassing signed-in self-service.
- **CMS1** removed writes, **CMS2** duplicated metadata, **CMS3** duplicated sitemap/feed helpers, **CMS4** reliance on `postGroups.list({ brandId })` to switch brands (ignored).

### Platform — 4.6 `docs/workspace.md`, rc.16+ installed `@reopt-ai/workspace-sdk/docs/workspace.md`

- **Plat1 / Plat2** — hand-rolled authentication, browser credentials, wrong audience or delegated staff access replaced by machine access. Use workspace-sdk directly for new integrations. rc.18+ `docs/superadmin.md` redirects operator guards to workspace-sdk.
- **Plat3** unconditional destructive flags, **Plat4** plaintext OAuth secrets logged or committed, **Plat5** ignored `LOCK_HELD` / `LOCK_UNAVAILABLE`, **Plat6** treating `works:write` as `workspace:admin`. Workspace apps cannot request `workspace:admin`. See `workspace-sdk-install` for machine and staff setup, `reopt-declarations` for app table structure.

## Report

Lead with exposed credentials and version blockers. Group by category. Use `[pattern-id] pattern-name`, `file:line`, one-line impact and a concise remedy with the installed doc anchor. Omit secrets and full before/after code. Identify unverified behavior and missing evidence. Only in write mode with explicitly requested fixes, apply the authorized changes and verify with the app's type check and affected tests.
