// The medicines checked so far, shared by the patient page and the summary page.
// It lives in memory only (no browser storage), so a reload clears it (PRODUCT.md).
import { createContext, useContext } from 'react'

export type Checked = {
  // The patient the list belongs to. Checking a medicine for another patient starts a new list.
  patientId: string | null
  names: string[]
  add: (patientId: string, name: string) => void
}

export const CheckedContext = createContext<Checked>({ patientId: null, names: [], add: () => {} })

// The checks for one patient, in the order checked. Empty for any other patient.
export function useChecked(patientId: string) {
  const checked = useContext(CheckedContext)
  const names = checked.patientId === patientId ? checked.names : []
  return { names, add: (name: string) => checked.add(patientId, name) }
}
