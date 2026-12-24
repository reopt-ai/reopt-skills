# Creative project sync rules

Read the installed `@reopt-ai/opt-cli/README.md` § Project Sync and the selected `opt project <command> --help`.

- Verify the repository, project ID, pages directory and trusted origin before sending credentials. Keep `OPT_PROJECT_TOKEN` and legacy cookies out of output and version control.
- Inspect `opt project status --json` and local diffs. Preview pulls with `--dry-run --json` and account for shared project files. Never infer permission to push, relink or overwrite edits.
- Edit node sidecars. Generated TSX is regenerated on sync. Preserve both sides of conflicts and reconcile against a fresh base. Never fabricate ledger hashes.
- Push only authorized pages. A missing slug list targets every pulled page. Push has no dry run. Check per-page outcomes and blocked project files after writes.
