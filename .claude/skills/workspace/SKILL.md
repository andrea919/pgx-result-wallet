---
name: workspace
description: One-page map of this repo — where things live, which file is the source of truth for what, the design decisions already settled, and the checks every task ends with. Load at the start of any task (or brief a subagent with it) instead of re-reading PRODUCT.md, DESIGN.md, the outline, the rules and the skills one by one.
---

# Workspace map

A digest, not a source. If this page and a linked file disagree, the linked file wins. Fix this page in the same pull request that changes the linked file.

Read a linked file in full only when the task edits it or needs its exact wording.

## Source of truth, in order

1. `CLAUDE.md`: hard rules. Always loaded.
2. `PRODUCT.md`: users, scope, constraints, voice.
3. `DESIGN.md`: palette, type, gene speed scale, result card, layouts. Its "Fixed" items need the team's OK to change.
4. `docs/design/00-outline.md`: the settled design decisions (summarized below).
5. Impeccable plugin defaults come last.

## Where things live

- `docs/roadmap.md`: the six steps and their dates.
- `docs/research/sources.md`: numbered sources. Cite them as `[n]`. The list at the end marks which ones are secondary.
- `docs/design/`: one file per section. The file names are in `00-overview.md`. `risks.md` lists the edge cases and the 35-case test idea.
- `docs/design/mockups/`: figures 2.1 to 2.7 from Part A. The visual reference. Their wording is sample text.
- `src/data/`: all patient-facing medical wording, rules, sources and made-up patients, as JSON. Nothing medical is written inline in components.
- `src/tests/`: the automated tests (`npm test`), including the data safety checks from `risks.md`.
- `docs/ai-log/<name>.md`: one log per person. The format is in `docs/ai-log/README.md`.
- `.claude/`: hooks, rules, skills and agents, explained in `.claude/README.md`.

## Settled decisions (Part A, Oct 19, 2026)

- **Results are pre-loaded** with each made-up patient, written as CPIC standard terms [39] ("poor metabolizer"). There is no editing by hand. The upload is simulated: it shows "Report received" and reads, sends and keeps nothing.
- **Result types:** typical response expected, caution, relevant, no data, not in this demo, plus a fail-safe "this result can't be shown" card. "Normal" is never a result label.
- **The not-safe line:** "typical response expected" and "not in this demo" always carry it.
- **"No data" and "not in this demo"** are separate states, with separate wording and icons.
- **Warfarin:** one combined answer from two conditions, CYP2C9 and VKORC1. It never shows a dose.
- **One card per medicine,** never one per gene.
- **Memory only.** A reload clears everything. No browser storage, no consent step this term.
- **Patients:** "Demo Patient A" to "E". No ages, birth dates, photos, addresses or IDs.

## Writing rules, short form

- **Design docs** (`.claude/rules/design-docs.md`):
  - Start with a status line and a date.
  - Use bullets. No tables.
  - Give a reason for every choice, with a `[n]` citation.
  - Diagrams are Mermaid.
  - Describe logic as pseudocode marked "Planned: will be replaced by real code."
  - Describe screens as wireframes in words, each followed by "Screenshot: to add."
  - End with "Open questions".
- **Data files** (`.claude/rules/data-files.md`):
  - Every rule needs a primary source (a CPIC guideline or an FDA label), with where in the source and the date checked.
  - A rule drafted by AI is `verified: false` until a person checks it.
  - No dose amounts or percentages.
  - Follow the `add-gene-drug-rule` skill for every rule.
- **The safety hook** blocks these in `src/data/`:
  - a number with a dose unit
  - "% of dose"
  - "reduce/increase/... your dose"
  - "you should/must/need to take|stop|start|switch|avoid"
  - "switch to" and "stop taking", unless preceded by "not", "n't" or "never"
- **UI code** (`.claude/rules/ui.md`):
  - No green, check marks or "all clear" styling on any result.
  - Red is only for "relevant".
  - Never color alone.
  - No external requests.
- **Voice:** plain, short sentences, about an 8th-grade reading level. Explain terms like "metabolizer" the first time they appear. Calm. Never alarming, never falsely reassuring. Every card points to the doctor.
- **Never invent** a fact, number, source or quote. Write `TODO: verify` instead.

## Git

- Branch from `main` as `type/short-description` (`docs/`, `feat/`, `fix/`, `data/`, `test/`, `chore/`).
- One purpose per commit. Start the message with a verb.
- No AI attribution: no "Co-Authored-By" trailers and no "Generated with" lines.
- Don't commit or push unless asked. Everything reaches `main` through a reviewed pull request.
- **Wait for CI before merging.** Merge only when every check on the pull request (Tests, Build, Lint) has finished and passed. Pending is not passing: wait for the run to end (`gh pr checks <n> --watch`), then merge. If a check fails, fix it first. Changing a pull request's base starts a new CI run, so wait again.
- **Stacked pull requests:** before merging the lower one, change the base of each pull request above it to `main` (`gh pr edit <n> --base main`). Deleting a merged base branch closes the pull requests stacked on it. GitHub does not move them to `main` (seen with #19 and #20, Nov 2, 2026).

## Before you finish

- Anything that touched `src/data/` or patient wording: run the `safety-reviewer` agent.
- A new or changed rule: work through the `add-gene-drug-rule` checklist.
- AI helped: write a `log-ai-use` entry. The user writes the "Kept or changed" line.
