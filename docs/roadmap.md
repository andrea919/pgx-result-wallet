# PGx Result Wallet — Project Roadmap

Written Oct 14, 2026 · Andrea

## At a glance

Six steps in order, Oct 14 to Dec 22, 2026.

The whole project fits in the fall term, from now until the class presentation in mid-December. Research comes first, then design, then the website and the demo, with the documentation written alongside them. Dates come from Monmouth's Fall 2026 registrar calendar.

## What this term delivers

About ten weeks, five deliverables, always in this order:

- **The research.** The paper is done. It only needs final touches and sign-off.
- **The project website.** One place that tells the idea and holds the research and the sources. Its main feature is a Preview demo button.
- **The demo frontend prototype.** A clickable demo that runs in the browser. Synthetic patients only. No real backend and no real accounts.
- **The documentation.** What the project is, how to use the demo, how it was built, and where every fact comes from.
- **The class presentation.** The research findings first, then a live demo.

The prototype shows how the idea works. It is not a finished product.

## Where we are (Dec 2, 2026)

- **Steps 1 and 2:** the research and the design are done.
- **Step 3, the website:** Home, Research, Sources and About are built, merged and live on Vercel.
- **Step 4, the demo:** every piece below is built and merged. All 26 gene-drug rules are verified against their sources (merged Dec 2). Still to do: check the demo end to end before the Dec 4 checkpoint. A new page, questions for your doctor, is proposed in pull request #40 (Nov 30) and is being built.
- **Step 5, the documentation:** the user guide is written (Nov 23). The README and the design notes still describe the demo before the build and need an update.
- **Step 6, the presentation:** prep starts Dec 5.
- **This week (Nov 30 to Dec 6):** run the demo end to end, finish the questions page, bring the README and design notes up to date, and start the slides.

## Step 1. Wrap up the research and lock the scope

**When:** Oct 14 to Oct 20

**Goal:** close the research and agree on exactly what the demo will cover.

- Give the research paper its final touches.
- Confirm the idea: the PGx Result Wallet and Medication Checker.
- Pick the small set of genes and drugs the demo will use, taken from the paper.
- Agree on the safety wording the demo will use everywhere.
- Ask whether Admera Health's name can appear on the site.

**Checkpoint:** the professor signs off on the research and the scope.

## Step 2. Design the demo

**When:** Oct 21 to Nov 1

**Goal:** decide what the demo looks like and what it says, before writing any code.

- Map the user flows: the patient's path, and the summary a doctor would see.
- Sketch rough screens for each step of those flows.
- Create the synthetic patients the demo will use.
- Write the plain-language content for each gene and drug pair, with its source.
- Choose a simple look that works for both the website and the demo.

**Checkpoint:** screens and content agreed.

## Step 3. Build the project website

**When:** Oct 26 to Nov 8, overlapping the end of design

**Goal:** a live website that holds everything about the project.

- **Home:** what the project is, with the Preview demo button.
- **Research:** the key findings from the paper.
- **Sources:** every reference in one list.
- **About:** who built it, for which class, and that it is a student prototype.

Update, Nov 11, 2026: the website was redesigned, and the "The idea" and "Roadmap" pages were removed. The home page now tells the idea, and this file stays the plan.

The website and the demo are built as one project. The Preview demo button now opens the real demo.

**Checkpoint:** the site is live by Nov 8.

## Step 4. Build the demo frontend prototype

**When:** Nov 2 to Dec 4, with a pause for Thanksgiving break (Nov 25 to Nov 29)

**Goal:** a demo that works from start to finish in the browser.

Build it in this order, so there is always something working to show:

- **Patient profile.** Choose one of the synthetic patients. Built, Nov 2.
- **Gene results.** View the results for the chosen genes. They are pre-loaded and cannot be edited. A simulated upload shows "Report received" without opening the file. Built, Nov 4.
- **Medication check.** Search a drug and see a clear result, a plain-language explanation, and the source. The result types are typical response expected, caution, relevant, no data and not in this demo. Built, Nov 4.
- **Doctor summary.** A one-page summary to print. Built, Nov 9.
- **Questions for your doctor.** A second page right after the gene results. For each gene, a short list of suggested questions the patient can ask their doctor. Questions only: no advice, and no "take", "stop" or "switch to". The wording goes in `src/data/` and gets a safety review. Added Nov 30. Not started.
- **Connect the button.** The website's Preview demo button opens the real demo. Done.
- **Verify the rules.** Check each gene-drug rule against its CPIC guideline or FDA label, then mark it verified. 26 of 26 verified, Dec 2.

Front end only. All data lives in the browser and nothing is saved anywhere.

**Checkpoint:** the demo works end to end by Dec 4.

## Step 5. Write the documentation

**When:** Nov 16 to Dec 9, written alongside the build

**Goal:** anyone can understand the project, use the demo, and check the facts.

- **Overview:** the problem, the idea, and what the prototype does and does not do.
- **User guide:** how to walk through the demo, step by step.
- **Design notes:** the flows, the screens, and why they look the way they do.
- **Technical README:** how the site and the demo are built and how to run them.
- **Sources:** where every gene and drug rule comes from.

The documentation is also published on the website.

**Checkpoint:** documentation complete by Dec 9.

## Step 6. Prepare and give the class presentation

**Prep:** Dec 5 to Dec 11

- Build the slides in this order: the research, the gaps it found, the idea, the live demo, and next steps.
- Rehearse the full talk with the live demo at least twice.
- Record a short screen video of the demo as a backup in case something fails live.

**Presentation:** Dec 14 to Dec 22, on the date the professor sets

If the professor sets an earlier date, every step moves up and the order stays the same.

## Ground rules for every step

These apply to the website, the demo, the documentation and the slides.

- **Synthetic data only.** No real patients and no real test results.
- **No treatment or dose advice.** The demo explains and points to the doctor. It never tells anyone what to take.
- **"No known interaction" does not mean safe.** The demo says this every time.
- **Every rule shows its source.**
- **No trackers** on the website or the demo.
- **Clearly labeled as a student prototype**, everywhere.
- **Admera Health's name** appears only with permission.

## Not this term

These ideas stay out of scope and go under next steps in the presentation:

- A real backend with real accounts and logins
- Reading an uploaded lab report. The demo only simulates the upload: the file is never opened, sent or saved.
- The blood-value layer (kidney function, drug levels, INR)
- Checks between two or more drugs
- Doctor accounts and alerts

## Assumptions

- The project runs for the rest of the fall term, from now to the class presentation in mid-December.
- Dates follow Monmouth's Fall 2026 registrar calendar.
- The presentation date is set by the professor.
- The website and the demo are built with React, Vite and Tailwind, front end only.

## Open items

- [ ] Confirm the presentation date
- [x] Confirm whether a teammate joins: Chris joined the team
- [ ] Confirm whether Admera Health's name can be used
- [ ] Confirm any required format for the documentation
