---
paths: ["docs/design/**"]
---

# Rules for the design document

- One file per section. The file names are listed in `docs/design/00-overview.md`.
- Start each section with a status line: planned design or built, and the date.
- Plain language, short sentences, bullet lists. No tables.
- Every design choice gives a reason. Tie it to the research where possible, using the source numbers from `docs/research/sources.md`, for example [27].
- Never invent a fact, number or source. Check every number against the research paper or the source itself.
- Diagrams in Mermaid, inside a `mermaid` code block, so they render on GitHub.
- Until code exists, describe logic in pseudocode marked "Planned: will be replaced by real code."
- Until screenshots exist, describe each screen as a wireframe in words and add "Screenshot: to add."
- End each section with "Open questions", if there are any.
