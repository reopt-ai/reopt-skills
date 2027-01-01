## reopt Data project configuration

Read the installed `@reopt-ai/data-cli/README.md` under “Project as Code” and check `reopt-data definition --help`. Keep event catalogues and measurement model releases separate.

- Verify the environment, API origin, project ID, definition directory and corresponding lock as one target. Organization keys belong only in CI/server secrets. Never rotate keys to obtain one.
- Track `project.json`, `error-rules.json`, `alerts.json`, local schemas and the correct lock. Preserve rule order. A missing setting takes its default. Removing a managed key can delete that rule or alert. Use `definition unlink` only for an authorized handoff back to the console.
- Use `${env:NAME}` for alert destinations. Import or pull may write literal secrets. Replace them immediately, check `secretsWritten` and never print or commit destination values.
- Review `definition diff` and the non-applying push plan before an authorized write. Retention changes may purge stored data. Never force, prune imported items or approve destructive changes automatically.
- Keep private pending files out of version control. On an uncertain apply preserve the operation, inputs and lock. Recover with the same authorized command. Verify drift with `definition verify` (exit 8 means drift).
