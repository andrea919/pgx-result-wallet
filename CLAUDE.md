# PGx Result Wallet — rules for Claude

## What this is

Student prototype for CS 492A (Monmouth University, Fall 2026). A front-end demo: pick a made-up patient, enter gene results, search a medication, see how it relates to the results, print a summary for a doctor.

- Research: `docs/research/` (paper and sources)
- Design: `docs/design/`
- Plan: `docs/roadmap.md`

## Hard rules (never break)

- No treatment or dose advice in any user-facing text. No dose numbers. No "take", "stop", "switch to". Explain, then point to the doctor.
- "No known interaction" never means safe. Say so every time it appears.
- Made-up patients only. Never add real patient data or real test results.
- Every gene-drug rule needs a source (link + where in it) and a date checked. No source, no rule.
- Rule sources must be primary: CPIC guidelines or FDA labels. News articles and summaries are not enough.
- Never invent a fact, number, source or quote. If unsure, write `TODO: verify` and tell me.
- No analytics, trackers or third-party requests at runtime. No external fonts or scripts.
- Do not use Admera Health's name or branding in the app until permission is confirmed.

## Scope this term

- In: project website, front-end demo, static data files, documentation.
- Out: backend, accounts, lab report upload, blood values, drug-drug checks, doctor accounts.
- Ask before adding anything out of scope.

## Gene-drug pairs (only these)

- CYP2C19: clopidogrel
- CYP2D6: codeine, tramadol
- CYP2C9 + VKORC1: warfarin
- DPYD: capecitabine, fluorouracil
- HLA-B*57:01: abacavir

## How to work with me

- For anything touching more than one file, plan first and wait for my OK.
- Small changes, one purpose each. Show me the diff.
- Don't commit or push unless I ask.
- User-facing text: plain language, short sentences, about an 8th-grade reading level.
- I must be able to explain every line in my presentation. Keep code simple and comment anything non-obvious.

## Commands

Added when the app is set up (Week 8).
