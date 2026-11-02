// Counting logic for the "6 of 6 gene results" text on the Choose a patient screen.
// It is a plain function with no React in it, so a test can check it directly.
import genes from '../data/genes.json'

// Only the part of a patient that we need. A gene with no result is null.
export type PatientResults = { geneResults: Record<string, string | null> }

// How many genes the demo covers (the total in "4 of 6 gene results").
export const totalGenes = genes.length

// How many of the patient's genes have a result on file (the first number).
export function countGeneResults(patient: PatientResults): number {
  return Object.values(patient.geneResults).filter((result) => result !== null).length
}
