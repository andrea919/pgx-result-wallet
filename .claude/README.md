# .claude: how Claude Code works in this repo

This folder is shared through git, so Claude Code behaves the same for both of us. Changes here change how Claude works for the whole team. Review them like code.

## What's here

- **`settings.json`:** turns on the two hooks below and the Impeccable plugin (see "Shared tools").
- **`hooks/`:** rules that are enforced in code, not left to Claude's judgment. They need Node.js installed.
  - `guard-main-branch.mjs` blocks `git commit` and `git push` while on `main`.
  - `check-safety-wording.mjs` blocks dose amounts and advice wording ("take", "stop taking", "switch to", "reduce your dose") in anything written to `src/data/`. Safety messages that say "do not" or "never" are allowed.
- **`rules/`:** conventions that load automatically when matching files are edited. A rule with no `paths` loads in every session.
  - `ai-log.md` (every session): record the AI log before the session ends.
  - `data-files.md` applies to `src/data/**`.
  - `design-docs.md` applies to `docs/design/**`.
  - `ui.md` applies to screen code (`src/components/`, `src/pages/`, CSS). It says the project rules win over Impeccable's defaults.
  - `motion.md` applies to the website pages, CSS and `package.json`: where scroll motion and 3D are allowed (website only), npm-bundled libraries only, reduced-motion and no-WebGL fallbacks. Proposed Nov 11, 2026; `DESIGN.md` must be updated with the team's OK before motion code is merged.
- **`skills/`:** step-by-step procedures Claude loads when a task matches.
  - `add-gene-drug-rule`: source, wording, verification and review for any rule change.
  - `log-ai-use`: how to write an AI log entry. Claude asks you for the "Kept or changed" line.
  - `workspace`: a one-page map of the repo, the source-of-truth order and the settled design decisions. Load it at the start of a task (`/workspace`) instead of re-reading every reference file. A digest only: when it disagrees with a linked file, the linked file wins.
  - `find-skills`: finds new skills when we need one. Copied from vercel-labs/skills (MIT), with a team note on top: ask first, install at project level, check against `CLAUDE.md`.
  - **three.js** (`threejs-fundamentals`, `threejs-react-three-fiber`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-animation`, `threejs-performance`): building the 3D object on the website with React Three Fiber. Copied from CloudAI-X/threejs-skills (MIT) on Nov 11, 2026, after reading every file: markdown only, no scripts. The fundamentals skill shows CDN imports in its examples; the team note on top says they don't apply here.
  - **GSAP** (`gsap-core`, `gsap-scrolltrigger`, `gsap-react`, `gsap-timeline`, `gsap-performance`): the scroll chapters (pinning, scrub, reduced motion with `gsap.matchMedia()`). Copied from the official greensock/gsap-skills (MIT) on Nov 11, 2026, after reading every file: markdown only, no scripts.
  - Each copied skill has its `LICENSE` and a team note on top pointing to `rules/motion.md`.
- **`agents/`:** separate reviewers with their own context.
  - `safety-reviewer`: a read-only reviewer for rules and patient-facing wording. It opens the sources and reports problems; it can't edit.

## Which tool does what

- **Always true for every task:** `CLAUDE.md`
- **True for certain files:** `rules/`
- **A procedure for certain tasks:** `skills/`
- **A fresh pair of eyes:** `agents/`
- **Must never break:** `hooks/`, plus the automated tests once the app exists

Hooks only run inside Claude Code. Edits made by hand skip them. That's why the planned test in `docs/design/risks.md` (risk 1) is still needed.

## Shared tools

### Impeccable (design plugin)

[Impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0) helps with UI work: `/impeccable critique`, `audit`, `polish`, `layout` and more. It is installed as a plugin, not copied into the repo, so we both get the same, current version.

It is customized for this project by files in the repo:

- **`PRODUCT.md`** (repo root): users, purpose, constraints, what evidence we have.
- **`DESIGN.md`** (repo root): palette, type, gene speed scale, result card, layouts. Fixed items vs. open ones.
- **`docs/design/mockups/`**: the mockups from Design Document Part A.
- **`.impeccable/config.json`**: code-first builds; design hook on, but never on `src/data/` or `docs/`.
- **`.claude/rules/ui.md`**: project rules win over Impeccable's defaults.

Change these files through a pull request, like code.

### First-time setup for a teammate

1. Install Node.js (the hooks need it).
2. Pull `main`, open the repo in Claude Code, and trust the folder when asked.
3. Accept the prompt to install the `impeccable` plugin. If it doesn't appear, run `/plugin`, add the marketplace `pbakaus/impeccable`, and install `impeccable`.
4. Run `/impeccable hooks on` once. It records your consent in `.impeccable/config.local.json`, which stays on your machine.
5. Run `/impeccable doctor` to check that the setup is current.

### Skills from your own claude.ai account

These come with a claude.ai account and can't be copied into the repo. Turn them on in claude.ai under Settings, then Capabilities, then Skills:

- `elements-of-style`: plain, clear writing for docs and the paper.
- `deep-research`: research across many sources.
- `pdf`: reading and producing PDFs.

## Personal settings

Personal tweaks go in `.claude/settings.local.json` or `CLAUDE.local.md`. Both are in `.gitignore`, so they stay on your machine.

## Not here yet, on purpose

No commands, no MCP servers, no more agents (besides the one that comes with Impeccable). We add them when a real task needs them, not before.
