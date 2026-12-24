# workspace-kit-connect

Connect a workspace-kit site (a copy of `reopt-ai/reopt-enterprise`'s
`apps/starter`) to a real Reopt workspace: the workspace-app installation in
the platform console, the environment-specific settings, the app's key, and how to read
the console's connection states.

Use `--check` or `--dry-run` to inspect local evidence without deploying, generating keys or contacting Reopt. For client code and authorization audits use `workspace-sdk-review`.

## Use when

- a site that runs in dev mode is going to its first real environment
- the app's public key address answers 404, or the console shows 등록 필요
- staff sign-in or the machine credential fails right after a deploy
- a second environment (staging, a local Reopt) needs its own installation

## Not for

- Brandapp projects (`@reopt-ai/brandapp-sdk`, `BRANDAPP_*`) — `brandapp-sdk-install`
- reopt Data analytics on the same site — `data-sdk-install`
