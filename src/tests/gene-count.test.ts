// Tests for the "6 of 6 gene results" count on the Choose a patient screen.
import { describe, expect, test } from 'vitest'
import { countGeneResults, totalGenes } from '../demo/geneCount.ts'
import genes from '../data/genes.json'
import patients from '../data/patients.json'

// Finds a patient by the letter at the end of the name.
const patient = (letter: string) => patients.find((p) => p.name.endsWith(letter))!

describe('gene count', () => {
  test('the total is the number of genes in genes.json', () => {
    expect(totalGenes).toBe(genes.length)
  })

  test('Patient A has results for every gene', () => {
    expect(countGeneResults(patient('A'))).toBe(6)
    expect(totalGenes).toBe(6)
  })

  test('Patient E has two missing results, so 4 of 6', () => {
    expect(countGeneResults(patient('E'))).toBe(4)
  })

  test('no patient has more results than there are genes', () => {
    for (const p of patients) {
      expect(countGeneResults(p)).toBeLessThanOrEqual(totalGenes)
    }
  })
})
