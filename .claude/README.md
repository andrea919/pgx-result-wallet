# .claude: how Claude Code works in this repo

This folder is shared through git, so Claude Code behaves the same for both of us. Changes here change how Claude works for the whole team. Review them like code.

## What's here

- **`settings.json`:** turns on the two hooks below.
- **`hooks/`:** rules that are enforced in code, not left to Claude's judgment. They need Node.js installed.
  - `guard-main-branch.mjs` blocks `git commit` and `git push` while on `main`.
  - `check-safety-wording.mjs` blocks dose amounts and advice wording ("take", "stop taking", "switch to", "reduce your dose") in anything written to `src/data/`. Safety messages that say "do not" or "never" are allowed.
- **`rules/`:** conventions that load automatically when matching files are edited.
  - `data-files.md` applies to `src/data/**`.
  - `design-docs.md` applies to `docs/design/**`.
- **`skills/`:** step-by-step procedures Claude loads when a task matches.
  - `add-gene-drug-rule`: source, wording, verification and review for any rule change.
  - `log-ai-use`: how to write an AI log entry. Claude asks you for the "Kept or changed" line.
- **`agents/`:** separate reviewers with their own context.
  - `safety-reviewer`: a read-only reviewer for rules and patient-facing wording. It opens the sources and reports problems; it can't edit.

## Which tool does what

- **Always true for every task:** `CLAUDE.md`
- **True for certain files:** `rules/`
- **A procedure for certain tasks:** `skills/`
- **A fresh pair of eyes:** `agents/`
- **Must never break:** `hooks/`, plus the automated tests once the app exists

Hooks only run inside Claude Code. Edits made by hand skip them. That's why the planned test in `docs/design/risks.md` (risk 1) is still needed.

## Personal settings

Personal tweaks go in `.claude/settings.local.json` or `CLAUDE.local.md`. Both are in `.gitignore`, so they stay on your machine.

## Not here yet, on purpose

No commands, no MCP servers, no more agents. We add them when a real task needs them, not before.
