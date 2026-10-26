# Record the AI log at the end of every session

No `paths` filter: this rule loads in every session.

The AI log is graded, and Part B of the design document is written from it. A session where AI helped is not finished until it is logged.

- **When:** before the session ends, or when the user says they are done, wrapping up, or about to commit or open a pull request. If a session covered several tasks, write one entry per task.
- **How:** follow the `log-ai-use` skill. Write only in the log of the person you are working with (`docs/ai-log/<name>.md`).
- **Ask, don't invent:** ask the user for the "Kept or changed" line. If they don't answer, write "to fill in". Never guess a date, a model or a prompt.
- **Remind once:** if the user wants to stop before the entry is written, remind them once and say which tasks are not logged yet. Then do as they say.
- **Skip only** when AI did nothing in the session beyond answering a quick question.
