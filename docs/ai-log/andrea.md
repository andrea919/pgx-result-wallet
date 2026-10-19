# AI Log — Andrea

Oldest first. Entries before Oct 19 were rebuilt from the project files. "To confirm" means the date or detail is not in any file yet.

## Before Oct 19 (rebuilt from project files)

### Oct 2, 2026 — Understand the request and brainstorm

- **Task:** understand the professor's proposal and brainstorm the idea
- **Prompt summary:** to fill in
- **Tool:** Claude (Anthropic), Claude app. Model: to confirm
- **Result:** the brainstorm document: need, users, availability of services, education and marketing, impact, using the Double Diamond method
- **Kept or changed:** to fill in

### Date to confirm (before Oct 6) — Research and draft the paper

- **Task:** search official sources for the six areas the professor asked for, then draft the paper
- **Prompt summary:** to fill in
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
- **Prompt summary:** to fill in
- **Tool:** Claude, slides generated with code. Model: to confirm
- **Result:** the research presentation (18 slides)
- **Changed:** the first version focused on the prototype. It was rebuilt around the research after the professor's feedback.

### Date to confirm — Emails to the professor

- **Task:** draft emails to the professor
- **Tool:** Claude. Model: to confirm
- **Kept or changed:** to fill in

### Date to confirm — Project custom instructions

- **Task:** write the custom instructions for the Claude project
- **Tool:** Claude. Model: to confirm
- **Result:** the project instructions (research partner role, official sources only, ground rules, plain style)

### Oct 14, 2026 — Project roadmap

- **Task:** plan the rest of the term
- **Prompt summary:** to fill in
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
- **Kept or changed:** to fill in

### Set up the repo and brainstorm risks

- **Task:** create the starter repo files and brainstorm what to worry about
- **Prompt summary:** set up the repo; brainstorm what we should worry about and how; use my AI class notes to work well with Claude Code
- **Tool:** Claude Opus 5.5, Claude app, with file creation. It read the "Claude Code in Action" study guide in the project.
- **Result:** README, .gitignore, CLAUDE.md, sources list, roadmap, design outline, AI log; a list of first commits; a risk brainstorm
- **How the class notes were used:** CLAUDE.md holds the project rules. The safety wording will be enforced by an automated test, not only by instructions, following the notes' point that rules that must never break belong in code.
- **Kept or changed:** to fill in

### Fix a failed commit and set up the team workflow

- **Task:** fix the failed `git add docs/research/*.pdf` and make the repo ready for two people working on branches
- **Prompt summary:** correct the error; make the repo friendly for branch commits, since a teammate is joining
- **Tool:** Claude Opus 5.5, Claude app, with file creation and web search
- **Result:**
  - Cause: zsh stops when a `*` pattern matches no file. No file in `docs/research/` matched `*.pdf`.
  - Fix: add the folder by name, with no pattern.
  - Team files: `CONTRIBUTING.md`, a pull request template, branch rules in `CLAUDE.md`, and one AI log per person to avoid merge conflicts.
- **Checked:** GitHub's docs say protected branches in private repos need GitHub Pro or higher. The GitHub Student Developer Pack page says students get GitHub Pro free.
- **Kept or changed:** to fill in

### Risks file and Section 0 (Overview)

- **Task:** turn the risk brainstorm into a file, and write Section 0 of the design document
- **Prompt summary:** continue once the repo was pushed to GitHub
- **Tool:** Claude Opus 5.5, Claude app, with file creation
- **Result:** `docs/design/risks.md` (ten risks, each with a plan and the section that handles it) and `docs/design/00-overview.md`
- **Changes from the first brainstorm:** three risks added: two people in one repo (a teammate joined), results that look more complete than they are (research Gap 4.6), and Admera's name. The brand-name case (for example "Plavix") was added to the edge cases.
- **Checked:** every bracketed number was matched to the claim it supports in the research paper.
- **Kept or changed:** to fill in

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
- **Kept or changed:** to fill in
