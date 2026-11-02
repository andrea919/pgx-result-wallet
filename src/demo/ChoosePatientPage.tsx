import { Link } from 'react-router'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import { fillTemplate } from './fillTemplate.ts'
import { countGeneResults, totalGenes } from './geneCount.ts'

const text = messages.choosePatient

// The first demo screen: five made-up patients in a list. The whole row is one link.
function ChoosePatientPage() {
  return (
    <div className="mx-auto max-w-4xl md:pt-8 md:pb-12">
      <h1 className="mb-0 text-3xl leading-tight md:text-[2.75rem] md:leading-[1.1]">{text.heading}</h1>
      <p className="mt-3.5 mb-0 max-w-[38em] text-[1.1875rem]">{text.intro}</p>

      {/* The "do not enter real results" note: an info icon and plain text in a bordered box.
          (The safety tint is kept for the doctor box only, so this box is white.) */}
      <p className="mt-5.5 mb-0 flex items-start gap-2.5 rounded-[10px] border border-border bg-surface px-4 py-3.5 text-[1rem]">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          className="mt-px shrink-0 text-pine"
        >
          <circle cx="12" cy="12" r="9" />
          <line x1="12" y1="11" x2="12" y2="16" />
          <circle cx="12" cy="7.5" r="0.6" fill="currentColor" />
        </svg>
        {messages.notices.noRealResults}
      </p>

      {/* A white bordered list. "divide-y" draws the line between rows. */}
      <ul
        aria-label={text.listLabel}
        className="m-0 mt-9 list-none divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface p-0"
      >
        {patients.map((patient) => {
          // The patient letter is the last character of the name ("Demo Patient A" gives "A").
          const letter = patient.name.slice(-1)

          return (
            <li key={patient.id}>
              {/* The whole row is the link. On a phone the row is a small grid: letter, text, arrow,
                  with the count under the text. From "md" up it is one line. The focus outline is
                  drawn inside the row, because the list would cut off an outside outline. */}
              <Link
                to={`/demo/patient/${patient.id}`}
                className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-4 text-ink no-underline hover:bg-page-bg focus-visible:outline-offset-[-3px] md:flex md:gap-x-5 md:px-7 md:py-5.5"
              >
                {/* The letter badge is decoration. The name below already says it. */}
                <span
                  aria-hidden="true"
                  className="row-span-2 flex size-[52px] shrink-0 items-center justify-center self-center rounded-xl border border-border bg-page-bg text-[1.375rem] font-bold text-pine-deep md:row-span-1"
                >
                  {letter}
                </span>
                <span className="min-w-0 md:flex-1">
                  <span className="block text-xl font-bold">
                    {/* Hidden from the eye, read by a screen reader: "Choose Demo Patient A". */}
                    <span className="sr-only">{text.chooseLabel} </span>
                    {patient.name}
                  </span>
                  <span className="block text-ink-muted">
                    {text.showsLabel} {patient.shows}
                  </span>
                </span>
                {/* Plain text only: no color, icon or warning, even when results are missing. */}
                <span className="col-start-2 text-[1rem] text-ink-muted md:shrink-0 md:text-right md:whitespace-nowrap">
                  {fillTemplate(text.countTemplate, { count: countGeneResults(patient), total: totalGenes })}
                </span>
                {/* An arrow that shows the row can be opened. */}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="col-start-3 row-span-2 row-start-1 shrink-0 self-center text-pine md:col-auto md:row-auto"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </Link>
            </li>
          )
        })}
      </ul>

      <p className="mt-4.5 mb-0 text-[1rem] text-ink-muted">{text.memoryNote}</p>
    </div>
  )
}

export default ChoosePatientPage
