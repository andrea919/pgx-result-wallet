import { useEffect, useRef, useState, type FormEvent } from 'react'
import messages from '../data/messages.json'
import { checkMedicine, findMedicine, medicineNames, type CardInput, type GeneResults } from './checkMedicine.ts'
import CheckedBar from './CheckedBar.tsx'
import { useChecked } from './checkedContext.ts'
import ResultCard from './ResultCard.tsx'

const text = messages.medicineCheck

type Props = { patientId: string; patientName: string; results: GeneResults }

// The right column of the patient page: the search box, the seven suggestions, the result card
// and the "Checked so far" bar. Everything lives in memory, and nothing carries over between patients.
function MedicineCheck({ patientId, patientName, results }: Props) {
  // Every medicine checked for this patient, kept while going to the summary page and back.
  const { names, add } = useChecked(patientId)
  const lastChecked = names.length > 0 ? names[names.length - 1] : null
  // What is typed in the box. Coming back from the summary, it shows the last check again.
  const [query, setQuery] = useState(lastChecked ?? '')
  // The text of the last check, or null before the first one. The card is worked out from it below.
  const [checked, setChecked] = useState<string | null>(lastChecked)

  // A pick from the list inside the "not in this demo" card replaces that card, so the button
  // that had focus disappears. Focus then moves to the new card's heading, so keyboard users
  // don't land back at the top of the page. Each such pick adds 1 to focusRequests.
  const cardHeadingRef = useRef<HTMLHeadingElement>(null)
  const [focusRequests, setFocusRequests] = useState(0)
  useEffect(() => {
    if (focusRequests > 0) cardHeadingRef.current?.focus()
  }, [focusRequests])

  function runCheck(name: string) {
    if (name.trim() === '') return
    setQuery(name)
    setChecked(name.trim())
    add(name.trim())
  }

  function pickFromCard(name: string) {
    runCheck(name)
    setFocusRequests((n) => n + 1)
  }

  // The form handles both the Check button and the Enter key.
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    runCheck(query)
  }

  // Which card to show. A name the demo does not know gives "not in this demo".
  let card: CardInput | null = null
  if (checked !== null) {
    const medicine = findMedicine(checked)
    if (medicine === null) {
      card = { kind: 'notInDemo', searched: checked }
    } else {
      const result = checkMedicine(medicine, results)
      card = { ...result, medicine }
    }
  }
  const chosenMedicine = card !== null && card.kind !== 'notInDemo' ? card.medicine.name : null

  return (
    <>
      <h2 id="check-heading" className="m-0 text-3xl leading-tight text-pine-deep md:text-[2.5rem] md:leading-[1.1]">
        {text.heading}
      </h2>
      <p className="mt-2.5 mb-0 text-[1.125rem] text-ink-muted">{text.intro}</p>

      <form onSubmit={handleSubmit} className="mt-6.5">
        <label htmlFor="medicine-search" className="block text-[1.1875rem] font-bold">
          {text.searchLabel}
        </label>
        <div className="mt-2 flex gap-2.5">
          <div className="relative min-w-0 flex-1">
            {/* A search icon inside the box, on the left. */}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-muted"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16" y1="16" x2="21" y2="21" />
            </svg>
            <input
              id="medicine-search"
              type="text"
              autoComplete="off"
              maxLength={60}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={text.searchPlaceholder}
              className="min-h-14 w-full rounded-xl border-2 border-scale-point bg-surface py-3.5 pr-4 pl-12.5 text-[1.1875rem] text-ink focus:border-pine"
            />
          </div>
          <button
            type="submit"
            className="min-h-14 shrink-0 cursor-pointer rounded-xl bg-pine px-6 text-[1.125rem] font-bold text-surface"
          >
            {text.checkButton}
          </button>
        </div>
      </form>

      {/* The seven medicines in the demo. The chosen one has a pine outline (aria-pressed says so too). */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
        <span className="text-ink-muted">{text.suggestionsLabel}</span>
        {medicineNames.map((name) => {
          const chosen = name === chosenMedicine
          return (
            <button
              key={name}
              type="button"
              aria-pressed={chosen}
              onClick={() => runCheck(name)}
              className={`min-h-11 cursor-pointer rounded-full bg-surface px-4.5 py-2 ${chosen ? 'border-2 border-pine font-bold text-pine' : 'border border-scale-line text-ink'}`}
            >
              {name}
            </button>
          )
        })}
      </div>

      {/* aria-live: a screen reader reads out the new card after each check. */}
      <div aria-live="polite">
        {card !== null && (
          <ResultCard
            card={card}
            patientName={patientName}
            results={results}
            onPick={pickFromCard}
            headingRef={cardHeadingRef}
          />
        )}
      </div>

      <CheckedBar patientId={patientId} names={names} results={results} />
    </>
  )
}

export default MedicineCheck
