// The doctor summary: which medicines were checked, and what the printed page shows.
// Plain functions with no React in them, so a test can check every case.
// The page follows docs/design/01-ui-design.md ("Doctor summary, printed").
import genes from '../data/genes.json'
import messages from '../data/messages.json'
import sources from '../data/sources.json'
import { checkMedicine, findMedicine, showsNotSafeLine, type CardInput, type GeneResults } from './checkMedicine.ts'
import { basedOn, formatDate, geneNames } from './describe.ts'
import { fillTemplate } from './fillTemplate.ts'
import type { Look } from './LookIcon.tsx'

const text = messages.summary

// One line in "Gene results". All six genes are always listed.
export type GeneRow = { name: string; result: string; meaning: string; missing: boolean }

// One line in "Medicines checked".
export type MedicineRow = {
  key: string
  look: Look
  label: string
  name: string
  basedOn: string
  text: string
  notSafe: boolean
  // "CPIC guideline, Table 2 ... Opened Oct 27, 2026." One line per source.
  sources: string[]
  // Shown instead of sources when no rule was used.
  noSource: string | null
}

// What makes two checks "the same": the medicine, whatever name was typed (Plavix = clopidogrel).
// A name the demo does not know is compared as typed, ignoring capitals and extra spaces.
export function checkKey(name: string): string {
  const medicine = findMedicine(name)
  return medicine ? medicine.id : `other:${name.trim().replace(/\s+/g, ' ').toLowerCase()}`
}

// Adds a check to the list, in the order checked. Checking the same medicine again
// does not add it twice, and it keeps its first place.
export function addCheck(list: string[], name: string): string[] {
  const trimmed = name.trim()
  if (trimmed === '') return list
  const key = checkKey(trimmed)
  return list.some((n) => checkKey(n) === key) ? list : [...list, trimmed]
}

// Works out the card for one check, the same way the medicine check does.
export function cardFor(name: string, results: GeneResults): CardInput {
  const medicine = findMedicine(name)
  if (medicine === null) return { kind: 'notInDemo', searched: name }
  return { ...checkMedicine(medicine, results), medicine }
}

export function lookOf(card: CardInput): Look {
  return card.kind === 'rule' ? (card.rule.resultType as Look) : card.kind
}

export function geneRows(results: GeneResults): GeneRow[] {
  return genes.map((gene) => {
    const term = gene.terms.find((t) => t.id === results[gene.id])
    return term
      ? { name: gene.name, result: term.label, meaning: term.plain, missing: false }
      : { name: gene.name, result: messages.patientPage.noResultLabel, meaning: messages.patientPage.noResultPlain, missing: true }
  })
}

export function medicineRow(name: string, results: GeneResults): MedicineRow {
  const card = cardFor(name, results)
  const look = lookOf(card)
  const base = { key: checkKey(name), look, notSafe: showsNotSafeLine(card), sources: [] as string[], noSource: null }

  switch (card.kind) {
    case 'rule':
      return {
        ...base,
        label: messages.resultTypes[look as 'relevant' | 'caution' | 'typical'].label,
        name: card.medicine.name,
        basedOn: `${messages.medicineCheck.basedOnLabel} ${basedOn(card.medicine, results)}`,
        text: card.rule.summaryText,
        sources: card.rule.sources.map((s) => {
          const source = sources.find((x) => x.id === s.sourceId)!
          const kind = text.sourceKinds[source.kind as keyof typeof text.sourceKinds]
          // The year or revision tells the doctor which guideline or label it is: "CPIC guideline (2022)".
          const edition = source.published ? ` (${source.published.charAt(0).toLowerCase()}${source.published.slice(1)})` : ''
          return `${kind}${edition}, ${s.cardWhere}. ${text.openedLabel} ${formatDate(s.openedOn)}.`
        }),
      }
    case 'noData':
      return {
        ...base,
        label: messages.noData.summaryLabel,
        name: card.medicine.name,
        basedOn: `${text.needsLabel} ${geneNames(card.medicine.geneIds)}`,
        text: fillTemplate(messages.noData.summaryText, {
          medicine: card.medicine.name,
          genesMissing: geneNames(card.missingGeneIds),
        }),
        noSource: text.noSourceNoData,
      }
    case 'notInDemo':
      return {
        ...base,
        label: messages.resultTypes.notInDemo.label,
        name: `“${card.searched}”`,
        basedOn: text.notInDemoBasedOn,
        text: fillTemplate(messages.notInDemo.summaryText, { searched: card.searched }),
        noSource: text.noSourceNotInDemo,
      }
    case 'failSafe':
      return {
        ...base,
        label: messages.failSafe.label,
        name: card.medicine.name,
        basedOn: `${text.needsLabel} ${geneNames(card.medicine.geneIds)}`,
        text: fillTemplate(messages.failSafe.summaryText, { medicine: card.medicine.name }),
        noSource: text.noSourceFailSafe,
      }
  }
}

// True when any checked medicine uses a rule nobody has checked against its source yet.
export function hasDraftRule(names: string[], results: GeneResults): boolean {
  return names.some((name) => {
    const card = cardFor(name, results)
    return card.kind === 'rule' && !card.rule.verified
  })
}
