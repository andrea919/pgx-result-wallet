# Design Document — Outline

Status: planned design. No code exists yet. Pseudocode and wireframe descriptions will be replaced with real code and screenshots as the build goes on.

The document lives here, one Markdown file per section, so diagrams render on GitHub and each section shows up in the commit history. If a Word or PDF copy is required, it is exported at the end.

## Part A: Design

- **0. Overview** — what the prototype does and does not do. Status: to write.
- **1. UI Design** — website pages and demo screens, one wireframe description each, user flow diagram, reasons from the research. Status: to write.
- **2. Data Design** — replaces "Database Design". No database this term, but the data still needs a design: ER diagram of genes, drugs, rules, sources, patients and gene results. Status: to write.
- **3. Algorithms and Core Logic** — the medication check, step by step, in pseudocode marked as planned. Flowchart. This is where the safety rules are enforced. Status: to write.
- **4. Key Code Components** — planned components and the format of one rule in the data files. Real snippets after the build. Status: to write.
- **5. 3D Design** — does not apply. The prototype is a flat website; nothing in the research or the user flow needs 3D.
- **6. System Architecture and Dependencies** — one React app (Vite, Tailwind), static data files, GitHub, Vercel. Architecture diagram and the reason for each dependency. Status: to write.
- **7. Other Design Details** — safety and legal design, content writing, accessibility, testing plan, out of scope. Status: to write.

## Part B: How AI was used

Organized by stage, not by tool: tools and purpose, each stage of the project, dependencies between tasks, verification, problems and fixes, what was accepted, changed or rejected and why, key prompts. Covers both team members. The running logs are in `docs/ai-log/`, one file per person.

## Open design decisions

- What the user enters: metabolizer type, or the raw genotype
- When each result appears: "no data", "not in this demo" and "no known interaction" must stay separate
- Whether the label "normal" is safe to use, since people may read it as "safe"
- How warfarin combines two genes without ever showing a dose
- Which result shows first when one drug has two
- In-memory only, or browser storage
- Whether the demo shows a consent step

## Writing order

1. Overview and Architecture
2. Data Design
3. Core Logic
4. UI Design
5. Key Components and Other Details
6. Part B
