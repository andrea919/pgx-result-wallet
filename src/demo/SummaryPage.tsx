import { Link, useParams } from 'react-router'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import { PrinterIcon } from './CheckedBar.tsx'
import { useChecked } from './checkedContext.ts'
import { fillTemplate } from './fillTemplate.ts'
import SummarySheet from './SummarySheet.tsx'

const text = messages.summary

// The summary preview: the printed page shown on screen, with Print and Back.
// Only the page itself is printed: the toolbar and the demo header are hidden in print (print:hidden).
function SummaryPage() {
  const { patientId } = useParams()
  const patient = patients.find((p) => p.id === patientId)
  // Called before the "not found" check: React needs hooks in the same order every time.
  const { names } = useChecked(patientId ?? '')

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

  const backLink = (
    <Link to={`/demo/patient/${patient.id}`} className="inline-flex items-center gap-1.5 py-1.5">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 6l-6 6 6 6" />
      </svg>
      {fillTemplate(text.backTo, { patient: patient.name })}
    </Link>
  )

  // Reached by its address with nothing checked (for example after a reload): no page to print.
  if (names.length === 0) {
    return (
      <div className="max-w-2xl">
        {backLink}
        <h1 className="mt-2 text-3xl">{text.emptyTitle}</h1>
        <p className="m-0 text-[1.125rem]">{text.emptyText}</p>
      </div>
    )
  }

  // Today's date, for "Prepared Nov 9, 2026".
  const preparedOn = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pb-7 print:hidden">
        <div className="min-w-0 flex-[1_1_32rem]">
          {backLink}
          <h1 className="mt-1 mb-0 text-3xl leading-tight md:text-4xl">{text.previewHeading}</h1>
          <p className="mt-1.5 mb-0 max-w-[40em]">{text.previewIntro}</p>
        </div>
        <div className="flex flex-col items-start gap-2">
          {/* The browser's own print window. No PDF library (PRODUCT.md). */}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-13 cursor-pointer items-center gap-2.5 rounded-[10px] bg-pine px-6 text-[1.125rem] font-bold text-surface"
          >
            <PrinterIcon />
            {text.printButton}
          </button>
          <span className="text-[0.9375rem] text-ink-muted">{text.printHint}</span>
        </div>
      </div>

      {/* On screen the page sits on a gray desk with a thin edge; on paper both go away. */}
      <div className="-mx-4 overflow-x-auto bg-border px-4 py-8 sm:py-10 print:m-0 print:bg-white print:p-0">
        <div className="mx-auto max-w-[816px] border border-scale-line print:max-w-none print:border-0">
          <SummarySheet patientName={patient.name} results={patient.geneResults as Record<string, string | null>} names={names} preparedOn={preparedOn} />
        </div>
      </div>
    </>
  )
}

export default SummaryPage
