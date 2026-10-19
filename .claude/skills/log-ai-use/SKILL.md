---
name: log-ai-use
description: Write an entry in a team member's AI log in docs/ai-log/. Use when the user asks to log, record or document how AI was used, or at the end of an AI-assisted task before opening a pull request.
---

# Log AI use

The AI log is graded. It must show the team's decisions, not only what the AI did.

## Steps

1. **Pick the right file:** `docs/ai-log/<name>.md` for the person you are working with. If you are not sure who that is, ask. Never write in someone else's log.
2. **Copy the entry format** from `docs/ai-log/README.md`.
3. **Fill in only what you know:**
   - **Date:** today.
   - **Task:** one line.
   - **Prompt summary:** one or two lines, in your own words.
   - **Tool:** the tool and the model, for example "Claude Code, Claude Opus 5.5".
   - **Result:** what came out, with file paths.
   - **Checked:** how it was verified (tests run, diff read, source opened). If nothing was checked yet, write "not yet".
4. **Ask the user for "Kept or changed".** This line records their decisions. Never write it for them. If they don't answer, write "to fill in".
5. **Add the entry at the end of the file.** Do not change earlier entries, except to fill in "to confirm" or "to fill in" when the user gives the detail.

If a detail is unknown, write "to confirm". Never guess a date, a model name or a prompt.
