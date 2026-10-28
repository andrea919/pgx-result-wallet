# PGx Result Wallet — rules for Claude

## What this is

Student prototype for CS 492A (Monmouth University, Fall 2026), built by a team of two. A front-end demo: pick a made-up patient, see their gene results, search a medication, see how it relates to the results, print a summary for a doctor.

Gene results get in two ways, as in Design Document Part A:

- **Pre-loaded:** each made-up patient comes with results. They cannot be edited by hand.
- **Simulated upload:** from the patient page, the user picks a test report (from their doctor or lab) and sees "Report received". The file is never opened, sent or kept, and the results stay the same.

- Research: `docs/research/` (paper and sources)
- Design: `docs/design/`
- Plan: `docs/roadmap.md`
- Team workflow: `.github/CONTRIBUTING.md`

## Hard rules (never break)

- No treatment or dose advice in any user-facing text. No dose numbers. No "take", "stop", "switch to". Explain, then point to the doctor.
- "No known interaction" never means safe. Say so every time it appears.
- Made-up patients only. Never add real patient data or real test results.
- Every gene-drug rule needs a source (link + where in it) and a date checked. No source, no rule.
- Rule sources must be primary: CPIC guidelines or FDA labels. News articles and summaries are not enough.
- Never invent a fact, number, source or quote. If unsure, write `TODO: verify` and say so.
- No analytics, trackers or third-party requests at runtime. No external fonts or scripts.
- Do not use Admera Health's name or branding in the app until permission is confirmed.

## Scope this term

- In: project website, front-end demo, static data files, documentation, the simulated upload above.
- Out: backend, accounts, reading or storing uploaded reports, editing results by hand, browser storage, blood values, drug-drug checks, doctor screens and accounts.
- Later stage, not this term: an AI agent reads the uploaded report, with consent first and the user confirming what was read.
- Ask before adding anything out of scope.

## Gene-drug pairs (only these)

- CYP2C19: clopidogrel
- CYP2D6: codeine, tramadol
- CYP2C9 + VKORC1: warfarin
- DPYD: capecitabine, fluorouracil
- HLA-B*57:01: abacavir

## Where things go

- All patient-facing medical wording, gene-drug rules, sources and made-up patients go in `src/data/`. Never write medical wording inline in components.
- Design document: one file per section in `docs/design/`.
- AI logs: `docs/ai-log/<name>.md`, one per person.
- Claude Code setup (hooks, rules, skills, agents): `.claude/`, explained in `.claude/README.md`.

## Before you finish a task

- Changes to `src/data/` or patient-facing wording: run the `safety-reviewer` agent.
- New or changed gene-drug rule: follow the `add-gene-drug-rule` skill.
- AI helped: record it in the AI log before the session ends, with the `log-ai-use` skill (rule: `.claude/rules/ai-log.md`).

## Git workflow

- Never commit to `main`. Work on a branch named `type/short-description`: `docs/`, `feat/`, `fix/`, `data/`, `test/` or `chore/`. Details in `.github/CONTRIBUTING.md`. A hook blocks commits and pushes on `main`.
- One purpose per commit. Short message that starts with a verb ("Add", "Fix", "Update").
- No AI attribution anywhere: no "Co-Authored-By: Claude ..." trailer in commits, and no "Generated with Claude Code" line in pull requests or anywhere else. AI use is recorded in `docs/ai-log/` instead.
- Don't commit or push unless asked.
- Every change reaches `main` through a pull request reviewed by the other teammate.

## How to work with us

- For anything touching more than one file, plan first and wait for an OK.
- Small changes. Show the diff.
- User-facing text: plain language, short sentences, about an 8th-grade reading level.
- We must be able to explain every line in the presentation. Keep code simple and comment anything non-obvious.
- When asked, add an entry to the AI log of the person you are working with: `docs/ai-log/<name>.md`.

## Commands

- `npm install`: install the dependencies.
- `npm run dev`: start the app locally.
- `npm test`: run the tests in `src/tests/` (data safety checks). Run before every pull request.
- `npm run build`: check the types and build the site.
- `npm run lint`: check the code style.

CI runs the tests, the build and lint on every pull request (`.github/workflows/ci.yml`).
