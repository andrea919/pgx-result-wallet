// Tests for the doctor summary: the checked list, and what each row of the printed page says.
import { describe, expect, test } from 'vitest'
import type { GeneResults } from '../demo/checkMedicine.ts'
import { addCheck, cardFor, checkKey, geneRows, hasDraftRule, medicineRow } from '../demo/summary.ts'
import genes from '../data/genes.json'
import medicines from '../data/medicines.json'
import messages from '../data/messages.json'
import patients from '../data/patients.json'

// Finds a patient's results by the letter at the end of the name.
const resultsOf = (letter: string) => patients.find((p) => p.name.endsWith(letter))!.geneResults as GeneResults

describe('the checked list', () => {
  test('keeps the order checked', () => {
    let list: string[] = []
    list = addCheck(list, 'warfarin')
    list = addCheck(list, 'clopidogrel')
    expect(list).toEqual(['warfarin', 'clopidogrel'])
  })

  test('adds a medicine once, whatever name was typed', () => {
    let list = addCheck([], 'clopidogrel')
    list = addCheck(list, 'Plavix')
    list = addCheck(list, '  CLOPIDOGREL ')
    expect(list).toEqual(['clopidogrel'])
  })

  test('adds a medicine not in the demo once, ignoring capitals and spaces', () => {
    let list = addCheck([], 'ibuprofen')
    list = addCheck(list, '  Ibuprofen  ')
    expect(list).toEqual(['ibuprofen'])
    expect(checkKey('Ibuprofen')).toBe(checkKey('ibuprofen'))
  })

  test('ignores an empty check', () => {
    expect(addCheck([], '   ')).toEqual([])
  })
})

describe('gene results on the summary', () => {
  test('always lists all six genes, in the order of genes.json', () => {
    for (const patient of patients) {
      const rows = geneRows(patient.geneResults as GeneResults)
      expect(rows.map((r) => r.name)).toEqual(genes.map((g) => g.name))
    }
  })

  test('a missing result reads "No result", never a normal result', () => {
    const rows = geneRows(resultsOf('E'))
    const vkorc1 = rows.find((r) => r.name === 'VKORC1')!
    expect(vkorc1.missing).toBe(true)
    expect(vkorc1.result).toBe(messages.patientPage.noResultLabel)
    expect(rows.filter((r) => r.missing).map((r) => r.name)).toEqual(['VKORC1', 'DPYD'])
  })
})

describe('medicine rows on the summary', () => {
  test('a rule row uses the rule’s short summary text and shows its sources', () => {
    const row = medicineRow('clopidogrel', resultsOf('B'))
    expect(row.look).toBe('relevant')
    expect(row.text.length).toBeGreaterThan(0)
    expect(row.sources.length).toBeGreaterThan(0)
    expect(row.noSource).toBeNull()
  })

  test('every "typical" and "not in this demo" row carries the not-safe line', () => {
    for (const patient of patients) {
      const results = patient.geneResults as GeneResults
      for (const name of [...medicines.map((m) => m.name), 'ibuprofen']) {
        const row = medicineRow(name, results)
        if (row.look === 'typical' || row.look === 'notInDemo') expect(row.notSafe).toBe(true)
      }
    }
  })

  test('a medicine with a missing gene is "No result", with no rule source', () => {
    const row = medicineRow('warfarin', resultsOf('E'))
    expect(row.look).toBe('noData')
    expect(row.label).toBe(messages.noData.summaryLabel)
    expect(row.text).toContain('VKORC1')
    expect(row.sources).toEqual([])
    expect(row.noSource).not.toBeNull()
  })

  test('a medicine not in the demo shows what was searched', () => {
    const row = medicineRow('ibuprofen', resultsOf('A'))
    expect(row.look).toBe('notInDemo')
    expect(row.text).toContain('ibuprofen')
  })

  test('no row is left with a {placeholder} in its text', () => {
    for (const patient of patients) {
      const results = patient.geneResults as GeneResults
      for (const name of [...medicines.map((m) => m.name), 'ibuprofen']) {
        const row = medicineRow(name, results)
        expect(`${row.basedOn} ${row.text} ${row.sources.join(' ')}`).not.toMatch(/\{\w+\}/)
      }
    }
  })

  test('every rule row, for every patient and medicine, has a source line with the date opened', () => {
    for (const patient of patients) {
      const results = patient.geneResults as GeneResults
      for (const m of medicines) {
        const row = medicineRow(m.name, results)
        if (row.noSource !== null) continue
        expect(row.sources.length).toBeGreaterThan(0)
        for (const line of row.sources) expect(line).toMatch(/\b[A-Z][a-z]{2} \d{1,2}, \d{4}\./)
      }
    }
  })

  test('"No result" and "can’t be shown" rows are never labeled as a typical response', () => {
    const rows = [medicineRow('warfarin', resultsOf('E')), medicineRow('capecitabine', resultsOf('E'))]
    for (const row of rows) {
      expect(row.look).not.toBe('typical')
      expect(row.notSafe).toBe(false)
    }
  })

  test('the summary’s own not-safe line says the medicine is not shown to be safe', () => {
    expect(messages.summary.notSafe).toMatch(/does not mean .* safe/i)
  })

  test('the draft note shows only while a checked rule is not verified', () => {
    // Rules get verified one by one, so the test picks its medicines from the data
    // instead of naming them: one whose rule for Demo Patient B is still a draft, and one already verified.
    const results = resultsOf('B')
    const ruleOf = (name: string) => {
      const card = cardFor(name, results)
      return card.kind === 'rule' ? card.rule : null
    }
    const names = medicines.map((m) => m.name)
    const draft = names.find((n) => ruleOf(n)?.verified === false)
    const verified = names.find((n) => ruleOf(n)?.verified === true)
    // At least one half must run, so the test never passes while checking nothing.
    expect(draft ?? verified).toBeDefined()
    if (draft) expect(hasDraftRule([draft], results)).toBe(true)
    if (verified) expect(hasDraftRule([verified], results)).toBe(false)
    // A medicine outside the demo has no rule, so it never brings the draft note.
    expect(hasDraftRule(['ibuprofen'], results)).toBe(false)
  })
})
