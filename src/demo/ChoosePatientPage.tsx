import { Link } from 'react-router'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import { fillTemplate } from './fillTemplate.ts'
import { countGeneResults, totalGenes } from './geneCount.ts'

const text = messages.choosePatient

// The first demo screen: five made-up patients in a list, one row each.
function ChoosePatientPage() {
  return (
    <>
      <h1>{text.heading}</h1>
      <p className="mb-4 max-w-2xl text-ink-muted">{text.intro}</p>
      {/* The "do not enter real results" note sits just above the list. */}
      <p className="mb-6 max-w-2xl font-bold">{messages.notices.noRealResults}</p>

      {/* A white bordered list. "divide-y" draws the line between rows. */}
      <ul
        aria-label={text.listLabel}
        className="m-0 list-none divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface p-0"
      >
        {patients.map((patient) => {
          // The patient letter is the last character of the name ("Demo Patient A" gives "A").
          const letter = patient.name.slice(-1)

          return (
            // The left edge is always 4px wide and see-through, so showing it on
            // hover or focus changes only its color. Nothing moves.
            <li
              key={patient.id}
              className="flex flex-col gap-2 border-l-4 border-l-transparent px-4 py-4 hover:border-l-pine hover:bg-page-bg focus-within:border-l-pine focus-within:bg-page-bg md:grid md:grid-cols-[11rem_1fr_10rem_auto] md:items-center md:gap-6 md:px-6"
            >
              <span className="text-lg font-bold">{patient.name}</span>
              <span className="text-ink-muted">{patient.shows}</span>
              {/* Plain text only: no color, icon or warning, even when results are missing. */}
              <span className="text-ink-muted">
                {fillTemplate(text.countTemplate, { count: countGeneResults(patient), total: totalGenes })}
              </span>
              {/* Full width on a phone, button width on a laptop. The aria-label
                  starts with the visible words and adds the full name for screen readers. */}
              <Link
                to={`/demo/patient/${patient.id}`}
                aria-label={fillTemplate(text.buttonLabelTemplate, { letter, name: patient.name })}
                className="mt-2 block rounded-md border-2 border-pine px-4 py-2 text-center font-bold text-pine no-underline hover:bg-pine hover:text-surface md:mt-0"
              >
                {fillTemplate(text.buttonTemplate, { letter })}
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default ChoosePatientPage
