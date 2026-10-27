# 2. Data Design

*Status: planned design, written Oct 27, 2026. The data files in `src/data/` exist as drafts and match this section. No app code reads them yet. Bracketed numbers match `docs/research/sources.md`. The primary sources the rules cite are not in that list yet. They are named by their id in `src/data/sources.json` (see "Sources" and the open questions).*

## Why there is no database

- **Nothing is saved or sent.** The demo keeps everything in browser memory, and a reload clears it. This follows the decision from Part A (see `00-outline.md`). It is also the safest answer to the health-app rules the research found: the FTC Health Breach Notification Rule [35] and New Jersey's consent rule for genetic information [37].
- **The data never changes while the app runs.** The rules, medicines, genes and made-up patients are fixed. Static JSON files bundled with the app are enough. A database would add a backend and accounts, and both are out of scope this term.
- **The data is small.** There are 6 genes, 7 medicines and 26 rules. A teammate can check every rule by hand in a pull request. Plain files also show who changed what in the Git history.
- **One place for all medical wording.** Every patient-facing sentence lives in `src/data/`. One hook and one automated test can then check all of it (see `risks.md`, risk 1).

## The files

All files are JSON in `src/data/`. Each entry refers to other files by `id`.

- `sources.json`: the primary sources. Only CPIC guidelines and FDA labels.
- `genes.json`: the six genes, a plain explanation of each, and the result terms each gene may have.
- `medicines.json`: the seven medicines, their other names and which genes they depend on.
- `rules.json`: one entry per medicine and result combination.
- `messages.json`: fixed wording that is not a rule, such as the not-safe line and the notices.
- `patients.json`: five made-up patients with their pre-loaded gene results.

## How the data fits together

```mermaid
erDiagram
    GENE ||--|{ TERM : "allows"
    MEDICINE }o--|{ GENE : "depends on"
    MEDICINE ||--|{ RULE : "has"
    RULE ||--|{ CONDITION : "needs all of"
    CONDITION }o--|| GENE : "is about"
    CONDITION }o--|{ TERM : "accepts any of"
    RULE }o--|{ SOURCE : "comes from"
    PATIENT ||--|{ GENE_RESULT : "has"
    GENE_RESULT }o--|| GENE : "is for"
    GENE_RESULT }o--o| TERM : "holds (empty = no data)"
```

- A **term** is one allowed result for a gene, for example "poor metabolizer".
- A **condition** says: "this gene has one of these terms". A rule has one condition per gene it needs. All conditions must match.
- A **gene result** with no term means the patient has no result for that gene. The demo shows this as "no data".
- Terms, conditions and rule sources live inside their parent entries in the JSON. They are drawn as boxes here to show how they relate.

