// Builds the question groups for the questions-for-your-doctor page (01-ui-design.md, "Questions for your doctor").
// The words come from src/data/; this only puts them together for one patient.
import genes from '../data/genes.json'
import medicines from '../data/medicines.json'
import messages from '../data/messages.json'
import { fillTemplate } from './fillTemplate.ts'

const text = messages.doctorQuestions
const byGene = text.byGene as Record<string, string[]>

export type Question = {
  key: string // stable id for the checkbox, for example "start-2" or "DPYD-0"
  text: string
  notSafe: boolean // true: the not-safe line is always shown under this question
}

export type QuestionGroup = {
  key: string
  title: string
  // The result in words, "No result", or null for the "To start the conversation" group.
  result: string | null
  // One plain line about the result, from genes.json (or "A missing result is not good news"). Null for the start group.
  plain: string | null
  missing: boolean // true: this gene has no result on file
  medicines: string[] // medicines in this demo that depend on this gene
  questions: Question[]
}

// The medicine names that depend on a gene, from medicines.json, for example ["Capecitabine", "Fluorouracil"].
export function medicinesFor(geneId: string): string[] {
  return medicines.filter((m) => m.geneIds.includes(geneId)).map((m) => m.name)
}

// The groups in page order: "To start the conversation" first, then one group per gene in genes.json.
export function questionGroups(results: Record<string, string | null>): QuestionGroup[] {
  const start: QuestionGroup = {
    key: 'start',
    title: text.startHeading,
    result: null,
    plain: null,
    missing: false,
    medicines: [],
    questions: text.start.map((q, i) => ({ key: `start-${i}`, text: q.text, notSafe: q.showNotSafeLine })),
  }

  const perGene = genes.map((gene): QuestionGroup => {
    // Every result id in patients.json is a known term or null (checked in data-safety.test.ts),
    // so "no term" here means the report has no result for this gene.
    const term = gene.terms.find((t) => t.id === results[gene.id])
    const names = medicinesFor(gene.id)
    // With no result, the two no-result questions replace the gene's own questions.
    // "{medicines}" becomes "capecitabine or fluorouracil".
    const medicineList = names.map((n) => n.toLowerCase()).join(` ${text.medicinesJoin} `)
    const texts = term
      ? (byGene[gene.id] ?? [])
      : text.noResult.map((t) => fillTemplate(t, { gene: gene.name, medicines: medicineList }))
    return {
      key: gene.id,
      title: gene.name,
      result: term ? term.label : messages.patientPage.noResultLabel,
      plain: term ? term.plain : messages.patientPage.noResultPlain,
      missing: !term,
      medicines: names,
      questions: texts.map((t, i) => ({ key: `${gene.id}-${i}${term ? '' : '-none'}`, text: t, notSafe: false })),
    }
  })

  return [start, ...perGene]
}
