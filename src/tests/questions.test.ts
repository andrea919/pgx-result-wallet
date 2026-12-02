// Checks on the questions-for-your-doctor page wording (messages.questionsPage).
// The general safety checks in data-safety.test.ts already scan this text.
// These add stricter checks that only make sense for questions.

import { describe, expect, test } from 'vitest'
import genes from '../data/genes.json'
import medicines from '../data/medicines.json'
import messages from '../data/messages.json'

const text = messages.questionsPage
const byGene = text.byGene as Record<string, string[]>

// Every question the page can show, with the {gene} placeholder left in.
const allQuestions = [...Object.values(byGene).flat(), ...text.allResults, text.noResultQuestion]

// Every name a medicine goes by (its name and its other names), lowercased, with the medicine it belongs to.
const medicineNames = medicines.flatMap((m) =>
  [m.name, ...m.otherNames.map((o) => o.name)].map((name) => ({ name: name.toLowerCase(), medicine: m })),
)

// The medicines a question names.
function medicinesIn(question: string) {
  const lower = question.toLowerCase()
  return medicineNames.filter(({ name }) => lower.includes(name)).map(({ medicine }) => medicine)
}

describe('questions for your doctor', () => {
  test('every gene in the demo has exactly two questions', () => {
    for (const gene of genes) {
      expect(byGene[gene.id], gene.id).toHaveLength(2)
    }
  })

  test('there are exactly two questions about all results', () => {
    expect(text.allResults).toHaveLength(2)
  })

  test('no questions for a gene that is not in the demo', () => {
    const geneIds = genes.map((g) => g.id)
    expect(Object.keys(byGene).filter((id) => !geneIds.includes(id))).toEqual([])
  })

  test('every question is a question', () => {
    expect(allQuestions.filter((q) => !q.trim().endsWith('?'))).toEqual([])
  })

  // The page needs no new source because a question only names a medicine
  // that medicines.json already ties to that gene (geneIds).
  test("a gene's questions only name medicines tied to that gene", () => {
    // Fails if the name matching stops working, so the check below never passes by checking nothing.
    expect(medicinesIn(byGene.CYP2C19[1]).map((m) => m.id)).toEqual(['clopidogrel'])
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

  test('the questions about all results and about a missing result name no medicine', () => {
    for (const question of [...text.allResults, text.noResultQuestion]) {
      expect(medicinesIn(question), question).toEqual([])
    }
  })

  // Stricter than the shared check: questions never use these words at all,
  // so a question can't slip in an instruction ("Should I stop ...?", "Do I need a lower amount?").
  test('no question talks about taking, stopping, switching, changing or amounts', () => {
    const words =
      /\b(?:take|takes|taking|took|stop|stops|stopping|stopped|quit|quitting|switch|switching|switched|avoid|avoiding|avoided|start|starting|started|skip|skipping|change|changing|changed|instead|dose|doses|dosing|amount|amounts|lower|higher|raise|more|less)\b/i
    expect(allQuestions.filter((q) => words.test(q))).toEqual([])
  })

  test('the "no result" question names the gene', () => {
    expect(text.noResultQuestion).toContain('{gene}')
  })
})
