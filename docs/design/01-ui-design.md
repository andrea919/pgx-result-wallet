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
    A -->|"Research, Sources, About"| W["Other website pages"]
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
- The "not in this demo" and fail-safe cards join the checked list and the summary, like every other check (decided Nov 9, 2026).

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

The website has four pages: Home, Research, Sources and About. Each shares the header, the footer and the notices. The footer always says student prototype, not medical advice, made-up data only.

### Home

Status: built, Nov 11, 2026 (redesign). Design canvas: page "Website redesign". Earlier version: mockup 2.1.

- **Header, white.** The name with its pill icon, the three page links (Research, Sources, About), "Preview the demo".
- **One object, short chapters.** A 3D DNA helix (three.js) stays on screen while eight short chapters scroll past, each one headline and one or two lines. The reference was hq60next.com. Why: the old page had too many words; one object that changes as you read shows the idea faster.
- **The chapters.** Start (headline, "Preview the demo", "Read the research", the prototype note) · six genes (pick one: its base pairs light up and its medicines show) · faster or slower (pick a point on the CYP2D6 scale) · check a medicine (the codeine card changes with the result) · it points to your doctor (the card adds the doctor box and its source) · what a CPIC guideline is (the guideline's codeine table, and how many guidelines, labels and rules the demo uses) · one page for the doctor (a small picture of the printed summary) · why it matters (the three sourced findings, [12], [14], [26]) · the name, large.
- **All wording from the data.** The story text is in `site.json` (`home.story`); the card text, sources and counts come from `rules.json`, `genes.json`, `medicines.json` and `sources.json` through the same code as the demo.
- **Motion, by `.claude/rules/motion.md`.** The page scrolls normally (GSAP ScrollTrigger only watches it). Reduced motion: the helix stands still in each chapter's pose and panels appear without sliding. No 3D: a still drawing of the helix. Phone: each chapter's panel sits under its text, and the helix shows only at the start.
- **Footer.** Unchanged: student prototype, not medical advice, made-up data only.

Screenshot: to add.

### Research, Sources and About

Status: built, Nov 11, 2026 (redesign). Design canvas: page "Website redesign", the row "Research, Sources, About" and the row "iPad and phone".

- **Same look as the home page, but still.** The same big pine headlines with a small numbered label above each part (01, 02, 03), white panels with soft corners, generous space, a dark band of next steps at the end, then the name, large. Nothing moves: no scroll effects and no 3D. A faint still drawing of the helix opens each page and ties it to the home page. Why: these pages carry the research, the sources and who is behind the project, so they should read as calm and serious.
- **Research.** "What the research found." 01 the core problem, set large like a quote. 02 the two key findings as big figures, with the same reviewed wording as the home page [12] [14]. 03 three numbered gap panels [28] [27]. Then "See all the sources" and "Preview the demo".
- **Sources.** "Where every fact comes from." Quick links to the three parts. 01 the rule sources, one row each with its kind, title, publisher, the date it was opened and a link. 02 the 39 research sources, numbered as in `sources.md`, with company names withheld and secondary sources tagged. 03 which sources are secondary. Why: "show the source" is a design principle (`00-overview.md`); advice changes over time [16], so each rule source shows its date.
- **About.** "A student prototype." 01 who built it: Andrea and Chris, Monmouth University, CS 492A Senior Project (initials, no photos). 02 what it is not: not medical advice, no real patients, no company. 03 your privacy: no accounts, no trackers, nothing sent or kept. No company name appears until permission is confirmed (`risks.md`, risk 10).
- **iPad and phone keep the laptop layout, resized** (Andrea's decision, Nov 11, 2026). iPad: the same header links, the same columns (two findings, three gaps, About's panels two by two) and the helix drawing beside the headline. Phone (below 640 px): the same sections in the same order, columns that cannot fit stack, the helix drawing stays beside the headline, smaller, and the header shows a menu button that opens Research, Sources, About and "Preview the demo". No page scrolls sideways.
- **The idea and Roadmap pages were removed** (Nov 11, 2026, Andrea's decision). The menu lists only Research, Sources and About. The plan stays in `docs/roadmap.md`.

Screenshot: to add.

## Demo screens

The demo header is dark green. It shows the name, the pill "Demo with made-up data. Not medical advice." and a link: "Back to the project site" on the first screen, "Change patient" after that. Every screen is usable by keyboard, with a visible focus outline.

### Choose a patient

Mockup: figure 2.2.

- **Title** "Choose a patient". One short paragraph: each patient is made up, pick one and stay with them for the visit, and each one shows a different kind of result.
- **Five rows, not a grid.** Each row has the name ("Demo Patient A" to "Demo Patient E"), the one-line note about what the patient shows, a gene count such as "6 of 6 genes", and a button "Choose patient A".
- **The notes** come from `patients.json`. The count is the number of results that are on file.
- **A "do not enter your real results" note**, near the top of the list. It repeats that the patients are made up.
- Why: rows are easy to compare, and one glance shows which patient has missing results. The notes say what each patient shows without advising anyone.

Screenshot: to add.

### Patient page, laptop width

Mockup: figure 2.3.

- **Two columns.** The gene results are on the left. The medicine check is on the right. The card always sits next to the gene results it comes from.
- **Left column.**
  - The patient name and the one-line note.
  - A "Gene results" panel: "From the patient's test report, already on file." Six genes, each with its name, its result in words and a gene scale. The patient's point is a filled pine marker with a bold label. A line of plain words explains the result.
  - A gene with no result shows an empty, dashed scale and the words "No result".
  - HLA-B*57:01 has two points: negative and positive. VKORC1 is not a metabolizer gene, so its scale follows the data files (see open questions).
  - Under the doctor box, a link "Questions you can ask your doctor" (see below).
  - The upload panel at the bottom (see below).
  - The word "metabolizer" is explained in one line the first time it appears.
- **Right column.**
  - "Check a medicine" and a short line: see how a medicine relates to this patient's gene results.
  - A search box with a visible label "Medicine name" and a search icon.
  - A row of seven pill suggestions under "In this demo:". The chosen one has a pine outline.
  - The result card (see below).
  - A "checked so far" bar that lists each checked medicine with its result type and its `summaryText`, and the button "Print summary for the doctor". Under every "typical response expected" or "not in this demo" entry, the bar shows the not-safe line.
- Why: seeing the genes and the answer together gives patient and doctor one shared view, which is the point of the project (`00-overview.md`). Search accepts exact names and other names, and the suggestions help when someone does not know a name. There is no fuzzy matching.

Screenshot: to add.

### Patient page, phone width

Mockup: figure 2.7.

- **One column.** The patient name and "6 of 6 gene results on file". The medicine search comes first, then the result card.
- **Gene results get their own view** with the same scales and the upload panel. A link or tab moves between the two views.
- **The card carries its own word help.** Under the card, a "Words on this card" part shows the short definitions the rule asks for (`glossaryTerms`), for example what "metabolizer" means. So a person on the phone never has to open the gene results view to understand the card.
- The pill "Made-up data" stays in the header. The full notice is on the first screen.
- Why: on a phone, the answer comes first and the genes are one tap away. Pages work from phone to laptop width, and both are tested.

Screenshot: to add.

### Result cards

Mockup: figure 2.4 for typical, no data and not in this demo. Figure 2.3 for relevant.

Every result type uses the same card. Only the label, the icon and the left edge change. From top to bottom:

- The result type badge: an icon and a label in the type's color.
- The medicine name, large.
- The gene result it is based on, for example "Based on CYP2C19: poor metabolizer". For warfarin, both genes.
- The plain explanation from the rule.
- For "typical response expected" and "not in this demo": the not-safe line, in bold.
- The doctor box, with a person icon, on a light tint.
- "Words on this card": the short definitions for the hard words in the explanation, from the glossary in `messages.json`. Why: the explanation is written at a low reading level, but words such as "metabolizer", "opioid", "enzyme" and "CPIC" still need a one-line meaning [27].
- The source line: the source, where in it, and the date it was opened. A small footer says "Made-up data. Student prototype."

The six cards:

- **Typical response expected** (slate). "This result does not point to a change for [medicine]." Then the explanation, the bold not-safe line and the doctor box.
- **Caution** (ochre). The explanation, the doctor box and the source.
- **Relevant** (red). The explanation, the doctor box and the source. Red is only for this type.
- **No data** (gray, dashed edge, dashed question mark icon). It names the gene that has no result. For warfarin it says the medicine depends on two genes and which one is missing. It says a missing result is not good news. It has the doctor box.
- **Not in this demo** (gray, magnifier icon). It shows the text searched, says the demo covers seven medicines and that a medicine not listed may still interact with a person's genes, and shows the seven suggestions again. It carries the not-safe line and the doctor box.
- **This result can't be shown** (fail-safe). It says the demo could not match the results to a rule, so it shows nothing instead of guessing, and points to the doctor.

Why:

- One card layout makes the cards easy to scan and keeps the order the same every time.
- The not-safe line is on "typical response expected" and "not in this demo" because silence is not good news. "No known interaction" never means safe (`risks.md`, risk 1).
- The source and date are on every rule card because every rule must show where it came from.
- No dose appears on any card. The cards explain and point to the doctor.

Screenshot: to add.

### Upload panel

Mockup: figure 2.5.

- **Before.** A panel with a dashed border: "Add a new test report", a hint "PDF or photo of a lab report." and an outlined button "Upload a report".
- **After a file is chosen.** The panel shows "Report received", the file name, and an honest note: the demo did not read the file, it was not opened, sent or saved, and the results on the page did not change. This short message is the only motion in the demo.
- Why: the demo is about the idea of keeping results together. Reading a report is a later stage. Being honest about it keeps a visitor from thinking their file was used. A visitor should not enter real results: the FTC rule for health apps [35] and the New Jersey consent rule [37] apply to real data.

Screenshot: to add.

### Checked so far and the print button

Status: built, Nov 9, 2026. Design canvas: "Summary · print button states and phone".

- **Under the result card.** "Checked so far" lists every medicine checked for this patient, in the order checked, each with its result label in the card's color and its `summaryText`. A "typical response expected" or "not in this demo" entry has the not-safe line under it. "Not in this demo" and "can't be shown" checks join the list too. Why: the doctor should see every medicine the person asked about; leaving one out could read as "no issue".
- **The same medicine once.** Checking it again, or by another name (Plavix, clopidogrel), does not add it twice.
- **Nothing checked:** the print button is disabled and the hint says to check a medicine first. Why: a summary with no medicines has nothing to discuss.
- **Kept in memory only.** Going to the summary and back keeps the list. Another patient, or a reload, starts a new one.

### Doctor summary, preview page

Status: built, Nov 9, 2026. Design canvas: "Summary · preview page before printing".

- **"Print summary for the doctor" opens a preview page** (`#/demo/patient/<id>/summary`): a back link, the heading "Summary for the doctor", a short intro, a Print button and the printed page shown on a gray desk.
- **Print** opens the browser's own print window. The demo header, footer and toolbar are hidden in print, so only the page is printed.
- Why: the summary can be shown on a projector before printing, and the person sees exactly what the doctor will get.
- On a phone the page reflows to one column.

Screenshot: to add.

### Doctor summary, printed

Status: built, Nov 9, 2026. Mockup: figure 2.6. Design canvas: "Summary · printed page" and "Summary · fullest case".

- **Black and white, US letter, half-inch margins.** It has no color and no buttons. Each result type has its own pill border (thick, solid, thin, dashed, double) as well as its icon and label.
- **Title** "Medication check summary". Under it: "For the doctor of Demo Patient B. Prepared [date]." Then the notice in bold: "Made-up data from a student prototype. Not medical advice." It opens the page, so page one always has it.
- **Gene results.** All six genes, in two columns, with the result in words and how many have a result. A missing result reads "No result" in italics, with a line saying a missing result is not good news. Other genes get no explanation line: the reader is a doctor.
- **Medicines checked.** Only the medicines the person checked, in the order checked. Each row: the result pill, the name, what it is based on (or which genes it needs), the rule's `summaryText` (the app never shortens an explanation itself) and its sources with the date opened. A "typical response expected" or "not in this demo" row also carries the not-safe line in bold, worded for the doctor ("safe for this patient"), so the summary never shows that label alone. "No result", "not in this demo" and "can't be shown" rows say why no rule source is shown.
- **A footnote:** gene results are one factor among many, other medicines and health conditions also matter, and a gene with no result is listed so the doctor can see what was not tested.
- **Footer notice:** "Made-up data from a student prototype. Not medical advice.", plus the draft-wording note while a checked rule is not yet verified. The large warning box from the mockup was replaced by the bold line under the title at Andrea's request (Nov 9, 2026). The notice stays at the top and in the footer because the paper can travel without the app around it (`DESIGN.md`).
- **One page for about four medicines.** A longer list continues on a second page; a medicine is never split across two pages. Measured at letter width: Demo Patient B with four medicines fills 918 of 960 px. Why: at a readable size, each "typical" row needs room for the full not-safe sentence.
- Why: a doctor reads this on paper with little time. It uses the browser's own print function, with no PDF library. It lists everything that was and was not tested because the doctor needs to see the gaps.

Screenshot: to add.

### Questions for your doctor

Status: built, Dec 2, 2026. No mockup or design canvas yet.

- **A second page after the gene results** (`#/demo/patient/<id>/questions`), opened from the link under the doctor box. It has a back link to the patient, the heading "Questions you can ask your doctor", the patient's name and a short intro: the questions are suggestions, not advice, and only the doctor can say what the results mean. Then the one-line meaning of "metabolizer", because the page can be opened on its own.
- **One panel per gene**, in the same order as the gene results. Each shows the gene name, "Your result:" with the result in words, the same plain line as on the patient page, and two questions as a bulleted list.
- **A gene with no result** shows "No result", the line that a missing result is not good news, and one question about the missing result in place of the two.
- **A last panel, "Questions about all your results,"** with two questions. Then the doctor box, the same as under the gene results.
- **Questions only.** The page never says what to do. It has no buttons, colors or icons tied to a result. The wording is in `messages.json` (`questionsPage`, see `02-data-design.md`).
- **Not on the printed summary.** The summary stays for the doctor. The questions are for the patient to read before the visit (team decision, Dec 2, 2026).
- **If the page is printed,** the demo header and footer are hidden, so the page shows "Made-up data from a student prototype. Not medical advice." under the intro on paper only. The paper can travel without the app around it.
- On a phone the panels stack in one column, with no sideways scrolling (checked at 375 px wide).
- Why: the project's point is to help the patient talk to the doctor (`00-overview.md`), and a list of questions gives them a way to start. TODO: verify which research finding, if any, supports this page, and cite it as `[n]`.

Screenshot: to add.

## Open questions

- **Gene scale terms.** The mockups show four points (poor, intermediate, normal, ultrarapid). CYP2C19 also has "rapid", and CYP2C9 and DPYD have no ultrarapid point. VKORC1 is not a metabolizer gene and its terms are letter pairs. The home page says the FDA groups people into four types, which may not match the CPIC terms in `genes.json`. The scale follows the data (`DESIGN.md`). Confirm the home page wording.
- **VKORC1 on the scale.** How should it look: a scale from G/G to A/A, or plain text?
- **Doctor box wording.** The mockups say "starting, stopping or changing any medicine". The data file says "making any change to your medicines". Confirm the wording.
- **Draft notice.** Should a card show that its rule is not yet verified (`02-data-design.md`)?
- **Names on the About page.** Which names and roles appear.
- **Warfarin and ancestry.** The warfarin card cannot be final until the team decides how to handle CPIC's separate advice by ancestry (`02-data-design.md`, open questions).
- **"Your result" on the questions page.** The questions are in the first person ("What does my CYP2C19 result mean for me?") because the patient asks them. The rest of the demo says "this patient". Keep "your", or match the rest of the demo?
- **Source numbers.** The rule sources need numbers in `sources.md` so this document can cite them as `[n]`.
