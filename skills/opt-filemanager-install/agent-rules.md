# opt-filemanager host rules

Read the installed `@reopt-ai/opt-filemanager/README.md`, `CHANGELOG.md` and `dist/index.d.ts` before changing the connector.

- Import `@reopt-ai/opt-filemanager/styles.css` once. Custom layouts need `data-opt-filemanager` for scoped tokens and resets.
- Keep the connector stable within one user and backend. UI capabilities restrict actions. The server enforces access, including folder moves, locked entries, previews and refreshed URLs.
- Brandapp Files requires an authenticated server boundary. Keep SDK credentials and app-wide tokens there. Restrict every operation and listing to the caller's scope.
- Follow `nextCursor`. Put folders on the first page. Advertise search, type filters and server ordering only when supported. The 0.3.0 adapter's `image/` prefix needs translation to `image/*` for Brandapp Files.
- Separate signed preview URLs and their expiry from stable copy links. Never log or persist signed URLs as share links.
- Manager-owned uploads abort on unmount. For navigation use an app-owned queue with the same connector. Dispose it when the user or backend changes. A full reload ends the queue. A completed byte transfer can still be awaiting server verification.
