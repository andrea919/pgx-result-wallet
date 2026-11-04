// The medicine check: find a medicine by what the person typed, then find the card to show.
// Plain functions with no React in them, so a test can check every case.
// The steps follow the flowchart in docs/design/01-ui-design.md ("What happens when a medicine is checked").
import medicines from '../data/medicines.json'
import messages from '../data/messages.json'
import rules from '../data/rules.json'

export type Medicine = (typeof medicines)[number]
export type Rule = (typeof rules)[number]

// A gene with no result is null.
export type GeneResults = Record<string, string | null>

// What the card shows for one medicine and one patient.
export type CheckResult =
  | { kind: 'rule'; rule: Rule }
  | { kind: 'noData'; missingGeneIds: string[] }
  | { kind: 'failSafe' }

// Everything the result card needs. "notInDemo" has no medicine, only the text that was searched.
export type CardInput =
  | { kind: 'rule'; medicine: Medicine; rule: Rule }
  | { kind: 'noData'; medicine: Medicine; missingGeneIds: string[] }
  | { kind: 'failSafe'; medicine: Medicine }
  | { kind: 'notInDemo'; searched: string }

// The seven medicine names, in the order of medicines.json. Shown as suggestions.
export const medicineNames = medicines.map((m) => m.name)

// Finds a medicine by its name or one of its other names (Plavix, Jantoven, ...).
// Capitals and extra spaces don't matter. There is no guessing: "warfrin" finds nothing.
export function findMedicine(text: string): Medicine | null {
  // Trim the ends and turn any run of spaces inside into one space.
  const wanted = text.trim().replace(/\s+/g, ' ').toLowerCase()
  if (wanted === '') return null
  const names = (m: Medicine) => [m.name, ...m.otherNames.map((o) => o.name)].map((n) => n.toLowerCase())
  return medicines.find((m) => names(m).includes(wanted)) ?? null
}

export function checkMedicine(medicine: Medicine, results: GeneResults): CheckResult {
  // 1. Any gene the medicine depends on with no result gives "no data".
  //    For warfarin, one missing gene is enough: the card never answers from the other gene alone.
  const missingGeneIds = medicine.geneIds.filter((geneId) => (results[geneId] ?? null) === null)
  if (missingGeneIds.length > 0) return { kind: 'noData', missingGeneIds }

  // 2. A rule matches when every one of its conditions accepts the patient's result.
  const matches = rules.filter(
    (rule) =>
      rule.medicineId === medicine.id &&
      rule.conditions.every((c) => c.termIds.includes(results[c.geneId] as string)),
  )

  // 3. Exactly one rule must match. No rule, or two rules, is a data fault:
  //    the card shows nothing instead of guessing.
  return matches.length === 1 ? { kind: 'rule', rule: matches[0] } : { kind: 'failSafe' }
}

// Whether the card shows the bold "This does not mean the medicine is safe" line.
// It must show on every "typical response expected" and "not in this demo" card (CLAUDE.md).
// For a rule, the data flag and the result type are both checked, so a wrong flag can't hide the line.
export function showsNotSafeLine(card: CardInput): boolean {
  if (card.kind === 'notInDemo') return messages.notInDemo.showNotSafeLine
  if (card.kind === 'rule') return card.rule.showNotSafeLine || card.rule.resultType === 'typical'
  return false
}
