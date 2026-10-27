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

## Sources: `sources.json`

Why: every rule needs a primary source, where in it the rule comes from, and the date it was checked. Guidance changes over time (CPIC had published 16 guideline updates as of October 2025 [16]), so the date matters.

Shape:

```json
{
  "id": "cpic-opioids-2021",
  "kind": "cpic-guideline",
  "title": "Clinical Pharmacogenetics Implementation Consortium Guideline for CYP2D6, OPRM1, and COMT Genotypes and Select Opioid Therapy",
  "publisher": "Clinical Pharmacogenetics Implementation Consortium (CPIC)",
  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8249478/",
  "doi": "10.1002/cpt.2149",
  "published": "2021",
  "openedOn": "2026-10-27",
  "primary": true,
  "todo": null
}
```

- `kind` is `cpic-guideline`, `cpic-data` or `fda-label`. Anything else is not allowed.
- `todo` holds a `TODO: verify` note, or `null`.
- Sources 3, 5 and 8 in `sources.md` are FDA documents. Source 6 is a news report, and 7 and 30 are secondary, so none of those is used for a rule. The 2026 capecitabine and fluorouracil labels were found on DailyMed instead.
- The Coumadin PDF (source 5) could not be read, so the rule cites the Jantoven label. See the open questions.

## Genes: `genes.json`

Why: the demo shows results as CPIC standard terms, such as "poor metabolizer" [39]. The terms each gene may have are listed here, so a result outside the list can be caught.

Shape:

```json
{
  "id": "CYP2D6",
  "name": "CYP2D6",
  "kind": "metabolizer",
  "plain": "CYP2D6 is a gene that helps the body process some medicines. ...",
  "termsSources": [{ "sourceId": "cpic-opioids-2021", "where": "Table 2 and Table 3: phenotype column" }],
  "terms": [
    { "id": "poor-metabolizer", "label": "Poor metabolizer", "order": 1, "plain": "Little or no ability to process certain medicines." }
  ],
  "todo": null
}
```

- `kind` is `metabolizer`, `genotype` (VKORC1) or `carrier` (HLA-B*57:01). The gene scale in `DESIGN.md` follows this field and the term `order`.
- Allowed terms:
  - CYP2C19: poor, intermediate, normal, rapid, ultrarapid.
  - CYP2D6: poor, intermediate, normal, ultrarapid.
  - CYP2C9: poor, intermediate, normal.
  - DPYD: poor, intermediate, normal.
  - VKORC1: G/G, A/G, A/A.
  - HLA-B*57:01: negative, positive.
- "Likely poor", "likely intermediate" and "indeterminate" are in the CPIC tables but are not allowed terms. See the open questions.
- The word "metabolizer" is explained in `messages.json` (`glossary.metabolizer`) and in each gene's `plain` text.

## Medicines: `medicines.json`

Why: search accepts exact names and other names from the sources (see `PRODUCT.md`). The other names come only from FDA labels that were opened, so none is guessed.

Shape:

```json
{
  "id": "codeine",
  "name": "Codeine",
  "otherNames": [{ "name": "Codeine sulfate", "kind": "label-name", "sourceId": "fda-codeine-lannett-2026", "where": "Label title: codeine sulfate tablets" }],
  "geneIds": ["CYP2D6"],
  "whatItIs": "Codeine is an opioid pain medicine. The body turns some of it into morphine.",
  "whatItIsSource": { "sourceId": "fda-codeine-lannett-2026", "where": "Section 5.6" }
}
```

- `geneIds` lists every gene the medicine depends on. Warfarin lists two: `CYP2C9` and `VKORC1`.
- `otherNames` has brand names (Plavix, Xeloda, Favlyxa, Ziagen, Jantoven) and label names. Ultram, Coumadin, Adrucil and "5-FU" are left out because they were not found in a label that was opened.

