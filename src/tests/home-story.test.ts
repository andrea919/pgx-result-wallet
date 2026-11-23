// Tests for the home page story: its wording must match the data files it describes.
import { describe, expect, test } from 'vitest'
import { counts, exampleRow, exampleTerms, paperExample, storyGenes } from '../site/home/storyData.ts'
import genes from '../data/genes.json'
import medicines from '../data/medicines.json'
import rules from '../data/rules.json'
import site from '../data/site.json'
import sources from '../data/sources.json'

const story = site.home.story
const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']

describe('home page story', () => {
  test('"Six genes. Seven medicines." still matches the data', () => {
    const title = story.chapters.find((c) => c.id === 'genes')!.title.toLowerCase()
    expect(title).toContain(`${words[genes.length]} genes`)
    expect(title).toContain(`${words[medicines.length]} medicines`)
  })

  test('every gene in the story has at least one medicine', () => {
    expect(storyGenes).toHaveLength(genes.length)
    for (const gene of storyGenes) expect(gene.medicines.length, gene.name).toBeGreaterThan(0)
  })

  test('the codeine example has a rule for every result on its scale', () => {
    for (const term of exampleTerms) {
      const row = exampleRow(term.id)
      expect(row.noSource, term.id).toBeNull()
      expect(row.sources.length, term.id).toBeGreaterThan(0)
    }
  })

  test('a "typical" example always carries the not-safe line', () => {
    for (const term of exampleTerms) {
      const row = exampleRow(term.id)
      if (row.look === 'typical') expect(row.notSafe).toBe(true)
    }
  })

  test('the counts only include sources a rule cites', () => {
    const cited = new Set(rules.flatMap((r) => r.sources.map((s) => s.sourceId)))
    const fdaCited = sources.filter((s) => s.kind === 'fda-label' && cited.has(s.id)).length
    const cpicCited = sources.filter((s) => s.kind === 'cpic-guideline' && cited.has(s.id) && !('updateOf' in s)).length
    expect(counts.labels).toBe(fdaCited)
    expect(counts.guidelines).toBe(cpicCited)
    expect(counts.rules).toBe(rules.length)
  })

  test('an online update is not counted as a separate guideline', () => {
    const updates = sources.filter((s) => 'updateOf' in s)
    for (const update of updates) {
      // It must point to a guideline that exists, and the count must skip it.
      const parent = sources.find((s) => s.id === (update as { updateOf: string }).updateOf)
      expect(parent?.kind, update.id).toBe('cpic-guideline')
    }
    // Count each cited guideline once, folding an update into the guideline it updates.
    const cited = new Set(rules.flatMap((r) => r.sources.map((s) => s.sourceId)))
    const guidelines = new Set(
      sources
        .filter((s) => s.kind === 'cpic-guideline' && cited.has(s.id))
        .map((s) => ('updateOf' in s ? (s as { updateOf: string }).updateOf : s.id)),
    )
    expect(counts.guidelines).toBe(guidelines.size)
  })

  test('the picture of the summary lists all six genes', () => {
    expect(paperExample.genes).toHaveLength(genes.length)
  })

  test('the story never claims every answer has a source', () => {
    // "No data", "not in this demo" and "can't be shown" answers have no rule, so no source.
    const all = story.chapters.map((c) => ('lead' in c ? c.lead : '')).join(' ')
    expect(all).not.toMatch(/every answer shows its source/i)
  })
})
