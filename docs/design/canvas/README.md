# UI design canvas

Status: snapshot of the canvas, Dec 2, 2026. Most of it is built; see each group below.

The screens of the app, made on a Claude design canvas. This folder is a copy of that canvas's files, so the whole team (and Claude Code) can read and build from them. The canvas has two pages: "Current design" (the first design, Nov 2) and "Website redesign" (Nov 11). `canvas.json` says which page each board is on.

## What is here

`canvas.json` is the index: every board (artboard), its size, its page and where it sits on the canvas.

### Website, redesign (page "Website redesign") · built in #28, #29, #30

- `HomeStory.dc.html`: the home page as a scroll story around a 3D DNA helix. Interactive on the canvas: scroll inside it, pick a gene, move the CYP2D6 marker, watch the codeine card change, pick a row of the CPIC table. It has a `chapter` setting (0 to 7) and a `compact` setting with `compactWidth` (390 for phone, 820 for iPad).
- `HomeCh1.dc.html` to `HomeCh7.dc.html`: one still frame per chapter, made from `HomeStory.dc.html`.
- `HomePhone.dc.html`, `HomeTablet.dc.html`: the story on a phone and on an iPad.
- `ResearchV2.dc.html`, `SourcesV2.dc.html`, `AboutV2.dc.html`: the three website pages in the home page's look, but still. Each has a `device` setting (laptop, tablet, phone): iPad and phone keep the laptop layout, resized, and the phone gets a menu button.
- `ResearchTablet`, `ResearchPhone`, `SourcesTablet`, `SourcesPhone`, `AboutTablet`, `AboutPhone` (`.dc.html`): the three pages on an iPad (820 px) and a phone (390 px).

### Demo and doctor summary (page "Current design") · built in #23, #25, #27

- `ChoosePatient.dc.html`: choose one of the five made-up patients.
- `PatientPage.dc.html`: patient page for Demo Patient B. Clickable on the canvas: the medicine chips and the search box change the result card, and "Checked so far" fills up.
- `PhoneCheck.dc.html`, `PhoneGenes.dc.html`: the patient page at phone width (Demo Patient B, and Demo Patient E with missing results).
- `ResultTypes.dc.html`: the result card in all six states.
- `SummaryPreview.dc.html`: the preview page before printing.
- `Summary.dc.html`: the printed doctor summary, one letter page, black and white (Demo Patient B). Its `patient` setting also shows Demo Patient E.
- `SummaryFull.dc.html`: the fullest case, Demo Patient E with eight medicines.
- `SummaryStates.dc.html`: the print button with nothing checked and with medicines checked, and the preview on a phone.

### Questions for your doctor (page "Current design") · planned, not built (#40)

- `Questions.dc.html`: the new page on a laptop, Demo Patient B. Clickable on the canvas: choose questions, add your own, and the "Your questions" list and print button follow. It has a `patient` setting (B, or E with two missing results) and a `compact` setting for phone width.
- `QuestionsPhone.dc.html`: the same page at phone width, Demo Patient E.
- `QuestionsPrint.dc.html`: the printed page, one letter page, black and white, with lines for notes.
- `QuestionsEntry.dc.html`: the new link card at the end of the "Gene results" panel on the patient page.
- The full description, the reviewed wording and the tests to add are in `docs/design/01-ui-design.md`, "Questions for your doctor".

### Historical (page "Current design") · replaced

- `Main.dc.html`: the first home page. Replaced by `HomeStory.dc.html`.
- `Roadmap.dc.html`: the Roadmap page, removed from the website on Nov 11, 2026. The plan stays in `docs/roadmap.md`.
- `Sources.dc.html`, `About.dc.html`: the first versions. Replaced by `SourcesV2.dc.html` and `AboutV2.dc.html`.

## How to use these files

- They are design references, not app code. Each file is plain HTML with inline styles, plus a small script block for sample data and the interactive parts.
- They do not open on their own in a browser: the line `<script src="./support.js">` only works inside the canvas. Read them as source.
- The home story boards load three.js 0.149 from the canvas's own file store (`/_blob/...`), uploaded from npm. That file is not copied here; the app uses `three` from `package.json`.
- The live canvas is on claude.ai. Andrea can share the link from the canvas's Share menu.
- When building a screen in React, copy the layout, spacing and colors. Do not copy the medical wording into components: it already lives in `src/data/`, and components must read it from there (see `CLAUDE.md`).
- The sample text on the cards was copied from `src/data/` while designing. If the data changes, the data wins.
- The font is loaded from Google Fonts here only so the canvas can show it. The app must keep using the bundled Atkinson Hyperlegible files.

## Choices that differ from the mockups

All within the parts `DESIGN.md` leaves open to proposals, or agreed since.

- The patient's result label next to each gene is dark text, not green. Reason: green must never read as a good result.
- Each card has a "Words on this card" section that opens to explain terms such as "metabolizer". Reason: patients cannot read the reports [27].
- Each card shows "Draft wording" while no rule in `rules.json` is marked as checked.
- The mockup's line "The FDA groups people into four types" was removed: no source in `sources.md` backs it.
- Demo Patient B shows CYP2D6 as intermediate metabolizer, as in `src/data/patients.json`. Mockup 2.3 showed normal.
- The doctor summary has a bold notice line under its title instead of the mockup's large warning box.
- The website was redesigned on Nov 11, 2026: a scroll story with a 3D helix on the home page (`.claude/rules/motion.md`), and only three other pages (Research, Sources, About).

## Open questions

- The "can't be shown" card is an example only. No demo patient reaches it with today's data.
- What should the "not in this demo" card show as its source line? The canvas lists the seven medicines instead of a source.
- The home page on iPad: keep its one-column layout, or keep the laptop's pinned helix beside the chapters?
