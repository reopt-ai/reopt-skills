# opt-calendar integration rules

Read the installed `@reopt-ai/opt-calendar/README.md`, `CHANGELOG.md` and entry declarations for the resolved version.

- Use public npm, Node 20+ and React / React DOM 19. Import `@reopt-ai/opt-calendar/styles.css` once. Use the client root for the interactive calendar and `/server` for validation and AI handlers.
- Preserve CalendarSpec fields and identifiers. Use absolute instants with offsets for timed events, floating dates for all-day events and wall times with a schedule zone for availability.
- Public booking requires `bookingMode="public"`. Enforce access and recheck availability on the server. Keep internal scheduling and administration private.
- Bound remote fetches to the visible window. Keep model credentials server-side and review proposed patches before persistence.
