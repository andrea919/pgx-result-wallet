import genes from '../data/genes.json'
import messages from '../data/messages.json'
import type { GeneResults } from './checkMedicine.ts'
import { fillTemplate } from './fillTemplate.ts'
import LookIcon, { type Look } from './LookIcon.tsx'
import { geneRows, hasDraftRule, medicineRow } from './summary.ts'

const text = messages.summary

// On paper there is no color, so each look has its own border as well as its icon and label.
const BADGE_BORDER: Record<Look, string> = {
  relevant: 'border-[2.5px] border-solid',
  caution: 'border-2 border-solid',
  typical: 'border border-solid',
  noData: 'border-2 border-dashed',
  notInDemo: 'border border-solid',
  failSafe: 'border-[3px] border-double',
}

type Props = { patientName: string; results: GeneResults; names: string[]; preparedOn: string }

// The printed doctor summary: one US letter page, black and white (01-ui-design.md, "Doctor summary, printed").
// Gene results first (all six, "No result" where one is missing), then only the medicines checked.
// All the wording comes from src/data/. This component only puts it in place.
function SummarySheet({ patientName, results, names, preparedOn }: Props) {
  const geneList = geneRows(results)
  const withResult = geneList.filter((g) => !g.missing).length
  const medicines = names.map((name) => medicineRow(name, results))

  return (
    <article className="summary-sheet mx-auto flex w-full max-w-[816px] flex-col bg-white px-5 pt-8 pb-6 text-[0.9375rem] leading-[1.38] text-black sm:px-13 print:max-w-none print:p-0">
      <header className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <div>
          <h1 className="m-0 text-[1.6875rem] leading-tight text-black">{text.title}</h1>
          <p className="mt-1 mb-0 text-base">{fillTemplate(text.intro, { patient: patientName, date: preparedOn })}</p>
          {/* The notice opens the page, so it is on page one even when the list runs onto a second page.
              One bold line, not a big box (Nov 9, 2026). */}
          <p className="mt-1 mb-0 text-base font-bold">{messages.notices.summaryWarning}</p>
        </div>
        <span className="text-[0.8125rem] font-bold">{text.appName}</span>
      </header>

      <SectionHeading title={text.genesHeading} note={fillTemplate(text.geneCount, { count: withResult, total: genes.length })} />
      {/* Two columns on wider screens and on paper, so the six genes take three rows. */}
      <dl className="m-0 grid grid-cols-1 gap-x-7 sm:grid-cols-2 print:grid-cols-2">
        {geneList.map((g) => (
          <div key={g.name} className="grid grid-cols-[6.5rem_1fr] gap-x-2.5 border-b border-black/40 py-1">
            <dt className="font-bold">{g.name}</dt>
            <dd className="m-0">
              <span className={g.missing ? 'italic underline decoration-dashed underline-offset-[3px]' : ''}>{g.result}</span>
              {/* A doctor knows what a result means. Only a missing result gets a line, so it is not read as normal. */}
              {g.missing && <span className="block text-[0.8125rem]">{g.meaning}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <SectionHeading title={text.medicinesHeading} note={text.medicinesNote} />
      <ol className="m-0 list-none p-0">
        {medicines.map((m) => (
          // break-inside-avoid: a medicine is never split across two sheets of paper.
          <li key={m.key} className="border-b border-black/40 py-1.5 break-inside-avoid [overflow-wrap:anywhere]">
            <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border-black py-px pr-2.5 pl-1.5 text-[0.8125rem] leading-normal font-bold ${BADGE_BORDER[m.look]}`}
              >
                <LookIcon look={m.look} size={15} />
                {m.label}
              </span>
              <b className="text-base">{m.name}</b>
              <span className="text-[0.875rem]">· {m.basedOn}</span>
            </p>
            <p className="mt-0.5 mb-0 text-[0.875rem] leading-[1.32]">
              {m.text}
              {/* "Typical" and "not in this demo" never appear without the not-safe line (CLAUDE.md). */}
              {/* The doctor reads this page, so the line says "this patient", not "you". */}
              {m.notSafe && <b> {text.notSafe}</b>}
            </p>
            <p className="mt-0.5 mb-0 text-[0.78125rem]">
              {m.sources.length > 0 ? `${messages.sourceLine.sourceLabel} ${m.sources.join(' ')}` : m.noSource}
            </p>
          </li>
        ))}
      </ol>

      <p className="mt-3.5 mb-0 text-[0.84375rem]">{text.footnote}</p>

      {/* The notice stays on paper too: the page can travel without the app around it (DESIGN.md). */}
      <footer className="mt-4 border-t border-black pt-2.5 text-[0.75rem]">
        <b>{messages.notices.summaryWarning}</b>
        {hasDraftRule(names, results) && <> {messages.notices.draftRule}</>}
      </footer>
    </article>
  )
}

function SectionHeading({ title, note }: { title: string; note: string }) {
  return (
    <h2 className="mt-4.5 mb-0 flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-black pb-1 text-[1.0625rem]">
      {title}
      <span className="text-[0.8125rem] font-normal">{note}</span>
    </h2>
  )
}

export default SummarySheet
