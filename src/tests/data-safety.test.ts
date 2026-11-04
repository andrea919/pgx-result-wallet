// Safety checks on the data files in src/data/.
// These are the automated tests planned in docs/design/risks.md (risks 1, 2 and 3).
// The hook in .claude/hooks/check-safety-wording.mjs only runs inside Claude Code.
// These tests run on every pull request, so they also catch edits made by hand.

import { describe, expect, test } from 'vitest'
import genes from '../data/genes.json'
import medicines from '../data/medicines.json'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import researchSources from '../data/researchSources.json'
import rules from '../data/rules.json'
import site from '../data/site.json'
import sources from '../data/sources.json'

// ---------- Helpers ----------

// Fields that hold ids, links, dates, source titles or notes for the team.
// A patient never reads them, so the wording checks skip them.
const NOT_USER_FACING = new Set([
  'id', 'sourceId', 'geneId', 'geneIds', 'medicineId', 'termIds', 'doctorPointerId',
  'kind', 'url', 'doi', 'title', 'publisher', 'published', 'where', 'openedOn',
  'todo', 'verifiedBy', 'verifiedOn', 'sourceSays', 'glossaryTerms', 'setid',
])

// Walks any JSON value and collects every user-facing string, with its path.
function userFacingStrings(value: unknown, path: string, out: { path: string; text: string }[] = []) {
  if (typeof value === 'string') {
    out.push({ path, text: value })
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => userFacingStrings(item, `${path}[${i}]`, out))
  } else if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (!NOT_USER_FACING.has(key)) userFacingStrings(child, `${path}.${key}`, out)
    }
  }
  return out
}

const allText = [
  ...userFacingStrings(genes, 'genes'),
  ...userFacingStrings(medicines, 'medicines'),
  ...userFacingStrings(messages, 'messages'),
  ...userFacingStrings(patients, 'patients'),
  ...userFacingStrings(rules, 'rules'),
  // The website pages and the research source list are read by visitors too.
  ...userFacingStrings(site, 'site'),
  ...userFacingStrings(researchSources, 'researchSources'),
  // The rule source titles are shown on the result cards. The walker skips every "title" key,
  // so they are added here one by one.
  ...sources.map((source, i) => ({ path: `sources[${i}].title`, text: source.title })),
]

// ---------- Risk 1: the demo reads as medical advice ----------

// Same patterns as the hook in .claude/hooks/check-safety-wording.mjs.
// If you change one, change the other.
const notNegated = '(?<!(?:not|n\'t|never)\\s)'
const BANNED = [
  { why: 'dose amounts', pattern: /\b\d+(?:[.,]\d+)?\s*(?:mg|mcg|µg|micrograms?|milligrams?|mg\/kg|ml|units?|tablets?|pills?|capsules?)\b/i },
  { why: 'percentages of a dose', pattern: /\b\d+(?:[.,]\d+)?\s*%\s*(?:of\s+)?(?:the\s+|your\s+)?(?:\w+\s+)?dose\b/i },
  { why: 'telling the user to change their dose', pattern: /\b(?:increase|decrease|reduce|lower|raise|adjust|double|halve|change|skip)\s+your\s+dose\b/i },
  { why: 'telling the user what to take', pattern: /\byou\s+(?:should|must|need\s+to)\s+(?:take|stop|start|switch|avoid)\b/i },
  { why: 'telling the user to switch medicines', pattern: new RegExp(`\\b${notNegated}switch\\s+to\\b`, 'i') },
  { why: 'telling the user to stop a medicine', pattern: new RegExp(`\\b${notNegated}stop\\s+taking\\b`, 'i') },
]

describe('no treatment or dose advice', () => {
  test('the data has user-facing text to check', () => {
    // Guards against the walker silently skipping everything.
    expect(allText.length).toBeGreaterThan(50)
  })

  for (const { why, pattern } of BANNED) {
    test(`nothing a patient reads: ${why}`, () => {
      const hits = allText.filter(({ text }) => pattern.test(text)).map(({ path }) => path)
      expect(hits).toEqual([])
    })
  }

  test('no percent signs anywhere a patient reads', () => {
    const hits = allText.filter(({ text }) => text.includes('%')).map(({ path }) => path)
    expect(hits).toEqual([])
  })
})

describe('website wording', () => {
  test('never names the company we have no permission to name yet', () => {
    // CLAUDE.md: no Admera Health name in the app until permission is confirmed.
    const hits = allText.filter(({ text }) => /admera|pgxone|hygea/i.test(text)).map(({ path }) => path)
    expect(hits).toEqual([])
  })

  test('the home explainer title does not promise a number of speeds', () => {
    // The scale is built from the CYP2D6 terms in genes.json, so its length can change.
    // The title says "many speeds" and must not name a count that could drift out of date.
    const cyp2d6 = genes.find((g) => g.id === 'CYP2D6')
    expect(cyp2d6?.terms.length).toBeGreaterThan(1)
    expect(site.home.explainer.title).not.toMatch(/\d|\b(?:two|three|four|five|six)\b/i)
  })

  test('each "why it matters" finding has a figure, a sentence and a source', () => {
    for (const item of site.home.why.items) {
      expect(item.stat.trim().length).toBeGreaterThan(0)
      expect(item.text.trim().length).toBeGreaterThan(0)
      expect(item.sourceLabel.trim().length).toBeGreaterThan(0)
      expect(Number.isInteger(item.sourceNumber)).toBe(true)
    }
  })
})

describe('every rule points to the doctor and says "not safe" when it must', () => {
  for (const rule of rules) {
    test(`${rule.id}: the explanation ends by pointing to the doctor`, () => {
      const sentences = rule.explanation.trim().split(/(?<=\.)\s+/)
      expect(sentences.at(-1)).toMatch(/doctor/i)
    })

    test(`${rule.id}: the not-safe line shows exactly when the result is typical`, () => {
      // "Typical response expected" must never be read as "safe" (CLAUDE.md).
      expect(rule.showNotSafeLine).toBe(rule.resultType === 'typical')
    })

    test(`${rule.id}: has a short text for the summary`, () => {
      expect(rule.summaryText.trim().length).toBeGreaterThan(0)
    })
  }

  test('"not in this demo" always shows the not-safe line', () => {
    expect(messages.notInDemo.showNotSafeLine).toBe(true)
  })

  test('the printed summary says "typical" does not mean safe', () => {
    expect(messages.summary.footnote).toMatch(/does not mean .* safe/i)
  })
})

// ---------- Risk 2: a gene-drug rule is wrong ----------

const sourceById = new Map(sources.map((s) => [s.id, s]))
const RESULT_TYPES = ['typical', 'caution', 'relevant']

describe('every rule has a primary source', () => {
  for (const rule of rules) {
    test(`${rule.id}: cites at least one CPIC guideline or FDA label`, () => {
      expect(rule.sources.length).toBeGreaterThan(0)
      for (const cited of rule.sources) {
        const source = sourceById.get(cited.sourceId)
        expect(source, `unknown source ${cited.sourceId}`).toBeDefined()
        expect(['cpic-guideline', 'fda-label']).toContain(source?.kind)
      }
    })

    test(`${rule.id}: says where in the source and when it was opened`, () => {
      for (const cited of rule.sources) {
        expect(cited.where.trim().length).toBeGreaterThan(0)
        expect(cited.openedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      }
    })

    // The card shows "cardWhere", not "where". "where" holds notes for reviewers, which can quote
    // the source's dose wording. "cardWhere" is only a place: no notes in brackets, no dose words.
    test(`${rule.id}: has a short place in the source for the card, with no dose wording`, () => {
      for (const cited of rule.sources) {
        expect(cited.cardWhere.trim().length, cited.sourceId).toBeGreaterThan(0)
        // "\*\d+\/\*" catches genotype codes such as "*1/*3", but not the gene name "HLA-B*57:01".
        expect(cited.cardWhere, cited.sourceId).not.toMatch(/dose|dosing|[()[\]]|\*\d+\/\*/i)
      }
    })

    test(`${rule.id}: only a person can mark it verified`, () => {
      // A verified rule must say who checked it and when. A draft must not.
      if (rule.verified) {
        expect(typeof rule.verifiedBy).toBe('string')
        expect(rule.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      } else {
        expect(rule.verifiedBy).toBeNull()
        expect(rule.verifiedOn).toBeNull()
      }
    })

    test(`${rule.id}: has a known result type`, () => {
      expect(RESULT_TYPES).toContain(rule.resultType)
    })
  }
})

// ---------- Risk 3: the logic misses an edge case ----------

// Every possible set of gene results for a medicine, for example
// [{ CYP2C9: 'poor-metabolizer', VKORC1: 'aa' }, ...] for warfarin.
function allCombinations(geneIds: string[]): Record<string, string>[] {
  let combos: Record<string, string>[] = [{}]
  for (const geneId of geneIds) {
    const gene = genes.find((g) => g.id === geneId)
    if (!gene) throw new Error(`unknown gene ${geneId}`)
    combos = combos.flatMap((combo) => gene.terms.map((term) => ({ ...combo, [geneId]: term.id })))
  }
  return combos
}

describe('each medicine and result matches exactly one rule', () => {
  for (const medicine of medicines) {
    test(`${medicine.id}: no gap and no overlap`, () => {
      const medicineRules = rules.filter((r) => r.medicineId === medicine.id)
      for (const combo of allCombinations(medicine.geneIds)) {
        // A rule matches when every one of its conditions accepts the patient's term.
        const matches = medicineRules.filter((rule) =>
          rule.conditions.every((c) => c.termIds.includes(combo[c.geneId])),
        )
        expect(matches.map((r) => r.id), JSON.stringify(combo)).toHaveLength(1)
      }
    })
  }
})

// ---------- Risk 4: made-up data only ----------

const ALLOWED_PATIENT_FIELDS = ['id', 'name', 'shows', 'geneResults']

describe('patients are made up', () => {
  for (const patient of patients) {
    test(`${patient.id}: has a clearly fake name and no personal details`, () => {
      expect(patient.name).toMatch(/^Demo Patient [A-Z]$/)
      for (const field of Object.keys(patient)) {
        expect(ALLOWED_PATIENT_FIELDS).toContain(field)
      }
    })

    test(`${patient.id}: every gene result is a known term or empty`, () => {
      for (const gene of genes) {
        const result = (patient.geneResults as Record<string, string | null>)[gene.id]
        // null means "no data". undefined would mean the gene was forgotten.
        expect(result, `${gene.id} missing`).not.toBeUndefined()
        if (result !== null) {
          expect(gene.terms.map((t) => t.id)).toContain(result)
        }
      }
    })
  }
})
