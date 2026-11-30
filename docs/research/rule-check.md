# Rule check sheet

Prepared Nov 18, 2026 with AI help (see `docs/ai-log/andrea.md`). Sources were opened on Nov 18, 2026.

This sheet does not verify any rule. Chris drafted all 26 rules, so Andrea verifies them (`docs/design/02-data-design.md`, "Verification"). The sheet saves time: for each rule it says where to look in the source and what to compare. Open the source, read the place named, and tick the box only if you agree. Then set `verified`, `verifiedBy` and `verifiedOn` together in `src/data/rules.json`, and clear the rule's `todo` if this sheet says it can be cleared.

The AI read every page through a tool that returns part of the page word for word and summarizes the rest. So nothing here was read word for word with certainty. "AI reading: matches" means the AI found no problem; it is not a verdict. Places marked "check in the label" are the ones the AI is least sure of.

## Summary

| Group | Rules | What is needed |
|---|---|---|
| A. Ready to check | 7 | Open the source and confirm |
| B. Source answers the `todo` | 3 | Team agrees the `todo` is answered, then confirm |
| C. One phrase to find in the label | 2 | Find the phrase in section 5.6, and settle which label to cite |
| D. Team decision on the result type | 3 | Facts match; the team picks caution or typical |
| E. DPYD: source question first | 6 | Find out whether CPIC has a DPYD update newer than 2017 |
| F. Warfarin: blocked | 5 | Ancestry decision first (`02-data-design.md`) |

## A. Ready to check (no `todo`, no problem found)

- [ ] **clopidogrel-cyp2c19-normal.** CPIC 2022, Table 2, CYP2C19 normal metabolizer row: if clopidogrel is considered, use the standard dose. Strong. AI reading: matches "points to the usual use".
- [ ] **codeine-cyp2d6-poor.** CPIC 2021, Table 2, poor metabolizer row: avoid codeine because pain relief may be reduced; if an opioid is needed, consider one other than tramadol. Strong. AI reading: matches.
- [ ] **codeine-cyp2d6-normal.** CPIC 2021, Table 2, normal metabolizer row: use the label's age- or weight-based dosing. Strong. AI reading: matches "the usual labeled use".
- [ ] **tramadol-cyp2d6-poor.** CPIC 2021, Table 3, poor metabolizer row: avoid tramadol because pain relief may be reduced; if an opioid is needed, consider one other than codeine. Strong. AI reading: matches.
- [ ] **tramadol-cyp2d6-normal.** CPIC 2021, Table 3, normal metabolizer row: use the label's age- or weight-based dosing. Strong. AI reading: matches.
- [ ] **abacavir-hlab5701-negative.** CPIC 2012, Table 2, noncarrier row: lower risk of the reaction; use abacavir per standard dosing. Strong. Ziagen label section 5.1 (which the rule cites): reactions have still happened in people without the variant. AI reading: matches. The 2014 CPIC update (PMC3994233) says the 2012 advice is unchanged.
- [ ] **abacavir-hlab5701-positive.** CPIC 2012, Table 2, carrier row: "Abacavir is not recommended." Strong. Ziagen label section 4: contraindicated in people with the HLA-B*5701 allele. AI reading: matches.

## B. Source answers the `todo`

The source check answers the factual part of each `todo`. Some `todo`s ask for the team's view, so the team agrees first. Then set the `todo` to `null` when you verify.

- [ ] **clopidogrel-cyp2c19-poor.** CPIC 2022, Table 2, poor metabolizer row, ACS and/or PCI column: avoid clopidogrel if possible; use another medicine of this type. Strong. So "advises against clopidogrel when possible" is a fair plain version for this column. The `todo` asks the team to confirm this wording, and notes that CPIC rates the non-ACS, non-PCI use Moderate, not Strong. Plavix label, Boxed Warning, last sentence: "Consider use of another platelet P2Y12 inhibitor" for poor metabolizers. The card's "may consider" matches. Label checked: revised May 2025.
- [ ] **clopidogrel-cyp2c19-rapid.** CPIC 2022, Table 2, rapid metabolizer row: standard dose for ACS and/or PCI (Strong); "No recommendation" for non-ACS, non-PCI uses. Table 3 (stroke-related uses) also gives no recommendation. The card already says "for some other uses, it gives no advice", which answers the first part of the `todo`. The second part ("the mockup gene scale has no rapid point") is about the screen, not the rule: check that the app's CYP2C19 scale shows a rapid point, then clear it.
- [ ] **clopidogrel-cyp2c19-ultrarapid.** Same as rapid, in the ultrarapid row. The card says the body makes more of the active form than usual; the table's implications column says the same. The `todo` is answered.

## C. One phrase to find in the label

AI reading: the CPIC part of both cards matches (Table 2 and Table 3, ultrarapid rows: avoid, because of possible serious harm; Strong). The label part was only read in summary.

Both labels also carry a source `todo` in `sources.json`: "verify this is the label the team wants to cite" (many makers have one). Settle that before verifying these two rules.

- [ ] **codeine-cyp2d6-ultrarapid.** The card says the label says breathing problems "can occur even at labeled doses" and that codeine "is not for ultra-rapid metabolizers". Check in the label: open section 5.6 of the Lannett codeine label (revised Jan 2026), paragraph "CYP2D6 Genetic Variability: Ultra-Rapid Metabolizers". Look for the words "even at labeled dosage" and "should not use". If either is missing, the card needs a change before it can be verified. Note: ultra-rapid metabolizers are a warning in section 5.6, not a contraindication in section 4. The card does not say "contraindicated", so that is fine.
- [ ] **tramadol-cyp2d6-ultrarapid.** Same check in the Rising tramadol label (revised Oct 2026), section 5.6, paragraph "CYP2D6 Genetic Variability: Ultra-rapid Metabolizer".

## D. Team decision on the result type

The facts on these cards match the source. What is open is the label on the card (caution or typical response expected, or relevant or caution). That is a team call, already listed in `02-data-design.md`. Once the team agrees, record the decision in the `todo` place and verify.

- [ ] **clopidogrel-cyp2c19-intermediate** (now relevant). CPIC 2022, Table 2, intermediate metabolizer row, ACS and/or PCI column: avoid the standard dose if possible and use another medicine of this type. Strong, raised from the 2013 version. Non-ACS, non-PCI column: "No recommendation". Table 3 (stroke-related uses): consider another medicine of this type, Moderate. The card's "depends on why the medicine is used" is right.
- [ ] **codeine-cyp2d6-intermediate** (now caution). CPIC 2021, Table 2: use the label's dosing; if there is no pain relief, consider an opioid other than tramadol. Moderate.
- [ ] **tramadol-cyp2d6-intermediate** (now caution). CPIC 2021, Table 3: the same advice, but rated **Optional**, the weakest grade. Worth weighing when you pick caution or typical.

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
- **Poor.** CPIC 2017, Table 2: avoid fluorouracil and medicines the body turns into it. Strong. Both labels, Boxed Warning: avoid use with DPYD variants that cause complete DPD deficiency. AI reading: matches "not recommended" and "warns against". CPIC's special case (activity score 0.5, when no other medicine is suitable) is left out on purpose, as the `todo` says.
- **Label dates.** Xeloda: revised Feb 2026. Fluorouracil (Fresenius Kabi): Highlights say revised Feb 2026, and DailyMed shows "Updated July 15, 2026". The first is the label's revision; the second is when DailyMed last updated the page. That answers the source's `todo` about two dates.

## F. Warfarin: blocked

The five warfarin rules wait for the ancestry decision marked blocking in `02-data-design.md`, "Open questions". They were not checked today.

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
