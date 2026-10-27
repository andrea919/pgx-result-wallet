# 1. UI Design

*Status: planned design, written Oct 27, 2026. No code exists yet. Wireframes are described in words and will be replaced by screenshots during the build. Bracketed numbers match `docs/research/sources.md`.*

## What is already settled

This section summarizes earlier decisions. It does not change them. The full text is in the files named below.

- **The look** is fixed in `DESIGN.md`: palette, font, gene speed scale and result card.
- **The rough screens** are the mockups in `docs/design/mockups/` (figures 2.1 to 2.7). Their card wording is sample text, not a source.
- **The design decisions** are in `docs/design/00-outline.md`:
  - Results are pre-loaded with each made-up patient. Nothing is typed by hand.
  - The upload is simulated. It says "Report received" and reads nothing.
  - There are five result types and a fail-safe card. "Normal" is never a result label.
  - "No data" and "not in this demo" are separate states.
  - One card per medicine, never one per gene.
  - Everything lives in memory. A reload clears it.
- **The wording and the data** are in `src/data/` and are described in `02-data-design.md`. Screens show that wording. They never write it.

## Look

The look is described in `DESIGN.md`. This section only gives the reasons, so the design document is complete on its own.

- **Calm, clear and trustworthy.** The tool explains. It never warns like an alarm and never reassures falsely. The FDA said people should not make treatment decisions from consumer gene reports on their own [23].
- **Plain words at a low reading level.** A simplified report reached more than 90% understanding in a 2025 study [27].
- **Large, very legible type.** Older patients go to the emergency room for drug side effects more often [13], and the demo is also seen on a projector.
- **One color per result type, and never color alone.** Every result type also has an icon and a written label. Green is never used for a result, because green reads as safe. Red is used only for "relevant", so it keeps its meaning.
- **Black and white on paper.** The doctor summary must print on any printer and carry no meaning in color.
- **One app, two modes.** The website persuades. The demo helps a person finish a task. The summary is read on paper. Each mode has its own tone, and they share one palette and one font.

## User flows

### The patient's path

The whole visit, from the website to the printed summary.

```mermaid
flowchart TD
    A["Website home"] -->|"Preview the demo"| B["Choose a patient"]
    A -->|"Research, The idea, Roadmap, Sources, About"| W["Other website pages"]
    W -->|"Preview the demo"| B
    B -->|"Choose patient A to E"| C["Patient page: gene results and medicine search"]
    C -->|"Pick or type a medicine"| D["Result card for one medicine"]
    D -->|"Check another medicine"| C
    D -->|"Print summary for the doctor"| E["Doctor summary, one page"]
    C -->|"Upload a report"| U["Report received note, results do not change"]
    U --> C
    C -->|"Change patient"| B
    B -->|"Back to the project site"| A
```

- The path has few steps on purpose. The first goal is one path that works from start to end (`risks.md`, risk 8).
- "Change patient" and "Back to the project site" are always in the demo header, so nobody gets stuck.
- Choosing another patient clears the medicines checked so far. Nothing carries over between patients, because nothing is saved.

### What happens when a medicine is checked

This shows which card the person sees. The exact steps and tests are in Section 3, to write.

```mermaid
flowchart TD
    S["Person picks or types a medicine"] --> Q1{"Is it one of the seven medicines, by name or other name?"}
    Q1 -->|"No"| N1["Card: Not in this demo, with the not-safe line"]
    Q1 -->|"Yes"| Q2{"Does the patient have a result for every gene it depends on?"}
    Q2 -->|"No"| N2["Card: No data, naming the missing gene"]
    Q2 -->|"Yes"| Q3{"Does exactly one rule match the results?"}
    Q3 -->|"No"| N3["Card: This result can't be shown"]
    Q3 -->|"Yes"| Q4{"Result type of the rule"}
    Q4 -->|"Typical response expected"| T1["Card: typical, with the not-safe line"]
    Q4 -->|"Caution"| T2["Card: caution"]
    Q4 -->|"Relevant"| T3["Card: relevant"]
    T1 --> Z["Card shows the doctor box, the source and the date checked. The medicine joins the checked list, where the typical result keeps its not-safe line."]
    T2 --> Z
    T3 --> Z
    N1 --> Z2["Card shows the not-safe line and the doctor box. Whether it joins the checked list is open; if it does, the not-safe line goes with it."]
    N2 --> Z3["Card shows the doctor box. The medicine joins the checked list as no data."]
    N3 --> Z2
```

- Why separate states: "not in this demo", "no data" and "typical response expected" must never look alike. Showing "no known interaction" where the truth is "not in this demo" is the edge case `risks.md` ranks highest for the logic (risk 3).
- Why a missing result is never a good-news card: labs test different variants [28], and most research has studied people of European ancestry [31]. A missing or partial result is not the same as a clear one.
- The not-safe line goes with a "typical response expected" or "not in this demo" result everywhere it is shown: on the card, in the "checked so far" bar and in the printed summary. A short result label alone never stands in for it. Why: the label "typical response expected" can be read as "fine" once it is separated from its card, and a doctor reading the summary on paper sees only the summary (`risks.md`, risk 1).
- Whether the "not in this demo" and fail-safe cards join the checked list is an open question.

### The doctor summary

```mermaid
flowchart TD
    P["Patient page with at least one medicine checked"] -->|"Print summary for the doctor"| R["Browser print preview"]
    R --> S1["Page opens with the made-up data warning"]
    S1 --> S2["Gene results: all six genes, 'no result' where one is missing"]
    S2 --> S3["Medicines checked: only the ones the person checked, each with its short text and, for typical or not-in-demo results, the not-safe line"]
    S3 --> S4["Footnote: one factor among many, and what was not tested"]
    P2["Patient page with no medicine checked"] --> H["Print button shows a hint to check a medicine first"]
```

- Why only the medicines checked: the summary is what the person wants to discuss. It does not list all seven.
- Why all six genes: the doctor must see what was tested and what was not (`risks.md`, risk 5).
- The summary is for the doctor. There are no doctor screens this term.

## Website pages

The website has six pages. Each shares the header, the footer and the notices. The footer always says student prototype, not medical advice, made-up data only.

### Home

Mockup: figure 2.1.

- **Header, white.** The name "PGx Result Wallet" with its small pill icon on the left. Page links in the middle: Research, The idea, Roadmap, Sources, About. A pine button "Preview the demo" on the right.
- **Top section.** On the left, a large headline about genes changing how a medicine works, one short paragraph, and two buttons: "Preview the demo" (pine) and "Read the research" (outlined). Under them, a small line says this is a student prototype with made-up patients that gives no medical advice.
- **Gene explainer, on the right.** A white card with a gene scale from slower to faster and a short line for each point. The mockup shows four points. The terms must follow the data files (see open questions).
- **Why it matters.** Three short findings, each with its source: [12], [14] and [26]. No number appears on the site unless it traces to `sources.md`.
- **How the demo works.** Three numbered steps: choose a made-up patient, check one of seven medicines and read the result with its source, print a one-page summary.
- **Footer.** Student prototype for CS 492A at Monmouth University, Fall 2026. Not medical advice. Made-up data only.
- Why: the home page makes the case in one screen and leads to the demo. The proof is only sourced research. Nothing is invented: no quotes, logos or usage numbers (`PRODUCT.md`).

Screenshot: to add.

### Research

- **Header and footer** as on every page.
- **Title and short intro** that say this page summarizes the research paper.
- **Key findings**, one short block each, with the source number in brackets. They come from the paper and the problem described in `00-overview.md`: how common gene variants are [12], what testing changed in the PREPARE trial [14], and the eight gaps the research found.
- **A link to the Sources page** at the end.
- Why: readers can check every claim. Findings are short so they can be read in a few minutes.

Screenshot: to add.

### The idea

- **Header and footer** as on every page.
- **The problem**, in a few sentences: the patient and the doctor rarely share one clear view of a specific case.
- **The idea**: the PGx Result Wallet and Medication Checker, a small website where a person keeps gene results, checks how a medicine relates to them, and brings a summary to the doctor.
- **What the prototype does and does not do**, as two short lists taken from `00-overview.md`. The "does not" list includes: no advice, no real data, nothing saved, the upload does not read the report.
- **A "Preview the demo" button.**
- Why: a visitor should know what the demo covers before opening it. Saying what it does not do is part of being honest.

Screenshot: to add.

### Roadmap

- **Header and footer** as on every page.
- **The six steps**, each with its dates and its goal, taken from `docs/roadmap.md`.
- **Not this term**: the five ideas that are out of scope, shown as next steps.
- Why: the course asks for a plan, and the professor can see the order of work.

Screenshot: to add.

### Sources

- **Header and footer** as on every page.
- **Two lists.** The research sources (numbered as in `sources.md`) and the rule sources (the CPIC guidelines and FDA labels, with the date each was opened).
- **A short note** that rules cite only primary sources: a CPIC guideline or an FDA label.
- Why: "show the source" is a design principle (`00-overview.md`). Advice changes over time [16], so each source shows its date.

Screenshot: to add.

### About

- **Header and footer** as on every page.
- **Who built it**, for which class and term, and that it is a student prototype. The two team names: to add.
- **What it is not**: not medical advice, no real patients, no company name or branding.
- Why: it tells a visitor who is behind the prototype and what to expect. No company name appears until permission is confirmed (`risks.md`, risk 10).

Screenshot: to add.

