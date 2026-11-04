// Tests for the medicine check: finding a medicine, and which card it gives.
import { describe, expect, test } from 'vitest'
import { checkMedicine, findMedicine, showsNotSafeLine, type GeneResults } from '../demo/checkMedicine.ts'
import genes from '../data/genes.json'
import medicines from '../data/medicines.json'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import rules from '../data/rules.json'

// Finds a patient's results by the letter at the end of the name.
const resultsOf = (letter: string) => patients.find((p) => p.name.endsWith(letter))!.geneResults as GeneResults
const medicine = (id: string) => medicines.find((m) => m.id === id)!

describe('finding a medicine', () => {
  test('by its name, with any capitals and spaces', () => {
    expect(findMedicine('clopidogrel')?.id).toBe('clopidogrel')
    expect(findMedicine('  WARFARIN ')?.id).toBe('warfarin')
  })

  test('by another name from its label', () => {
    expect(findMedicine('Plavix')?.id).toBe('clopidogrel')
    expect(findMedicine('warfarin sodium')?.id).toBe('warfarin')
    expect(findMedicine('warfarin   sodium')?.id).toBe('warfarin')
  })

  test('a medicine not in the demo, a misspelling or nothing finds nothing', () => {
    expect(findMedicine('aspirin')).toBeNull()
    expect(findMedicine('warfrin')).toBeNull()
    expect(findMedicine('   ')).toBeNull()
  })
})

describe('the not-safe line', () => {
  const rule = (type: string) => rules.find((r) => r.resultType === type)!
  const clopidogrel = medicine('clopidogrel')

  test('shows on every typical card and on "not in this demo"', () => {
    for (const r of rules.filter((x) => x.resultType === 'typical')) {
      expect(showsNotSafeLine({ kind: 'rule', medicine: clopidogrel, rule: r }), r.id).toBe(true)
    }
    expect(showsNotSafeLine({ kind: 'notInDemo', searched: 'aspirin' })).toBe(true)
  })

  test('does not show on caution, relevant, no data or the fail-safe card', () => {
    expect(showsNotSafeLine({ kind: 'rule', medicine: clopidogrel, rule: rule('caution') })).toBe(false)
    expect(showsNotSafeLine({ kind: 'rule', medicine: clopidogrel, rule: rule('relevant') })).toBe(false)
    expect(showsNotSafeLine({ kind: 'noData', medicine: clopidogrel, missingGeneIds: ['CYP2C19'] })).toBe(false)
    expect(showsNotSafeLine({ kind: 'failSafe', medicine: clopidogrel })).toBe(false)
  })

  test('a typical rule shows the line even if its data flag were wrong', () => {
    const broken = { ...rule('typical'), showNotSafeLine: false }
    expect(showsNotSafeLine({ kind: 'rule', medicine: clopidogrel, rule: broken })).toBe(true)
  })
})

describe('"Words on this card"', () => {
  test('every word a rule lists has a name and a definition', () => {
    for (const rule of rules) {
      for (const id of rule.glossaryTerms) {
        expect(messages.medicineCheck.glossaryNames, `${rule.id}: ${id}`).toHaveProperty(id)
        expect(messages.glossary, `${rule.id}: ${id}`).toHaveProperty(id)
      }
    }
  })
})

describe('which card a check gives', () => {
  test('Patient B, clopidogrel: the relevant rule for a poor metabolizer', () => {
    const result = checkMedicine(medicine('clopidogrel'), resultsOf('B'))
    expect(result.kind === 'rule' && result.rule.id).toBe('clopidogrel-cyp2c19-poor')
  })

  test('Patient A, abacavir: typical, with the not-safe line', () => {
    const result = checkMedicine(medicine('abacavir'), resultsOf('A'))
    expect(result.kind === 'rule' && result.rule.resultType).toBe('typical')
    expect(result.kind === 'rule' && result.rule.showNotSafeLine).toBe(true)
  })

  test('Patient E, warfarin: no data, naming VKORC1 only', () => {
    expect(checkMedicine(medicine('warfarin'), resultsOf('E'))).toEqual({ kind: 'noData', missingGeneIds: ['VKORC1'] })
  })

  test('Patient E, capecitabine: no data, naming DPYD', () => {
    expect(checkMedicine(medicine('capecitabine'), resultsOf('E'))).toEqual({ kind: 'noData', missingGeneIds: ['DPYD'] })
  })

  test('warfarin with both genes missing names both', () => {
    const result = checkMedicine(medicine('warfarin'), { CYP2C9: null, VKORC1: null })
    expect(result).toEqual({ kind: 'noData', missingGeneIds: ['CYP2C9', 'VKORC1'] })
  })

  test('a result term no rule knows gives the fail-safe card, never a guess', () => {
    expect(checkMedicine(medicine('codeine'), { CYP2D6: 'indeterminate' })).toEqual({ kind: 'failSafe' })
  })

  test('any missing gene a medicine needs gives no data, naming that gene', () => {
    for (const m of medicines) {
      for (const missing of m.geneIds) {
        // Start from Patient A (every result on file), then remove one gene.
        const results = { ...resultsOf('A'), [missing]: null }
        expect(checkMedicine(m, results), `${m.id} without ${missing}`).toEqual({ kind: 'noData', missingGeneIds: [missing] })
      }
    }
  })

  test('every term a rule uses exists for its gene, so the card can always name it', () => {
    for (const rule of rules) {
      for (const condition of rule.conditions) {
        const termIds = genes.find((g) => g.id === condition.geneId)!.terms.map((t) => t.id)
        for (const id of condition.termIds) expect(termIds, `${rule.id}: ${id}`).toContain(id)
      }
    }
  })

  test('no demo patient reaches the fail-safe card with any medicine', () => {
    for (const p of patients) {
      for (const m of medicines) {
        expect(checkMedicine(m, p.geneResults as GeneResults).kind, `${p.id} ${m.id}`).not.toBe('failSafe')
      }
    }
  })
})
