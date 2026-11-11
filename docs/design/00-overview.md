# 0. Overview

*Status: planned design, written Oct 19, 2026, updated Oct 26, 2026 to match Design Document Part A. No code exists yet. Bracketed numbers match `docs/research/sources.md`.*

## The problem

- More than 90% of people carry at least one gene variant that can change how a medicine should be prescribed [12].
- Testing helps. In the PREPARE trial, testing before prescribing cut clinically relevant side effects by about 30% [14].
- Yet testing is not part of everyday care. The research found eight gaps. The biggest: results get lost after the first test, doctors are unsure how to act on them [28], and patients cannot read the reports [27].
- Most of the gaps come back to one problem: the patient and the doctor rarely share one clear view of a specific case.

## The idea

The PGx Result Wallet and Medication Checker: a small website where a person keeps their gene results, checks how a medicine relates to them, and brings a summary to their doctor.

## What the demo does

1. The user picks a made-up patient.
2. They see the patient's pre-loaded results for six genes. The results cannot be edited. They can also upload a test report: the upload completes, but nothing is read and the results stay the same.
3. They search one of seven medicines.
4. They see:
   - a result type: typical response expected, caution, relevant, no data or not in this demo (defined in Section 3). "Normal" was dropped as a label, because people may read it as "safe".
   - a plain-language explanation
   - the source of the rule
   - a safety message that points to the doctor
5. They print a one-page summary for the doctor.

## Who it is for

- **Patient:** the person using the demo. In the demo, they play a made-up patient.
- **Doctor:** reads the printed summary. There are no doctor screens this term.

## What it does not do

- No treatment or dose advice. It explains and points to the doctor.
- No real data. Made-up patients only.
- Nothing is sent anywhere, and nothing is saved. The medicines checked stay in the browser's memory, and a reload clears them. The chosen patient is part of the page address.
- The upload does not read the report yet. The file is not opened, sent anywhere or kept. Reading reports with an AI agent comes in a later stage.
- No accounts and no backend.
- No blood values (kidney function, drug levels, INR).
- No checks between two medicines.

## Scope: six genes, seven medicines

- CYP2C19: clopidogrel
- CYP2D6: codeine, tramadol
- CYP2C9 + VKORC1: warfarin
- DPYD: capecitabine, fluorouracil
- HLA-B*57:01: abacavir

Why these:

- The research found FDA backing for each pair [3][4][5][6][8]. Source 6 is a news report on the FDA label, so the demo will cite the label itself. Rules in the demo follow CPIC guidelines and FDA labels.
- Together they show every way a gene result can change a prescription (paper, section 1.3):
  - change the dose: warfarin [5]
  - change the dose or avoid the drug: capecitabine and fluorouracil [6]
  - switch to another drug: clopidogrel [3]
  - avoid the drug: abacavir [8]
  - both too fast and too slow matter: codeine [3][4]
- They cover several areas of care: heart and blood, pain, cancer and HIV.
- Seven medicines is small enough to check every rule by hand and to test every case.

## Design principles

1. **Explain, don't advise.** The FDA said people should not make treatment decisions from consumer gene reports on their own [23].
2. **Keep the doctor in the loop.** Every result ends by pointing to the doctor, and the summary is written for the doctor.
3. **Show the source.** Every rule shows where it came from and when it was checked, because advice changes over time [16].
4. **Use plain language.** A simplified report reached more than 90% understanding in a 2025 study [27].
5. **Private by default.** Nothing is sent or tracked. Health apps outside HIPAA still answer to the FTC [35], and New Jersey requires consent to obtain or keep genetic information [37].
6. **Small and correct.** Seven medicines done right beat many done loosely.

## How this document is organized

- `00-outline.md`: the plan and the open decisions
- `00-overview.md`: this section
- `01-ui-design.md`: screens and user flow
- `02-data-design.md`: the data model (no database this term)
- `03-core-logic.md`: the medication check
- `04-key-components.md`: the main parts of the code
- Section 5, 3D Design: does not apply. The prototype is a flat website, so there is no file.
- `06-architecture.md`: system parts and dependencies
- `07-other-details.md`: safety, legal, content, accessibility, testing
- `risks.md`: what could go wrong, and the plan for each
- `08-ai-use.md`: Part B, how AI was used, written from `docs/ai-log/`

Pseudocode and wireframe descriptions will be replaced by real code and screenshots during the build (Weeks 8–12).
