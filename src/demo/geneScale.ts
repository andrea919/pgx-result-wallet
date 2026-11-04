// Builds the gene scale for one gene and one patient: the points in order and
// where the patient's marker sits. A plain function with no React in it, so a test can check it.
import genes from '../data/genes.json'

export type Gene = (typeof genes)[number]
export type Term = Gene['terms'][number]

export type GeneScale = {
  // The gene's terms, sorted by "order" (slowest first, or G/G first, or negative first).
  points: Term[]
  // The patient's term, or null when there is no result to show.
  result: Term | null
}

export function buildGeneScale(gene: Gene, resultId: string | null): GeneScale {
  // Copy before sorting, so the data file's array is never changed.
  const points = [...gene.terms].sort((a, b) => a.order - b.order)

  // An id that is not in genes.json is treated like a missing result: the page shows
  // an empty scale instead of guessing. (A data test already checks every patient's ids.)
  const result = points.find((term) => term.id === resultId) ?? null

  return { points, result }
}
