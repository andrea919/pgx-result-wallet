// Tests for the gene scales on the patient page.
import { describe, expect, test } from 'vitest'
import { buildGeneScale } from '../demo/geneScale.ts'
import genes from '../data/genes.json'
import patients from '../data/patients.json'

// The short labels may hold a soft hyphen (\u00AD) for phone widths. Tests compare the plain word.
const plain = (label: string) => label.replaceAll('\u00AD', '')

// Finds a gene by its id, and a patient by the letter at the end of the name.
const gene = (id: string) => genes.find((g) => g.id === id)!
const patient = (letter: string) => patients.find((p) => p.name.endsWith(letter))!
const resultOf = (letter: string, geneId: string) =>
  (patient(letter).geneResults as Record<string, string | null>)[geneId]

describe('gene scale', () => {
  test('CYP2C19 has five points, slowest first', () => {
    const scale = buildGeneScale(gene('CYP2C19'), null)
    expect(scale.points.map((p) => plain(p.short))).toEqual(['Poor', 'Intermediate', 'Normal', 'Rapid', 'Ultrarapid'])
  })

  test('HLA-B*57:01 has two points: negative, then positive', () => {
    const scale = buildGeneScale(gene('HLA-B*57:01'), null)
    expect(scale.points.map((p) => p.short)).toEqual(['Negative', 'Positive'])
  })

  test('Patient B: the CYP2C19 marker is on "Poor"', () => {
    const scale = buildGeneScale(gene('CYP2C19'), resultOf('B', 'CYP2C19'))
    expect(scale.result?.short).toBe('Poor')
  })

  test('Patient E: no marker for VKORC1 or DPYD', () => {
    expect(buildGeneScale(gene('VKORC1'), resultOf('E', 'VKORC1')).result).toBeNull()
    expect(buildGeneScale(gene('DPYD'), resultOf('E', 'DPYD')).result).toBeNull()
  })

  test('an unknown result id shows no marker instead of guessing', () => {
    expect(buildGeneScale(gene('CYP2D6'), 'made-up-term').result).toBeNull()
  })

  test('no scale label calls a result good, safe or clear', () => {
    for (const g of genes) {
      for (const term of g.terms) {
        expect(`${term.label} ${term.short} ${term.plain}`, `${g.id} ${term.id}`).not.toMatch(/\b(good|safe|clear)\b/i)
      }
    }
  })

  test('every term has a short label for the scale', () => {
    for (const g of genes) {
      for (const term of g.terms) {
        expect(term.short, `${g.id} ${term.id}`).toBeTruthy()
      }
    }
  })
})
