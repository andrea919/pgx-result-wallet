import { Link } from 'react-router'
import messages from '../data/messages.json'
import type { GeneResults } from './checkMedicine.ts'
import { medicineRow } from './summary.ts'

const text = messages.checkedBar

// Badge colors per look, as on the result card. The written label always goes with them.
const BADGE = {
  relevant: 'text-relevant-red bg-relevant-red/10',
  caution: 'text-caution-ochre bg-caution-ochre/10',
  typical: 'text-typical-slate bg-typical-slate/10',
  noData: 'text-no-data-gray bg-no-data-gray/10',
  notInDemo: 'text-no-data-gray bg-no-data-gray/10',
  failSafe: 'text-ink bg-ink/10',
}

type Props = { patientId: string; names: string[]; results: GeneResults }

// "Checked so far": every medicine checked for this patient, and the button to the summary.
// With nothing checked, the button is disabled and the hint says why (01-ui-design.md, "The doctor summary").
function CheckedBar({ patientId, names, results }: Props) {
  const rows = names.map((name) => medicineRow(name, results))
  const empty = rows.length === 0

  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl border border-border bg-surface px-6 py-5">
      <div className="min-w-0 flex-[1_1_18rem]">
        <h3 className="m-0 text-[1.125rem]">{text.heading}</h3>
        {empty ? (
          <p id="checked-empty-hint" className="mt-1.5 mb-0 text-ink-muted">
            {text.emptyHint}
          </p>
        ) : (
          <>
            {/* Each entry: its result type, the medicine and its short text (01-ui-design.md, "Patient page").
                A "typical" or "not in this demo" entry always has the not-safe line under it (CLAUDE.md). */}
            <ul className="m-0 mt-2 list-none divide-y divide-border p-0">
              {rows.map((row) => (
                <li key={row.key} className="py-2.5 [overflow-wrap:anywhere]">
                  <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1">
                    {/* Same label as the card on screen ("No data"). Only the paper says "No result". */}
                    <span className={`rounded-full px-2.5 py-0.5 text-[0.875rem] font-bold ${BADGE[row.look]}`}>
                      {row.look === 'noData' ? messages.resultTypes.noData.label : row.label}
                    </span>
                    <b>{row.name}</b>
                  </p>
                  <p className="mt-1 mb-0 text-[0.9375rem]">{row.text}</p>
                  {row.notSafe && <p className="mt-0.5 mb-0 text-[0.9375rem] font-bold">{messages.notSafe.text}</p>}
                </li>
              ))}
            </ul>
            <p className="mt-2 mb-0 text-[0.9375rem] text-ink-muted">{text.hint}</p>
          </>
        )}
      </div>

      {empty ? (
        // A real disabled button, linked to the hint, so a screen reader says why it does nothing.
        <button
          type="button"
          disabled
          aria-describedby="checked-empty-hint"
          className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-[10px] border border-dashed border-dashed-border bg-page-bg px-6 py-3.5 text-[1.125rem] font-bold text-ink-muted"
        >
          <PrinterIcon />
          {text.printButton}
        </button>
      ) : (
        <Link
          to={`/demo/patient/${patientId}/summary`}
          className="inline-flex items-center gap-2.5 rounded-[10px] bg-pine px-6 py-3.5 text-[1.125rem] font-bold text-surface no-underline"
        >
          <PrinterIcon />
          {text.printButton}
        </Link>
      )}
    </div>
  )
}

export function PrinterIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 9V3h10v6" />
      <rect x="3" y="9" width="18" height="8" rx="2" />
      <path d="M7 14h10v7H7z" />
    </svg>
  )
}

export default CheckedBar
