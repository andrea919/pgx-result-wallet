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

