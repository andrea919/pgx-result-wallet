# AI Log — Andrea

Oldest first. Entries before Oct 19 were rebuilt from the project files. "To confirm" means the date or detail is not in any file yet.

## Before Oct 19 (rebuilt from project files)

### Oct 2, 2026 — Understand the request and brainstorm

- **Task:** understand the professor's proposal and brainstorm the idea
- **Tool:** Claude (Anthropic), Claude app. Model: to confirm
- **Result:** the brainstorm document: need, users, availability of services, education and marketing, impact, using the Double Diamond method
- **Kept or changed:** Kept the Double Diamond structure and the four areas (need, users, services, impact).

### Date to confirm (before Oct 6) — Research and draft the paper

- **Task:** search official sources for the six areas the professor asked for, then draft the paper
- **Tool:** Claude with web search. Model: to confirm
- **Result:** the research paper, *Genetic and Blood Tests in Prescribing*, with 39 references
- **Problems and fixes:**
  - PubMed, PMC and some journals blocked automated access. Used other official sources (FDA label PDFs, university pages) and flagged the secondary ones.
  - Admera's current clinical testing status was unclear. The paper says it is uncertain instead of guessing.
- **Changed or rejected:**
  - Tables in the paper → bullet lists
  - Overstated claims softened: "most drugs" → "many drugs", "serious" → "clinically relevant"
  - Dates added to counts that change over time
  - Drafts that were too technical or too long → rewritten shorter and plainer

### Oct 6, 2026 — Verify every source

- **Task:** open each reference and check it against the claim it supports
- **Tool:** done by hand, on the sources AI had found
- **Result:** all 39 references checked
- **Why it matters:** AI found and summarized the sources. A person confirmed each one before it was used.

### Date to confirm — Research presentation

- **Task:** build the research slide deck and the speech
- **Tool:** Claude, slides generated with code. Model: to confirm
- **Result:** the research presentation (18 slides)
- **Changed:** the first version focused on the prototype. It was rebuilt around the research after the professor's feedback.

### Date to confirm — Project custom instructions

- **Task:** write the custom instructions for the Claude project
- **Tool:** Claude. Model: to confirm
- **Result:** the project instructions (research partner role, official sources only, ground rules, plain style)

### Oct 14, 2026 — Project roadmap

- **Task:** plan the rest of the term
- **Tool:** Claude. Model: to confirm
- **Result:** the roadmap in `docs/roadmap.md`
- **Changed or rejected:**
  - The first roadmap planned two semesters → redesigned for this term only
  - A real backend this term → rejected; front end only

## Oct 19, 2026

### Plan the design document

- **Task:** outline the design document
- **Prompt summary:** read the project files; outline which sections apply and why; plan Mermaid diagrams, pseudocode, wireframe descriptions, a running AI log and a GitHub repo
- **Tool:** Claude Opus 5.5, Claude app, inside the project
- **Result:** the outline in `docs/design/00-outline.md`, a list of open design decisions, a repo plan
- **Kept or changed:** Kept the outline and adjusted the list of open decisions. Chose to keep the design document as one file per section in the repo.

### Set up the repo and brainstorm risks

- **Task:** create the starter repo files and brainstorm what to worry about
- **Prompt summary:** set up the repo; brainstorm what we should worry about and how; use my AI class notes to work well with Claude Code
- **Tool:** Claude Opus 5.5, Claude app, with file creation. It read the "Claude Code in Action" study guide in the project.
- **Result:** README, .gitignore, CLAUDE.md, sources list, roadmap, design outline, AI log; a list of first commits; a risk brainstorm
- **How the class notes were used:** CLAUDE.md holds the project rules. The safety wording will be enforced by an automated test, not only by instructions, following the notes' point that rules that must never break belong in code.
- **Kept or changed:** Kept the starter files. Decided the safety wording must be checked by an automated test, not only by instructions in CLAUDE.md.

### Fix a failed commit and set up the team workflow

- **Task:** fix the failed `git add docs/research/*.pdf` and make the repo ready for two people working on branches
- **Prompt summary:** correct the error; make the repo friendly for branch commits, since a teammate is joining
- **Tool:** Claude Opus 5.5, Claude app, with file creation and web search
- **Result:**
  - Cause: zsh stops when a `*` pattern matches no file. No file in `docs/research/` matched `*.pdf`.
  - Fix: add the folder by name, with no pattern.
  - Team files: `CONTRIBUTING.md`, a pull request template, branch rules in `CLAUDE.md`, and one AI log per person to avoid merge conflicts.
- **Checked:** GitHub's docs say protected branches in private repos need GitHub Pro or higher. The GitHub Student Developer Pack page says students get GitHub Pro free.
- **Kept or changed:** Kept the fix. Chose branch-and-pull-request work with a review by the other teammate, and one AI log per person to avoid merge conflicts.

### Risks file and Section 0 (Overview)

- **Task:** turn the risk brainstorm into a file, and write Section 0 of the design document
- **Prompt summary:** continue once the repo was pushed to GitHub
- **Tool:** Claude Opus 5.5, Claude app, with file creation
- **Result:** `docs/design/risks.md` (ten risks, each with a plan and the section that handles it) and `docs/design/00-overview.md`
- **Changes from the first brainstorm:** three risks added: two people in one repo (a teammate joined), results that look more complete than they are (research Gap 4.6), and Admera's name. The brand-name case (for example "Plavix") was added to the edge cases.
- **Checked:** every bracketed number was matched to the claim it supports in the research paper.
- **Kept or changed:** Added three risks to the first brainstorm: two people in one repo, results that look more complete than they are, and the company name.

### Shared Claude Code setup (.claude folder)

- **Task:** define how Claude Code behaves in the repo before a teammate starts working, without building more than needed
- **Prompt summary:** generate a .claude folder for skills, agents and hooks; define the behavior early so nobody works the wrong way
- **Tool:** Claude Opus 5.5, Claude app, with file creation. It used my study guides in the project ("Claude Code in Action", "Introduction to Agent Skills", "Essential Knowledge by Domain") for the folder layout and file formats.
- **Result:**
  - Two hooks: block commits and pushes on `main`; block dose amounts and advice wording in `src/data/`
  - Two path rules: data files, design docs
  - Two skills: `add-gene-drug-rule`, `log-ai-use`
  - One read-only agent: `safety-reviewer`
  - `.claude/README.md`, plus updates to `CLAUDE.md` and `CONTRIBUTING.md`
- **Design choices, from the study guides:**
  - Rules that must never break are hooks, not instructions, because hooks are deterministic and prompts are not.
  - Conventions for certain files are path rules, so they load only when those files are edited.
  - Procedures are skills, loaded on demand.
  - The reviewer is a separate agent, because a fresh instance reviews better than the one that wrote the change. Its tools are read-only, so it cannot edit.
- **Checked:** both hooks were tested on 19 sample inputs before delivery. Blocked: dose amounts, a percentage of a dose, "you should avoid", "reduce your dose", "switch to", "stop taking", and commits or pushes on `main`. Allowed: the planned safety message, "do not / never" phrasing, the "no known interaction" message, JSON with numbers and dates, files outside `src/data/`, and commits on other branches.
- **Not verified:** the `settings.json` hook format is not in the study guides. Confirm the hooks are registered with `/hooks` in Claude Code.
- **Kept or changed:** Kept the setup: hooks for rules that must never break, path rules, two skills and a read-only safety reviewer.

### Oct 26, 2026 — Shared Claude Code tools and a project-specific Impeccable setup

- **Task:** make the Claude Code tools on my laptop available to the whole team through the repo, customize the Impeccable design plugin for this project, and bring `CLAUDE.md` in line with Design Document Part A
- **Prompt summary:** check what skills and setup already existed on my laptop; make them part of the repo because I work in a team; keep Impeccable up to date and customized for this repo by interviewing me; use my Word and PowerPoint files about the project
- **Tool:** Claude Code, Claude Opus 5.5 (1M context), with the read-only `safety-reviewer` agent
- **Result:**
  - Audit: project setup (`CLAUDE.md`, rules, skills, agent, hooks) vs. personal setup (Impeccable v4.0.4, `find-skills`, claude.ai skills, plugins)
  - Impeccable v4.7.1 enabled for the team as a plugin in `.claude/settings.json`, instead of copying 143 files into the repo; `.impeccable/config.json` (code-first, design hook on UI files only)
  - `PRODUCT.md` and `DESIGN.md`, written from Part A, the UI Design slides and a two-round interview; the seven mockups in `docs/design/mockups/`; `.claude/rules/ui.md` (project rules win over Impeccable)
  - `find-skills` copied from vercel-labs/skills (MIT) with a team note; `.claude/README.md` gained a "Shared tools" section and setup steps for a teammate
  - `.claude/rules/ai-log.md`: record the AI log at the end of every session
  - `CLAUDE.md`, `00-overview.md` and `00-outline.md` updated to Part A: pre-loaded results plus a simulated upload, no doctor screens, "typical response expected" instead of "normal", memory only
  - On my laptop only: old personal Impeccable removed (backed up in `~/.claude/backups/impeccable-personal-2026-10-26/`), plugin installed, `/impeccable hooks on`
- **Checked:**
  - The `safety-reviewer` checked `PRODUCT.md`, `DESIGN.md` and `ui.md` against `CLAUDE.md` and `sources.md`. Nothing blocking. Its fixes were applied: the not-safe line on both "typical" and "not in this demo", per-gene scale points marked `TODO: verify` against CPIC, an untraceable contrast figure replaced.
  - Contrast computed from the real hex values: every pair at least 5.0:1 (WCAG AA asks for 4.5:1).
  - Licenses read before copying (Impeccable Apache 2.0, find-skills MIT). The claude.ai skills were not copied, because they can't be shared.
  - `impeccable doctor`: no drift. `impeccable context` loads `PRODUCT.md` and `DESIGN.md`. `hooks on` added no duplicate hooks. Diff read.
- **Kept or changed:**
  - Mockups are a strong starting point, not locked: palette, font, gene scale and card are fixed; layout can change with a reason.
  - The website persuades (class, imagined patients, a future lab partner); the demo stays calm and task-focused (I had to tell Claude this explicitly).
  - Code-first builds, design hook on UI files only, mockups added to the repo, no logo invented.
  - Results come in two ways, matching Part A: pre-loaded, plus a simulated upload from the patient page only. Doctor uploads were not added.
  - Old personal Impeccable removed so only the shared, current version runs.

### Oct 28, 2026 — Untangle the CI pull requests and tidy the repo root

- **Task:** fix the conflicts in Chris's Vitest and CI pull requests (#10, #11) and make the repo root look organized
- **Prompt summary:** Chris's PR for Vitest has conflicts and the test files sit next to the important docs at the root; fix it and interview me if something is unclear
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - Cause found: #10 was stacked on #8, and #8 was merged with rebased commits, so #10 carried 14 duplicate commits.
  - `test/data-safety-tests`: Chris's 4 commits replayed on `main` (he stays the author), plus a commit moving the tests to `src/tests/`, as planned in Part A. Replaces #10.
  - `fix/typescript-6-lint`: Chris's 3 lint-fix commits, stacked on it. Replaces #11.
  - `chore/tidy-root`: the project README back (run commands and a map of folders and root files), `CONTRIBUTING.md` moved to `.github/`, one `tsconfig.json` instead of three, npm commands in `CLAUDE.md`.
- **Checked:**
  - Tested in a separate copy: each branch alone, and all three merged together. Final state: 209 tests pass, build, lint and type check pass, plain `npm ci` works.
  - TypeScript now also checks the test file and `vite.config.ts`.
  - Tried moving `PRODUCT.md` and `DESIGN.md` into `docs/`: the Impeccable plugin stops finding them, so they stay at the root.
- **Kept or changed:**
  - A new clean PR instead of rewriting Chris's branches. #10 and #11 closed with a link.
  - The lint fix stays a separate PR, as Chris planned.
  - All four root cleanups: README, tests in `src/tests/`, `CONTRIBUTING.md` in `.github/`, one tsconfig.
  - TypeScript and the React Compiler from the scaffold left as they are for now.

### Nov 2, 2026 — Design the app's user interface on a design canvas

- **Task:** design the screens for the website, the demo and the doctor summary, and put the design in the repo for Chris
- **Prompt summary:** design the user interface for this app from what is in the repo, then commit the design to GitHub so my teammate can keep working on it with Claude
- **Tool:** Claude Code, Claude Opus 5.5 (Claude design canvas)
- **Result:**
  - Seven screens on a claude.ai design canvas: website home, choose a patient, patient page (clickable), two phone views, all six result card states, printed doctor summary.
  - Canvas files copied to `docs/design/canvas/`, with a `README.md` that lists each screen, the choices that differ from the mockups and the open questions.
  - Card text copied from `src/data/rules.json` and `src/data/messages.json`; nothing new written into `src/data/`.
- **Checked:**
  - Read `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, `.claude/rules/ui.md`, the mockups and the data files before designing.
  - The three home page numbers match sources [12], [14] and [26] in `docs/research/sources.md`.
  - Screens not yet tested at phone width in the real app, by keyboard, or in print preview (no app code yet). `safety-reviewer` not run: no change to `src/data/`.
- **Kept or changed:** kept all of it: the seven screens and every change from the mockups listed in `docs/design/canvas/README.md`.

### Nov 2, 2026 — Add the Roadmap, Sources and About pages to the design canvas

- **Task:** design the three website pages still missing from the canvas
- **Prompt summary:** we are still missing the roadmap, sources and about pages to complete the website; add them to the canvas so I can review before commit
- **Tool:** Claude Code, Claude Opus 5.5 (Claude design canvas)
- **Result:**
  - `docs/design/canvas/Roadmap.dc.html`, `Sources.dc.html` and `About.dc.html`, plus menu links on `Main.dc.html` and the new screens in `canvas.json` and the canvas `README.md`.
  - Text taken from `docs/roadmap.md`, `docs/research/sources.md`, `src/data/sources.json` and Chris's `src/data/site.json` (branch `feat/website-pages`), so the design matches the code.
- **Checked:**
  - Company name withheld in sources 15, 17, 18, 19 and 20, links removed.
  - Reviewed on the canvas by Andrea before commit. Not yet checked at phone width or by keyboard in the real app.
- **Kept or changed:**
  - Changed the rule source cards on the Sources page to one horizontal row each.
  - Named the team on the About page: Andrea and Chris, Monmouth University, CS 492A Senior Project.
  - Kept the rest.

### Nov 9, 2026 — Design and build the doctor summary

- **Task:** design the doctor summary on the canvas, then build it in the demo (this week's roadmap step)
- **Prompt summary:** design the doctor summary and add it to the design canvas before building it; interview me if anything is unclear; then implement it
- **Tool:** Claude Code, Claude Opus 5.5 (Claude design canvas)
- **Result:**
  - Canvas: a new "Doctor summary" row with the preview page, the printed page (Demo Patient B), the fullest case (Demo Patient E, 8 medicines) and the print button states with a phone view.
  - App: "Checked so far" bar with the print button (`src/demo/CheckedBar.tsx`), the checked list kept in memory across demo pages (`CheckedProvider.tsx`, `checkedContext.ts`), the preview page at `#/demo/patient/<id>/summary` (`SummaryPage.tsx`) and the printed page (`SummarySheet.tsx`), with the row logic in `summary.ts` and tests in `src/tests/summary.test.ts`.
  - Shared wording helpers moved to `describe.ts` and the result icons to `LookIcon.tsx`, used by the card and the summary.
  - New summary wording in `src/data/messages.json`. Design notes in `docs/design/01-ui-design.md`.
- **Checked:**
  - Tests (283), lint and build pass.
  - Walked through Demo Patient E in the browser: empty state, all seven medicines plus one not in the demo, preview page, back to the patient page with the list kept, phone width with no sideways scroll, no console errors.
  - Measured the printed page at letter width: four medicines fit one page (Demo Patient B, 918 of 960 px); the eight-medicine case needs two.
  - `safety-reviewer` run. Fixed: the notice is back at the top of the page as one bold line; the "Checked so far" bar shows each short text and the not-safe line; the summary's not-safe line says "this patient"; source lines show the year or revision; more tests. Left for the team: dose-direction wording in some `summaryText` ("lower amounts", "lower group", "usual dose") and "Your" in the warfarin `summaryText`.
  - Not yet checked on a real printer or in each browser's print preview.
- **Kept or changed:**
  - Chose: preview page before printing; "not in this demo" and "can't be shown" checks go into the summary; disabled button with a hint when nothing is checked; compact layout.
  - Changed: replaced the large warning box with one bold line under the title, as the rules require a notice at the top.
  - About four medicines per page, a longer list continues on page two: to confirm.

### Nov 11, 2026 — Redesign the website home page as a scroll story with a 3D helix

- **Task:** make the website less static and wordy: a scroll story around one 3D object, like hq60next.com, designed on the canvas first, then built
- **Prompt summary:** the website is too static and has too many words; I want it to scroll like hq60next.com with a main object that shows the purpose; add the skills we need (three.js and anything else), then the canvas, then build it; later: more interactive, better DNA, and a chapter on what a CPIC guideline is
- **Tool:** Claude Code, Claude Opus 5.5 (Claude design canvas)
- **Result:**
  - Skills: three.js (7, CloudAI-X, MIT) and GSAP (5, official, MIT) in `.claude/skills/`, read in full before copying; a new `.claude/rules/motion.md`.
  - Rules: `DESIGN.md`, `PRODUCT.md` and `.claude/rules/ui.md` now allow scroll motion and one 3D object on the website only; the demo and the summary stay still.
  - Canvas: a "Website redesign" page with the scroll story, one frame per chapter and a phone view.
  - App: the new home page in `src/site/home/` (`HomeStory.tsx`, `Helix.tsx`, `HelixStill.tsx`, `StoryPanels.tsx`, `storyData.ts`, `useMedia.ts`), wording in `site.json` (`home.story`), the badge colors shared in `src/demo/looks.ts`. Old `src/pages/HomePage.tsx` removed. New dependencies: `three`, `gsap`, `@gsap/react`, `@types/three`.
- **Checked:**
  - Tests (286), lint and build pass. The 3D code loads only on the home page (126 KB compressed).
  - In the browser at laptop and phone width: every chapter, the gene picker, the scale and the codeine card (Normal shows the not-safe line), the CPIC table, no sideways scroll, no console errors. Fixed: beads poking through the strands, the helix not fading, the wordmark cut off.
  - The three statistics use Chris's reviewed wording from `site.json`, not the shorter canvas text.
  - `safety-reviewer` run. Fixed its three blocking points: the not-safe line under the CPIC table, the doctor box on every example card, and the panels moved into their chapters so keyboard and screen reader order matches the page. Also fixed: draft notice on the example card, "every answer shows its source" reworded, FDA labels counted only when a rule cites them (7, not 8), a note on the guideline's left-out "indeterminate" row, icons on every badge, the safety tint kept for the doctor box only, a fallback when the 3D drawing is lost, a lighter helix on phones. New tests in `src/tests/home-story.test.ts` (293 pass).
  - Not yet checked: reduced motion on a real device, VoiceOver, Safari and Firefox, a slow phone.
- **Kept or changed:**
  - Kept the header as it is.
  - Asked for: more interactive pictures, a better-looking 3D DNA, and a chapter on CPIC guidelines.
  - Chose the helix → card → summary story and all three skill groups.

### Nov 11, 2026 — Redesign Research, Sources and About; remove The idea and Roadmap

- **Task:** a three-link menu (Research, Sources, About), with the three pages in the home page's look but still, and working well on iPad and phone; designed on the canvas first
- **Prompt summary:** list only Research, Sources and About in the menu, as three pages that respect the landing page's design but stay static and serious; make sure iPad and phone work before building, design them on the canvas, then build
- **Tool:** Claude Code, Claude Opus 5.5 (Claude design canvas)
- **Result:**
  - Canvas: the three pages on the "Website redesign" page, plus an iPad and a phone board for each and an iPad view of the home story.
  - App: `ResearchPage.tsx`, `SourcesPage.tsx`, `AboutPage.tsx` rebuilt with new shared parts in `PageParts.tsx` (page opening with a still helix, numbered sections, panels, a dark band of next steps); the large name moved into `SiteLayout.tsx` for every website page; `IdeaPage.tsx` and `RoadmapPage.tsx` removed; wording in `site.json`; new `src/tests/website-pages.test.ts`.
  - Docs: `DESIGN.md`, `PRODUCT.md`, `docs/roadmap.md`, `docs/design/00-overview.md`, `docs/design/01-ui-design.md`, the canvas README.
- **Checked:**
  - Tests (297), lint and build pass.
  - In the browser at 1440, 820 and 375 px: no sideways scroll on any page (fixed a tilted helix drawing that stuck out at iPad width), the menu fits on a phone, source tags jump to their entry, no console errors.
  - `safety-reviewer` run. Fixed: a false privacy claim (the chosen patient is in the page address, so a reload does not clear it; also corrected in `PRODUCT.md` and the overview), a fourth "What it is not" item on the demo's limits (from the removed Idea page), "every fact has a source" softened, safety tests now cover the About headlines, quick links move keyboard focus.
  - Left for the team: older roadmap lines (documentation published on the website, "confirm whether a teammate joins", upload listed as out of scope).
- **Kept or changed:**
  - Chose to delete The idea and Roadmap (not fold them in) and to design on the canvas first.
  - Asked for iPad and phone versions to be designed and checked before building.
  - Andrea's review: the first iPad and phone designs were wrong. Redone so iPad and phone keep the laptop layout, resized; the phone gets a hamburger menu. Canvas pages now take a laptop, iPad or phone setting instead of the screen width.

### Nov 11, 2026 — Copy the redesigned canvas into the design folder

- **Task:** put the current design canvas in `docs/design/canvas/`, so the redesign is in the project and not only on claude.ai
- **Prompt summary:** did you upload the redesign in the design folder in docs? Yes, copy it
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:** all 33 canvas files downloaded into `docs/design/canvas/` (the doctor summary boards, the home page scroll story and its frames, the new Research, Sources and About pages, their iPad and phone boards, and the updated demo boards). The README now groups them as redesign, demo and summary, and historical. The three.js file the canvas uses was not copied (the app takes `three` from npm).
- **Checked:** the file list matches the canvas's own index (`canvas.json`); diff read.
- **Kept or changed:** asked for the copy after noticing the folder was out of date.

### Nov 16, 2026 — Bring the README and the roadmap up to date

- **Task:** check where the project sits against the roadmap, then update the README status and the roadmap to match what is built
- **Prompt summary:** check the roadmap and tell me where we sit and what to do this week; then update both the README and the roadmap
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - `README.md`: new status (website and demo built, 0 of 26 rules verified, what is still to do), a "How it's built" section with the page addresses, the `src/` folders, and the test command.
  - `docs/roadmap.md`: a "Where we are (Nov 16, 2026)" section with this week's tasks; Step 4 items marked built with their dates, gene results as view only with the simulated upload, the five result types, and a new "Verify the rules" item; the Preview demo button now opens the demo; "Reading an uploaded lab report" in place of "Uploading a lab report" under Not this term; the teammate item ticked.
- **Checked:** build dates taken from the merged pull requests (#20, #23, #25, #27); rule count read from `src/data/rules.json` (none verified); page addresses read from `src/App.tsx`; diff read. Not checked: whether the site is live on Vercel (left as "to confirm").
- **Kept or changed:** Kept both updates. Left "is the site live on Vercel" to confirm, and left the "documentation on the website" line for the team to decide.

### Nov 18, 2026 — Prepare a check sheet for verifying the gene-drug rules

- **Task:** start verifying the 26 gene-drug rules against their CPIC guidelines and FDA labels
- **Prompt summary:** what is this week's roadmap; then: start verifying the rules
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:** `docs/research/rule-check.md`, a check sheet for the 21 rules that are not warfarin. For each rule it names the place in the source to read and what the AI found there. Groups: 7 ready to check, 3 whose `todo` the source answers (the team agrees first), 2 needing one phrase found in a label, 3 waiting on a team decision about the result type, 6 DPYD rules waiting on whether a newer CPIC DPYD guideline exists. The 5 warfarin rules were not checked (blocked by the ancestry decision). No rule was marked verified: Chris drafted them, so Andrea verifies.
- **Checked:**
  - The AI opened all ten sources (five CPIC guidelines, five FDA labels). Some label sections were only read in summary; the sheet marks those "check in the label".
  - The newer CPIC DPYD guideline question could not be answered: the CPIC page redirects to ClinPGx, which did not load without a browser.
  - Tests (297) pass. `safety-reviewer` run on the sheet. Fixed: a wrong note about the Plavix label's section 5.1 (removed), two `todo`s wrongly called answered, team decisions worded as Andrea's alone, the sheet overstating how closely the AI read the sources, a missing lead that a 2024 CPIC DPYD update exists, and the open source `todo`s on the codeine and tramadol labels.
- **Kept or changed:** Kept the sheet with all the safety reviewer's fixes. Decided to verify the rules myself and not let the AI mark any rule verified.

### Nov 23, 2026 — Record the team decisions in the data design

- **Task:** list the decisions the team still had to take, then record them under "Open questions" in `docs/design/02-data-design.md`
- **Prompt summary:** tell me which decisions to take with the team and where to answer them; then write the decisions in the file using the recommended option, and ask about anything ambiguous
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:** `docs/design/02-data-design.md`: a "Decided Nov 23, 2026 (Andrea and Chris)" or "Answered Nov 23, 2026" line under 21 open questions, and a note in the status line. Main decisions: warfarin keeps no ancestry and is no longer blocked; warfarin can show "typical response expected" for CYP2C9 normal with VKORC1 G/G; the DPYD intermediate cards will say doctors "should start with a lower dose" (to do after pull request #36); tramadol intermediate stays caution; the CPIC database source stays as an exception; the current labels, doctor box wording and draft notice stay.
- **Checked:** three choices were asked, not assumed (who decided: Andrea and Chris; warfarin typical: keep; CPIC database: keep as an exception). Each claim about the app or data was checked against the files (the rapid point in `genes.json`, plain-text search in `ResultCard.tsx`, the draft notice in `ResultCard.tsx`, the VKORC1 note in `genes.json`, the warfarin card text in `rules.json`); three were corrected. Diff read.
- **Kept or changed:** Chose three answers myself (who decided, warfarin typical kept, CPIC database kept as an exception) and accepted the recommended option for the rest.

### Nov 23, 2026 — Record the DPYD and warfarin guideline checks in sources.json

- **Task:** answer the open source questions for `cpic-dpyd-2017` and `cpic-warfarin-2017` (is there a newer CPIC guideline?) and record the answer
- **Prompt summary:** which DPYD file to download and what to check in it; is 2017 the latest warfarin guideline; then update the `sources.json` todos for DPYD and warfarin
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:** `src/data/sources.json`: the two `todo` notes now record Andrea's check on ClinPGx. DPYD: no newer guideline yet (an update is in progress, expected fall 2026); online updates from Nov 2018, Jan 2024 and Jul 2026; the 2024 date in `docs/research/sources.md` item 7 is the table update, not a new guideline; the intermediate metabolizer rules must also cite the Nov 2018 update; recheck before the presentation. Warfarin: 2017 is still the latest; the page's online updates still to confirm.
- **Checked:** Andrea opened the ClinPGx DPYD page and shared a screenshot of its online updates; the warfarin answer is what Andrea saw on ClinPGx. JSON is valid; tests pass (297). `safety-reviewer` run: nothing blocking; fixed its wording points (a guess about the 2024 date marked as TODO, "revised" not "new", the Jul 2026 variant may apply to intermediate results, which page was checked for warfarin). Left for the team: the intermediate rules in `rules.json` still cite only Table 2 and need the Nov 2018 update, and `researchSources.json` and `docs/research/sources.md` item 7 still say "2024 CPIC guideline".
- **Kept or changed:** Checked the ClinPGx pages myself instead of relying on the AI. Kept the reviewer's four wording fixes, and left the rules.json follow-ups for a separate change.

### Nov 23, 2026 — Cite the November 2018 DPYD update in the intermediate rules

- **Task:** add CPIC's November 2018 online update to the DPYD guideline as a source for `capecitabine-dpyd-intermediate` and `fluorouracil-dpyd-intermediate`
- **Prompt summary:** yes, add the Nov 2018 DPYD update as a source for the two intermediate rules (after approving a plan: new source entry, keep the home page guideline count at 5, stacked pull request)
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - `src/data/sources.json`: new source `cpic-dpyd-update-2018` (the online updates section of the ClinPGx guideline page, `updateOf: "cpic-dpyd-2017"`, opened Nov 23, 2026); the `cpic-dpyd-2017` note says the update now has its own entry.
  - `src/data/rules.json`: both intermediate rules cite it as a third source ("Online update, November 2018"); their notes now flag the wording gap ("may change" against CPIC's lower starting dose for all), the strength rating to recheck and the Jul 2026 variant advice. Card wording unchanged; both stay unverified.
  - `src/site/home/storyData.ts` and `src/tests/home-story.test.ts`: the home page's guideline count skips updates, so it stays at 5; a new test checks it.
  - `docs/research/rule-check.md`, group E: what the page's online updates say (no dose figures), in case the page changes.
  - `src/pages/SourcesPage.tsx`: an out-of-date comment ("Fourteen links").
- **Checked:** tests (298), lint, types and build pass. In the browser: the capecitabine card for Demo Patient C shows the new source line and the draft notice; the summary reads "CPIC guideline (2017), Online update, November 2018"; the Sources page lists the new entry (15 rule sources). `safety-reviewer` run: nothing blocking, but it could not open the JavaScript page, so the 2018 entry is checked only against Andrea's screenshot. Fixed its points: the summary no longer says a 2018 guideline exists, the title is marked as the team's description, a written record of the entry was added, the stale comment fixed. Left for the team: whether the card should say "should start with a lower dose" instead of "may change the first dose".
- **Kept or changed:** Approved the plan: the 2018 update as its own source, the home page count kept at 5 guidelines. Kept the card wording unchanged until the team decided, because the existing wording still fit the prototype.

### Nov 23, 2026 — Bring the 2018 DPYD source to main and change the intermediate card wording

- **Task:** after pull request #36 merged, change the DPYD intermediate card wording to the team's decision
- **Prompt summary:** go ahead, #36 has merged
- **Tool:** Claude Code, Claude Opus 5.5
- **Result:**
  - Found that #36 merged into #35's branch, four minutes after #35 had merged into `main`, so its changes never reached `main`. The new branch `data/dpyd-intermediate-2018` brings #36's commits to `main` (no stacking).
  - `src/data/rules.json`: `capecitabine-dpyd-intermediate` and `fluorouracil-dpyd-intermediate` now say "The CPIC guideline says doctors should start with a lower dose, then adjust it based on side effects." Their notes record the decision and keep three TODOs (strength rating, the Jul 2026 variant advice, intermediate against partial DPD deficiency). Both stay unverified.
  - `docs/research/rule-check.md`, group E: the wording question marked as settled.
- **Checked:** tests (298), lint and types pass. In the browser, both cards for Demo Patient C show the new sentence and the 2018 source, with no console errors. `safety-reviewer` run: nothing blocking; it read the November 2018 entry through the ClinPGx data service and confirmed the new sentence matches it, with no numbers. Its notes: the decision itself is in pull request #37 (not merged yet); "based on side effects" leaves out the drug level monitoring the source also names (left for the team).
- **Kept or changed:** Used the team's decided sentence. Kept "based on side effects" instead of the reviewer's "side effects or blood tests".

### Nov 30, 2026 — Verify the first 13 gene-drug rules

- **Task:** verify the clopidogrel, codeine and tramadol rules (13 of 26) against their sources; Chris takes the other 13
- **Prompt summary:** go through the rules one by one; for each, bring back the part of the source that matters, I edit `rules.json` myself, then the AI proofreads it
- **Tool:** Claude Code, Claude Opus 5.5 (the in-app browser for the CPIC guidelines, a web-fetch helper for the DailyMed labels, the `safety-reviewer` agent)
- **Result:**
  - `src/data/rules.json`: rules 1 to 13 marked verified by Andrea on Nov 30, 2026. TODO notes cleared where the source or the Nov 23 team decisions (pull request #37) answer them.
  - `clopidogrel-cyp2c19-poor`: the card now says the CPIC guideline names prasugrel and ticagrelor. A first edit credited the FDA label with these names; the label does not name them, so the names moved to the CPIC sentence. After the safety review, the names were limited to heart and blood vessel conditions: CPIC Table 2 names them for those uses, while Table 3 (stroke-related uses) says prasugrel must not be used after a stroke and names other medicines. Because Andrea wrote this sentence, Chris approves it in the pull request review.
  - `src/tests/summary.test.ts`: the draft-note test now picks its medicines from the data, because it assumed clopidogrel was still a draft.
  - Branch `data/verify-rules-andrea`.
- **Checked:**
  - Each card compared with its source: CPIC clopidogrel 2022 Table 2, CPIC opioids 2021 Tables 2 and 3 (read in the browser), the Plavix Boxed Warning, and section 5.6 of the Lannett codeine and Rising tramadol labels. Both "even at labeled dosage" and "should not use" were found in both labels.
  - A wrong claim by the AI was caught: it first said the opioid guideline's main text links intermediate results to weaker pain relief without having read it. On reading, the text says to watch intermediate metabolizers for a weaker response, and cites a study where they still got pain relief. The card's "may not relieve pain as well" was kept.
  - Tests (298), build and lint pass. `safety-reviewer` run.
- **Kept or changed:** Edited each rule myself and used the AI only to find the source text and proofread. Added prasugrel and ticagrelor to rule 1, credited to CPIC and limited to heart and blood vessel conditions, for Chris to approve. Kept "not recommended" on the ultrarapid cards and "Andrea" as the verifier name.

### Dec 2, 2026 — Design the "Questions for your doctor" page

- **Task:** design the page from roadmap item #40 (requested by the professor) on the design canvas, then add the design to the repo so Chris can build it
- **Prompt summary:** design it on the artifact first, with due diligence, so I can sign off on the visual before it becomes code; then: just do the graphic and attach it to the repo for Chris
- **Tool:** Claude Code, Claude Opus 5.5 (Claude design canvas, the `safety-reviewer` agent)
- **Result:**
  - Canvas: four new boards in a "Questions for your doctor" row: the page on a laptop (clickable, Demo Patient B), on a phone (Demo Patient E, two missing results), the printed page, and the new link on the patient page.
  - Repo: the four board files and the updated `canvas.json` in `docs/design/canvas/`, a new "Questions for your doctor" section in `docs/design/01-ui-design.md` (where it goes, layout, wording, planned logic, tests to add), and the canvas README.
- **Checked:** the draft wording went to the `safety-reviewer` before it was put on the canvas. It found three blocking issues, all fixed: the "typical" question now always shows the not-safe line; a missing result shows "A missing result is not good news"; the own-question field warns not to type real health details. Its scope fixes were applied too: questions name only the medicines the sources cover, no question about blood tests, "choose" instead of "tick". The canvas files match the live canvas index (36 boards).
- **Kept or changed:** to fill in
