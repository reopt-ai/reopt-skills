---
name: workspace-sdk-install
description: |
  Install or upgrade @reopt-ai/workspace-sdk for Reopt workspace apps, staff sign-in, machine clients, public forms, workspace orders and quotes, MCP tools, webhooks or emulation. Use for "workspace SDK setup", "createConnectClient", "createPlatformClient", "워크스페이스 앱 개발", "직원 위임 로그인" or "리옵트 주문 연동". For audits use workspace-sdk-review. For kit deployment use workspace-kit-connect. For Brandapp customers use brandapp-sdk-install.
target: "@reopt-ai/workspace-sdk"
targetMinVersion: "0.1.0-rc.43"
---

# Workspace SDK installation

**Read-only mode** — `--check`, `--dry-run` or a request for inspection overrides all setup and verification steps. Inspect existing files and report version, peer gaps, marker state and proposed changes only. Do not write files or markers, install, run package or project commands, start services, call APIs, generate keys or edit credentials. Keep linked skills read-only.

## Resolve the dependency

1. Inspect the app's own manifest, lock and resolved package. The SDK is a prerelease. Confirm the intended version before changing an existing pin. Check `npm view @reopt-ai/workspace-sdk dist-tags --@reopt-ai:registry=https://registry.npmjs.org`. At this review `latest` points to rc.0, `next` to rc.43. For a new RC integration pin `@reopt-ai/workspace-sdk@0.1.0-rc.43` exactly with the project's package manager. Use Node 20+ and ESM.
2. Remove a stale project-level GitHub Packages override for this public package without disturbing unrelated private registry access. Declare a direct dependency when importing it. Brandapp SDK 4.7.0-rc.40 brings its own rc.40, which lacks later features.
3. Read the installed `package.json` exports and optional peers. Install only what the selected entries use. For rc.43 use the following map, including peers pulled in by imports inside the package.

| Entry | Consumer dependencies |
|---|---|
| Root, `/installation`, `/social` | `zod` 4 and `@better-auth/core` >=1.7.7 |
| `/connect`, `/testing`, `/testing/serve` | `zod` 4 |
| `/machine`, `/resource` | `@better-auth/core` >=1.7.7 |
| `/better-auth` | `better-auth` >=1.7.18 and matching `@better-auth/core` |
| `/ai` | `@ai-sdk/provider` >=4 |
| `/file-upload`, `/order-upload` default uploader | `@vercel/blob` >=2 |

## Pin agent rules

In install mode, read the installed package's `dist/agent-rules.md` if present, otherwise this skill's `agent-rules.md`. Insert one block in the consumer's `AGENTS.md` (fall back to `CLAUDE.md` if present, otherwise create `AGENTS.md`). On repeat replace only the contents and preserve everything outside. Stop and report malformed, nested or duplicate markers without editing.

```
<!-- BEGIN:reopt/workspace-sdk-agent-rules -->
…rules…
<!-- END:reopt/workspace-sdk-agent-rules -->
```

## Identify the caller before wiring credentials

- **Workspace app** — use one installation per deployment environment. Console-created installations are edited by the owner in the platform console. Code-originated requests require a signed manifest and human approval. Verify the installation, environment, brand binding and approved scopes before using client ids.
- **App server** — use the machine client with explicit minimum scopes, a server-held private JWK and registered public JWKS. No shared secret. Use the installed `reopt-keygen` only with output going directly to secret storage. Publish only public keys, register after deploy and verify the new key before retiring an old one. Keep platform and ID origins aligned.
- **Staff** — use a separate connect client and the registered callback `${BETTER_AUTH_URL}/api/auth/callback/reopt`. For Works, intersect delegated `workspace:read` or `workspace:write` with the member’s corresponding Works permissions. In Next.js run `refreshInProxy` in `proxy.ts` where rotated cookies can be persisted. Forward the refreshed request cookie and every response Set-Cookie. A Server Component cannot save the rotation. Keep delegated access per user and request on the server. Check current permissions and scopes, handle 403, and obtain fresh consent for new scopes. A brand binding on machine reads does not narrow staff access. Never fall back to a machine credential on denial.
- **Visitor** — published forms use the browser-safe `/forms` entry directly against the correct Studio origin. Customer order and quote links instead go through the app server. Isolate machine tokens to `orders:submit` alone or `quotes:respond` alone respectively. Keep access links out of logs and analytics. Preserve the edition the person actually saw. A conflict requires a fresh review.

## Route to the installed package

Paths below are relative to `@reopt-ai/workspace-sdk/`. Prefer the installed types and `CHANGELOG.md` for changes missing from prose.

| Task | Read |
|---|---|
| Console vs signed installation, registration, rotation, back-channel, owner-approved MCP reads | `docs/installation.md`, `docs/machine.md` |
| Staff sign-in, role and scope checks, version conflicts, errors, file access | `docs/workspace.md` § Delegated access |
| Works, CRM, posts, products, notifications, proposal inbox, app rows and webhooks | `docs/workspace.md` and the corresponding export types |
| Public form submissions, uploads, consent and field errors | `docs/forms.md` |
| Order flow, specs, uploads, quotes, customer links and PDFs | `docs/workspace.md` § Taking orders, § Quotes, § Order flows |
| Staff AI, machine evaluations, Bridge printing | `docs/workspace.md` § AI, `CHANGELOG.md` rc.36 and rc.43. Pass only the short-lived print ticket to Bridge |
| Resource verification, social operations, operator guard | `docs/resource.md`, `docs/social.md`, `docs/operator.md` respectively |
| In-memory clients, multi-app dev server, seed data | `docs/testing.md` and `README.md` |
| Forms, table schema, groups and pipeline declarations | `reopt-declarations` with member CLI 0.11.1+ |

**Scope correction** — the table example in rc.43's `docs/workspace.md` asks for `workspace:admin`. Workspace app installations cannot request it. Use `reopt table` under a member session for structure. Remove this legacy grant from a workspace app's requested scopes before reinstalling or editing scopes. Keep staff row access separate from machine `tables:read`.

## Verify

Type-check and build the app. Test the actual client with the emulator's fetch, including permission denial and conflicts. Keep unauthenticated dev routes local and out of production. For an authorized real connection verify machine and staff identities separately with read-only calls. Emulator success cannot prove registration, sign-in or access to production data.
