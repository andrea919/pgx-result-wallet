// Checks that src/data/researchSources.json is a faithful copy of the numbered
// list in docs/research/sources.md, so the Sources page cannot drift from the research.

import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import researchSources from '../data/researchSources.json'

// A numbered line looks like: 12. Author. [Title](https://link). Date.
const markdown = readFileSync('docs/research/sources.md', 'utf-8')
const listed = markdown
  .split('\n')
  .map((line) => line.match(/^(\d+)\. .*\]\(([^)]+)\)/))
  .filter((match): match is RegExpMatchArray => match !== null)
  .map((match) => ({ number: Number(match[1]), url: match[2] }))

describe('researchSources.json matches docs/research/sources.md', () => {
  test('the markdown list was read', () => {
    expect(listed.length).toBe(39)
  })

  test('same numbers and links, in the same order', () => {
    // A link may be left out (null) only when the entry's text says the name is withheld.
    // CLAUDE.md: the company in that link may not be named until permission is confirmed.
    const copied = researchSources.map(({ number, url, text }) => {
      const withheldLink = url === null && /withheld/i.test(text)
      return { number, url: withheldLink ? listed.find((l) => l.number === number)?.url : url }
    })
    expect(copied).toEqual(listed)
  })

  test('no link in the copy names the company we may not name yet', () => {
    const hits = researchSources.filter(({ url }) => url && /admera/i.test(url)).map(({ number }) => number)
    expect(hits).toEqual([])
  })

  test('every entry has citation text', () => {
    for (const source of researchSources) {
      expect(source.text.trim().length, `source ${source.number}`).toBeGreaterThan(0)
    }
  })
})
