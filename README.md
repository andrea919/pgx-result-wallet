# PGx Result Wallet

A student prototype for CS 492A Senior Project at Monmouth University, Fall 2026.

> **Student prototype.** Not a medical device and not medical advice. Made-up patients only. Not affiliated with or endorsed by any company.

## What it is

The PGx Result Wallet and Medication Checker is a demo website.

- A user picks a made-up patient. The patient's gene results are already on file.
- They search a medication and see how it relates to those results: a plain explanation, plus the source of the rule.
- They can print a one-page summary to bring to a doctor.

The demo explains and points to the doctor. It never gives treatment or dose advice.

## Status

- **Research:** done. The sources list is in `docs/research/sources.md`.
- **Design:** in progress. One file per section in `docs/design/`.
- **Data:** draft rules, genes, medicines and made-up patients in `src/data/`. The rules are not verified yet.
- **Website and demo:** the app is set up (React, TypeScript, Vite). The screens are not built yet.

## Run it

You need Node.js.

```sh
npm install      # install the dependencies once
npm run dev      # start the app on your computer
npm test         # run the data safety tests
npm run build    # check the types and build the site into dist/
npm run lint     # check the code style
```

## Where things are

Folders:

- `src/` — the app
  - `src/data/` — all patient-facing wording, gene-drug rules, sources and made-up patients
  - `src/tests/` — automated tests (safety checks on the data)
- `public/` — files served as they are, like the site icon
- `docs/` — research sources, design document, roadmap, mockups and AI logs
- `.github/` — how we work (`CONTRIBUTING.md`), the pull request template and the CI checks
- `.claude/` — the shared Claude Code setup (hooks, rules, skills), explained in `.claude/README.md`
- `.impeccable/` — settings for the Impeccable design plugin

Files at the root:

- `CLAUDE.md` — project rules for Claude Code
- `PRODUCT.md` and `DESIGN.md` — who the product is for, and the visual system. The design plugin only finds them at the root.
- `package.json` and `package-lock.json` — the dependencies and the npm commands above
- `index.html`, `vite.config.ts`, `tsconfig.json`, `eslint.config.js` — app, build, TypeScript and lint settings. The tools only look for them at the root.

## Ground rules

- Made-up patients only. No real test results.
- No treatment or dose advice.
- "No known interaction" does not mean safe.
- Every gene-drug rule shows its source.
- No trackers.

## Team

CS 492A Senior Project, Monmouth University, Fall 2026.

- Andrea
- Chris
