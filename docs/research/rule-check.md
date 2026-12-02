# Rule check sheet

Prepared Nov 18, 2026 with AI help (see `docs/ai-log/andrea.md`). Sources were opened on Nov 18, 2026.

This sheet does not verify any rule. Chris drafted all 26 rules, so Andrea verifies them (`docs/design/02-data-design.md`, "Verification"). The sheet saves time: for each rule it says where to look in the source and what to compare. Open the source, read the place named, and tick the box only if you agree. Then set `verified`, `verifiedBy` and `verifiedOn` together in `src/data/rules.json`, and clear the rule's `todo` if this sheet says it can be cleared. Update Nov 30, 2026: Chris verified the 17 tramadol, abacavir, DPYD and warfarin rules himself (see "Second full-text check").

The AI read every page through a tool that returns part of the page word for word and summarizes the rest. So nothing here was read word for word with certainty. "AI reading: matches" means the AI found no problem; it is not a verdict. Places marked "check in the label" are the ones the AI is least sure of.

## Update Nov 30, 2026

Prepared with AI help in Chris's session (see `docs/ai-log/chris.md`). This time the AI read each page as full text in a browser, not through a summary. It is still an AI reading, not a verdict. No rule was verified.

- The Nov 23 team decisions (`02-data-design.md`, "Open questions") answer the `todo`s in groups B and D and four of the five warfarin rules. Each of those `todo`s now starts "Answered Nov 23, 2026" and ends "Set this note to null when the rule is verified". Clearing the note is the verifier's step, done in the same change that sets `verified`, `verifiedBy` and `verifiedOn`.
- `warfarin-caution-cyp2c9-intermediate` now has the simplification note the "Warfarin mapping" decision asked for. Whether that note stays after verification is not decided yet (see group F).
- Group F is no longer blocked. The checklist is below.
- Group E: the ClinPGx DPYD page was rechecked. Nothing changed since Nov 23.
- Group C: both labels are now settled ("Which labels"). Finding the two phrases is still to do.

## Second full-text check, Nov 30, 2026: tramadol, warfarin, DPYD, abacavir

Prepared with AI help in Chris's session (see `docs/ai-log/chris.md`). The AI opened each source in a browser and pulled out the cited table rows and paragraphs word for word. It covers the 17 rules for tramadol, warfarin, capecitabine, fluorouracil and abacavir. It is an AI reading, not a verdict: Andrea still verifies, as the "Verification" section asks. No rule was changed or verified. Dose ranges and percentages are left out on purpose.

**Later on Nov 30, 2026:** Chris went through these 17 rules one by one with the sources open and marked all 17 `verified` (by Chris, 2026-11-30). This departs from the "Verification" section, which says the drafter must not verify; Andrea confirms or reverses it in review. In the same change: the two DPYD poor cards now say "avoid", the warfarin A/A card cites "VKORC1 and warfarin", and the Jantoven `openedOn` is now 2026-11-30. The decisions are recorded in `02-data-design.md`, "Rule check, Nov 30, 2026". The ticked boxes below are Chris's.

- **Tramadol (4 rules). AI reading: all match.**
  - CPIC 2021, Table 3 ("Tramadol therapy recommendations based on CYP2D6 phenotype"): ultrarapid: avoid tramadol (possible toxicity), consider an opioid other than codeine, Strong. Normal: label dosing, Strong. Intermediate: label dosing; if no response, consider an opioid other than codeine, Optional. Poor: avoid tramadol (reduced pain relief), consider an opioid other than codeine, Strong.
  - Rising label (still "Revised: 10/2026"), section 5.6, paragraph "CYP2D6 Genetic Variability: Ultra-rapid Metabolizer": both phrases are there, "Even at labeled dosage regimens" and "should not use". This answers the tramadol item in group C. The label also says these people convert tramadol "more rapidly and completely", which matches the card's "faster and more fully".
- **Abacavir (2 rules). AI reading: both match.**
  - CPIC 2012, Table 2: noncarrier: "Low or reduced risk", use per standard dosing, Strong. Carrier: "Abacavir is not recommended", Strong.
  - Ziagen label (still "Revised: 9/2023"): section 4 lists people who have the HLA-B*5701 allele as contraindicated. Section 5.1 and the Boxed Warning say reactions have happened in people without the allele. Section 2.1 says to screen before starting.
- **Capecitabine and fluorouracil (6 rules). AI reading: all match.**
  - CPIC 2017, Table 2: normal: no reason to change dose or therapy, label dosing, Strong. Intermediate: reduce the starting dose, then titrate by side effects or drug levels; Strong at activity score 1, Moderate at 1.5. Poor: avoid fluorouracil and its prodrugs, Strong (with the activity score 0.5 special case the `todo` leaves out).
  - Both labels (Xeloda "Revised: 2/2026"; fluorouracil "Revised: 2/2026", DailyMed "Updated July 15, 2026"): Boxed Warning and section 5.1 say to avoid use with variants that cause complete DPD deficiency; partial deficiency "may also have increased risk of serious or fatal" reactions; "individualize the dosage"; serious reactions "may still occur even if no DPYD variants are identified". Section 2.1 says to test before starting. Xeloda section 12.1: capecitabine "is metabolized to fluorouracil".
  - **The intermediate cards' `todo` "verify the match between CPIC intermediate and the label's partial DPD deficiency": the sources answer it.** Label section 12.5 defines partial deficiency as two decreased function variants, or one normal plus one decreased or no function variant. It defines complete deficiency as two no function variants, or one no function plus one decreased function variant. CPIC 2017 Table 1 defines intermediate (activity score 1 or 1.5) and poor (0 or 0.5) with the same allele combinations. So intermediate matches partial, and poor matches complete.
  - ClinPGx page, November 2018 entry: all intermediate metabolizers get a reduced starting dose, whatever the activity score, then titration. It gives no strength grade, so the strength `todo` stays open.
  - ClinPGx page, July 2026 entry: one variant (c.1129-5923C>G), which 2017 Table 1 lists under intermediate, gets a new value. The advice for carriers is still a reduced first dose, then a careful increase based on how it is tolerated. That points the same way as the intermediate cards. The page says the change will not reach the website or database until the new guideline is published. Whether the cards need a note is still the team's call.
- **Warfarin (5 rules). AI reading: four match; A/A is still open.**
  - Jantoven label: printed "Revised: 9/2017", DailyMed "Updated October 28, 2026". Table 1 group placements are the same as listed in group F. Section 2.3 lists age, race, body weight, sex, other medicines and other health conditions as clinical factors, and says "If the patient's CYP2C9 and/or VKORC1 genotype are known, consider these ranges in choosing the initial dose."
  - CPIC 2017, "VKORC1 and warfarin": -1639A is linked to "warfarin sensitivity", and one or two A copies need "progressively lower" doses than G/G. This matches the A/G card.
  - CPIC 2017, "Non-African ancestry recommendation": with CYP2C9 poor metabolism, alone or with A/A, "an alternative oral anticoagulant might be considered", Strong. "African ancestry recommendation": "should be considered", Moderate. Figure 2, footnote e: consider an alternative agent. This matches the poor card.
  - **A/A card:** both ancestry paragraphs use "increased sensitivity" for A/A only together with CYP2C9 poor metabolism. The AI found no CPIC sentence that calls A/A alone "increased sensitivity". The team decides before this rule is verified (see group F). Decided Nov 30 (Chris): the card now cites "VKORC1 and warfarin" instead.

## Summary

| Group | Rules | What is needed |
|---|---|---|
| A. Ready to check | 7 | Open the source and confirm |
| B. Source answers the `todo` | 3 | Decided Nov 23. Open the source, confirm, clear the `todo` |
| C. One phrase to find in the label | 2 | Find the phrase in section 5.6. Labels settled Nov 23 |
| D. Team decision on the result type | 3 | Decided Nov 23. Open the source, confirm, clear the `todo` |
| E. DPYD | 6 | Verified Nov 30 by Chris |
| F. Warfarin | 5 | Verified Nov 30 by Chris |

## A. Ready to check (no `todo`, no problem found)

- [ ] **clopidogrel-cyp2c19-normal.** CPIC 2022, Table 2, CYP2C19 normal metabolizer row: if clopidogrel is considered, use the standard dose. Strong. AI reading: matches "points to the usual use".
- [ ] **codeine-cyp2d6-poor.** CPIC 2021, Table 2, poor metabolizer row: avoid codeine because pain relief may be reduced; if an opioid is needed, consider one other than tramadol. Strong. AI reading: matches.
- [ ] **codeine-cyp2d6-normal.** CPIC 2021, Table 2, normal metabolizer row: use the label's age- or weight-based dosing. Strong. AI reading: matches "the usual labeled use".
- [x] **tramadol-cyp2d6-poor.** CPIC 2021, Table 3, poor metabolizer row: avoid tramadol because pain relief may be reduced; if an opioid is needed, consider one other than codeine. Strong. AI reading: matches.
- [x] **tramadol-cyp2d6-normal.** CPIC 2021, Table 3, normal metabolizer row: use the label's age- or weight-based dosing. Strong. AI reading: matches.
- [x] **abacavir-hlab5701-negative.** CPIC 2012, Table 2, noncarrier row: lower risk of the reaction; use abacavir per standard dosing. Strong. Ziagen label section 5.1 (which the rule cites): reactions have still happened in people without the variant. AI reading: matches. The 2014 CPIC update (PMC3994233) says the 2012 advice is unchanged.
- [x] **abacavir-hlab5701-positive.** CPIC 2012, Table 2, carrier row: "Abacavir is not recommended." Strong. Ziagen label section 4: contraindicated in people with the HLA-B*5701 allele. AI reading: matches.

## B. Source answers the `todo`

The source check answers the factual part of each `todo`. Some `todo`s ask for the team's view, so the team agrees first. Then set the `todo` to `null` when you verify.

- [ ] **clopidogrel-cyp2c19-poor.** CPIC 2022, Table 2, poor metabolizer row, ACS and/or PCI column: avoid clopidogrel if possible; use another medicine of this type. Strong. So "advises against clopidogrel when possible" is a fair plain version for this column. The `todo` asks the team to confirm this wording, and notes that CPIC rates the non-ACS, non-PCI use Moderate, not Strong. Plavix label, Boxed Warning, last sentence: "Consider use of another platelet P2Y12 inhibitor" for poor metabolizers. The card's "may consider" matches. Label checked: revised May 2025.
- [ ] **clopidogrel-cyp2c19-rapid.** CPIC 2022, Table 2, rapid metabolizer row: standard dose for ACS and/or PCI (Strong); "No recommendation" for non-ACS, non-PCI uses. Table 3 (stroke-related uses) also gives no recommendation. The card already says "for some other uses, it gives no advice", which answers the first part of the `todo`. The second part ("the mockup gene scale has no rapid point") is about the screen, not the rule: check that the app's CYP2C19 scale shows a rapid point, then clear it.
- [ ] **clopidogrel-cyp2c19-ultrarapid.** Same as rapid, in the ultrarapid row. The card says the body makes more of the active form than usual; the table's implications column says the same. The `todo` is answered.

## C. One phrase to find in the label

AI reading: the CPIC part of both cards matches (Table 2 and Table 3, ultrarapid rows: avoid, because of possible serious harm; Strong). The label part was only read in summary.

Both labels used to carry a source `todo` in `sources.json`: "verify this is the label the team wants to cite" (many makers have one). Settled Nov 23, 2026 (`02-data-design.md`, "Which labels"): keep the Lannett and Rising labels.

- [ ] **codeine-cyp2d6-ultrarapid.** The card says the label says breathing problems "can occur even at labeled doses" and that codeine "is not for ultra-rapid metabolizers". Check in the label: open section 5.6 of the Lannett codeine label (revised Jan 2026), paragraph "CYP2D6 Genetic Variability: Ultra-Rapid Metabolizers". Look for the words "even at labeled dosage" and "should not use". If either is missing, the card needs a change before it can be verified. Note: ultra-rapid metabolizers are a warning in section 5.6, not a contraindication in section 4. The card does not say "contraindicated", so that is fine.
- [x] **tramadol-cyp2d6-ultrarapid.** Same check in the Rising tramadol label (revised Oct 2026), section 5.6, paragraph "CYP2D6 Genetic Variability: Ultra-rapid Metabolizer".

## D. Team decision on the result type

The facts on these cards match the source. What is open is the label on the card (caution or typical response expected, or relevant or caution). That is a team call, already listed in `02-data-design.md`. Once the team agrees, record the decision in the `todo` place and verify.

- [ ] **clopidogrel-cyp2c19-intermediate** (now relevant). CPIC 2022, Table 2, intermediate metabolizer row, ACS and/or PCI column: avoid the standard dose if possible and use another medicine of this type. Strong, raised from the 2013 version. Non-ACS, non-PCI column: "No recommendation". Table 3 (stroke-related uses): consider another medicine of this type, Moderate. The card's "depends on why the medicine is used" is right.
- [ ] **codeine-cyp2d6-intermediate** (now caution). CPIC 2021, Table 2: use the label's dosing; if there is no pain relief, consider an opioid other than tramadol. Moderate.
- [x] **tramadol-cyp2d6-intermediate** (now caution). CPIC 2021, Table 3: the same advice, but rated **Optional**, the weakest grade. Worth weighing when you pick caution or typical.

## E. DPYD: source question first

All six DPYD rules (capecitabine and fluorouracil) depend on the `cpic-dpyd-2017` source, which has an open `todo`: is there a newer CPIC DPYD guideline? The AI could not answer it. The CPIC page now redirects to ClinPGx (`https://www.clinpgx.org/guideline/PA166251462`), which did not load without a browser. **Open that page in a browser first.** There is a strong lead that a newer one exists: the UK handbook page (`docs/research/sources.md`, item 7, a secondary source) cites the CPIC DPYD guideline as a January 2024 update, edited March 2024. If a newer guideline exists, the rules must be checked against it instead, and some may change.

**Answered Nov 23, 2026.** Andrea opened the ClinPGx page in a browser. No newer CPIC DPYD guideline is published; the page says it is being updated, with the update expected in fall 2026. So the 2017 guideline is still current. The page's "Online updates to guideline materials since publication" section lists, in summary (dose figures left out on purpose):

- **November 2018:** after a new evidence review, CPIC revised its advice for DPYD intermediate metabolizers. All of them should get a reduced starting dose, whatever their activity score, followed by dose titration based on clinical judgement and, ideally, drug level monitoring. This is now its own source, `cpic-dpyd-update-2018`, cited by the two intermediate rules.
- **January 2024:** CPIC updated the allele definition and functionality tables for one haplotype and one variant. Not a new guideline. The UK handbook's "January 2024 update" probably means this (still to verify).
- **July 2026:** interim advice for one variant (c.1129-5923C>G), until the updated guideline is published. The demo does not name variants, but a real intermediate result can come from this variant.

Recheck the page before the presentation: the updated guideline may replace this section.

What the 2017 guideline and the 2026 labels say, for when that is settled:

- **Normal (capecitabine and fluorouracil).** CPIC 2017, Table 2: use the label's dosing. Strong. Both labels, section 5.1: serious side effects can still happen when no DPYD variant is found. AI reading: matches.
- **Intermediate.** CPIC 2017, Table 2: reduce the starting dose, then adjust it based on side effects. Strong at activity score 1, Moderate at 1.5. Both labels, sections 5.1 and 2.1: partial DPD deficiency may raise the risk of serious or fatal side effects; individualize the dose. The card said "may change the first dose", which was softer than CPIC's "reduce". Settled Nov 23, 2026 (Andrea and Chris): both cards now say "The CPIC guideline says doctors should start with a lower dose, then adjust it based on side effects." The November 2018 online update gives this advice for every intermediate metabolizer.
- **Poor.** CPIC 2017, Table 2: avoid fluorouracil and medicines the body turns into it. Strong. Both labels, Boxed Warning: avoid use with DPYD variants that cause complete DPD deficiency. AI reading: matches "not recommended" and "warns against". CPIC's special case (activity score 0.5, when no other medicine is suitable) is left out on purpose, as the `todo` says. Nov 30: the cards now say the label and CPIC say doctors should avoid giving the medicine.
- **Label dates.** Xeloda: revised Feb 2026. Fluorouracil (Fresenius Kabi): Highlights say revised Feb 2026, and DailyMed shows "Updated July 15, 2026". The first is the label's revision; the second is when DailyMed last updated the page. That answers the source's `todo` about two dates.
- [x] **All six DPYD rules** (capecitabine and fluorouracil: normal, intermediate, poor). Verified Nov 30, 2026 by Chris.

**Rechecked Nov 30, 2026 (AI reading).** The ClinPGx page still says the guideline is being updated. It lists the same three online updates (Nov 2018, Jan 2024, Jul 2026). The Nov 2018 text gives no strength grade, so the intermediate cards' strength `todo` stays open. The DPYD poor cards also keep their `todo` (the special case left out on purpose), which still needs the team's OK. Answered later on Nov 30 by Chris: see `02-data-design.md`, "Rule check, Nov 30, 2026".

## F. Warfarin

No longer blocked: on Nov 23 the team decided that the demo records no ancestry (`02-data-design.md`, "Blocking: warfarin and ancestry"). AI reading on Nov 30, 2026, full text, of CPIC 2017 (PMC5546947) and the Jantoven label on DailyMed. This sheet names the table groups only (first, middle, lowest) and leaves the dose ranges out on purpose.

**Before you start: the Jantoven label changed.** DailyMed now shows version 14, dated Oct 28, 2026. The warfarin rules were opened on Oct 27, the day before. The printed label still says revised 09/2017, and the AI reading found section 2.3 and Table 1 still match every card below. Check Table 1 in the current version yourself, then decide whether to update `openedOn` in the five rules and in `fda-jantoven-2017`.

**Jantoven section 2.3, Table 1**, by group. Rows are VKORC1; the genotypes are CYP2C9:

- GG: first group for *1/*1 and *1/*2; middle group for *1/*3, *2/*2 and *2/*3; lowest group for *3/*3.
- AG: first group for *1/*1; middle group for *1/*2, *1/*3 and *2/*2; lowest group for *2/*3 and *3/*3.
- AA: middle group for *1/*1 and *1/*2; lowest group for the rest.

The demo's CYP2C9 terms (from the CPIC database): normal is *1/*1; intermediate is *1/*2, *1/*3 and *2/*2; poor is *2/*3 and *3/*3.

- [x] **warfarin-typical** (CYP2C9 normal, VKORC1 G/G). Table 1: first group. Section 2.3 lists clinical factors that also affect the first dose (age, race, body weight, sex, other medicines, other health conditions). The card names age, weight, other medicines and health conditions. AI reading: matches. The `todo` is answered ("Warfarin and CPIC's general advice"). Context only: CPIC's text also says genetics-based algorithms predict the dose better than the FDA label table. The Nov 23 decision keeps typical anyway, because of the table's first group.
- [x] **warfarin-caution-cyp2c9-normal-vkorc1-ag.** CPIC, section "VKORC1 and warfarin": patients with one or two -1639A need progressively lower doses than G/G. Table 1: *1/*1 with AG is in the first group. The card shows both. AI reading: matches. The `todo` is answered ("Warfarin with CYP2C9 normal and VKORC1 A/G").
- [x] **warfarin-caution-cyp2c9-normal-vkorc1-aa.** Table 1: *1/*1 with AA is in the middle group, so "a lower group than the first" matches. Section 2.3: if the genotype is known, consider these ranges when choosing the first dose. That matches "doctors can use gene results when they plan the first dose". **Still open, team question:** the cited CPIC sentence ("Non-African ancestry recommendation") names A/A ("increased sensitivity") only together with CYP2C9 poor metabolism. No Nov 23 decision covers this. One option is to cite the "VKORC1 and warfarin" section instead. That section says "warfarin sensitivity", not "increased sensitivity", so the card's wording would need a check too. Decide before verifying. Answered Nov 30 by Chris: see `02-data-design.md`, "Rule check, Nov 30, 2026".
- [x] **warfarin-caution-cyp2c9-intermediate.** Table 1 placements as listed above: with GG, one genotype is in the first group and two in the middle; with AG, all three in the middle; with AA, one in the middle and two in the lowest. So "can place people with your results in a lower group than the first" matches. AI reading: matches. **Still open, team question:** the `todo` now holds the simplification note the "Warfarin mapping" decision asked for. Since a rule with a `todo` stays unverified, decide whether the note stays there after verification or moves to the Jantoven source's `where` in this rule. Answered Nov 30 by Chris: see `02-data-design.md`, "Rule check, Nov 30, 2026".
- [x] **warfarin-relevant-cyp2c9-poor.** CPIC, "Non-African ancestry recommendation": in people with CYP2C9 poor metabolism (alone or with VKORC1 A/A), "an alternative oral anticoagulant might be considered". Strong. "African ancestry recommendation": "should be considered". No strength grade sits next to that sentence: the "MODERATE" line just before it covers the dose steps. Check Figure 2 and the supplement for its grade. Figure 2, footnote e: consider an alternative agent. Table 1: middle group for *2/*3 with GG, lowest group otherwise, so "lower groups" matches. AI reading: matches. The ancestry part of the `todo` is answered ("Blocking: warfarin and ancestry"); the grade is a new `TODO: verify`. Answered Nov 30 by Chris: see `02-data-design.md`, "Rule check, Nov 30, 2026".

The `cpic-warfarin-2017` source `todo` asked whether the ClinPGx page lists online updates. AI reading, Nov 30: the page (https://www.clinpgx.org/guideline/PA166251465) has no online updates section, and 2017 is still the latest guideline. A person confirms, then sets that note to null.

## Other things found

- **Ziagen section 2.1** says to screen before starting abacavir. The "or restarting" part is in the Boxed Warning and section 5.1. The rule's locators are fine as they are. The Boxed Warning also says reactions happened in people without the variant; the rule cites section 5.1 for that, which is enough.

## Sources opened

- CPIC clopidogrel 2022: https://pmc.ncbi.nlm.nih.gov/articles/PMC9287492/
- Plavix label (revised May 2025): https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=de8b0b67-eb25-4684-83b5-7ad785314227
- CPIC opioids 2021: https://pmc.ncbi.nlm.nih.gov/articles/PMC8249478/
- Codeine sulfate label, Lannett (revised Jan 2026): https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5819bdf7-300e-45b8-8f3a-447b53656293
- Tramadol label, Rising (revised Oct 2026): https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b5852b90-e415-47ef-8f73-87266b58e033
- CPIC DPYD 2017: https://pmc.ncbi.nlm.nih.gov/articles/PMC5760397/
- Xeloda label (revised Feb 2026): https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e702d84d-7162-4751-bf37-d724cc7e45a5
- Fluorouracil label, Fresenius Kabi (revised Feb 2026): https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=beb8c6c5-4b6e-4770-b6d4-718e33c7a2ff
- CPIC abacavir 2012: https://pmc.ncbi.nlm.nih.gov/articles/PMC3374459/ and its 2014 update: https://pmc.ncbi.nlm.nih.gov/articles/PMC3994233/
- Ziagen label (revised Sep 2023): https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ca73b519-015a-436d-aa3c-af53492825a1
