---
name: brandapp-sdk-install
description: |
  Install or upgrade @reopt-ai/brandapp-sdk in a customer-facing Brandapp. Use for "brandapp sdk setup", "brandapp integration", "Brandapp OAuth", "브랜드앱 SDK 설치", "브랜드앱 전화번호 로그인" or "브랜드앱 결제 연동". Covers Better Auth, EAV, Files, AI, analytics, webhooks and offline setup. For an audit use brandapp-sdk-review. For staff workspace apps use workspace-sdk-install.
target: "@reopt-ai/brandapp-sdk"
targetMinVersion: "4.6.0"
---

# Brandapp SDK Install

Use for one customer-facing Brandapp. For an app that works on a workspace as staff or has no Brandapp, use `workspace-sdk-install`. For a workspace-kit site connection, see `workspace-kit-connect`.

**Read-only mode** — `--check`, `--dry-run` or a request for inspection overrides the installation steps below. Inspect existing files and report version, peers, marker drift and proposed changes only. Do not write files or markers, install, run project scripts, start services, call APIs or change credentials. Carry this restriction into any linked skill.

## Pin the shared rules

In install mode, prefer the installed module's `dist/agent-rules.md` when present. The published 4.6.0 and 4.7.0-rc.40 tarballs need this skill's `agent-rules.md`. Append one block to the project's `AGENTS.md` (fall back to `CLAUDE.md` if present, otherwise create `AGENTS.md`). On repeat installs, replace only the content inside these markers. Preserve all other text. Stop and report malformed, nested or duplicate markers without editing.

```
<!-- BEGIN:reopt/brandapp-sdk-agent-rules -->
…rules…
<!-- END:reopt/brandapp-sdk-agent-rules -->
```

## Choose the package and peers

1. Check the lockfile and the installed package manifest. For a new install use public npm `latest` (4.6.0). Preserve existing prerelease pins. If a requested feature needs `next` (checked at 4.7.0-rc.40), explain the version requirement and get agreement before opting in. The CLI's SDK dependency does not select the application's SDK.
2. Inspect the project `.npmrc` and `npm config get @reopt-ai:registry`. Remove only a legacy project line `@reopt-ai:registry=https://npm.pkg.github.com`. Preserve other settings. Ask before changing user/global configuration. No GitHub token is needed.
3. Install optional peers for the features used. Better Auth needs `better-auth ^1.7.4` on stable. On rc.40 use `better-auth ^1.7.7` and matching `@better-auth/core >=1.7.7` for `/better-auth`. The core peer is also needed by `/machine`, `/installation`, `/workspace`, `/social` and `/resource` even without login. Phone login requires Better Auth **1.7.16+**. Check the resolved versions.
4. Other optional peers include `@ai-sdk/provider >=4`, `react >=18`, `@tanstack/react-query >=5`, `@reopt-ai/opt-editor >=1`, `hono >=4` and `zod >=4` for `/workspace` and the rc.40 `/social` and `/installation` exports. Only `/analytics` requires the deprecated `@reopt-ai/data-sdk >=0.1.1` package name. Substituting `data-sdk-client` does not satisfy that import.

## Wire the consumer project

- Use a gitignored local env file and deployment secrets. `BRANDAPP_ID` is the app ID. `BRANDAPP_CLIENT_ID` / `BRANDAPP_CLIENT_SECRET` belong to the login client. `BRANDAPP_WEBHOOK_SECRET` must be passed explicitly. `BRANDAPP_SDK_*` controls diagnostics. Only public values such as `NEXT_PUBLIC_BRANDAPP_EAV_HASH` belong under `NEXT_PUBLIC_*`. Migrate pre-2.0 credential names using `docs/environment.md`.
- **Set trusted endpoints before using credentials.** Stable dev and test defaults point at retired `*.reopt.de:3443` hosts. For real Reopt use `REOPT_BASE_URL=https://brandapp.reopt.ai`, `REOPT_ID_BASE_URL=https://id.reopt.ai`, and `REOPT_PLATFORM_URL=https://platform.reopt.ai` for legacy platform calls. Pass explicit URLs in runtimes without those env vars. rc.40 dev defaults use `*.local.reopt.io`. For offline tests point both hosts at the emulator. Never disable TLS verification in project env.
- **All versions, including stable** — keep secrets, private keys, machine `authorization` and `/token/mint` service tokens server-only. A minted token grants app-wide access even when short-lived. Ignore the unsafe browser advice in `docs/migration.md` and older SDK errors. Browser and worker clients may use only the signed-in customer's access token on supported customer routes. Put EAV and Files behind authenticated server actions/routes that check ownership and allowed operations. Never forward arbitrary requests with app credentials.
- Stable `clientId` + `clientSecret` server calls require an existing client with the relevant transitional scopes. If these scopes are absent, check the registered credential type. Do not broaden a login client to work around authorization failures.
- **rc.40 server setup** — keep separate web (login), machine (data, AI, Files) and adapter (remote Better Auth, `brandapp:auth-adapter`) clients. Use the installed `reopt-keygen` locally, protect `REOPT_CLIENT_PRIVATE_KEY_JWK`, register only public keys via `/.well-known/reopt-client-jwks.json`. Configure `clientId` with the matching `authorization` provider for the Brandapp API audience. The env singleton still uses Basic credentials. Follow the package README and workspace-sdk rotation guide.
- Keep `createReoptBetterAuth`, `createReoptAdapter` and `createReoptOAuth` in server-only modules. Set `BETTER_AUTH_URL` to the exact browser-facing origin. Before upgrading from Better Auth 1.6, register `${BETTER_AUTH_URL}/api/auth/callback/reopt` for custom clients. Replace the old client plugin and `signIn.oauth2` / `oauth2.link` calls with the README's browser helpers.
- Self-hosted Better Auth databases created with 1.7.0–1.7.2 need a nullable `account.issuer` and removal of its unique index before 1.7.3+. The remote adapter needs no schema change. Keep logout app-local unless the client has `enableEndSession` and a registered post-logout URI.
- **Phone login** — check the app setting, workspace Solapi connection and sender, trusted IP forwarding and shared rate limits. For rc.11/12 upgrades plan migration of stored domestic numbers to E.164 **before deployment** to prevent duplicate accounts. From rc.13 register dedicated review numbers in the console, never in app env. Match the code length to `otpLength`.
- Optional `npx @reopt-ai/cli brandapp init` scaffolds dev mode only. Set up the app's own SDK module, auth routes and webhook handlers as needed. Stable's unauthenticated dev server can listen beyond localhost. Isolate it, use test fixtures, avoid real credentials and trace logging. rc.25+ defaults to localhost. Never enable the production bypass.

## Read the installed package

Paths below are relative to `node_modules/@reopt-ai/brandapp-sdk/`. Read the installed package's own `CHANGELOG.md` for changes after 3.0. For prerelease features check the specific RC entry and exported declarations before copying a sample.

| Task | Read |
|---|---|
| SDK init, user-scoped auth, cross-subdomain sessions, webhooks, EAV, React, AI | `docs/api-reference.md` |
| Lazy singleton, OAuth and Better Auth wiring, phone login, server credentials, installation | `README.md`, `CHANGELOG.md` (4.0 and applicable RC entries), `docs/environment.md` |
| OIDC back-channel / RP logout | `docs/logout.md` |
| Errors, EAV linked users, Files limits, field diagnostics | `docs/errors.md` and installed types (rc.19 covers 400 and 422, rc.25 expands typed failures) |
| EAV entities, auto-pagination, schema drift | `README.md`, `/eav` declaration JSDoc. Stable's typed client resolves entity names only. Use real attribute IDs with raw records. rc.14+ translates typed attribute names, rc.25 narrows typed `select`. Keep list pages at 100 or fewer. |
| EAV schema changes | `reopt-eav` for CLI dry runs and migrations. rc.18 deprecates SDK schema mutation and migration execution. Definitions, pure helpers and record operations remain. |
| AI provider, tools, structured output, reasoning, json-render, Jev evaluation | `docs/api-reference.md` under AI SDK Provider. Tools require rc.7+, evaluation rc.9+. Check app permissions, derive customer attribution from the authenticated identity and avoid repeat billing on retries. |
| Cached queries, infinite pages, mutation callbacks | `docs/api-reference.md` under React Hooks, `CHANGELOG.md` rc.30–31. Isolate query caches across users and environments. |
| Hosted checkout, cancellation, subscription events | `docs/api-reference.md` and `/plans` declarations. Hosted checkout collects consent. Ignore legacy `RequiredTermsError` pre-checks. Use the returned URL. Priced live Toss returns `LIVE_MODE_UNSUPPORTED`. |
| Brand-owned terms, consent, feedback | `docs/api-reference.md` and `/terms` declarations for `listWithMeta` |
| Push tokens, analytics bridge | `/push` and `/analytics` declarations, `CHANGELOG.md` 4.1. Handle disabled analytics (`null`). |
| CMS, SEO, file manager, image hosts | `docs/cms.md`, `docs/files.md` and rc.14 file host correction. For the React file browser, see `opt-filemanager-install`. |
| Existing 4.6 platform integrations | `docs/workspace.md` (legacy client credentials) |
| rc.16+ platform re-exports, installations and key rotation | Resolve the matching `@reopt-ai/workspace-sdk` package and read its `@reopt-ai/workspace-sdk/docs/workspace.md`, `@reopt-ai/workspace-sdk/docs/installation.md` and `@reopt-ai/workspace-sdk/docs/machine.md`. Prefer direct imports for new code. For operator guards see Brandapp rc.18+ `docs/superadmin.md` and `@reopt-ai/workspace-sdk/docs/operator.md`. |
| Offline tests and emulation | `docs/testing.md`, `docs/dev-server.md`, rc.26+ `DEV_NOT_IMPLEMENTED` (501 means unsupported locally) |

## Verify

- Run the consumer type check. For Auth, check the configured local `/api/auth/ok` endpoint and exact redirect URI.
- Exercise a permitted read with a test identity (e.g. server-side `sdk.eav.entities.list()` for EAV). Check host, app ID, audience and scopes on failures. Verify another customer's records are inaccessible.
- Verify the shared marker occurs once and no private credential reaches client code, logs or tracked files.
