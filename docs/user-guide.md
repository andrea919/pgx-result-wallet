# User guide: how to use the demo

*Status: written Nov 23, 2026, from the demo as built on `main` that day. Every step below was tried in the running demo.*

## What the demo is

- The PGx Result Wallet is a student prototype for CS 492A at Monmouth University.
- It shows how a person could keep their gene results, check a medicine against them, and bring one page to their doctor.
- It uses made-up patients only. It is not medical advice.
- It explains and points to the doctor. It never tells anyone to take, stop or change a medicine.
- It saves nothing and sends nothing. A reload clears everything you did.

## Open the demo

- On the project website, click **Preview the demo**. The button is in the header of every page (in the menu on a phone) and on the home page.
- To run it on your own computer, you need Node.js. In the project folder, run:

```sh
npm install
npm run dev
```

- Then open `http://localhost:5173` and click **Preview the demo**.
- The page addresses have a `#` in them, for example `http://localhost:5173/#/demo`. If you type `/demo` without the `#`, you get the home page.

## Step 1. Choose a made-up patient

- The first screen is **Choose a made-up patient**. There are five, from Demo Patient A to Demo Patient E.
- Each patient row says what that patient shows, and how many of the six genes have a result:
  - **Demo Patient A:** a typical response, and why that does not mean safe. 6 of 6 genes.
  - **Demo Patient B:** a result where a doctor may consider a different medicine, and cautions for codeine, tramadol and warfarin. 6 of 6 genes.
  - **Demo Patient C:** a result where a medicine is converted too fast, and a DPYD result that is lower than usual. 6 of 6 genes.
  - **Demo Patient D:** several results where the sources say a medicine is not recommended. 6 of 6 genes.
  - **Demo Patient E:** what happens when some results are missing. 4 of 6 genes.
- Click a patient's row to open that patient's page.
- To pick someone else later, click **Change patient** in the dark bar at the top.

## Step 2. Read the gene results

- The **Gene results** panel lists the patient's results for six genes: CYP2C19, CYP2D6, CYP2C9, VKORC1, DPYD and HLA-B*57:01.
- The results are already on file, as if they came from the patient's test report. You cannot edit them.
- Each gene has a scale with the patient's result marked on it, and one short line that explains it.
- Four of the genes (CYP2C19, CYP2D6, CYP2C9 and DPYD) have a metabolizer result. A metabolizer result tells how quickly the body processes a medicine:
  - A **poor** metabolizer processes it slowly or hardly at all.
  - An **ultrarapid** metabolizer processes it very fast.
  - **Normal** describes speed only. It does not mean a medicine is safe.
- VKORC1 is shown as two letters, such as G/G or A/G.
- HLA-B*57:01 is shown as positive (the test found this gene version) or negative (the test did not find it).
- If a result is missing, the gene says **No result**. A missing result is not good news. It only means no result was reported. Demo Patient E shows this for VKORC1 and DPYD.
- Under the box that points to the doctor, click the **Questions for your doctor** card (added Dec 2, 2026). It opens a page of suggested questions to bring to the visit: four to start the conversation, then two for each gene, with the patient's result and the medicines in the demo that depend on it. A gene with no result gets two questions about the missing result. Tick the questions you want. They appear under **Your questions** on the right (below the questions on a phone). You can type your own question and click **Add**, but never type real health details. **Print my questions** prints only the chosen questions, in black and white, with lines for notes. It stays gray until you choose or add a question. The list lives only on this page: going back to the patient or reloading clears it. **Back to Demo Patient A** (or whichever patient) returns to the patient page, and the medicines already checked are still there.

## Step 3 (optional). Try the simulated upload

- Under the gene results is **Add a new test report**, with an **Upload a report** button.
- Click it and pick a PDF or a photo. Use any made-up file. Never use a real lab report.
- The demo shows **Report received** and the file's name.
- The demo does not read the file. It is not opened, sent or saved, and the gene results do not change.
- Reading a real report is planned for a later stage, not this term.

## Step 4. Check a medicine

- Use the **Check a medicine** panel. On a phone, it comes before the gene results.
- There are two ways to check:
  - Click one of the seven medicine buttons: Clopidogrel, Codeine, Tramadol, Warfarin, Capecitabine, Fluorouracil or Abacavir.
  - Or type a name in **Medicine name** and click **Check** (or press Enter).
- Typing works with the medicine's name or one of these other names: Plavix, codeine sulfate, tramadol hydrochloride, Jantoven, warfarin sodium, Xeloda, Favlyxa and Ziagen. Capital letters and extra spaces do not matter.
- Type the full name. The demo does not guess. For example, "warf" shows **Not in this demo**.
- Any other medicine, such as aspirin, also shows **Not in this demo**. That card also says this does not mean the medicine is safe, because a medicine that is not listed may still interact with a person's genes.

## Step 5. Read the result card

- Each medicine gets one card, even when it depends on two genes. Warfarin depends on both CYP2C9 and VKORC1.
- From top to bottom, a card that comes from a rule (typical response expected, caution or relevant) shows:
  - The **result type**, as a word with an icon, and the patient's name. Color is never the only sign.
  - The medicine, and **Based on**: the gene result or results the card used.
  - A plain-language explanation.
  - The line "This does not mean the medicine is safe for you. Other medicines and health conditions also matter.", on the result types that need it (see below).
  - A box that says to talk to your doctor before making any change to your medicines.
  - **Words on this card**: click it to open short meanings of terms the card uses, such as "metabolizer" or "opioid".
  - The **source**: the CPIC guideline or FDA label the rule comes from, where in it, and the date it was opened. CPIC is the Clinical Pharmacogenetics Implementation Consortium. It writes guidelines for doctors on how to use gene results. An FDA label is the official information about a medicine that the U.S. Food and Drug Administration approves.
  - A draft notice: "Draft wording. A team member has not yet checked this against its source." It stays until a team member verifies that rule.
- No data, Not in this demo and the fail-safe card have no **Based on**, **Words on this card** or source, because no rule was used. The Not in this demo card lists the seven medicines again.
- Every card ends with "Made-up data. Student prototype."

### The result types

The demo uses five result types. None of them is called "normal", and none of them means safe.

- **Typical response expected.** The source does not point to a change for this result. The card always adds that this does not mean the medicine is safe. Try Demo Patient A with any medicine.
- **Caution.** The source says this result may change how the medicine works or how it is used. Try Demo Patient B with codeine, tramadol or warfarin.
- **Relevant.** The source says this result matters for this medicine. It may lead a doctor to consider a different medicine or a different plan. Try Demo Patient B with clopidogrel, or Demo Patient D with any medicine.
- **No data.** The patient has no result for a gene this medicine depends on. A missing result is not good news. Try Demo Patient E with warfarin, capecitabine or fluorouracil.
- **Not in this demo.** The medicine is not one of the seven the demo covers. A medicine that is not listed may still interact with a person's genes. The card always adds that this does not mean the medicine is safe. Try typing "aspirin".

There is also a fail-safe card, **This result can't be shown**. It appears if the demo cannot match the gene results to exactly one rule. It shows nothing instead of guessing and points to the doctor. None of the five patients reaches it.

### What each patient shows

Every **Typical response expected** card also says: "This does not mean the medicine is safe for you." These come from the demo on Nov 23, 2026. The rules are still drafts, so some may change once they are verified.

- **Demo Patient A:** typical response expected for all seven medicines.
- **Demo Patient B:**
  - Relevant: clopidogrel
  - Caution: codeine, tramadol, warfarin
  - Typical response expected: capecitabine, fluorouracil, abacavir
- **Demo Patient C:**
  - Relevant: codeine, tramadol, capecitabine, fluorouracil
  - Caution: warfarin
  - Typical response expected: clopidogrel, abacavir
- **Demo Patient D:** relevant for all seven medicines.
- **Demo Patient E:**
  - No data: warfarin, capecitabine, fluorouracil
  - Typical response expected: clopidogrel, codeine, tramadol, abacavir

## Step 6. Keep a list of the medicines checked

- Every medicine you check goes into **Checked so far**, with its result type and one short line. Typical response expected and Not in this demo entries also show the line "This does not mean the medicine is safe for you." Checking the same medicine twice keeps one entry.
- Only these medicines go into the summary for the doctor.
- The list belongs to one patient at a time. If you open another patient and check a medicine there, the first patient's list is cleared.
- A reload clears the list. The upload message also goes away when you leave the patient page.

## Step 7. Print the summary for the doctor

- Click **Print summary for the doctor**. The button works once at least one medicine is checked.
- The next page shows a preview of the summary. It has:
  - the patient's name and the date it was prepared
  - all six gene results, with how many have a result
  - the medicines checked, in the order checked, each with its result type, what it was based on, a short explanation and its source (or why no rule was used). Typical response expected and Not in this demo rows also say this does not mean the medicine is safe for the patient.
  - a footnote that gene results are one factor among many, and that "typical response expected" does not mean safe
  - a notice that the data is made up and is not medical advice
- Click **Print**. The page prints in black and white. A long list continues on a second page.
- Click **Back to Demo Patient B** (or whichever patient you chose) to return. Your list is kept.

## A short walk-through for the class presentation

This path shows every result type in a few minutes:

1. Choose **Demo Patient A** and check **clopidogrel**. Point out the "does not mean safe" line.
2. Click **Change patient**, choose **Demo Patient B**, and check **clopidogrel** (relevant), then **warfarin** (caution, based on two genes).
3. Type **aspirin** and click **Check** (not in this demo). Point out that it still says this does not mean safe.
4. Try the upload with a made-up file and show **Report received**.
5. Click **Print summary for the doctor** and show the preview.
6. Change to **Demo Patient E** and check **warfarin** (no data). Show the missing results on the gene scales.

## What the demo does not do

- It does not give treatment or dose advice.
- It does not use real patients or real test results.
- It does not read uploaded reports.
- It does not save anything, and it has no accounts.
- It does not check two medicines against each other.
- It does not use blood test values, such as kidney tests or INR (a test of how fast blood clots).

## Open questions

- The summary labels a missing result **No result**, but the card says **No data**. Should they match?
- The README lists the page addresses without the `#` (for example `/demo`). Should it show `/#/demo`?
- The result cards carry the draft notice, but the printed summary does not. Should the summary say the rules are still drafts?
- Should the guide get screenshots, and should it be published on the website, as the roadmap plans?
