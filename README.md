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

Updated Nov 16, 2026. The plan and dates are in `docs/roadmap.md`.

- **Research:** done. The sources list is in `docs/research/sources.md`.
- **Design:** done for this term. One file per section in `docs/design/`, and the design canvas in `docs/design/canvas/`.
- **Website:** built. Home (a scroll story around a 3D helix), Research, Sources and About. The "Preview the demo" button opens the demo.
- **Demo:** built end to end.
  - Choose one of five made-up patients.
  - See their gene results on speed scales (a missing result shows as missing), with a simulated upload. The file is never opened, sent or saved.
  - Check one of seven medicines and read the result card, with its source.
  - Keep a list of the medicines checked and print a one-page summary for the doctor.
- **Data:** genes, medicines, made-up patients and 26 gene-drug rules in `src/data/`. No rule is verified against its source yet, so every result card still shows the draft wording notice.
- **Still to do:** verify the rules, write the user guide and the rest of the documentation, and check the demo end to end before Dec 4.

## How it's built

- React, TypeScript and Vite, styled with Tailwind CSS. React Router for the pages. Vitest for the tests.
- three.js and GSAP for the home page's 3D helix and scroll story only. The demo has no motion apart from the short upload confirmation.
- Front end only: no backend, no accounts and no browser storage. Nothing is loaded from another site after the page opens.

Pages:

- Website: `/`, `/research`, `/sources`, `/about`
- Demo: `/demo` (choose a patient), `/demo/patient/:patientId` (gene results and medicine check), `/demo/patient/:patientId/summary` (the printed summary)

## Run it

You need Node.js.

```sh
npm install      # install the dependencies once
npm run dev      # start the app on your computer
npm test         # run the tests (data safety, demo logic, website pages)
npm run build    # check the types and build the site into dist/
npm run lint     # check the code style
```

## Where things are

Folders:

- `src/` — the app
  - `src/data/` — all patient-facing wording, gene-drug rules, sources and made-up patients
  - `src/components/` — the website and demo layouts (headers, footers)
  - `src/site/home/` — the home page scroll story and the 3D helix
  - `src/pages/` — the Research, Sources and About pages
  - `src/demo/` — the demo screens, the result card, the doctor summary and the medicine check logic
  - `src/tests/` — automated tests: safety checks on the data, the demo logic and the website pages
- `public/` — files served as they are, like the site icon
- `docs/` — research sources, design document, design canvas, roadmap, mockups and AI logs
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
