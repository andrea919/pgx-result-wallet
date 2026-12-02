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

### 2026-11-02 — Clean up the lint branch

- **Task:** fix the `fix/lint` branch
- **Prompt summary:** fix the linting branch, and watch for Andrea's incoming PRs that may be hard to merge
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - Found the lint fix was already on `main`: Andrea re-landed my three commits as #15, after #13 was merged into a branch that had already merged.
  - Deleted the merged leftovers `fix/lint` and `test/data-safety-ci`, locally and on GitHub. Kept Andrea's `test/data-safety-tests` for Andrea to decide.
- **Checked:** on `main`, `npm ci`, lint (exit code 0), 209 tests and the build all pass. Compared both branches with `main` file by file before deleting them.
- **Kept or changed:** to fill in

### 2026-11-02 — App shell: routing and layouts

- **Task:** set up the app for roadmap Steps 3 and 4
- **Prompt summary:** work on the next stage of the roadmap, using Sonnet subagents for the code
- **Tool:** Claude Code. Claude Opus 5.5 planned and reviewed. Claude Sonnet 5.5 subagents wrote the code.
- **Result:**
  - React Router 7 with `HashRouter`, `SiteLayout` and `DemoLayout`, and a placeholder file for each page (branch `chore/app-shell`, PR #17)
  - Andrea's #16 already added Tailwind, the font and the colors, so I dropped my own copy and stacked #17 on #16
  - Changed the demo pill from the safety tint to see-through white, because `DESIGN.md` keeps the tint for the doctor box
- **Checked:** read the diff, and lint, 209 tests and the build pass. The subagent checked 375 px width and that no request leaves the app.
- **Kept or changed:** to fill in

### 2026-11-02 — Website pages

- **Task:** build the six website pages (Step 3)
- **Prompt summary:** same session as above. A Sonnet subagent built the pages from `01-ui-design.md`, with all wording in `src/data/`.
- **Tool:** Claude Code. Claude Sonnet 5.5 wrote the pages, and Claude Opus 5.5 wrote the brief and reviewed.
- **Result:**
  - Home, Research, The idea, Roadmap, Sources and About (branch `feat/website-pages`)
  - All wording in `src/data/site.json`, and the research sources in `src/data/researchSources.json`
  - Tests: the website text goes through the safety wording checks, and the sources list must match `docs/research/sources.md`
  - Left out on purpose: the mockup's "42%" (not in the sources), "The FDA groups people into four types" (an open question), and the company name in sources 15 and 17 to 20
- **Checked:** read `site.json` and the page code. The `safety-reviewer` agent ran. Lint, 215 tests and the build pass. All pages checked at 375 px.
- **Kept or changed:** to fill in

### 2026-11-02 — Choose a patient screen

- **Task:** first demo screen (Step 4)
- **Prompt summary:** same session as above. A Sonnet subagent built the screen from `01-ui-design.md` and mockup 2.2.
- **Tool:** Claude Code. Claude Sonnet 5.5 wrote the screen, and Claude Opus 5.5 wrote the brief and reviewed.
- **Result:**
  - Five patient rows with the note, the gene count and a "Choose patient" button (branch `feat/choose-patient`)
  - Wording in `messages.json` under `choosePatient`
  - A tested gene count helper
  - An exception in the design check for the pine row edge, which comes from mockup 2.2
- **Checked:** read the diff. Lint, 215 tests and the build pass. Checked at 375 px and 1280 px. The `safety-reviewer` agent ran.
- **Kept or changed:** to fill in

### 2026-11-02 — Align the home page and Choose a patient to the design canvas

- **Task:** make #19 and #20 follow Andrea's design canvas (#18)
- **Prompt summary:** yes, align the home and choose-patient screens to the canvas
- **Tool:** Claude Code. Two Claude Sonnet 5.5 subagents changed the screens, and Claude Opus 5.5 wrote the briefs, reviewed and fixed wording.
- **Result:**
  - Home has the canvas layout: the eyebrow, "One gene, many speeds", the "Normal" note, big-number findings, and "What every answer does" (`feat/website-pages`)
  - Choose a patient has the canvas rows, with letter badges and the whole row as the link (`feat/choose-patient`). The design-check exception was removed, because the left edge is gone.
  - The canvas wording was not copied (42 percent, "clinically relevant", "large European trial"), because the data files win
- **Checked:**
  - A second `safety-reviewer` run found four inaccurate statements, all fixed: "serious" side effects [14], the survey year and who was surveyed [26], "every answer shows its source", and a memory note about reloads that wasn't true.
  - Lint, tests and the build pass on both branches. Home checked in the browser.
- **Kept or changed:** to fill in

### 2026-11-02 — Wait for CI before merging

- **Task:** make merges wait for CI
- **Prompt summary:** in the future, make PRs wait for CI to finish, and put the rule in the workspace skill
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:** two rules in `.claude/skills/workspace/SKILL.md` (Git section). Wait until every check has finished and passed before merging. Before merging a stacked PR, point the PRs above it at `main`, because deleting the base branch closed #19 and #20 today.
- **Checked:** read the diff. Docs only, so there's nothing to test.
- **Kept or changed:** to fill in

### 2026-11-04 — Gene results and simulated upload on the patient page

- **Task:** the next part of Step 4: the patient page's gene results and the simulated upload
- **Prompt summary:** continue with the next roadmap phase. Claude proposed a plan, and I said "Yes, build it".
- **Tool:** Claude Code, Claude Opus 5.5. The `safety-reviewer` agent reviewed the change twice.
- **Result:**
  - Six gene scales with the patient's point in pine. A missing result shows a dashed, empty scale, "No result" and "A missing result is not good news" (`src/demo/GeneScaleView.tsx`, `src/demo/geneScale.ts`).
  - Upload panel: "Report received", the file name and the honest note. Only the file name is used, and it clears when the patient changes (`src/demo/UploadPanel.tsx`).
  - Doctor box under the gene results, and a "do not enter your real results" line in the upload panel (`src/demo/PatientPage.tsx`)
  - New wording in `messages.json` (`patientPage`, `upload.fileLabel`), and a short scale label for each term in `genes.json`, with soft hyphens so "Intermediate" and "Ultrarapid" fit at phone width
  - Three proposed neutral colors in `src/index.css` and `DESIGN.md`. They need the team's OK.
  - The demo content area is wider (`DemoLayout.tsx`), so two columns fit
  - Tests in `src/tests/gene-scale.test.ts`
- **Checked:**
  - The first safety review found one blocking issue: no pointer to the doctor on the gene panel. It also found eight smaller issues. The blocking one and seven others were fixed. The second review found nothing blocking.
  - Left for the team: the VKORC1 wording about warfarin amounts, whether to show each gene's `plain` text, and the "did not read your file" wording.
  - Tests (229), build and lint pass. Patient B checked at 1440 px. Patients A and E checked at 375 px. Keyboard focus checked. The upload was tested with a simulated file, not the real file picker.
- **Kept or changed:** to fill in

### 2026-11-04 — Short source locators for the result card

- **Task:** stop the result card from showing reviewer notes with prescriber dose wording
- **Prompt summary:** the safety review of the medicine check found that the card showed each rule's `where` text. I chose a separate data pull request over showing only the source title and date.
- **Tool:** Claude Code, Claude Opus 5.5. The `safety-reviewer` agent reviewed the change and opened the CPIC warfarin and clopidogrel guidelines and the Jantoven label.
- **Result:**
  - A short `cardWhere` for each of the 40 rule sources in `src/data/rules.json`: the same place in the source with the notes removed. No result type, explanation or verified flag changed.
  - A test in `src/tests/data-safety.test.ts`: every `cardWhere` exists and has no brackets, no dose words and no genotype codes. The test now also scans the source titles shown on the card.
  - `docs/design/02-data-design.md` explains `where` and `cardWhere`.
  - After the review: kept "footnote e" in the warfarin poor-metabolizer locator, and added a `TODO: verify` to the warfarin rule for CYP2C9 normal with VKORC1 A/A, because the CPIC text it cites is about CYP2C9 poor metabolism.
- **Checked:**
  - A word diff shows the first commit only adds the 40 `cardWhere` fields.
  - The review found nothing blocking. It did not open the other CPIC guidelines or the other labels.
  - Tests and lint pass.
  - All rules stay unverified until Andrea checks them against the sources.
- **Kept or changed:** to fill in

### 2026-11-04 — Medicine check and result card

- **Task:** the next part of Step 4: search a medicine and see its result card on the patient page
- **Prompt summary:** keep working on Step 4 (Step 3 is on hold, because there's no domain yet). Claude proposed a plan, and I said "Yes, build it".
- **Tool:** Claude Code, Claude Opus 5.5. The `safety-reviewer` agent reviewed the change twice.
- **Result:**
  - Search by name or other name (Plavix, Jantoven…), with no guessing, plus the seven medicine chips (`src/demo/MedicineCheck.tsx`)
  - Lookup logic: no data, then exactly one rule, else the fail-safe card. Also a tested helper for the not-safe line (`src/demo/checkMedicine.ts`, `src/tests/check-medicine.test.ts`).
  - One result card for all six states, in the order of `01-ui-design.md`: badge, medicine, "Based on", explanation, not-safe line, doctor box, "Words on this card", source line, draft notice (`src/demo/ResultCard.tsx`)
  - The doctor box is now a shared component (`src/demo/DoctorBox.tsx`)
  - On a phone, the check comes before the gene results
  - New wording in `messages.json` (`medicineCheck`)
  - A design-check exception for the card's colored left edge, which DESIGN.md requires (`.impeccable/config.json`)
- **Checked:**
  - The first review found one blocking issue: the card showed reviewer notes with prescriber dose wording. It was fixed by a separate data pull request (short locators). The review's other findings fixed here: card order, focus after a pick, long text, a not-safe-line helper, and more tests. The second review found nothing blocking.
  - Tests (271), build and lint pass.
  - In the browser at 1440 px and 375 px:
    - Patient B: clopidogrel (relevant), warfarin (caution, two genes), and "aspirin" (not in this demo)
    - Patient E: warfarin (no data) and abacavir (typical)
    - Focus after a pick, and a 60-character word at 375 px
  - The fail-safe card can't be reached by any demo patient. Its double edge was checked with computed styles.
  - Left for the team:
    - "this patient" and "you" mixed on one card
    - medicine names capitalized mid-sentence
    - recording the draft notice and phone layout decisions in the design docs
- **Kept or changed:** to fill in

### Nov 23, 2026 — Merge Andrea's README and roadmap update

- **Task:** review and merge Andrea's pull request #32 (README status and roadmap brought up to date)
- **Prompt summary:** merge what Andrea made and check off the reviewer boxes that I read it
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - #32 had a merge conflict in `docs/ai-log/andrea.md`: #33 had added an entry at the same place. Both entries kept, oldest first. No other file conflicted.
  - Reviewer boxes ticked in the pull request (the second as "no rules changed"), approved and merged.
- **Checked:** diff of the conflict fix read; Tests, Build and Lint passed on the new commit before the merge. The Vercel check failed with "Deployment was blocked", likely because the pushed commit is not from a member of Andrea's Vercel team. Not fixed, since publishing the site is on hold.
- **Kept or changed:** to fill in

### Nov 23, 2026 — Write the user guide

- **Task:** start Step 5 (documentation) with the user guide: how to walk through the demo, step by step
- **Prompt summary:** work on the next phase of the roadmap; Claude proposed starting with the user guide, written from the running demo, and I said "Yes, build it"
- **Tool:** Claude Code, Claude Opus 5.5. The `safety-reviewer` agent reviewed the guide.
- **Result:** `docs/user-guide.md`: open the demo, choose a patient, read the gene results, the simulated upload, check a medicine, read the card and the five result types, the checked list, print the summary, a short walk-through for the presentation, and what the demo does not do. Text only, no screenshots.
- **Checked:**
  - Every step tried in the running demo (`npm run dev`): all seven medicines for all five patients (35 cards), a brand name (Plavix), a partial name ("warf") and a medicine outside the demo (aspirin), the upload, the summary preview, going back, switching patients and a reload.
  - Tests (297), build and lint pass.
  - `safety-reviewer` run. Fixed: the not-safe line was missing wherever the guide named a typical or not-in-this-demo result (patient list, checked list, summary, walk-through); a wrong claim that each patient keeps their own checked list (checking a medicine for another patient clears it); a "Choose" button that is only read out to screen readers (you click the row); which cards have a source; CPIC, FDA label and INR explained. Re-checked in the demo before fixing. One reviewer claim was wrong and not used: the printed summary has no draft notice (now an open question).
  - Found while testing, left as open questions in the guide: the summary says "No result" where the card says "No data"; the README lists page addresses without the `#` the app uses; the printed summary has no draft notice.
- **Kept or changed:** to fill in

### Nov 30, 2026 — Add the questions-for-your-doctor page to the roadmap

- **Task:** add a roadmap item for suggested questions to ask the doctor, for each gene
- **Prompt summary:** asked to add "suggested questions to ask the doctors for each gene type" to the roadmap; then said it should be a second page after the results, built this term
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - One new Step 4 item in `docs/roadmap.md`: "Questions for your doctor", a second page right after the gene results, with suggested questions per gene. It notes the limits from the hard rules (questions only, no advice, wording in `src/data/`, safety review). Marked not started.
  - The change was moved off `data/rule-verification-prep` to its own branch, `docs/doctor-questions-roadmap`, in a separate worktree, and opened as pull request #40.
- **Checked:** diff read. Docs only, so no tests were run locally. CI on #40 was still running when this entry was written.
- **Kept or changed:** kept the roadmap line as Claude wrote it. I chose to plan the page for this term, as a second page after the results.
### Nov 30, 2026 — Prepare the gene-drug rules for verification

- **Task:** clear what stands in the way of Andrea verifying the 26 rules. I drafted them, so I can't verify them myself (`docs/design/02-data-design.md`, "Verification").
- **Prompt summary:** "I need to work on verifying the rules"; from Claude's options I picked all four: update the `todo` notes from the Nov 23 decisions, pre-check the warfarin rules, refresh the check sheet, recheck the DPYD page.
- **Tool:** Claude Code, Claude Opus 5.5. The `safety-reviewer` agent reviewed the change.
- **Result:**
  - `src/data/rules.json`: 13 `todo` notes rewritten. Each one the Nov 23 decisions answer now says so and ends "Set this note to null when the rule is verified". Still open: warfarin A/A (which CPIC sentence to cite), warfarin intermediate (where the simplification note lives), warfarin poor (strength grade of the African-ancestry sentence), and the DPYD intermediate and poor notes. No `verified` field and no card wording changed.
  - `src/data/sources.json`: 6 source notes updated (label choices, fluorouracil dates, warfarin and DPYD ClinPGx rechecks, Jantoven).
  - `docs/research/rule-check.md`: "Update Nov 30, 2026" section, summary table refreshed, group F (warfarin) checklist written, group E recheck added.
  - `docs/design/02-data-design.md`: the "Warfarin mapping" to-do marked done.
  - Found: the Jantoven label on DailyMed has a new version (Oct 28, 2026), one day after the warfarin rules were opened. The parts cited still match; Andrea decides about `openedOn`.
- **Checked:**
  - Claude read the ClinPGx DPYD and warfarin pages, CPIC warfarin 2017 and Jantoven section 2.3 and Table 1 as full text in the built-in browser. These are AI readings, not verifications.
  - Diff checked: only `todo` fields changed in the data files.
  - Tests, build and lint pass.
  - `safety-reviewer`: nothing blocking. Fixed: a "Moderate" grade the source does not give for the African-ancestry sentence; a "keep this note" instruction the team never decided; two notes that showed an AI reading or an unnamed answer as a team decision; one stale line in the check sheet.
- **Kept or changed:** to fill in

### Nov 30, 2026 — Check 17 rules against their sources

- **Task:** check the 17 rules for tramadol, warfarin, capecitabine, fluorouracil and abacavir against their CPIC guidelines and FDA labels
- **Prompt summary:** first asked Claude to check my table of rule counts per medicine, then to "pull the cpic and fda rules and verify", saying I would verify them instead of Andrea. Claude pointed out that the drafter can't verify (`docs/design/02-data-design.md`, "Verification"). I chose: Claude checks the sources now, and Andrea signs off.
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - Rule counts: all five rows of my table match `src/data/rules.json`, and every combination of results matches exactly one rule (26 in all).
  - `docs/research/rule-check.md`: new section "Second full-text check, Nov 30, 2026". AI reading: 16 rules match their sources; warfarin A/A is still open (CPIC says "increased sensitivity" for A/A only together with CYP2C9 poor metabolism).
  - Found: the tramadol label has both phrases group C asked about. The label's partial and complete DPD deficiency match CPIC's intermediate and poor groups (CPIC Table 1, label section 12.5), which answers one `todo` on the two DPYD intermediate rules.
  - No change to `src/data/`, no rule verified.
- **Checked:** Claude read CPIC opioids 2021 (Table 3), CPIC DPYD 2017 (Tables 1 and 2), CPIC warfarin 2017, CPIC abacavir 2012 (Table 2), the ClinPGx DPYD page, and the tramadol, Jantoven, Xeloda, fluorouracil and Ziagen labels as full text in the built-in browser. These are AI readings, not verifications. Andrea verifies.
- **Kept or changed:** Kept the full findings section as written. Changed my plan to verify the rules myself: Andrea signs off, because I drafted them.

### Nov 30, 2026 — Go through 17 rules one by one and verify them

- **Task:** check the 17 tramadol, abacavir, capecitabine, fluorouracil and warfarin rules against their sources myself, one at a time, and mark them verified
- **Prompt summary:** "pull up all the sources and let me go through it one by one"; later "mark everything we talked about as verified by me (chris)". Claude pointed out that `02-data-design.md` ("Verification") says the drafter must not verify; I chose to mark them verified anyway.
- **Tool:** Claude Code, Claude Opus 5.5. The `safety-reviewer` agent reviewed the change.
- **Result:**
  - Claude opened the 9 sources in browser tabs and showed each card next to the source text it cites. I answered each rule.
  - `src/data/rules.json`: 17 rules set `verified` by Chris on 2026-11-30, answered `todo` notes cleared (warfarin intermediate keeps its note). DPYD poor cards now say the label and CPIC say "doctors should avoid giving" the medicine. Warfarin A/A now cites CPIC "VKORC1 and warfarin" and says the guideline links the A letter to warfarin sensitivity. Jantoven `openedOn` is now 2026-11-30 in the five warfarin rules.
  - `src/data/genes.json`: the VKORC1 A/A text and citation match the A/A card. `src/data/sources.json`: Jantoven date and note.
  - `docs/design/02-data-design.md`: "Rule check, Nov 30, 2026" records each decision and the departure from "Verification". `docs/research/rule-check.md`: boxes ticked, outdated "still open" lines updated.
- **Checked:**
  - I read each card against the open source in the browser.
  - Tests (298), build and lint pass.
  - `safety-reviewer`: two blocking findings, both fixed. Plain "says to avoid" named no one, so it now names the doctor. Warfarin intermediate was verified with an open question in its note; I decided the note stays. It also found two of Claude's mistakes, both now resolved: an open grade question on warfarin poor was cleared without a decision (I decided it doesn't affect the card), and the A/A gene text still used the old claim (aligned). The follow-up fixes were not reviewed again.
  - Still open: the `cpic-warfarin-2017` source note (a person confirms the ClinPGx page), and the reviewer could not open the ClinPGx DPYD page.
- **Kept or changed:** Kept the AI readings for all 17 rules. Changed: DPYD poor cards to 'doctors should avoid giving' (I first chose plain 'avoid'; changed after the safety review), warfarin A/A to cite 'VKORC1 and warfarin', Jantoven openedOn to Nov 30. Verified the 17 rules myself instead of waiting for Andrea; she confirms in review.

### Dec 2, 2026 — Build the questions-for-your-doctor page

- **Task:** build the "Questions for your doctor" page proposed in #40: a second page after the gene results with suggested questions for each gene
- **Prompt summary:** "yes. and after we plan we can implement". Claude wrote a plan with every question word for word; I chose the same questions for every result, not on the printed summary, and to commit the roadmap first
- **Tool:** Claude Code, Claude Opus 5.5. The `safety-reviewer` agent reviewed the change.
- **Result:** on branch `feat/doctor-questions`:
  - `src/data/messages.json`: new `questionsPage` wording: two questions per gene, one question for a gene with no result, two about all results.
  - `src/demo/QuestionsPage.tsx` (new), `src/App.tsx` (route `#/demo/patient/<id>/questions`), `src/demo/PatientPage.tsx` (link under the doctor box).
  - `src/tests/questions.test.ts` (new): two questions per gene and two about all results, every question ends in "?", a gene's questions only name medicines tied to that gene, no take/stop/switch/change/dose/amount words.
  - Docs: new screen section in `docs/design/01-ui-design.md` (with an open question on "your" vs "this patient"), `questionsPage` in `docs/design/02-data-design.md`, one bullet in Step 2 of `docs/user-guide.md`.
- **Checked:**
  - Tests (306), build and lint pass.
  - In the running demo: all five patients, at laptop width and at 375 px (no sideways scroll); Demo Patient E shows the no-result question for VKORC1 and DPYD; going to the page and back keeps the checked medicines.
  - `safety-reviewer`: nothing blocking. Fixed: result terms shown with no explanation (now the same plain line as the patient page, plus the "metabolizer" line); "No result" lost its "not good news" line; "pain medicine like codeine or tramadol" stretched the link (now "codeine or tramadol"); the VKORC1 question assumed a CYP2C9 result; "how will my gene results be used" became "could my gene results matter"; the test did not check medicine-to-gene links, question counts, or words like "amount"; a printed copy had no made-up-data notice. Left for the team: first person "your" vs "this patient".
  - Not checked: a research source for why the page helps (`TODO: verify` in `01-ui-design.md`).
- **Kept or changed:** kept as written

### Dec 2, 2026 — Rebuild the questions page to Andrea's design

- **Task:** rebuild the questions-for-your-doctor page (draft #44) to match Andrea's design in #42
- **Prompt summary:** "Yes, rebuild it", after Claude compared #44 with Andrea's design section and boards in #42
- **Tool:** Claude Code, Claude Opus 5.5. The `safety-reviewer` agent reviewed the change.
- **Result:** on branch `feat/doctor-questions`:
  - `src/data/messages.json`: `questionsPage` replaced by `doctorQuestions`, with Andrea's wording: four questions to start, two per gene, two for a missing result, labels for the page, the own-question field and the printed page.
  - `src/demo/questions.ts` (new): builds the question groups for a patient. `src/demo/QuestionsPage.tsx`: rebuilt with checkboxes, "Your questions", an own-question field and "Print my questions". `src/demo/QuestionsSheet.tsx` (new): the printed page with boxes and note lines. `src/demo/PatientPage.tsx`: the link card from the design.
  - `src/tests/questions.test.ts`: rewritten for the new data and logic.
  - Docs: my section in `docs/design/01-ui-design.md` removed, since #42 adds the design section; `docs/design/02-data-design.md` and `docs/user-guide.md` updated.
  - Changes to Andrea's wording, for Andrea to approve in the PR: "take" → "use" (three questions); "pain medicines like" and "cancer medicines like" removed; the CYP2C9 questions no longer mention VKORC1; the printed not-safe line says "safe for you"; a "My own questions" heading on paper.
- **Checked:**
  - Tests (315), build and lint pass.
  - In the running demo: ticking questions, adding my own with Enter, the print button turning on, browser storage empty, the printed layout (shown on screen for checking), Demo Patient E at 375 px with no sideways scroll.
  - `safety-reviewer`: nothing blocking. Fixed: the CYP2C9 questions talked about a VKORC1 result that Demo Patient E does not have; result terms had no explanation (plain line and metabolizer line added back); the printed page dropped "not good news"; the not-safe test only checked the JSON; the user guide missed that an own question also turns on printing; no check that the components keep the required safety texts. Kept "change" allowed in questions, on purpose. The reviewer could not compare the code with #42's design (no shell).
### Dec 2, 2026 — Update the roadmap status

- **Task:** bring `docs/roadmap.md` up to date; its "Where we are" section was still dated Nov 16
- **Prompt summary:** "can you work on the roadmap"; Claude read the roadmap, the open pull requests and the rule data, proposed a status update, and asked me two questions (is the site live, and which branch to start from). I answered: live on Vercel, branch from `main`.
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:** on branch `docs/roadmap-dec-2`, `docs/roadmap.md`:
  - "Where we are" rewritten for Dec 2: Step 3 live on Vercel; Step 4 built and merged, rule checks in open pull requests #39 and #41, end-to-end check still to do before Dec 4, questions-for-your-doctor page proposed in #40 and not started (added after I asked about it: Claude had planned this line but left it out of the first edit); Step 5 user guide written, README and design notes out of date; Step 6 prep starts Dec 5; this week is Nov 30 to Dec 6.
  - Step 4 "Verify the rules" line: all 26 checked across #39 (17) and #41 (13, with the 4 tramadol rules in both), 0 of 26 verified on `main`.
  - Noted but not changed: #39 and #41 both mark the tramadol rules verified (by different people) and will conflict in `src/data/rules.json`; the README and two design-note headers still say no rule is verified or no code exists; the old `docs/update-roadmap` branch looks stale.
  - Updated the same day, after #39 and #41 were merged: the status now says all 26 rules are verified, the questions page is being built, and "merge the rule checks" is gone from this week's list. The branch was moved onto the new `main`.
- **Checked:** diff read. Rule counts taken from `src/data/rules.json` on #39's branch and from #41's description. Weekdays checked with `cal`. Not checked: that the Vercel site is live (taken from my answer).
- **Kept or changed:** kept as written
