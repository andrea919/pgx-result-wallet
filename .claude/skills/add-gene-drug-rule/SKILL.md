---
name: add-gene-drug-rule
description: Step-by-step procedure for adding or changing a gene-drug rule or its patient-facing explanation. Use whenever a task touches the rules for CYP2C19, CYP2D6, CYP2C9, VKORC1, DPYD or HLA-B*57:01, the medicines clopidogrel, codeine, tramadol, warfarin, capecitabine, fluorouracil or abacavir, or the wording of a result.
argument-hint: [gene] [medicine]
---

# Add or change a gene-drug rule

A wrong rule is worse than no rule. Follow every step, in order.

## 0. Check the scope

- Only these pairs are in scope: CYP2C19 with clopidogrel; CYP2D6 with codeine and tramadol; CYP2C9 and VKORC1 with warfarin; DPYD with capecitabine and fluorouracil; HLA-B*57:01 with abacavir.
- Anything else: stop and ask. Do not add it.

## 1. Find the primary source

- Use the CPIC guideline for the pair, or the FDA label for the medicine.
- A news report, a handbook summary or a secondary source is not enough. Some sources in `docs/research/sources.md` are secondary; the list at the end of that file shows which.
- If the primary source cannot be opened, stop and say so. Do not write the rule from memory.

## 2. Record where the rule comes from

For each rule, record:

- the source title and link
- where in the source: the table, section or page
- the date it was checked

## 3. Write the rule

- Describe what the gene result means for this medicine, in plain language.
- Never copy dose amounts or percentages from the source. Describe the kind of change instead. For example: "The label says your doctor may need to choose a different dose."
- End with the pointer to the doctor.
- If the result is "no known interaction", add the sentence that this does not mean the medicine is safe.
- Use the format in `docs/design/02-data-design.md`. If that section is not written yet, draft the rule in the pull request description, not in code.

## 4. Mark it as unverified

- AI may draft a rule, but only a person can confirm it.
- The rule stays marked as not verified until a teammate checks it against the source and records their name and the date.

## 5. Review

- Run the `safety-reviewer` agent on the change.
- Open a pull request from a `data/` branch, for example `data/cyp2c19-clopidogrel`.
- The reviewer opens the source and checks the rule line by line.

## 6. Log it

- Add an entry to the AI log of the person you are working with (see the `log-ai-use` skill).
