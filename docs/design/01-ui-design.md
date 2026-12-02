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

Status: planned design, Dec 2, 2026. Built Dec 2, 2026 (pull request #44), with the changes listed under "Changes made when building". Roadmap item from pull request #40, requested by the professor. Design canvas: "Questions for your doctor" row (laptop, phone, printed page, and the new link on the patient page). Files: `canvas/Questions.dc.html`, `QuestionsPhone.dc.html`, `QuestionsPrint.dc.html`, `QuestionsEntry.dc.html`.

**What it is.** A second demo page, after the gene results, with questions the patient can ask their doctor about each gene. The person chooses the questions they want, can add their own, and prints them with space for notes.

- Why: patients struggle to read gene reports [27] and doctors are not always sure how to act on them [28]. A short list of questions helps the two talk about the same results. The FDA has said people should not act on consumer gene reports alone [23], so the page asks questions and never answers them.

**Where it is.**

- A new address: `#/demo/patient/:patientId/questions`, inside the demo frame (dark header, made-up data notice).
- The way in: one link card on the patient page, at the end of the "Gene results" panel, after the doctor box and before the upload panel. White with a pine border and a chat-bubble icon: "Questions for your doctor. Suggested questions about these gene results, to bring to your next visit." On a phone it sits in the same place, in the gene results.
- A "Back to Demo Patient B" link at the top of the page, as on the summary preview.

**The page, laptop width** (wireframe in words).

- Heading "Questions for your doctor", one intro sentence, then a white notice box: "These are questions, not answers. This demo does not tell you what to do with any medicine."
- Left column: one white panel per group. First "To start the conversation" (four questions for every patient), then one panel per gene, in the order of `genes.json`. Each gene panel shows the gene, the patient's result in words (dark text, never colored) and "Medicines in this demo that depend on it".
- Each question is a whole-row checkbox. A chosen row gets a pine border.
- Right column, "Your questions (n)": the chosen questions in order, an "Add your own question" field with an Add button, then "Print my questions" and the doctor box underneath.
- With nothing chosen, the list says "Choose a question to add it here." and the print button is disabled, like the summary's print button.

**The page, phone width.** One column. The questions come first and "Your questions" with the print button follows them. The canvas shows Demo Patient E, with two missing results.

**Missing results.** A gene with no result shows "No result" in italics and the line "No result was reported for this gene. A missing result is not good news." Its two questions are replaced by two no-result questions. Why: silence is not good news (`PRODUCT.md`), and the "no data" state stays separate from any result.

**The "typical" question.** "If a result says 'typical response expected', does that mean a medicine is safe for me?" always shows the not-safe line under it, on screen, in the chosen list and on paper. Why: the not-safe rule in `CLAUDE.md`.

**Privacy.** Under the own-question field, in bold: "Do not type real health details. This demo saves nothing and sends nothing." The chosen questions and the typed text live in memory only, with no browser storage; a reload clears them (`PRODUCT.md`, memory).

**The printed page.** One US letter page, black and white. Title "Questions for my doctor", "For Demo Patient B. Prepared [date].", and the bold notice "Made-up data from a student prototype. Not medical advice." Then only the chosen questions, grouped as on screen, each with a box to tick and two lines for notes, and the person's own questions last. Footer: "Bring this page to your appointment. Your doctor can explain what your results mean for you." It uses the browser's own print window, as the doctor summary does.

**Wording.** Reviewed by the safety reviewer on Dec 2, 2026, and changed after its review (scope narrowed to the medicines the sources cover, the not-safe line, the missing-result line, the privacy line). All of it moves into `src/data/` when built (for example a `doctorQuestions` section in `messages.json`), and the safety reviewer runs again on that change.

- To start the conversation:
    - Do any of the medicines I use now depend on these genes?
    - Do my other medicines or health conditions change what these results mean for me?
    - If a result says "typical response expected", does that mean a medicine is safe for me?
    - Should these results go in my medical record, so other doctors and my pharmacist can see them?
- CYP2C19 (clopidogrel):
    - Does my CYP2C19 result matter for clopidogrel, or for any medicine I use now?
    - If I ever need clopidogrel, would my CYP2C19 result change your plan?
- CYP2D6 (codeine, tramadol):
    - Does my CYP2D6 result matter for codeine or tramadol?
    - If another doctor plans codeine or tramadol for me, should they know my CYP2D6 result?
- CYP2C9 (warfarin):
    - Does my CYP2C9 result matter if I ever need warfarin?
    - How would my CYP2C9 result fit with everything else you look at for warfarin?
- VKORC1 (warfarin):
    - What does my VKORC1 result mean if I ever need warfarin?
    - Would you use my gene results if you ever plan warfarin for me?
- DPYD (capecitabine, fluorouracil):
    - Does my DPYD result matter if I ever need capecitabine or fluorouracil?
    - Should my cancer care team know this result before capecitabine or fluorouracil?
- HLA-B*57:01 (abacavir):
    - Does my HLA-B*57:01 result matter for abacavir?
    - Should this result be in my medical record, so it is checked before abacavir is ever prescribed?
- A gene with no result (replaces that gene's questions):
    - My report has no {gene} result. Does that matter for {medicines}, or for anything I use now?
    - What would it mean to have a result for this gene?

**Changes made when building** (Dec 2, 2026, pull request #44, for the team to confirm). The wording above already includes them.

- "take" became "use" in three questions. Why: `CLAUDE.md` bans "take" in user-facing text.
- "pain medicines like" and "cancer medicines like" were removed. Why: "like" suggests the gene matters for a whole group of medicines, but the data only ties it to the ones named.
- The two CYP2C9 questions no longer mention VKORC1. Why: a patient can have a CYP2C9 result and no VKORC1 result (Demo Patient E).
- Each gene shows its plain line from `genes.json` under the result, and "metabolizer" is explained once near the top, as on the patient page. Why: a label like "Poor metabolizer" alone is hard to read and can sound alarming.
- On paper, the not-safe line says "safe for you" (the page is the patient's own), a missing result keeps the "not good news" line, and the person's own questions sit under "My own questions".
- The chosen questions are kept in the page only, so leaving the page also clears them, not only a reload.
- The code is in `src/demo/questions.ts` (the groups), `QuestionsPage.tsx` and `QuestionsSheet.tsx`. The tests are in `src/tests/questions.test.ts`.

**Logic.** Planned: will be replaced by real code.

```
groups = [ startQuestions ]
for each gene in genes.json:
    result = patient.geneResults[gene.id]
    medicines = the medicines in medicines.json whose geneIds include gene.id
    if result is missing:
        questions = the two no-result questions, with {gene} and {medicines} filled in
    else:
        questions = that gene's two questions
    add a group: gene name, result in words (or "No result" and the not-good-news line), medicines, questions
chosen = the questions the person ticked, in page order, then their own questions
print is allowed only when chosen is not empty
```

**Tests to add.** Every gene in `genes.json` has questions; a missing result gives the no-result questions and the not-good-news line; the "typical" question always carries the not-safe line; the new wording passes the safety wording checks in `data-safety.test.ts`; nothing is written to browser storage.

Screenshot: to add.

## Open questions

- **Gene scale terms.** The mockups show four points (poor, intermediate, normal, ultrarapid). CYP2C19 also has "rapid", and CYP2C9 and DPYD have no ultrarapid point. VKORC1 is not a metabolizer gene and its terms are letter pairs. The home page says the FDA groups people into four types, which may not match the CPIC terms in `genes.json`. The scale follows the data (`DESIGN.md`). Confirm the home page wording.
- **VKORC1 on the scale.** How should it look: a scale from G/G to A/A, or plain text?
- **Doctor box wording.** The mockups say "starting, stopping or changing any medicine". The data file says "making any change to your medicines". Confirm the wording.
- **Draft notice.** Should a card show that its rule is not yet verified (`02-data-design.md`)?
- **Names on the About page.** Which names and roles appear.
- **Warfarin and ancestry.** The warfarin card cannot be final until the team decides how to handle CPIC's separate advice by ancestry (`02-data-design.md`, open questions).
- **Source numbers.** The rule sources need numbers in `sources.md` so this document can cite them as `[n]`.
- **Questions for your doctor.** Should the chosen questions also go on the doctor summary, or only on their own printed page? Should the page fit on one sheet when many questions are chosen? The design keeps them separate and lets a long list run onto a second page.
