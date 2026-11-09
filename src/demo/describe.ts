// Small wording helpers shared by the result card and the doctor summary.
// The words themselves come from src/data/; these only put them together.
import genes from '../data/genes.json'
import messages from '../data/messages.json'
import type { GeneResults, Medicine } from './checkMedicine.ts'

const join = ` ${messages.medicineCheck.basedOnJoin} `

// "CYP2C9 and VKORC1": gene names joined with the word from messages.json.
export function geneNames(geneIds: string[]): string {
  return geneIds.map((id) => genes.find((g) => g.id === id)?.name ?? id).join(join)
}

// "CYP2C19: Poor metabolizer". For warfarin, both genes.
// Only call it when the patient has a result for every gene the medicine needs.
export function basedOn(medicine: Medicine, results: GeneResults): string {
  return medicine.geneIds
    .map((geneId) => {
      const gene = genes.find((g) => g.id === geneId)!
      const term = gene.terms.find((t) => t.id === results[geneId])!
      return `${gene.name}: ${term.label}`
    })
    .join(join)
}

// "2026-10-27" becomes "Oct 27, 2026". UTC, so the date never shifts by a day.
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
