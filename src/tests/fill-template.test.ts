// Tests for the small helper that fills {placeholders} in wording templates.
import { describe, expect, test } from 'vitest'
import { fillTemplate } from '../demo/fillTemplate.ts'

describe('fillTemplate', () => {
  test('replaces each placeholder', () => {
    expect(fillTemplate('{count} of {total} genes', { count: 4, total: 6 })).toBe('4 of 6 genes')
  })

  test('leaves an unknown placeholder as it is', () => {
    expect(fillTemplate('Choose patient {letter}', {})).toBe('Choose patient {letter}')
  })
})
