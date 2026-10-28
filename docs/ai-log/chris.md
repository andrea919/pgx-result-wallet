# AI Log — Chris

Oldest first.

## Oct 27, 2026

### Workspace skill

- **Task:** add a short repo map, so Claude doesn't re-read every reference file at the start of each task
- **Prompt summary:** create a /workspace skill if it makes the work more efficient and saves tokens
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - `.claude/skills/workspace/SKILL.md`: what lives where, which file is the source of truth for what, the settled design decisions and the end-of-task checks
  - One line added to `.claude/README.md`
  - Branch `chore/workspace-skill`
- **Checked:** read against `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, `00-outline.md` and the path rules. The skill says the linked files win whenever it disagrees with them.
- **Kept or changed:** to fill in

### Roadmap Step 2: UI design, data design and draft data

- **Task:** design the demo: user flows, screens in words, the data format, made-up patients, and plain-language content for every gene-drug pair, each with a source
- **Prompt summary:**
  - Implement Step 2 of the roadmap, following all repo conventions, with a Sonnet subagent doing the work.
  - I chose: results entered as metabolizer types, the label "normal" dropped, all of Step 2 in one pass, and JSON data files.
- **Tool:** Claude Code, Claude Opus 5.5 (planning, review, commits). It ran a Claude Sonnet subagent for the drafting (exact version: to confirm) and the `safety-reviewer` agent.
- **Result:**
  - `docs/design/01-ui-design.md` (branch `docs/ui-design`)
  - `docs/design/02-data-design.md` (branch `docs/data-design`)
  - `src/data/` sources, genes, medicines, messages, five made-up patients and 26 draft rules (branch `data/demo-content`, built on `docs/data-design`)
- **Checked:**
  - The subagent opened the CPIC guidelines and FDA labels it cites (on PMC and DailyMed).
  - A separate `safety-reviewer` re-opened the sources and found 3 blocking issues, all sent back for fixing:
    - one warfarin rule its source did not support
    - the doctor summary showing "typical" without the not-safe line
    - the open ancestry question
  - After the fixes, a script check confirmed:
    - every rule has a source that exists
    - every rule has a summary text and ends by pointing to the doctor
    - the not-safe flag matches the result type
    - no dose numbers or banned verbs appear
  - The safety-reviewer was not re-run after the fixes. All 26 rules are still `verified: false` until a teammate checks them against the source.
- **Kept or changed:** to fill in

### CI and data safety tests

- **Task:** run tests on every pull request
- **Prompt summary:** add a CI action that runs tests on every PR. I chose Vitest plus the safety tests from `risks.md`, and lint in CI even though it fails until a separate lint fix.
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - `tests/data-safety.test.ts` (209 checks covering risks 1 to 4)
  - `.github/workflows/ci.yml` (separate test, build and lint jobs)
  - Vitest and an `npm test` script
  - Branch `test/data-safety-ci`, stacked on `data/demo-content`
- **Problems and fixes:**
  - A plain `npm ci` fails on `main`, because typescript-eslint doesn't support TypeScript 7. CI uses `--legacy-peer-deps` until the lint fix.
  - The new source test found two warfarin rules citing the CPIC database, which is not a guideline or label. Fixed on `data/demo-content`.
- **Checked:**
  - Bad data planted on purpose (a dose amount, advice wording, no doctor pointer, a wrong not-safe flag, an unknown source, a coverage gap). Each one failed the right test.
  - CI rehearsed in a clean checkout: install, tests and build pass, lint fails as expected.
- **Kept or changed:** to fill in

### Fix lint

- **Task:** make `npm run lint` work
- **Prompt summary:** make a PR to lint everything
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - TypeScript pinned to `~6.0.3`, because typescript-eslint supports only versions below 6.1
  - The `--legacy-peer-deps` workaround removed from CI
  - Branch `fix/lint`, stacked on `test/data-safety-ci`
- **Checked:** in a clean checkout, a plain `npm ci`, lint, build and tests (209) all pass. The lockfile diff removes only TypeScript 7's platform binaries.
- **Kept or changed:** to fill in
