import { useState } from 'react'
import { Link, useParams } from 'react-router'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import { PrinterIcon } from './CheckedBar.tsx'
import DoctorBox from './DoctorBox.tsx'
import { fillTemplate } from './fillTemplate.ts'
import { questionGroups } from './questions.ts'
import QuestionsSheet from './QuestionsSheet.tsx'

const text = messages.doctorQuestions

// Questions for your doctor (#/demo/patient/<id>/questions). Design: 01-ui-design.md, "Questions for your doctor".
// The person ticks the questions they want, can add their own, and prints them.
// Questions only: the page never answers them. All the wording is in messages.json (doctorQuestions).
// The choices live in this component's state only: no browser storage, and leaving the page clears them.
function QuestionsPage() {
  const { patientId } = useParams()
  const patient = patients.find((p) => p.id === patientId)
  // Hooks come before the "not found" check: React needs them in the same order every time.
  const [chosen, setChosen] = useState<Record<string, boolean>>({})
  const [own, setOwn] = useState<string[]>([])
  const [draft, setDraft] = useState('')

  if (!patient) {
    return (
      <>
        <h1>{messages.patientPage.notFound}</h1>
        <p>
          <Link to="/demo">{messages.patientPage.backToList}</Link>
        </p>
      </>
    )
  }

  const groups = questionGroups(patient.geneResults as Record<string, string | null>)
  // The chosen questions in page order. The person's own questions come last.
  const picked = groups.flatMap((g) => g.questions.filter((q) => chosen[q.key]))
  const count = picked.length + own.length
  const empty = count === 0

  function toggle(key: string) {
    setChosen((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function addOwn() {
    const question = draft.trim()
    if (question === '') return
    setOwn((prev) => [...prev, question])
    setDraft('')
  }

  // Today's date, for "Prepared Dec 2, 2026" on the printed page.
  const preparedOn = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <>
      {/* The screen page. Hidden on paper, where only the sheet below is printed. */}
      <div className="print:hidden">
        <Link to={`/demo/patient/${patient.id}`} className="inline-flex items-center gap-1.5 py-1.5">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
          {fillTemplate(text.backTo, { patient: patient.name })}
        </Link>
        <h1 className="mt-1 mb-0 text-3xl leading-tight text-pine-deep md:text-[2.5rem] md:leading-[1.12]">{text.heading}</h1>
        <p className="mt-2.5 mb-0 max-w-[40em] text-[1.125rem]">{text.intro}</p>
        <p className="mt-4 mb-0 flex max-w-[46em] items-start gap-2.5 rounded-[10px] border border-border bg-surface px-4 py-3">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="mt-px shrink-0 text-pine">
            <circle cx="12" cy="12" r="9" />
            <line x1="12" y1="11" x2="12" y2="16" />
            <circle cx="12" cy="7.5" r="0.6" fill="currentColor" />
          </svg>
          {text.notice}
        </p>
        {/* "Metabolizer" is explained once, before the first result that uses it, as on the patient page. */}
        <p className="mt-4 mb-0 max-w-[46em]">{messages.glossary.metabolizer}</p>

        {/* Two columns from "lg" up: the questions on the left, the person's list on the right.
            On a phone they stack in that order, so the questions come first. */}
        <div className="mt-7 grid items-start gap-7 lg:grid-cols-[1.6fr_1fr]">
          <div className="flex min-w-0 flex-col gap-4.5">
            {groups.map((group) => (
              <section key={group.key} aria-labelledby={`group-${group.key}`} className="rounded-2xl border border-border bg-surface px-4 py-5 md:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 id={`group-${group.key}`} className="m-0 text-[1.3125rem]">
                    {group.title}
                  </h2>
                  {/* Dark text, never colored: the result must not read as good or bad. "No result" is in italics. */}
                  {group.result && <span className={group.missing ? 'text-no-data-gray italic' : 'font-bold'}>{group.result}</span>}
                </div>
                {group.result === null && <p className="mt-1 mb-0 text-ink-muted">{text.startHint}</p>}
                {/* The same plain line as on the patient page. A missing result says it is not good news. */}
                {group.plain && <p className="mt-1 mb-0">{group.plain}</p>}
                {group.medicines.length > 0 && (
                  <p className="mt-1 mb-0 text-ink-muted">
                    {text.medicinesLabel} {group.medicines.join(', ')}
                  </p>
                )}

                <ul className="mt-3.5 mb-0 flex list-none flex-col gap-2 p-0">
                  {group.questions.map((q) => (
                    <li key={q.key}>
                      {/* The whole row is the label, so a click anywhere on it ticks the box. A chosen row gets a pine border. */}
                      <label
                        className={`flex cursor-pointer items-start gap-3 rounded-[10px] border px-3 py-2.5 focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-pine ${
                          chosen[q.key] ? 'border-pine bg-page-bg' : 'border-border bg-surface'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={!!chosen[q.key]}
                          onChange={() => toggle(q.key)}
                          className="mt-0.5 size-5.5 shrink-0 cursor-pointer accent-pine"
                        />
                        <span>
                          {q.text}
                          {q.notSafe && <b className="mt-1 block">{messages.notSafe.text}</b>}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <aside aria-labelledby="mine-heading" className="min-w-0">
            <div className="rounded-2xl border border-border bg-surface px-4 py-5 md:px-6">
              <h2 id="mine-heading" className="m-0 text-[1.3125rem]">
                {text.mineHeading} <span className="font-normal text-ink-muted">({count})</span>
              </h2>
              {empty ? (
                <p id="mine-empty" className="mt-2 mb-0 text-ink-muted">
                  {text.mineEmpty}
                </p>
              ) : (
                <ol className="mt-2.5 mb-0 flex list-decimal flex-col gap-1.5 pl-5.5">
                  {picked.map((q) => (
                    <li key={q.key}>
                      {q.text}
                      {q.notSafe && <b className="block text-[0.9375rem]">{messages.notSafe.text}</b>}
                    </li>
                  ))}
                  {own.map((question, i) => (
                    <li key={`own-${i}`}>{question}</li>
                  ))}
                </ol>
              )}

              <label htmlFor="own-q" className="mt-4.5 block font-bold">
                {text.ownLabel}
              </label>
              {/* A form, so Enter adds the question. Nothing is sent anywhere: submit is stopped and handled here. */}
              <form
                className="mt-1.5 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  addOwn()
                }}
              >
                <input
                  id="own-q"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={text.ownPlaceholder}
                  maxLength={160}
                  autoComplete="off"
                  aria-describedby="own-q-hint"
                  className="min-h-11.5 min-w-0 flex-1 rounded-[10px] border-2 border-scale-point bg-surface px-3 py-2.5 focus:border-pine"
                />
                <button type="submit" className="min-h-11.5 cursor-pointer rounded-[10px] border-2 border-pine bg-surface px-4 font-bold text-pine">
                  {text.ownAdd}
                </button>
              </form>
              <p id="own-q-hint" className="mt-1.5 mb-0 text-[0.9375rem] font-bold">
                {text.ownPrivacy}
              </p>

              {/* The browser's own print window, as for the doctor summary. Disabled while the list is empty. */}
              <button
                type="button"
                disabled={empty}
                aria-describedby={empty ? 'mine-empty' : undefined}
                onClick={() => window.print()}
                className={`mt-4.5 inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-[10px] text-[1.125rem] font-bold ${
                  empty ? 'cursor-not-allowed border border-dashed border-dashed-border bg-page-bg text-ink-muted' : 'cursor-pointer bg-pine text-surface'
                }`}
              >
                <PrinterIcon />
                {text.printButton}
              </button>
              <p className="mt-2 mb-0 text-[0.9375rem] text-ink-muted">{text.printHint}</p>
            </div>

            <DoctorBox />
          </aside>
        </div>
      </div>

      {/* The printed page: only the chosen questions. Shown on paper only. */}
      {!empty && (
        <div className="hidden print:block">
          <QuestionsSheet patientName={patient.name} groups={groups} chosen={chosen} own={own} preparedOn={preparedOn} />
        </div>
      )}
    </>
  )
}

export default QuestionsPage
