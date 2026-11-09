import { useState, type ReactNode } from 'react'
import { CheckedContext } from './checkedContext.ts'
import { addCheck } from './summary.ts'

// Holds the medicines checked so far for the whole demo, so they survive going to the summary page and back.
function CheckedProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ patientId: string | null; names: string[] }>({ patientId: null, names: [] })

  function add(patientId: string, name: string) {
    setState((prev) => ({
      patientId,
      // Another patient: nothing carries over (01-ui-design.md, "The patient's path").
      names: addCheck(prev.patientId === patientId ? prev.names : [], name),
    }))
  }

  return <CheckedContext.Provider value={{ ...state, add }}>{children}</CheckedContext.Provider>
}

export default CheckedProvider
