# Product

<!-- impeccable:product-schema 1 -->

Product record for Impeccable and for anyone designing in this repo. Written Oct 26, 2026 from Design Document Part A, the UI Design slides and the roadmap, and confirmed in an interview with Andrea. "Part A" means the Word file `Design-Document-Part-A.docx` (final draft, Oct 19, 2026), whose section numbers differ from the planned files in `docs/design/`. Part A and the slides are not in the repo yet; facts taken only from them are marked "(Part A)" or "(slides)". `CLAUDE.md` holds the hard rules; if this file and `CLAUDE.md` ever disagree, `CLAUDE.md` wins.

## Platform

web

## Stack

React, Vite, Tailwind CSS, React Router, Vitest. Atkinson Hyperlegible font files bundled with the app. Hosted on Vercel from the `main` branch. Chosen in Design Document Part A, Section 6. Every new dependency needs a reason in its pull request.

## Users

The platform has three audiences, in this order of priority:

1. **The professor and classmates (CS 492A, Fall 2026).** They grade and review the project: the website, the live demo on a projector in mid-December, and the code on GitHub. Classmates also do a reading check: they read a result card on their phone and explain it in their own words.
2. **Imagined patients.** The demo is played as a made-up patient. The website speaks to a future patient who keeps their gene results and brings a summary to their doctor.
3. **A future lab partner.** A lab or health company that could adopt the platform. Never named. See Brand Commitments.

Inside the demo there are two roles:

- **Patient:** the person using the demo, playing a made-up patient.
- **Doctor:** reads the printed one-page summary. No doctor screens this term.

## Product Purpose

The PGx Result Wallet and Medication Checker: a small platform where a person keeps their gene results, checks how a medicine relates to them, and brings a summary to their doctor.

It exists because the patient and the doctor rarely share one clear view of a specific case. Results get lost after the first test, doctors are unsure how to act on them [28], and patients cannot read the reports [27] (as in `docs/design/00-overview.md`).

Success this term:

- The demo works end to end on Dec 4: choose a patient, check a medicine, read the card, print the summary.
- Classmates can read a result card and explain it in their own words.
- Both team members can explain every line of code in the presentation.

## Positioning

One shared view of the case: the gene results and the medicine check sit side by side, and every answer shows its primary source and points to the doctor. It explains and never advises. A missing result is never shown as good news.

## Operating Context

- **Two parts, one app:** the project website (Home, Research, Sources, About) and the demo. The "Preview the demo" button joins them.
- **Made-up patients:** clearly fake names ("Demo Patient A" to "E"). No photos, birth dates, ages, addresses, ID numbers or realistic personal details, even as placeholders.
- **Demo flow:** choose one of five made-up patients, then the patient page (gene results on the left, medicine search and result card on the right), then print the summary.
- **Where it is seen:** a projector in class, the professor's laptop, classmates' phones, and the printed summary on paper.
- **Printing:** the browser's own print function. No PDF library.
- **Memory:** the medicines checked live only in browser memory, and a reload clears them. The chosen patient is part of the page address (for example `#/demo/patient/demo-patient-b`), so it shows again after a reload and stays in the browser history.

## Capabilities and Constraints

- **Scope:** six genes and seven medicines. CYP2C19: clopidogrel. CYP2D6: codeine, tramadol. CYP2C9 + VKORC1: warfarin. DPYD: capecitabine, fluorouracil. HLA-B*57:01: abacavir.
- **Result types:** typical response expected, caution, relevant, no data, not in this demo, plus a fail-safe "this result can't be shown" card (Part A, Section 4). "No data" and "not in this demo" are separate states with separate wording and icons.
- **Gene results are pre-loaded and cannot be edited.** The upload is simulated: the user picks a file and sees "Report received". The file is never opened, sent or kept.
- **Search** accepts exact names and other names from the sources, and shows the seven medicines as suggestions. No fuzzy matching.
- **No treatment or dose advice, no dose numbers, anywhere.**
- **"No known interaction" never means safe.** In this app, that rule covers two cards: "typical response expected" ("This does not mean the medicine is safe for you") and "not in this demo" (a medicine not listed may still interact with a person's genes). Wherever the phrase "no known interaction" or anything like it appears, the not-safe sentence appears with it.
- **Every card points to the doctor** and shows its source (CPIC guideline or FDA label) with the date checked.
- **All patient-facing medical wording lives in `src/data/`.** Components display it; they never write it.
- **No requests after loading:** no analytics, trackers, external fonts or scripts. No backend, accounts or browser storage. Do not turn on Vercel Analytics or Speed Insights.
- **Out of scope this term:** reading uploaded reports, blood values, drug-drug checks, doctor accounts.

## Brand Commitments

- **Name:** PGx Result Wallet (in full: PGx Result Wallet and Medication Checker). No logo or wordmark exists yet. The mockups use a simple pill icon next to the name. Do not invent a new logo without asking.
- **Voice:** plain language, short sentences, about an 8th-grade reading level. Calm. Never alarming, never falsely reassuring. Technical terms such as "metabolizer" are explained the first time they appear.
- **Always visible:** the website footer says student prototype, not medical advice, made-up data only. The demo header says made-up data, not medical advice. Every card carries "Made-up data. Student prototype." The summary opens with a made-up data, not medical advice warning (Part A, Sections 2 and 4). Exact wording lives in `src/data/`.
- **No company name or branding.** Do not use Admera Health's name, logo or colors until permission is confirmed. A future lab partner stays unnamed.

## Evidence on Hand

- **Research findings with sources:** the research paper and `docs/research/sources.md`. The home page mockup uses three: more than 90% of people carry at least one gene variant that can change how a medicine should be prescribed (source 12), testing before prescribing cut clinically relevant side effects by about 30% (PREPARE trial, source 14), and patient awareness of testing remains low (source 26). Every number on the site must trace to a source in that list.
- **Mockups:** `docs/design/mockups/` (Part A, figures 2.1 to 2.7). Their card wording is sample text, not yet verified against its sources.
- **Absent, do not fabricate:** testimonials, user quotes, customer or partner logos, usage numbers, press, awards, pricing, or any statistic not in `sources.md`.

## Product Principles

1. **Explain, don't advise.** The FDA said people should not make treatment decisions from consumer gene reports on their own (source 23).
2. **Keep the doctor in the loop.** Every result ends by pointing to the doctor.
3. **Show the source.** Every rule shows where it came from and when it was checked.
4. **Never falsely reassuring.** Silence is not good news. Missing data is shown as missing.
5. **Small and correct, and explainable.** Seven medicines done right. Simple code the team can explain line by line.

## Accessibility & Inclusion

- WCAG AA at minimum: text contrast of at least 4.5:1. Part A reports 5.2:1 as the lowest in the mockups; recomputed from the hex values in `DESIGN.md`, the lowest pair is 5.0:1 (no-data gray on the safety tint). Both pass.
- Never color alone: every result type has an icon and a written label.
- Every control works with the keyboard, with a visible focus outline. Every field has a label.
- Large, highly legible type (Atkinson Hyperlegible, 17 px body, per the slides), partly because older patients go to the emergency room for drug side effects more often (source 13).
- Works from phone to laptop width, readable on a projector, and printable in black and white.
- No moving content in the demo, apart from the short confirmation after an upload. The website home page tells its story with scroll motion and a 3D helix, with a still version for people who turn motion off (`.claude/rules/motion.md`).
