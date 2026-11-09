import messages from '../data/messages.json'
import type { Gene } from './geneScale.ts'
import { buildGeneScale } from './geneScale.ts'

const text = messages.patientPage

type Props = { gene: Gene; resultId: string | null }

// One gene on the patient page: its name, the patient's result in words, the scale and a plain line.
// The marker is always pine. It shows where the patient is, not whether that is good or bad (DESIGN.md).
function GeneScaleView({ gene, resultId }: Props) {
  const { points, result } = buildGeneScale(gene, resultId)
  const missing = result === null

  // The line runs from the middle of the first point to the middle of the last one.
  // Each point takes 1/n of the width, so the line starts and ends half a point in.
  const inset = `${50 / points.length}%`

  return (
    <div className="border-b border-border py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="m-0 text-[1.1875rem] tracking-[0.02em]">{gene.name}</h3>
        {/* Dark text, never green: the label must not read as a good result. */}
        <span className={missing ? 'text-[1.125rem] text-ink-muted' : 'text-[1.125rem] font-bold'}>
          {missing ? text.noResultLabel : result.label}
        </span>
      </div>

      {/* The scale is a picture of the words above, so screen readers skip it. */}
      <div aria-hidden="true" className="relative mt-4">
        {/* A missing result gets a dashed line and dashed empty points. */}
        <div
          className={`absolute top-2.5 border-t-2 ${missing ? 'border-dashed border-no-data-gray' : 'border-scale-line'}`}
          style={{ left: inset, right: inset }}
        />
        <div className="relative grid" style={{ gridTemplateColumns: `repeat(${points.length}, minmax(0, 1fr))` }}>
          {points.map((point) => {
            const isPatient = point.id === result?.id
            return (
              <div key={point.id} className="text-center">
                {isPatient ? (
                  // The patient's point: a filled pine dot with a white ring and a pine outline.
                  <div className="mx-auto size-[22px] rounded-full bg-pine shadow-[0_0_0_3px_#fff,0_0_0_5px_var(--color-pine)]" />
                ) : (
                  <div
                    className={`mx-auto mt-0.5 size-[18px] rounded-full border-2 bg-surface ${missing ? 'border-dashed border-no-data-gray' : 'border-scale-point'}`}
                  />
                )}
                {/* On a phone, five labels share a narrow row. "Intermediate" and "Ultrarapid" have a
                    soft hyphen in genes.json (\u00AD), so they break onto two lines only when they must. */}
                <div
                  className={`hyphens-manual text-[0.875rem] leading-tight md:text-[0.9375rem] ${isPatient ? 'mt-2.5 font-bold' : 'mt-3 text-ink-muted'}`}
                >
                  {point.short}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <p className="mt-3 mb-0 text-base text-ink-muted">{missing ? text.noResultPlain : result.plain}</p>
    </div>
  )
}

export default GeneScaleView
