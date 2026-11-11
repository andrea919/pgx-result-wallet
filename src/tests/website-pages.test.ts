// Tests for the website pages' wording: it must match the data it describes.
import { describe, expect, test } from 'vitest'
import researchSources from '../data/researchSources.json'
import site from '../data/site.json'

describe('website pages', () => {
  test('the Research page finds both key findings it shows', () => {
    // ResearchPage.tsx picks the home page findings for sources 12 and 14.
    const shown = site.home.why.items.filter((item) => item.sourceNumber === 12 || item.sourceNumber === 14)
    expect(shown).toHaveLength(2)
  })

  test('every source number on the Research page exists on the Sources page', () => {
    const numbers = new Set(researchSources.map((s) => s.number))
    const cited = [...site.home.why.items, ...site.research.gaps].flatMap((item) => ('sourceNumber' in item ? [item.sourceNumber] : []))
    for (const n of cited) expect(numbers.has(n as number), `source ${n}`).toBe(true)
  })

  test('the About page names both team members', () => {
    expect(site.about.team.map((p) => p.name)).toEqual(['Andrea', 'Chris'])
  })

  test('the privacy list does not say the chosen patient is cleared on reload', () => {
    // The patient is part of the page address, so only the checked medicines are cleared.
    for (const line of site.about.privacy) expect(line).not.toMatch(/patient[^.]*clears/i)
  })
})
