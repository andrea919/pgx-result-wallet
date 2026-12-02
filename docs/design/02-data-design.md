# 2. Data Design

*Status: planned design, written Oct 27, 2026. The data files in `src/data/` exist as drafts and match this section. The demo screens read them (updated Nov 4, 2026). Bracketed numbers match `docs/research/sources.md`. The primary sources the rules cite are not in that list yet. They are named by their id in `src/data/sources.json` (see "Sources" and the open questions). Team decisions added to the open questions on Nov 23, 2026.*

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

## Rules: `rules.json`

Why: one rule per medicine and result gives one fixed, reviewed answer. The card never builds medical wording. It shows what the rule says.

Shape (the codeine ultrarapid rule, as it is in the file):

```json
{
  "id": "codeine-cyp2d6-ultrarapid",
  "medicineId": "codeine",
  "conditions": [{ "geneId": "CYP2D6", "termIds": ["ultrarapid-metabolizer"] }],
  "resultType": "relevant",
  "sourceSays": "not-recommended",
  "explanation": "Codeine is an opioid. The body turns some of it into morphine ... Your doctor can explain what this means for you.",
  "summaryText": "The body makes morphine faster than usual. The CPIC guideline says codeine is not recommended.",
  "glossaryTerms": ["metabolizer", "opioid", "cpic"],
  "showNotSafeLine": false,
  "doctorPointerId": "doctor-pointer",
  "sources": [
    { "sourceId": "cpic-opioids-2021", "where": "Table 2 (codeine therapy recommendations), CYP2D6 ultrarapid metabolizer row", "cardWhere": "Table 2, CYP2D6 ultrarapid metabolizer row", "openedOn": "2026-10-27" },
    { "sourceId": "fda-codeine-lannett-2026", "where": "Section 5.6, paragraph \"CYP2D6 Genetic Variability: Ultra-Rapid Metabolizers\"", "cardWhere": "Section 5.6", "openedOn": "2026-10-27" }
  ],
  "verified": false,
  "verifiedBy": null,
  "verifiedOn": null,
  "todo": null
}
```

Fields:

- `conditions`: one per gene the medicine depends on. Each lists the terms that match. All conditions must match for the rule to apply.
- `resultType`: `typical`, `caution` or `relevant`. "No data", "not in this demo" and the fail-safe card are not rules. They come from the logic (see below).
- `sourceSays`: what the source says, in a fixed list. It is kept next to `resultType`, so a reviewer can see why a type was chosen.
  - `usual-approach`: the source points to the usual use.
  - `usual-approach-then-alternative-if-needed`: the usual use, and a different medicine if it does not work well.
  - `dose-may-change`: the source says the plan or the dose may differ.
  - `alternative-may-be-considered`: the source says a different medicine may be considered.
  - `not-recommended`: the source says the medicine is not recommended, or is contraindicated.
- `explanation`: plain words, about 60 to 90 words, sentences of about 20 words or fewer. It never has a dose amount or a percentage. It describes the kind of change in the source's voice, so the doctor is the one who acts ("doctors may consider ..."). It always ends by pointing to the doctor.
- `summaryText`: one or two short sentences for the doctor summary and the "checked so far" bar. It is written with the rule, so no component ever shortens medical wording. It carries no instruction and no dose.
- `glossaryTerms`: ids from `glossary` in `messages.json`. The card shows these short definitions the first time the words appear (for example "metabolizer", "opioid", "enzyme", "variant", "DPD deficiency" and "CPIC"). On a phone they are reachable from the card, not only from the gene results view.
- `showNotSafeLine`: `true` exactly when `resultType` is `typical`. The line is `notSafe` in `messages.json`. This is the only place the flag lives for rules. The "not in this demo" state has its own `showNotSafeLine` in `messages.json`. `notSafe` has no list of states. A planned test checks that the two agree with the result types.
- `doctorPointerId`: the fixed doctor box, `doctorPointer` in `messages.json`.
- `sources`: at least one entry. The first entry is the main basis. Each entry has the source id, where in the source (table, section or figure), and the date the source was opened.
  - `where` is for reviewers. It can carry notes in brackets that quote the source, including its dose wording, so the card never shows it.
  - `cardWhere` is what the card shows: the same place in the source, with the notes removed (for example "Section 2.3, Table 1"). A test checks that it has no brackets, no dose words and no genotype codes such as *1/*3. Added Nov 4, 2026, after the safety review of the result card.
- `todo`: a `TODO: verify` note, or `null`.

### How the result type is chosen

This is a draft criterion for the team to confirm. The full definition of each result type belongs in Section 3, to write.

- `typical`: the source points to the usual use for this result.
- `caution`: the source says this result may change how the medicine works or how it is used, but does not say to consider not using it.
- `relevant`: the source says a different medicine may be considered, says the medicine is not recommended, or flags a risk of serious harm.
- The unclear cases were marked `TODO: verify` in the rules: CYP2C19 intermediate, DPYD intermediate, warfarin (all but one rule), and the intermediate results for codeine and tramadol. The team settled all of them on Nov 23, 2026, and the notes were cleared when the rules were verified on Nov 30, 2026 (pull requests #39 and #41). The warfarin intermediate rule keeps a note that records its simplification.

### Warfarin: two genes in one rule

Why: one card per medicine, never one per gene, so two cards can never disagree (`00-outline.md`).

- Warfarin has five rules. Each has two conditions, one for CYP2C9 and one for VKORC1.
- Together they cover all nine combinations of CYP2C9 {normal, intermediate, poor} and VKORC1 {G/G, A/G, A/A}. Each combination matches exactly one rule.
  - `warfarin-typical`: CYP2C9 normal and VKORC1 G/G. Source: FDA Table 1 puts *1/*1 with GG in its first group.
  - `warfarin-caution-cyp2c9-normal-vkorc1-ag`: CYP2C9 normal and VKORC1 A/G. Source: CPIC, section "VKORC1 and warfarin" says people with one or two A letters need lower amounts than G/G. FDA Table 1 still keeps *1/*1 with AG in the first group. The two sources differ, and the card says so.
  - `warfarin-caution-cyp2c9-normal-vkorc1-aa`: CYP2C9 normal and VKORC1 A/A. Source: FDA Table 1 puts *1/*1 with AA in its middle group, and CPIC calls A/A increased sensitivity.
  - `warfarin-caution-cyp2c9-intermediate`: CYP2C9 intermediate and any VKORC1 result. Source: FDA Table 1. The CPIC intermediate term covers genotypes that sit in different groups (see the rule's `todo`).
  - `warfarin-relevant-cyp2c9-poor`: CYP2C9 poor and any VKORC1 result. Source: the CPIC text under "Non-African ancestry recommendation" (an alternative anticoagulant might be considered for CYP2C9 poor metabolism), and the FDA table's lower groups.
- Which CYP2C9 genotype is "normal", "intermediate" or "poor" comes from the CPIC database (`cpic-database-gene-results`): *1/*1 is normal, *1/*2, *1/*3 and *2/*2 are intermediate, *2/*3 and *3/*3 are poor.
- A check that ran when the files were written confirmed this: every combination of terms, for every medicine, matches exactly one rule.
- CPIC's footnote e under Figure 2 mentions A/G or A/A only together with CYP2C9 poor metabolism, so it is not used for the normal CYP2C9 rules.
- CPIC's general advice for warfarin is to use a genotype-based dosing algorithm for everyone. That may change what "typical response expected" can honestly mean for warfarin. The `warfarin-typical` rule carries a `todo` and an open question. The team decides.
- VKORC1 is not a metabolizer gene. Its terms use the notation CPIC uses in its warfarin text (A/G, A/A). The FDA table writes GG, AG, AA. The notation is an open question.
- No dose appears anywhere. The label table has dose ranges, and none was copied.

### The states that are not rules

These need the patient's results and the search text, so they come from the logic. How they are found is Section 3, to write. What each one must show is fixed here.

- **No data.** A medicine depends on one or more genes. If any of those genes has no result, the card is "no data". Wording is in `messages.json` (`noData`). With warfarin, a missing CYP2C9 or a missing VKORC1 result gives "no data". The card names the missing gene. It never gives a result type from the one gene that is present.
- **Not in this demo.** The search text matches no medicine name or other name. Wording is in `messages.json` (`notInDemo`) and carries the not-safe line.
- **Fail-safe ("this result can't be shown").** A patient has a result, but no rule matches it, or two rules match, or a result term is not in the gene's allowed list. This is a data or logic fault. The card shows the `failSafe` wording and nothing else. No patient is made to reach this state on purpose.

## Messages: `messages.json`

Why: fixed wording is written once and reviewed once, so no component writes medical wording (`risks.md`, risk 1).

- `notSafe`: "This does not mean the medicine is safe for you..." Wherever a "typical response expected" or "not in this demo" result is shown, this line is shown with it: on the card, in the "checked so far" bar and in each row of the printed summary. Which results get it is decided by the rule's `showNotSafeLine` and by `notInDemo.showNotSafeLine`, not by a list inside `notSafe`.
- `glossary`: short definitions of "metabolizer", "opioid", "enzyme", "variant", "DPD deficiency" and "CPIC". Rules name the ones they need in `glossaryTerms`.
- `checkedBar`: the heading and the hints for the "checked so far" bar.
- `summaryText` inside `noData`, `notInDemo` and `failSafe`: the short text for those states in the summary and the bar.
- `summary.footnote` also says that a "typical response expected" result does not mean a medicine is safe.
- `doctorPointer`: the box that points to the doctor on every card.
- `notices`: the header pill, the card footer, the summary warning, the website footer, the "do not enter real results" note and the draft-rule notice.
- `glossary`: what "metabolizer" means.
- `resultTypes`: label and one-line meaning for each result type.
- `typicalCard`, `noData`, `notInDemo`, `failSafe`: text for each state. Placeholders such as `{medicine}` are filled by the app.
- `upload`: the simulated upload. It says "Report received" and then says the file was not read, sent or saved.
- `sourceLine` and `summary`: labels and text for the source line and the doctor summary.
- `doctorQuestions` (added Dec 2, 2026): the questions-for-your-doctor page, designed in `01-ui-design.md` ("Questions for your doctor"). `start` holds the four questions for every patient; each has `showNotSafeLine`, which is `true` only for the "typical response expected" question, so the not-safe line always shows under it. `byGene` holds two questions per gene, keyed by the gene id in `genes.json`. `noResult` holds the two questions that replace them when a gene has no result; the app fills `{gene}` and `{medicines}` (the medicines in `medicines.json` whose `geneIds` include that gene, joined with `medicinesJoin`). The rest are labels for the page, the own-question field, its privacy line and the printed page. The questions add no new facts and need no new source: a gene's questions only name medicines `medicines.json` already ties to that gene. `src/demo/questions.ts` builds the groups for a patient. A test (`src/tests/questions.test.ts`) checks the counts, that each question ends in "?", that the "typical" question carries the not-safe line, the medicine-to-gene links, that a gene's questions name no other gene (it may have no result), the missing-result swap and its "not good news" line, words such as "take", "stop", "switch", "dose" or "amount", and that the page uses no browser storage.
- The doctor box says "Talk to your doctor before making any change to your medicines." It avoids the words "starting" and "stopping" that the mockup used. See the open questions.

## Patients: `patients.json`

Why: the five patients are chosen so that, together, they reach every result type in the demo and every edge case in `risks.md`.

Shape:

```json
{
  "id": "demo-patient-e",
  "name": "Demo Patient E",
  "shows": "What happens when some results are missing",
  "geneResults": {
    "CYP2C19": "normal-metabolizer",
    "CYP2D6": "normal-metabolizer",
    "CYP2C9": "normal-metabolizer",
    "VKORC1": null,
    "DPYD": null,
    "HLA-B*57:01": "negative"
  }
}
```

- No ages, birth dates, photos, addresses, IDs or other personal details. Only a clearly fake name, a one-line note and six gene results.
- `shows` is the one-line note for the choose-patient row. It describes what the patient shows. It gives no advice.
- A `null` result means "no data". The gene count in the row ("4 of 6 genes") is the number of results that are not `null`.
- What each patient shows:
  - Demo Patient A: typical results for every gene. All seven medicines are "typical response expected", with the not-safe line.
  - Demo Patient B: CYP2C19 poor (clopidogrel is relevant). CYP2D6 and CYP2C9 intermediate, and VKORC1 A/G (codeine, tramadol and warfarin are caution).
  - Demo Patient C: CYP2D6 ultrarapid (codeine and tramadol are relevant). DPYD intermediate (capecitabine and fluorouracil are relevant). CYP2C19 ultrarapid (typical). CYP2C9 normal with VKORC1 A/G, so warfarin is caution under the rule `warfarin-caution-cyp2c9-normal-vkorc1-ag`, where the CPIC and FDA sources differ.
  - Demo Patient D: CYP2D6 poor, CYP2C9 poor with VKORC1 A/A (warfarin is relevant), DPYD poor, HLA-B*57:01 positive (abacavir is relevant), and CYP2C19 intermediate.
  - Demo Patient E: no VKORC1 result, so warfarin is "no data" even though CYP2C9 is present. No DPYD result, so capecitabine and fluorouracil are "no data".
- "Not in this demo" is reached by searching a medicine outside the seven. The fail-safe card is reached by a fault in the data or logic. Neither one is patient data.
- HLA-B*57:01 is positive for D and negative for the others.
- Every rule is reached by at least one patient except two: clopidogrel with CYP2C19 rapid, and warfarin with CYP2C9 normal and VKORC1 A/A. A test for those rules uses a test patient made inside the test, not an extra demo patient.
- The five patients still reach every result type (typical, caution, relevant, no data), and every edge case in the brief: a missing result (E), HLA-B*57:01 positive (D) and negative, warfarin with both genes present and with one missing (E), CYP2D6 ultrarapid (C) and poor (D), and a DPYD result that is not normal (C and D).

## Verification: who checked a rule and when

Why: a wrong rule is worse than no rule (`risks.md`, risk 2). AI may draft a rule. Only a person can confirm it.

- Every rule has `verified`, `verifiedBy` and `verifiedOn`.
- All 26 rules start as `"verified": false`, `"verifiedBy": null` and `"verifiedOn": null`.
- `verified` stays `false` until a teammate opens the source, checks the rule line by line, and records their name and the date in the same pull request. Only then do the three fields change together: `true`, the name, and the date in `YYYY-MM-DD` form.
- The person who drafted the rule must not be the one who verifies it. The reviewer is the other teammate (`.github/CONTRIBUTING.md`).
- A rule with a `todo` stays unverified until the `todo` is resolved.
- The app can show "Draft wording" (`notices.draftRule`) while a rule is unverified. Whether it should is an open question.
- Sources also carry a `todo` when the source itself needs a check.

## Planned checks

Planned: will be replaced by real code. The automated tests are part of Section 3 and Section 7, to write.

- Every JSON file parses.
- Every `sourceId` in a rule, gene or medicine exists in `sources.json`.
- Every combination of terms for every medicine matches exactly one rule.
- No text in `src/data/` has a dose amount, a percentage, or the banned instruction words.
- A rule with `resultType` `typical` has `showNotSafeLine` set to `true`, and no other rule has it. `notInDemo.showNotSafeLine` is `true`.
- Every rule has a `summaryText`, and every id in `glossaryTerms` exists in `glossary`.
- Every card state (each rule, `noData`, `notInDemo`, `failSafe`) has a doctor pointer, and the checked bar and each summary row repeat the not-safe line for typical and not-in-demo results.
- A rule that is `verified` has a name and a date.

## Open questions

- **Blocking: warfarin and ancestry.** CPIC gives separate advice for African and non-African ancestry. For CYP2C9 poor metabolism the wording differs: "might be considered" or "should be considered". The demo records no ancestry by design. The poor-metabolizer rule cites the non-African text and says the guideline words its advice differently for different ancestry groups. The team must decide how to handle this before the warfarin rules can be verified.
  - **Decided Nov 23, 2026 (Andrea and Chris):** the demo still records no ancestry. The poor-metabolizer card keeps saying that the guideline words its advice differently for different ancestry groups, and points to the doctor. No longer blocking: the warfarin rules can now be checked against their sources.
- **sources.md needs these entries.** The rules cite sources that are not in `docs/research/sources.md`: the five CPIC guidelines and the FDA labels listed in `sources.json`. They need numbers so the design documents can cite them as `[n]`. Until then they are named by id.
- **Warfarin mapping.** The FDA table uses CYP2C9 genotypes (such as *1/*3). The demo uses CPIC metabolizer terms. The intermediate term covers genotypes that sit in different groups of the FDA table, so the intermediate rule is a simplification. Is caution right for all three VKORC1 results?
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep caution for CYP2C9 intermediate with all three VKORC1 results. Done Nov 30, 2026 (Chris, with AI help): the rule's `todo` note now says that the demo term is a simplification of the FDA table's genotypes.
- **Warfarin and CPIC's general advice.** CPIC advises a genotype-based dosing algorithm for everyone. Can "typical response expected" be shown for warfarin at all, even with normal CYP2C9 and VKORC1 G/G? The team decides.
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep "typical response expected" for CYP2C9 normal with VKORC1 G/G, because the FDA table puts this combination in its first group. The card keeps the not-safe line and keeps saying that age, weight, other medicines and health conditions also matter.
- **Warfarin with CYP2C9 normal and VKORC1 A/G.** CPIC's background text says one A letter means lower amounts than G/G. The FDA table keeps this combination in its first group. The card uses caution and shows both. Confirm.
  - **Decided Nov 23, 2026 (Andrea and Chris):** confirmed. The card stays caution and shows both the CPIC text and the FDA table.
- **VKORC1 notation.** CPIC writes A/G and A/A. The FDA table writes AG and AA. The scale in `DESIGN.md` has no good fit for a gene that is not a metabolizer gene.
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep CPIC's A/G and A/A. The VKORC1 note in `src/data/genes.json` already says the FDA table writes AG and AA.
- **DPYD intermediate wording.** The cards say a doctor "may change the first dose". The CPIC direction is a lower first dose, rated Strong at one activity score and Moderate at the other. Should the card say more?
  - **Decided Nov 23, 2026 (Andrea and Chris):** change both cards to "The CPIC guideline says doctors should start with a lower dose, then adjust it based on side effects." No numbers. Since the November 2018 online update, CPIC gives this advice for every intermediate metabolizer. To do: change the wording in `src/data/rules.json` once pull request #36 is merged, and recheck the strength rating in the 2017 guideline and the 2018 note. Both done by Nov 30, 2026 (see "Rule check, Nov 30, 2026").
- **CYP2C9 terms.** They come from the CPIC database, not from a guideline table. The 2017 warfarin guideline writes CYP2C9 by genotype.
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep the CPIC database terms. See "A source that is not a guideline or a label".
- **Result type criterion.** The draft criterion above needs the team and Section 3 to confirm it. Check CYP2C19 intermediate, DPYD intermediate, codeine and tramadol intermediate, and the warfarin caution cases.
  - **Decided Nov 23, 2026 (Andrea and Chris):** confirmed for the cards listed. CYP2C19 intermediate stays relevant (CPIC rates it Strong for acute coronary syndrome or a heart procedure). Codeine intermediate stays caution (Moderate). Tramadol intermediate stays caution: CPIC rates it only Optional, but caution matches codeine and the source still suggests another opioid if tramadol does not work. DPYD intermediate stays relevant. The warfarin cases are as decided above. Section 3 still has to write the full definition.
- **Clopidogrel depends on the condition.** CPIC gives different advice for acute coronary syndrome or a heart procedure, for other heart and blood vessel conditions, and for stroke-related conditions. Some of those say "no recommendation". The rules use the first column. The intermediate, rapid and ultrarapid cards say the advice depends on the use. The poor card does not, because CPIC and the label both address it.
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep the first column (acute coronary syndrome or a heart procedure) and keep the poor card as it is. The rule check sheet (group B) shows the source answers the notes on the poor, rapid and ultrarapid rules, so they are cleared when those rules are verified. The CYP2C19 scale has a rapid point, because the scale follows the data.
- **A source that is not a guideline or a label.** `cpic-database-gene-results` (kind `cpic-data`) is used only for the allowed CYP2C9 terms, not for a rule. `CLAUDE.md` allows only CPIC guidelines and FDA labels, so this is an exception to confirm, or to replace with a guideline table.
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep `cpic-database-gene-results` as an exception. It only names the CYP2C9 results and backs no rule. Every rule still cites a CPIC guideline or an FDA label.
- **Plain language.** Rule explanations now run about 57 to 89 words, and a few sentences have 21 to 23 words. The glossary defines the harder words. The team should still read each card aloud and shorten it further if it is too dense. Reading level has not been measured.
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep the cards as they are for now. To do before Dec 4: read each card aloud together and shorten any that feel dense.
- **Search text on the "not in this demo" card.** The text the person typed is shown back to them. The app must show it as plain text only.
  - **Answered Nov 23, 2026:** the card shows the typed text as plain text only. React never reads it as code (`src/demo/ResultCard.tsx`).
- **Simulated upload and scope.** `CLAUDE.md` lists lab report upload as out of scope. The Part A decisions allow a simulated upload that reads nothing. Confirm that this is in scope.
  - **Decided Nov 23, 2026 (Andrea and Chris):** confirmed in scope. `CLAUDE.md` now allows the simulated upload, and `docs/roadmap.md` lists only reading an uploaded report as out of scope.
- **Doctor box on every non-rule card.** `noData`, `notInDemo` and `failSafe` carry a `doctorPointerId`, and `notInDemo` also carries `showNotSafeLine`. A test should check that every card has the doctor box.
- **Terms left out.** "Likely poor", "likely intermediate" and "indeterminate" are not allowed terms. A patient with one of those would reach the fail-safe card. Should the demo cover them?
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep them out this term. A patient with one of these results gets the "can't be shown" card, which points to the doctor.
- **Gene scale.** The mockups show four points (poor, intermediate, normal, ultrarapid). CYP2C19 also has "rapid", CYP2C9 has three points and VKORC1 has three letter pairs. `DESIGN.md` already says the scale follows the data.
  - **Answered Nov 23, 2026:** the scale follows the data, as `DESIGN.md` says. CYP2C19 shows five points, CYP2C9 three and VKORC1 three letter pairs.
- **DPYD update.** `sources.md` item 7 mentions a 2024 CPIC guideline. The searches run for this task found only the 2017 update. The 2026 FDA labels are cited for the main statements. Check for a newer CPIC update.
  - **Answered Nov 23, 2026:** no newer CPIC DPYD guideline is published. CPIC's guideline page on ClinPGx says an update is expected in fall 2026. Its January 2024 entry was an update to the allele tables only, which is probably what item 7 means (still to verify). The November 2018 online update is now cited by the intermediate rules (pull requests #35 and #36). Recheck the page before the presentation.
- **Which labels.** The codeine, tramadol and fluorouracil labels are from one maker each (Lannett, Rising, Fresenius Kabi). Many makers have labels. The warfarin label (Jantoven) is dated 2017. The Coumadin PDF listed as item 5 could not be read.
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep the Lannett (codeine), Rising (tramadol), Fresenius Kabi (fluorouracil) and Jantoven (warfarin) labels. For codeine and tramadol, Andrea still finds the two phrases in section 5.6 that the rule check sheet names (group C).
- **Brand names left out.** Ultram, Coumadin, Adrucil and "5-FU" were not found in an opened label. Add them only after a label is opened.
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep them out until a label that names them is opened.
- **Doctor box wording.** It says "making any change to your medicines" instead of the mockup's "starting, stopping or changing". Is that wording acceptable?
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep "making any change to your medicines".
- **Doctor sentence twice.** Each explanation ends with "Your doctor can explain what this means for you." The card also shows the doctor box. Keep both?
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep both.
- **Show the draft notice?** Should the demo show `draftRule` while rules are unverified, or only the repo?
  - **Decided Nov 23, 2026 (Andrea and Chris):** keep showing it in the demo. It disappears from a card once its rule is verified.
- **Rule check, Nov 30, 2026.** Chris went through the 17 tramadol, abacavir, DPYD and warfarin rules one by one against their sources (`docs/research/rule-check.md`, "Second full-text check").
  - **Decided Nov 30, 2026 (Chris; Andrea to confirm in review):**
    - **Verified by Chris.** All 17 rules are marked `verified` by Chris on 2026-11-30. This departs from "Verification" above, which says the person who drafted a rule must not verify it. Andrea confirms or reverses this in the pull request review.
    - **DPYD intermediate strength.** The cards show no grade. CPIC 2017 Table 2 grades the advice Strong at activity score 1 and Moderate at 1.5. The Nov 2018 update changed the advice at 1.5 and gave no new grade, so these are the 2017 grades.
    - **DPYD intermediate and the Jul 2026 interim advice.** The cards follow it: a lower first dose, then changes based on how it is tolerated. They already say this, so the wording is unchanged.
    - **DPYD intermediate and partial deficiency.** The labels' partial DPD deficiency is the same as CPIC intermediate, and complete deficiency the same as CPIC poor (CPIC 2017 Table 1, label section 12.5).
    - **DPYD poor.** The special case at activity score 0.5 stays out of the cards. Both poor cards now say the label and CPIC say "doctors should avoid giving" the medicine, using the sources' own word, instead of "warns against" and "not recommended". The safety review asked that the sentence name the doctor, so a patient does not read it as an instruction to stop.
    - **Warfarin A/A.** The card now cites "VKORC1 and warfarin" instead of the non-African ancestry text, which names A/A only together with CYP2C9 poor metabolism. The card now says the guideline "links the A letter to warfarin sensitivity" and that people with A letters need lower amounts than G/G.
    - **Warfarin poor strength grade.** No grade sits next to CPIC's African-ancestry "should be considered" sentence. The card shows no grade, so the question does not affect it. The note is cleared.
    - **Warfarin intermediate note.** The simplification note stays in the rule's `todo` after verification, as a record.
    - **VKORC1 A/A gene text.** `genes.json` now says the guideline links A/A to warfarin sensitivity and to lower amounts than G/G, citing "VKORC1 and warfarin", to match the A/A card.
    - **Jantoven date.** DailyMed updated the label page on Oct 28, 2026. Section 2.3 and Table 1 still match, so `openedOn` is now 2026-11-30 for the label in the five warfarin rules and in `sources.json`.
- **Section 3, to write.** The exact logic for each state, the full definition of each result type, and the tests.
