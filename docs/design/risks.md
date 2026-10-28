# Risks and how we handle them

What could go wrong in the design and the build, ranked by impact, with the plan for each. Bracketed numbers match `docs/research/sources.md`. This file feeds Sections 3, 6 and 7.

One principle runs through the list: when a rule must never break, enforce it in code (a test), not only in instructions. `CLAUDE.md` states the rules. Tests check them on every change.

## 1. The demo reads as medical advice

- **Risk:** an explanation drifts into "take less" or "avoid this". The label "normal" reads as "safe". A dose number slips in. The warfarin label lists dose ranges [5].
- **Why it matters:** the FDA said people should not make treatment decisions from consumer gene reports on their own [23]. A gene result is also only one factor: other medicines and illness can change how the body handles a drug [3][29].
- **How we handle it:**
  - Fixed message templates for each result type, written once and reviewed.
  - No dose numbers anywhere in the data files.
  - An automated test scans all user-facing text for banned words and dose amounts, and fails if it finds any.
  - Every result ends by pointing to the doctor.
  - The word "normal" is reviewed in Section 3.
- **Where:** Sections 3 and 7.

## 2. A gene-drug rule is wrong

- **Risk:** a rule is misread, out of date, or taken from a summary instead of the source.
- **Why it matters:** a wrong rule is worse than no rule. Guidance also changes: CPIC had published 16 guideline updates as of October 2025 [16].
- **How we handle it:**
  - Primary sources only: the CPIC guideline or the FDA label. Not news reports (see the list at the end of `sources.md`).
  - Each rule stores its source link, where in the source it comes from, and the date checked.
  - AI may draft a rule. A teammate checks it line by line against the source in the pull request.
  - Tests are built from the source tables.
  - The set stays small: six genes, seven medicines.
- **Where:** Section 2 and the pull request template.

## 3. The logic misses an edge case

- **Risk:** the demo shows the wrong state, for example "no known interaction" where it should say "not in this demo".
- **Cases to cover:**
  - a gene result that was not entered
  - a medicine that is not in the demo
  - warfarin, which uses two genes
  - HLA-B*57:01, which is positive or negative rather than a metabolizer type
  - brand names and typos, for example "Plavix" for clopidogrel
- **How we handle it:**
  - Define every state in Section 3 before writing any code.
  - "Not in this demo", "no data" and "no known interaction" are three separate states with separate wording.
  - Test every patient and medicine pair. With five patients and seven medicines, that is 35 cases.
- **Where:** Sections 3 and 7.

## 4. Someone enters real results

- **Risk:** the demo asks for gene results, so a visitor may type their own.
- **Why it matters:** the FTC's Health Breach Notification Rule covers health apps outside HIPAA [35]. New Jersey requires consent to obtain or keep genetic information [37].
- **How we handle it:**
  - A clear "don't enter your real results" note.
  - Made-up patients are pre-loaded.
  - Nothing is sent anywhere. No analytics or trackers.
  - No requests to other sites: fonts and scripts are bundled with the app.
- **Where:** Sections 6 and 7.

## 5. Results look more complete than they are

- **Risk:** a user reads a "normal" result as "my genes are fine for every medicine".
- **Why it matters:** labs test different variants [28][30]. Most research has studied people of European ancestry, so some variants may be missing from test panels [31].
- **How we handle it:**
  - The summary lists which genes were entered and which were not.
  - Explanations say that a result covers only the variants the test checked.
- **Where:** Sections 1 and 3.

## 6. AI-written code no one can explain

- **Risk:** the code works, but neither of us can explain it.
- **Why it matters:** the professor reviews the commit history, and the presentations are graded on how well we answer questions (syllabus).
- **How we handle it:**
  - Plan before building. Small commits. Read every diff.
  - The reviewer confirms they can explain every changed line (pull request template).
  - A fresh Claude session reviews code it did not write.
  - Every AI-assisted task goes in the AI log.
- **Where:** `.github/CONTRIBUTING.md` and Part B.

## 7. Two people, one repo

- **Risk:** merge conflicts, duplicated work, unclear contributions.
- **How we handle it:**
  - Every change goes through a branch and a pull request.
  - Separate files where possible, and one AI log each.
  - Merge commits, so each person's commits stay visible.
  - Split the work by area. To decide together.
- **Where:** `.github/CONTRIBUTING.md`.

## 8. Running out of time

- **Risk:** the demo doesn't work end to end by Dec 4, or isn't ready for the pre-demo (Weeks 11–12).
- **How we handle it:**
  - Build in the roadmap order.
  - First goal: one path working end to end (patient, then medication check, then result).
  - Anything on the "not this term" list stays out.
- **Where:** `docs/roadmap.md`.

## 9. The live demo fails

- **How we handle it:** a recorded backup video (already in the roadmap), and a local copy that runs without internet.

## 10. Admera Health's name

- **Risk:** using the name without permission.
- **How we handle it:** no name or branding in the app, a neutral repo name, and a private repo until permission is confirmed.
