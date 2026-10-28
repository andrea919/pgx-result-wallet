# How we work

Two people, one repo. These rules keep `main` working and make each person's work visible in the history.

## The short version

- `main` always works. Nobody commits to it directly.
- One branch per task, kept small.
- Every change goes through a pull request (PR). The other person reviews it.
- Merge with **Create a merge commit**, not squash. Squash turns a branch into one commit and hides the individual commits and who wrote them.

## Branch names

`type/short-description`, lowercase, words joined by hyphens.

- `docs/` — documentation and design. Example: `docs/core-logic`
- `feat/` — a new feature. Example: `feat/medication-check`
- `fix/` — a bug fix. Example: `fix/summary-print-layout`
- `data/` — gene-drug rules, sources, made-up patients. Example: `data/cyp2c19-clopidogrel`
- `test/` — tests only. Example: `test/result-wording`
- `chore/` — tooling and setup, including `.claude/`. Example: `chore/claude-setup`

## Daily flow

Start a task:

```
git switch main
git pull
git switch -c docs/core-logic
```

Save your work, as often as makes sense:

```
git add docs/design/03-core-logic.md
git commit -m "Add medication check flowchart"
```

Share it:

```
git push -u origin docs/core-logic
```

Then open a pull request on GitHub. After it is approved and merged:

```
git switch main
git pull
git branch -d docs/core-logic
```

## Commit messages

- Short, and start with a verb: Add, Fix, Update, Remove.
- Say what changed. Add why if it isn't obvious.
- One purpose per commit.
- Good: `Add CYP2C19-clopidogrel rule with CPIC source`
- Bad: `stuff`, `updates`, `final version 2`
- If Claude Code adds a `Co-Authored-By` line, keep it. It is part of the AI record.

## Pull requests

- Fill in the template. It appears when you open a PR.
- Keep it small enough to review in one sitting.
- The reviewer reads every changed line.
- Changes to `data/` or to any result wording need extra care. The reviewer opens the source and checks the rule.
- Merge only after approval. Delete the branch after merging.

## Avoiding merge conflicts

- Work on different files when possible. Each design section is its own file, and each person has their own AI log.
- Pull `main` before starting a new branch.
- If git reports a conflict, bring `main` into your branch and fix the files it lists:

```
git switch main
git pull
git switch your-branch
git merge main
```

Open each listed file, keep the right lines, delete the `<<<<<<<`, `=======` and `>>>>>>>` markers, then:

```
git add the-fixed-file
git commit
```

If the conflict is in the other person's part, ask them before choosing.

## AI use

- Log every task where AI helped in your own file: `docs/ai-log/<your-name>.md`. The format is in `docs/ai-log/README.md`.
- `CLAUDE.md` and `.claude/` are in the repo, so Claude Code follows the same rules for both of us. `.claude/README.md` explains what each part does.
- Install Node.js, so the hooks in `.claude/hooks/` can run.
- Changes to `CLAUDE.md` or `.claude/` change how Claude works for both of us. The other person must review them.
- Personal tweaks go in `.claude/settings.local.json` or `CLAUDE.local.md`. Both stay off git.
