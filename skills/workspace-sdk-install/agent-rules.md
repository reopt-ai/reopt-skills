# Reopt workspace apps

- Resolve the app's own `@reopt-ai/workspace-sdk` version and exports. Check RC tags and peers before updating. The copy inside Brandapp SDK can differ. Read `README.md`, `CHANGELOG.md` and top-level `docs/` in the installed version.
- Use `docs/installation.md` and `docs/machine.md` for per-environment clients, public JWKS, key rotation and approved MCP reads. Keep private JWKs, webhook secrets, staff tokens and machine credentials server-only and out of logs. Console installations stay owner-managed.
- Use `docs/workspace.md` for delegated staff actions and machine APIs. Enforce current scope and role per request. In Next.js refresh rotating staff credentials in the proxy and propagate cookies to the request and response. Never substitute machine access for a refused staff action. Re-read on version conflicts and check idempotency before retrying writes.
- Use member CLI `reopt table` for app table structure. Workspace apps cannot request `workspace:admin` despite older schema examples. Staff row access and machine `tables:read` are separate.
- A machine table read can return every row. Filter rows and columns on the server before rendering. Check delegated permissions separately when linking app rows to tasks.
- Serve public forms directly from the browser via `/forms` (`docs/forms.md`). Mediate order and quote links on the server with distinct single-scope tokens (`orders:submit` or `quotes:respond`). Preserve the viewed quote edition. Protect customer links from logs.
- For resource verification, social and operator access read `docs/resource.md`, `docs/social.md` and `docs/operator.md`. Use `docs/testing.md` for local emulation. Never deploy the unauthenticated emulator.
- Verify webhooks before side effects. Deduplicate by event ID, allow out-of-order delivery and revalidate published content after deletions. Pass only the short-lived print ticket to Bridge. Check `CHANGELOG.md` for feature availability.
