// Checks on the questions-for-your-doctor page (messages.doctorQuestions and src/demo/questions.ts).
// The general safety checks in data-safety.test.ts already scan this text.
// These add the checks listed in 01-ui-design.md ("Tests to add") and stricter ones for questions.

import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import genes from '../data/genes.json'
import medicines from '../data/medicines.json'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import { questionGroups } from '../demo/questions.ts'

const text = messages.doctorQuestions
const byGene = text.byGene as Record<string, string[]>

// Every question the page can show, with the {gene} and {medicines} placeholders left in.
const allQuestions = [...text.start.map((q) => q.text), ...Object.values(byGene).flat(), ...text.noResult]

// Every name a medicine goes by (its name and its other names), lowercased, with the medicine it belongs to.
const medicineNames = medicines.flatMap((m) =>
  [m.name, ...m.otherNames.map((o) => o.name)].map((name) => ({ name: name.toLowerCase(), medicine: m })),
)

// The medicines a question names.
function medicinesIn(question: string) {
  const lower = question.toLowerCase()
  return medicineNames.filter(({ name }) => lower.includes(name)).map(({ medicine }) => medicine)
}

const results = (id: string) => patients.find((p) => p.id === id)!.geneResults as Record<string, string | null>

describe('questions for your doctor: wording', () => {
  test('four questions to start, and two for every gene in the demo', () => {
    expect(text.start).toHaveLength(4)
    for (const gene of genes) {
      expect(byGene[gene.id], gene.id).toHaveLength(2)
    }
    expect(text.noResult).toHaveLength(2)
  })

  test('no questions for a gene that is not in the demo', () => {
    const geneIds = genes.map((g) => g.id)
    expect(Object.keys(byGene).filter((id) => !geneIds.includes(id))).toEqual([])
  })

  test('every question is a question', () => {
    expect(allQuestions.filter((q) => !q.trim().endsWith('?'))).toEqual([])
  })

  test('a question that says "typical response expected" always shows the not-safe line', () => {
    const typical = text.start.filter((q) => /typical response expected/i.test(q.text))
    expect(typical.length).toBeGreaterThan(0)
    for (const q of typical) expect(q.showNotSafeLine, q.text).toBe(true)
    // And no gene question mentions it, since those have no not-safe flag.
    expect([...Object.values(byGene).flat(), ...text.noResult].filter((q) => /typical/i.test(q))).toEqual([])
  })

  // The page needs no new source because a gene's questions only name medicines
  // that medicines.json already ties to that gene (geneIds).
  test("a gene's questions only name medicines tied to that gene", () => {
    // Fails if the name matching stops working, so the check below never passes by checking nothing.
    expect(medicinesIn(byGene.CYP2C19[0]).map((m) => m.id)).toEqual(['clopidogrel'])
    const wrong: string[] = []
    for (const [geneId, questions] of Object.entries(byGene)) {
      for (const question of questions) {
        for (const medicine of medicinesIn(question)) {
          if (!medicine.geneIds.includes(geneId)) wrong.push(`${geneId}: ${medicine.name}`)
        }
      }
    }
    expect(wrong).toEqual([])
  })

  test('the questions to start and the no-result questions name no medicine themselves', () => {
    for (const question of [...text.start.map((q) => q.text), ...text.noResult]) {
      expect(medicinesIn(question), question).toEqual([])
    }
  })

  // A gene's questions never name another gene: that gene may have no result for this patient
  // (Demo Patient E has CYP2C9 but no VKORC1).
  test("a gene's questions do not name another gene", () => {
    const wrong: string[] = []
    for (const [geneId, questions] of Object.entries(byGene)) {
      for (const other of genes.filter((g) => g.id !== geneId)) {
        for (const q of questions) if (q.includes(other.name)) wrong.push(`${geneId}: ${other.name}`)
      }
    }
    expect(wrong).toEqual([])
  })

  // Stricter than the shared check: questions never use these words at all,
  // so a question can't slip in an instruction ("Should I stop ...?", "Do I need a lower amount?").
  // "change" is allowed on purpose: two questions ask whether something changes what a result means,
  // or the doctor's plan. Neither tells the person to change a medicine.
  test('no question talks about taking, stopping, switching or amounts', () => {
    const words =
      /\b(?:take|takes|taking|took|stop|stops|stopping|stopped|quit|quitting|switch|switching|switched|avoid|avoiding|avoided|start|starting|started|skip|skipping|instead|dose|doses|dosing|amount|amounts|lower|higher|raise|more|less)\b/i
    expect(allQuestions.filter((q) => words.test(q))).toEqual([])
  })
})

describe('questions for your doctor: groups for a patient', () => {
  test('"To start the conversation" comes first, then one group per gene in genes.json order', () => {
    const groups = questionGroups(results('demo-patient-a'))
    expect(groups.map((g) => g.title)).toEqual([text.startHeading, ...genes.map((g) => g.name)])
  })

  test('a gene with a result gets its own questions and its result in words', () => {
    const cyp2c19 = questionGroups(results('demo-patient-a')).find((g) => g.key === 'CYP2C19')!
    expect(cyp2c19.missing).toBe(false)
    expect(cyp2c19.result).toBe('Normal metabolizer')
    expect(cyp2c19.questions.map((q) => q.text)).toEqual(byGene.CYP2C19)
    expect(cyp2c19.medicines).toEqual(['Clopidogrel'])
  })

  test('a missing result gives "No result" and the two no-result questions, filled in', () => {
    // Demo Patient E has no VKORC1 or DPYD result.
    const dpyd = questionGroups(results('demo-patient-e')).find((g) => g.key === 'DPYD')!
    expect(dpyd.missing).toBe(true)
    expect(dpyd.result).toBe(messages.patientPage.noResultLabel)
    expect(dpyd.questions).toHaveLength(2)
    expect(dpyd.questions[0].text).toBe('My report has no DPYD result. Does that matter for capecitabine or fluorouracil, or for anything I use now?')
    expect(dpyd.questions.map((q) => q.text).join(' ')).not.toMatch(/[{}]/)
  })

  test('only the "typical response expected" question carries the not-safe flag', () => {
    const flagged = questionGroups(results('demo-patient-a'))
      .flatMap((g) => g.questions)
      .filter((q) => q.notSafe)
      .map((q) => q.text)
    expect(flagged).toHaveLength(1)
    expect(flagged[0]).toMatch(/typical response expected/)
  })

  test('every gene group has a plain line; a missing result says it is not good news', () => {
    const groups = questionGroups(results('demo-patient-e')).slice(1)
    for (const g of groups) expect(g.plain, g.title).toBeTruthy()
    expect(groups.find((g) => g.key === 'VKORC1')!.plain).toBe(messages.patientPage.noResultPlain)
  })

  test('every question on the page has its own key', () => {
    for (const patient of patients) {
      const keys = questionGroups(patient.geneResults as Record<string, string | null>).flatMap((g) => g.questions.map((q) => q.key))
      expect(new Set(keys).size, patient.id).toBe(keys.length)
    }
  })
})

describe('questions for your doctor: memory only', () => {
  test('the page and its print sheet never use browser storage', () => {
    for (const file of ['src/demo/QuestionsPage.tsx', 'src/demo/QuestionsSheet.tsx', 'src/demo/questions.ts']) {
      const code = readFileSync(file, 'utf-8')
      expect(code, file).not.toMatch(/localStorage|sessionStorage|indexedDB|document\.cookie/)
    }
  })
})

// A light check without rendering: the components still use the safety texts the design requires.
// If a line is removed from a component, its name disappears from the code and this fails.
describe('questions for your doctor: required texts stay in the components', () => {
  const page = readFileSync('src/demo/QuestionsPage.tsx', 'utf-8')
  const sheet = readFileSync('src/demo/QuestionsSheet.tsx', 'utf-8')

  test('the screen page shows the notice, the privacy line, the not-safe line and the doctor box', () => {
    for (const name of ['text.notice', 'text.ownPrivacy', 'messages.notSafe.text', '<DoctorBox />', 'group.plain']) {
      expect(page, name).toContain(name)
    }
  })

  test('the printed page shows the notices, the not-safe line and the missing-result line', () => {
    for (const name of ['notices.summaryWarning', 'notices.cardFooter', 'messages.notSafe.text', 'group.plain']) {
      expect(sheet, name).toContain(name)
    }
  })
})
