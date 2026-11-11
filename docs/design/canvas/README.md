# UI design canvas

Status: planned design, Nov 2, 2026. Not built yet.

Note, Nov 11, 2026: this folder is a snapshot of the first design (canvas page "Current design"). The redesign (the home page scroll story, the new Research, Sources and About pages, and their iPad and phone versions) is on the canvas page "Website redesign" and is not copied here. The Roadmap and The idea pages shown here were removed from the website.

The screens of the app, made on a Claude design canvas. This folder is a copy of that canvas's files, so the whole team (and Claude Code) can read and build from them.

## What is here

- `canvas.json`: the index. It lists every screen (artboard), its size and where it sits on the canvas.
- `Main.dc.html`: website home page. Its menu links to the Roadmap, Sources and About pages.
- `Roadmap.dc.html` (historical: the Roadmap page was removed on Nov 11, 2026): website, the six steps on a timeline (Oct 14 to Dec 22), one card per step, ground rules and "Not this term". From `docs/roadmap.md`.
- `Sources.dc.html`: website, rule sources first (one horizontal row each, with the date opened), then the 39 research sources, then the secondary sources. Company names withheld in sources 15, 17, 18, 19 and 20, with their links removed.
- `About.dc.html`: website, who built it (Andrea and Chris, Monmouth University, CS 492A Senior Project), what it is not, and privacy.
- `ChoosePatient.dc.html`: demo, choose one of the five made-up patients.
- `PatientPage.dc.html`: demo, patient page for Demo Patient B. Clickable on the canvas: the seven medicine chips and the search box change the result card, and "Checked so far" fills up.
- `PhoneCheck.dc.html`: phone width, "Check a medicine" view.
- `PhoneGenes.dc.html`: phone width, "Gene results" view, for Demo Patient E (shows the empty, dashed scale for a missing result).
- `ResultTypes.dc.html`: the result card in all six states (relevant, caution, typical response expected, no data, not in this demo, can't be shown).
- `Summary.dc.html`: the printed doctor summary, one letter page, black and white.

## How to use these files

- They are design references, not app code. Each file is plain HTML with inline styles, plus a small script block for sample data.
- They do not open on their own in a browser: the line `<script src="./support.js">` only works inside the canvas. Read them as source.
- The live canvas is on claude.ai. Andrea can share the link from the canvas's Share menu.
- When building a screen in React, copy the layout, spacing and colors. Do not copy the medical wording into components: it already lives in `src/data/`, and components must read it from there (see `CLAUDE.md`).
- The sample text on the cards was copied from `src/data/rules.json` and `src/data/messages.json` on Nov 2, 2026. If the data changes, the data wins.
- The font is loaded from Google Fonts here only so the canvas can show it. The app must keep using the bundled Atkinson Hyperlegible files.

## Choices that differ from the mockups

All within the parts `DESIGN.md` leaves open to proposals.

- The patient's result label next to each gene is dark text, not green. Reason: green must never read as a good result.
- Each card has a "Words on this card" section that opens to explain terms such as "metabolizer". Reason: patients cannot read the reports [27].
- Each card shows "Draft wording" while no rule in `rules.json` is marked as checked.
- The home page says that "Normal" describes speed only, not safety.
- The mockup's line "The FDA groups people into four types" was removed: no source in `sources.md` backs it.
- Demo Patient B shows CYP2D6 as intermediate metabolizer, as in `src/data/patients.json`. Mockup 2.3 showed normal.
- Home page is bolder than mockup 2.1: larger headline and large numbers for the three sourced findings [12] [14] [26].
- Phone gene scales let long labels ("Intermediate", "Ultrarapid") break onto two lines, so five points fit at 390 px.

## Open questions

- The "can't be shown" card is an example only. No demo patient reaches it with today's data.
- What should the "not in this demo" card show as its source line? The canvas lists the seven medicines instead of a source.
- Should the phone views keep the tab switch ("Check a medicine" / "Gene results"), as drawn, or use one long page?
