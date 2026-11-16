---
name: PGx Result Wallet
description: Keep your gene results, see how a medicine relates to them, bring a summary to your doctor.
colors:
  pine: "#1E5B45"
  relevant-red: "#B3261E"
  typical-slate: "#44606E"
  caution-ochre: "#85570A"
  no-data-gray: "#5F6670"
  pine-deep: "#153F31"
  page-bg: "#F4F6F3"
  surface: "#FFFFFF"
  safety-tint: "#E7F0EB"
  ink: "#1D2722"
  ink-muted: "#56635C"
  border: "#DEE1DE"
  scale-line: "#C9CFCB"
  scale-point: "#8A938E"
  dashed-border: "#A9B1AC"
typography:
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "17px"
components:
  button-primary:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.pine}"
  demo-header:
    backgroundColor: "{colors.pine-deep}"
    textColor: "{colors.surface}"
  safety-box:
    backgroundColor: "{colors.safety-tint}"
    textColor: "{colors.ink}"
---

# Design System: PGx Result Wallet

Visual system for the website, the demo and the doctor summary. Source: Design Document Part A (Word file, Section 2: UI Design), the UI Design slides and the mockups in `docs/design/mockups/`. Part A and the slides are not in the repo yet; the mockups are. Product facts and audiences are in `PRODUCT.md`. The hard rules in `CLAUDE.md` override everything here.

## Overview

Calm, clear and trustworthy: a health tool that explains, never a warning sign and never a sales pitch that overpromises.

**How binding this file is.** The mockups are a strong starting point, not a locked spec.

- **Fixed (ask before changing):** the color meanings and palette, Atkinson Hyperlegible, 17 px body text, the gene speed scale, the result card and the order of its contents, "never color alone", the black-and-white summary, no moving content in the demo and the summary, and the accessibility floor. The website may use scroll motion and one 3D object, under `.claude/rules/motion.md` (agreed Nov 11, 2026).
- **Open to proposals:** layout, spacing, component details, states, and the website's visual impact. Explain the reason for any change, and keep the fixed items.

**One app, three surfaces, three modes:**

- **Project website: Persuade.** It makes the case for the idea to the professor and classmates, to imagined patients, and to a future lab partner, and leads to "Preview the demo". It can be bolder than the demo: larger type, stronger composition. Its proof is only the sourced research findings. Never invent claims, numbers or testimonials.
- **Demo: Operate.** The user completes a task: choose a patient, check a medicine, read the card. Scannable, consistent, quiet. Nothing alarming, nothing decorative that competes with the result.
- **Doctor summary: Read, on paper.** One printed page, black and white.

**Seen on:** a projector in class, a laptop, a phone, and paper. Design for the worst of the four: large type, strong contrast, no meaning carried by hover or color alone.

## Colors

Hex values for the five named colors come from the UI Design slides. The neutrals (`pine-deep`, `page-bg`, `surface`, `safety-tint`, `ink`, `ink-muted`, `border`) were sampled from the mockup images. Treat them as close, not exact, and adjust only if contrast requires it.

### Primary

- **Pine (`#1E5B45`):** the brand. Header, buttons, links, focus outline, the gene scale marker. Green is calm and fits a health tool. `pine-deep` is the dark demo header.

### Result types

Each result type has exactly one color, used for its badge and its card edge:

- **Relevant: red (`#B3261E`).** Only for "relevant", the strongest result, so red keeps its meaning.
- **Typical response expected: slate (`#44606E`).** Never green: green reads as safe, and this result does not mean safe.
- **Caution: ochre (`#85570A`).**
- **No data and not in this demo: gray (`#5F6670`).** They share a color but stay distinct: different icons (a dashed question mark for "no data", a magnifier for "not in this demo", as in mockup 2.4), different labels, and only "no data" has the dashed edge.

### Neutral

- Page background `page-bg`, cards and the website header on `surface`, text in `ink`, secondary text in `ink-muted`, hairlines in `border`.
- `safety-tint` is reserved for the box that points to the doctor.
- Proposed Nov 4, 2026 (needs the team's OK), taken from the design canvas: `scale-line` for the gene scale's line, `scale-point` for the empty points (about 3.2:1 on white), and `dashed-border` for the upload panel's outline. The line and the panel outline are decoration only. A missing result's dashed scale uses `no-data-gray` instead, so it stays easy to see.

### Named Rules

- **Red is never the brand.** If the whole platform were red, it would feel like a warning, and red could no longer mark the strongest result type.
- **Green never means a result.** Green is the brand and the scale marker only. No green badge, check mark or "good" color on any result.
- **Never color alone.** Every result type also has an icon and a written label. "No data" also has a dashed edge.

## Typography

- **Atkinson Hyperlegible for all text.** Designed by the Braille Institute for readers with low vision (per Part A); its letters are easy to tell apart, which helps with names like CYP2C19 and HLA-B*57:01.
- **Font files are bundled with the app.** Never load fonts from Google Fonts or any other outside service.
- **Body text is 17 px**, with short lines. Never smaller for body text, and larger is fine on the website.

### Hierarchy

- The mockups use bold, large headings in `pine-deep` or `ink`, and plain body text. Heading sizes are not fixed yet; set them once in the Tailwind theme and reuse them.
- Gene names and medicine names are always written in full and never abbreviated.

## Layout

- **Website pages:** Home, Research, Sources and About. A header with the name, the three page links and "Preview the demo". Home tells the idea as a scroll story around a 3D helix (`.claude/rules/motion.md`). Research, Sources and About share its look (big headlines, numbered sections, white panels, the large name at the end) but stand still. Details in `docs/design/01-ui-design.md`.
- **Choose a patient:** the five made-up patients as rows, not a grid of boxes, so they are easy to compare. Each row says what the patient shows, plus a gene count.
- **Patient page (laptop):** two columns. Left: the patient, six gene results on speed scales, and the upload panel. Right: the medicine search with suggestions, the result card, then the medicines checked so far and the print button. The card always sits next to the gene results it comes from.
- **Phone:** one column. The search and the card come first; the gene results move to their own view with the same scales.
- **Doctor summary:** fits one printed page.

## Elevation & Depth

Flat. Cards are white surfaces with a thin `border` on the light page background. No heavy shadows, no glow, no glass effects.

## Shapes

- Cards and panels have softly rounded corners.
- Badges and medicine suggestions are pills.
- The result card has a thick colored edge on its left side, in its result type's color. "No data" uses a dashed edge.
- The upload panel has a dashed border.

## Components

### Buttons

- **Primary:** pine background, white bold text ("Preview the demo", "Print summary for the doctor").
- **Secondary:** white with a pine outline and pine text ("Read the research", "Upload a report").
- Every button has a visible focus outline.

### Chips

- The seven medicines appear as pill suggestions under the search box ("In this demo:"). The selected one has a pine outline.

### Cards / Containers: the result card

Every result type uses the same card. Only the label, the icon and the edge change. Top to bottom:

1. Result type badge: icon and label in the type's color.
2. Medicine name, large.
3. The gene result it is based on.
4. The plain explanation.
5. The box pointing to the doctor, on `safety-tint` with a person icon.
6. Source, with where in the source and the date checked.

All card text comes from `src/data/`. The card component never writes medical wording itself. Two cards always carry a not-safe line, in bold: "typical response expected" (this does not mean the medicine is safe) and "not in this demo" (a medicine not listed may still interact with a person's genes).

### Inputs / Fields

- Search box with a visible label ("Medicine name"), a search icon, and a pine outline on focus.

### Navigation

- **Website:** white header with page links and the primary button.
- **Demo:** dark `pine-deep` header with the name, a "Demo with made-up data. Not medical advice." pill, and "Change patient".

### Signature component: the gene speed scale

- Each gene result sits on a small scale from slower to faster. The mockups use four points: poor, intermediate, normal, ultrarapid. The patient's point is a filled marker and its label is bold.
- TODO: verify the points per gene against the CPIC standard terms (source 39) during data entry. Not every gene fits four points: CYP2C19 also has rapid, some genes have no ultrarapid group, and VKORC1 is not a metabolizer gene (mockup 2.3 shows it as "format set during data entry"). The scale follows the data, not the other way round.
- The point labeled "normal" is never styled as good, safe or highlighted beyond the patient marker, and its meaning is explained in plain words.
- **The marker is always pine.** It shows the patient's position, not whether the result is good or bad.
- HLA-B*57:01 uses two points: negative and positive.
- A missing result shows an empty, dashed scale.
- Rejected on purpose: text only ("poor metabolizer" means little to most patients) and a colored bar (colors would suggest good and bad). Do not reintroduce either.

### Doctor summary (print)

- Black and white only. No meaning depends on color.
- A clear warning at the top: made-up data, not medical advice.
- All six genes, with "no result" where one is missing. Then only the medicines the user checked.

### Upload panel

- Dashed panel with a secondary button. After a file is picked: "Report received", and an honest note that the file was not read, sent or saved. The short confirmation is the only motion in the demo.

## Do's and Don'ts

### Do:

- Keep "Student prototype", "Made-up data" and "Not medical advice" visible on every surface.
- Show the source on every card.
- Check contrast from the real colors (at least 4.5:1). With the hex values above, the lowest pair is 5.0:1 (no-data gray on the safety tint).
- Test every screen at phone and laptop width, keyboard only, and in print preview.
- Keep components simple enough to explain line by line in the presentation.

### Don't:

- Don't use green, check marks or "all clear" styling for any result.
- Don't use red for anything except "relevant".
- Don't show dose numbers, or buttons or wording that tell the user to take, stop or switch a medicine.
- Don't load anything from another site: no web fonts, icon CDNs, analytics, embeds or images from outside the app.
- Don't add animation, auto-playing content, parallax or scroll effects to the demo or the summary. On the website, motion follows `.claude/rules/motion.md`: it explains, it has a still version for reduced motion, and every fact is also in the text.
- Don't invent statistics, testimonials, partner logos or a new logo.
- Don't use Admera Health's name, logo or colors.
- Don't write medical wording inside components. It belongs in `src/data/`.
