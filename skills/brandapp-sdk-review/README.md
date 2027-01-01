# brandapp-sdk-review

Audit an app's `@reopt-ai/brandapp-sdk` integration against its installed stable or prerelease version.

Reviews are read-only by default. Both `--check` and `--dry-run` leave the project, rules and services untouched. Findings include the affected code, impact and a version-specific remedy.

## Use When

- a project already depends on `@reopt-ai/brandapp-sdk` and you want a usage audit
- you need to check browser credentials, customer isolation, phone login or schema migrations
- you need to audit EAV usage, cache isolation, billable AI retries or webhook delivery
- pre-release review to catch missing error handling or SDK error-type branching
