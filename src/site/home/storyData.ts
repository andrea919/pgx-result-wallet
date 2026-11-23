// Everything the home page story shows, worked out from the data files.
// Nothing medical is written here: names, results and wording all come from src/data/.
import genes from '../../data/genes.json'
import medicines from '../../data/medicines.json'
import patients from '../../data/patients.json'
import rules from '../../data/rules.json'
import sources from '../../data/sources.json'
import type { GeneResults } from '../../demo/checkMedicine.ts'
import { geneRows, medicineRow } from '../../demo/summary.ts'

// The six genes, each with the medicines in the demo that depend on it.
export const storyGenes = genes.map((gene) => ({
  id: gene.id,
  name: gene.name,
  medicines: medicines.filter((m) => m.geneIds.includes(gene.id)).map((m) => m.name.toLowerCase()),
}))

// The example in chapters 2 to 5: codeine and the CYP2D6 terms, slower to faster.
export const exampleGene = genes.find((g) => g.id === 'CYP2D6')!
export const exampleMedicine = medicines.find((m) => m.id === 'codeine')!
export const exampleTerms = [...exampleGene.terms].sort((a, b) => a.order - b.order)


// The codeine row for one CYP2D6 result, from the same rules the demo uses.
export function exampleRow(termId: string) {
  const results: GeneResults = { [exampleGene.id]: termId }
  return medicineRow(exampleMedicine.name, results)
}

// The guideline this example comes from (sources.json).
export const exampleGuideline = sources.find((s) => s.id === 'cpic-opioids-2021')!

// How many guidelines and labels the rules actually cite, and how many rules there are.
// Only sources a rule cites are counted (a label used only for a brand name is not).
// An online update to a guideline ("updateOf") is part of that guideline, so it is not counted again.
const cited = new Set(rules.flatMap((rule) => rule.sources.map((s) => s.sourceId)))
const citedOfKind = (kind: string) =>
  sources.filter((s) => s.kind === kind && cited.has(s.id) && !('updateOf' in s)).length
export const counts = {
  guidelines: citedOfKind('cpic-guideline'),
  labels: citedOfKind('fda-label'),
  rules: rules.length,
}

// True while any rule is still waiting for a teammate to check it against its source.
export const hasDraftRules = rules.some((rule) => !rule.verified)

// The page for the doctor in chapter 6: Demo Patient B, with clopidogrel and codeine checked.
const patientB = patients.find((p) => p.id === 'demo-patient-b')!
const resultsB = patientB.geneResults as GeneResults
export const paperExample = {
  name: patientB.name,
  genes: geneRows(resultsB),
  medicines: ['clopidogrel', 'codeine'].map((name) => medicineRow(name, resultsB)),
}

// Which base pairs of the helix belong to which gene: six genes, three pairs each.
export const RUNGS = 30
export function geneOfRung(index: number): number {
  const gene = Math.floor((index - 3) / 4)
  return index >= 3 && (index - 3) % 4 < 3 && gene < storyGenes.length ? gene : -1
}
