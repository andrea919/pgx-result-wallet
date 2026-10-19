---
paths: ["src/data/**"]
---

# Rules for the data files

These files hold the gene-drug rules, the sources, the made-up patients and every piece of patient-facing medical wording.

- All patient-facing medical wording lives here, never written inline in components. That way one hook and one test can check all of it.
- No dose amounts and no percentages of a dose, anywhere. A hook blocks them.
- Every rule names a primary source (CPIC guideline or FDA label), where in the source it comes from, the date checked, and who verified it.
- A rule drafted by AI stays marked as not verified until a person checks it against the source.
- Made-up patients only, with clearly fake names (for example "Demo Patient A"). No birth dates, addresses or ID numbers.
- For any new or changed rule, follow the `add-gene-drug-rule` skill.
