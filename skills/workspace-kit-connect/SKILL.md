---
name: workspace-kit-connect
description: |
  Connect or troubleshoot a deployed Reopt workspace-kit site from reopt-enterprise apps/starter. Check the installation, per-environment settings, public JWKS, machine token and staff sign-in. Use for "connect workspace kit", "reopt-client-jwks 404", "public key not registered", "워크스페이스 키트 연동", "워크스페이스 앱 연동", "공개키 등록" or "배포 후 직원 로그인 안 됨". For SDK code audits use workspace-sdk-review. For Brandapp use brandapp-sdk-install.
---

# Workspace Kit — Connect to Reopt

**Read-only mode** — `--check`, `--dry-run` or an inspection request overrides the steps below. Review existing files and supplied diagnostic results only. Report the last evidenced stage, missing evidence and proposed next steps. Do not write files or markers, run app or CLI commands, call services, sign in, generate or register keys, change settings or deploy. Keep linked skills read-only.

A workspace-kit site runs with **no credentials** in dev mode (an in-memory Reopt) — which proves nothing about a real connection. This skill covers the step after that: one real installation per app, per deployed environment. It assumes work inside a `reopt-enterprise` checkout (the kits are not on npm). The kit's own docs are the reference: `docs/deployment.md` (variables, checklist), `README.md` § Connect real services, `docs/architecture.md`, the app's `.env.example` (`apps/starter` is the baseline), and `node_modules/@reopt-ai/workspace-sdk/docs/installation.md` / `machine.md`. Read them instead of restating them — and keep the CLI default `REOPT_WORKSPACE_ID` out of kit configuration. Use `workspace-sdk-install` for SDK dependencies and client code.

Commands are per app: `pnpm --filter <app> <script>` (`diagnose`, `verify:remote`, `reopt:register-keys`). Check the app's `package.json` — not every app has every script — and never use the root shortcuts for another app: they run the starter with the starter's variables.

## Who does what

| Step | Who | Why |
| --- | --- | --- |
| Create the installation, press buttons in the console | **The workspace owner**, signed in with two-step verification inside the last 5 minutes | Reopt refuses anyone else; an agent must not drive the console for them |
| Paste the settings block | Agent or user | Identifiers and addresses, no secrets |
| Generate and store the private key | User, or the agent **writing straight into the secret store** | The key is the app's whole credential |
| Diagnose, verify, read the result | Agent | Read-only |

## Step 1 — Create the installation (owner, platform console)

Give these steps directly to the owner. Never delegate them to another agent session. Start at `https://platform.reopt.ai/console` → the workspace → 연동 → **새 연동**.

1. 앱 — kind **워크스페이스 앱** (not 브랜드앱), an immutable slug and a name. For a single-brand site, bind the intended brand. This limits the machine client’s post and product reads and identifies incoming orders. Staff access still follows workspace roles.
2. 용도와 권한 — **직원 로그인 (connect)** for the admin console, **앱 서버 (machine)** for what the site reads on its own. Give the machine client `posts:read` (`/news`) and `tables:read` (sections that read an app table). The starter uses both clients. For an app that only runs a public site, check its own required variables. Never request `workspace:admin`. For app table structure use `reopt-declarations` with a member session.
3. 키와 주소 — type the production origin once in **운영 도메인** (`https://example.com`). The console fills `${origin}/.well-known/reopt-client-jwks.json` and, with 직원 로그인, `${origin}/api/auth/callback/reopt`. Open 고급 설정 only when the app serves them elsewhere.
4. 확인 — creating it is the approval.

One installation per environment (production, staging, a local `*.local.reopt.io` setup): the addresses are part of it.

## Step 2 — Copy the settings

The installation's page opens on **앱 서버 연결**. Press **환경변수 전체 복사** and paste into that environment's variables:

```
REOPT_INSTALLATION_ID=…
REOPT_CONNECT_CLIENT_ID=…     # only with 직원 로그인
REOPT_MACHINE_CLIENT_ID=…     # only with 앱 서버
NEXT_PUBLIC_SITE_URL=…        # the registered origin, when the addresses are the SDK defaults
BETTER_AUTH_URL=…             # the same origin, only with 직원 로그인
REOPT_STUDIO_URL=… / REOPT_PLATFORM_URL=… / REOPT_ID_BASE_URL=…   # only on a staging or local Reopt, always all three
```

Keep the three non-production origins together so local forms cannot submit to production. Paste what the console shows; do not read ids out of the address bar or reuse another app's or environment's. The block never contains a secret.

## Step 3 — The app's key and origin

Use the app's installed `reopt-keygen` (`pnpm --filter <app> exec reopt-keygen`). Its stdout contains the private JWK. Only run it with output going directly to a protected destination. If no secure sink is available, have the owner generate and store it privately. Avoid an unversioned npx install (`latest` is rc.0).

- Store the value as `REOPT_CLIENT_PRIVATE_KEY_JWK` in the **deployment's** secret store (and build environment, if pages are prerendered). There is no client secret and Reopt never sees this key.
- With 직원 로그인: `BETTER_AUTH_SECRET` = `openssl rand -base64 32`, different per environment. `BETTER_AUTH_URL` must equal the browser's origin character for character — the callback is compared exactly.
- **Order matters:** store the key in the deployment → deploy (or redeploy) → 공개키 다시 읽기 → sign in. A variable added after the last deploy is not in the running app.

## Step 4 — Publish, then let Reopt read it

After the deploy, `GET ${origin}/.well-known/reopt-client-jwks.json`:

| Answer | Meaning | Do |
| --- | --- | --- |
| 200, `{"keys":[…]}` with public members only | Published | Owner presses **공개키 다시 읽기** on the installation (or `pnpm --filter <app> reopt:register-keys` with that environment's variables). Reopt also re-reads daily |
| 404, body `{"error":"signing_key_not_configured"}` | The route is deployed; the key variable is missing in this environment | Step 3, then redeploy. The console says the same thing in words |
| 404, no such body | The route is not served, or the kit predates the reasoned 404 | `pnpm --filter <app> routes` (inspect changes with `routes:check` first when available), the deployment's root directory; then check the key variable anyway |
| 200 with `d` in a key | A private key was published | Treat it as leaked: new key, then publish again. Reopt refuses the whole set |
| Redirect, 401/403, HTML | Something answers before the app (Vercel deployment protection redirects signed-out requests) | Register a domain that opens without protection. Do not switch protection off or mint a bypass secret to get around it. Reopt does not follow redirects |

The machine client and staff sign-in both require a registered key. Public forms do not test this connection. Sign-in then lands back on `/sign-in` with a hint about the public key, and `/admin` cannot be reached to look at its own status screen. Look at the console instead.

## Step 5 — Read how far it got

앱 서버 연결 shows what Reopt itself observed, in order:

| Column | Waiting | Confirmed | Becomes confirmed when |
| --- | --- | --- | --- |
| 공개키 | 등록 필요 | 등록 완료 | Reopt read the JWKS and registered the key |
| 앱 서버 (machine) | 첫 인증 대기 | 토큰 발급 확인 | The app obtained a token — check `/api/health` because `/news` can be cached |
| 직원 로그인 (connect) | 첫 로그인 대기 | 직원 인증 확인 | A workspace member signed in at `/admin` |

"등록 완료" alone is not a working connection. 확인할 수 없음 means Reopt could not read its own usage record just now — not that the app failed. A machine client unused for 35 days reads as waiting again.

## Verify

1. `pnpm --filter <app> diagnose` — configuration only, no network. Fix every ✗.
2. `pnpm --filter <app> verify:remote --origin=https://<production origin>` — published → registered → credential, real and read-only. It needs **that deployment's** variables; without them trust Step 5.
3. Have a member sign in and check `/admin/integrations` for the expected connections. `/api/health` → `{"status":"ok"}`.
4. With a manager session, CLI 0.11.1+ `reopt inventory --workspace <id> --app <slug>` can check granted scopes, pending changes and key health without reading rows. Verify the news group slug and the environment-specific inquiry id in `forms.lock.json` against the kit README. For delayed news, see `docs/deployment.md` on `postsChanged` and hourly regeneration.

## Safety

- Never print, log, commit or paste `REOPT_CLIENT_PRIVATE_KEY_JWK` or `BETTER_AUTH_SECRET` — not into chat, an issue, or another agent session. Check presence by name only.
- One key pair per environment. Rotate with `REOPT_CLIENT_PRIVATE_KEY_JWK_NEXT` as `docs/deployment.md` § Key rotation describes — never by replacing the variable in place.
- `NODE_ENV=production` never falls back to dev mode: missing variables are errors there, by design. Do not set `REOPT_DEV_MODE=true` on a deployment.
- Changing an installation's addresses or scopes later is the owner's action in the console (주소 수정 / 권한 수정); client ids and registered keys stay. Removing a scope does not revoke tokens already issued.
- Do not point a preview deployment at the production installation: its origin is not the registered one, so sign-in fails, and its data would be production's.
- A machine token asks for exactly the scopes a call needs; a scope the installation lacks fails that call (`/news` → `posts:read`, app tables → `tables:read`). Public pages read variables at **build** time too — set them in the build environment.
- Deploy and push only when the user asks.
