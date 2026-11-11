import messages from '../../data/messages.json'
import site from '../../data/site.json'
import DoctorBox from '../../demo/DoctorBox.tsx'
import LookIcon from '../../demo/LookIcon.tsx'
import { BADGE, EDGE } from '../../demo/looks.ts'
import { SourceTag } from '../../pages/PageParts.tsx'
import {
  counts,
  exampleGene,
  exampleGuideline,
  exampleMedicine,
  exampleRow,
  exampleTerms,
  hasDraftRules,
  paperExample,
  storyGenes,
} from './storyData.ts'

const story = site.home.story
const panel = 'rounded-[18px] border border-border bg-surface shadow-[0_24px_60px_rgba(21,63,49,0.10)]'

// 1 · Pick a gene: its base pairs light up on the helix, and its medicines show.
export function GenePicker({ selected, onSelect }: { selected: number; onSelect: (gene: number) => void }) {
  return (
    <div>
      <p className="m-0 mb-2.5 text-sm font-bold tracking-wider text-ink-muted uppercase">{story.pickGene}</p>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {storyGenes.map((gene, i) => {
          const on = selected === i
          return (
            <li key={gene.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onSelect(i)}
                onPointerEnter={() => onSelect(i)}
                className={`flex w-full cursor-pointer items-baseline justify-between gap-3 rounded-xl px-4 py-2.5 text-left transition-[transform,background-color] duration-300 motion-reduce:transition-none ${
                  on ? 'border-2 border-pine bg-surface lg:-translate-x-1.5' : 'border border-border bg-surface/85'
                }`}
              >
                <b className="text-lg">{gene.name}</b>
                <span className="text-[0.9375rem] text-ink-muted">{gene.medicines.join(', ')}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// 2 · The speed scale for CYP2D6. Pick a point to move the marker.
// The marker is pine: it shows a position, never good or bad (DESIGN.md, "the gene speed scale").
export function SpeedPanel({ term, onPick }: { term: number; onPick: (term: number) => void }) {
  const chosen = exampleTerms[term]
  return (
    <div className={`${panel} px-6 py-5.5`}>
      <p className="m-0 text-sm font-bold tracking-wider text-ink-muted uppercase">{story.tryResult}</p>
      <p className="mt-1.5 mb-0 flex flex-wrap items-baseline justify-between gap-x-3">
        <b className="text-[1.375rem]">{exampleGene.name}</b>
        <b className="text-lg">{chosen.label}</b>
      </p>
      <div className="relative mt-4">
        <div aria-hidden="true" className="absolute top-[21px] h-0.5 bg-scale-line" style={{ left: '12.5%', right: '12.5%' }} />
        <div className="relative grid grid-cols-4 text-center text-[0.9375rem]">
          {exampleTerms.map((t, i) => {
            const on = i === term
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                aria-label={t.label}
                onClick={() => onPick(i)}
                className="min-w-0 cursor-pointer border-0 bg-transparent py-2.5 text-inherit"
              >
                <span
                  className={`mx-auto block rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    on ? 'h-6 w-6 bg-pine shadow-[0_0_0_3px_#fff,0_0_0_5px_var(--color-pine)]' : 'my-[3px] h-[18px] w-[18px] border-2 border-scale-point bg-surface'
                  }`}
                />
                <span className={`mt-2 block break-words ${on ? 'font-bold text-ink' : 'text-ink-muted'}`}>{t.short}</span>
              </button>
            )
          })}
        </div>
        <div className="flex justify-between text-sm text-ink-muted">
          <span>{site.home.explainer.slower}</span>
          <span>{site.home.explainer.faster}</span>
        </div>
      </div>
      <p className="mt-3.5 mb-0 border-t border-border pt-3">{chosen.plain}</p>
      <p className="mt-2 mb-0 text-[0.9375rem] text-ink-muted">{site.home.explainer.normalNote}</p>
    </div>
  )
}

// The draft note, while rules still wait for a teammate to check them (02-data-design.md).
function DraftNote() {
  return hasDraftRules ? <p className="mt-2 mb-0 text-sm text-ink-muted italic">{messages.notices.draftRule}</p> : null
}

// 3 + 4 · The codeine card for the chosen CYP2D6 result, from the same rules as the demo.
// Like the demo card, it always points to the doctor. "withSource" adds the source lines (chapter 4).
export function ExampleCard({ term, onPick, withSource }: { term: number; onPick: (term: number) => void; withSource: boolean }) {
  const row = exampleRow(exampleTerms[term].id)
  return (
    <article className={`${panel} border-l-8 px-6 py-5 ${EDGE[row.look]}`}>
      <p className="m-0 mb-3.5 text-[0.9375rem] text-ink-muted">{story.exampleNote}</p>
      <div className="mb-3.5 flex flex-wrap items-center gap-1.5 text-sm">
        <span className="text-ink-muted">
          {exampleGene.name} {story.resultLabel}
        </span>
        {exampleTerms.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={i === term}
            aria-label={t.label}
            onClick={() => onPick(i)}
            className={`min-h-9 cursor-pointer rounded-full px-3 ${i === term ? 'border border-pine bg-pine font-bold text-surface' : 'border border-scale-line bg-surface text-ink'}`}
          >
            {t.short}
          </button>
        ))}
      </div>
      <span className={`inline-flex items-center gap-2 rounded-full py-1 pr-3.5 pl-2.5 font-bold ${BADGE[row.look]}`}>
        <LookIcon look={row.look} size={20} />
        {row.label}
      </span>
      <h3 className="mt-3 mb-0 text-[2rem] leading-tight">{exampleMedicine.name}</h3>
      <p className="mt-1 mb-0 text-ink-muted">{row.basedOn}</p>
      <p className="mt-3 mb-0">{row.text}</p>
      {/* "Typical response expected" never appears without the not-safe line (CLAUDE.md). */}
      {row.notSafe && <p className="mt-2 mb-0 font-bold">{messages.notSafe.text}</p>}
      <DoctorBox />
      {withSource && (
        <div className="mt-3.5 border-t border-dashed border-scale-line pt-2.5 text-sm">
          <p className="m-0">
            <b>{messages.sourceLine.sourceLabel}</b> {row.sources.join(' ')}
          </p>
          <DraftNote />
        </div>
      )}
    </article>
  )
}

// 5 · What a CPIC guideline is: the guideline's codeine table, and what the demo shows for each row.
export function CpicPanel({ term, onPick }: { term: number; onPick: (term: number) => void }) {
  const rows = exampleTerms.map((t) => ({ term: t, row: exampleRow(t.id) }))
  return (
    <div className={`${panel} px-6 py-5.5`}>
      <div className="flex items-center gap-3">
        {/* A small drawing of a document with "CPIC" on it. */}
        <span aria-hidden="true" className="flex h-13.5 w-11 shrink-0 items-center justify-center rounded-[4px_12px_4px_4px] border-2 border-pine-deep text-[0.6875rem] font-bold text-pine-deep">
          CPIC
        </span>
        <div>
          <p className="m-0 text-[0.8125rem] font-bold tracking-wider text-ink-muted uppercase">
            {story.cpicGuideline} · {exampleGuideline.published}
          </p>
          <p className="mt-0.5 mb-0 leading-snug font-bold">{exampleGuideline.title}</p>
        </div>
      </div>
      {/* The glossary text explains what CPIC is. */}
      <p className="mt-3 mb-0 text-[0.9375rem]">{messages.glossary.cpic}</p>
      <p className="mt-4 mb-1.5 text-sm font-bold">{story.cpicTable}</p>
      <table className="w-full border-collapse overflow-hidden rounded-xl border border-border text-[0.9375rem]">
        <thead>
          <tr className="bg-page-bg text-left text-[0.8125rem] text-ink-muted">
            <th className="px-3.5 py-2">{story.cpicColumnResult}</th>
            <th className="px-3.5 py-2">{story.cpicColumnDemo}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ term: t, row }, i) => {
            const on = i === term
            return (
              <tr key={t.id} className={`border-t border-border ${on ? 'bg-page-bg shadow-[inset_4px_0_0_var(--color-pine)]' : 'bg-surface'}`}>
                <td className="p-0">
                  {/* The whole first cell is a button, so a row can be picked by keyboard too. */}
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => onPick(i)}
                    className={`w-full cursor-pointer border-0 bg-transparent px-3.5 py-2.5 text-left text-inherit ${on ? 'font-bold' : ''}`}
                  >
                    {t.label}
                  </button>
                </td>
                <td className="px-3.5 py-2.5">
                  <span className={`inline-flex items-center gap-1 rounded-full py-0.5 pr-2.5 pl-1.5 text-[0.8125rem] font-bold ${BADGE[row.look]}`}>
                    <LookIcon look={row.look} size={14} />
                    {row.label}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {/* A "typical" row is in the table, so the not-safe line goes with it (CLAUDE.md). */}
      {rows.some(({ row }) => row.notSafe) && <p className="mt-2 mb-0 text-sm font-bold">{messages.notSafe.text}</p>}
      <p className="mt-1.5 mb-0 text-sm text-ink-muted">{story.cpicTableNote}</p>
      <dl className="m-0 mt-4 grid grid-cols-3 gap-2.5 text-center">
        {[
          [counts.guidelines, story.countGuidelines],
          [counts.labels, story.countLabels],
          [counts.rules, story.countRules],
        ].map(([n, label]) => (
          <div key={label} className="flex flex-col-reverse rounded-xl bg-page-bg px-1.5 py-2.5">
            <dt className="text-[0.8125rem]">{label}</dt>
            <dd className="m-0 text-[1.75rem] font-bold text-pine">{n}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2.5 mb-0 text-sm text-ink-muted">{story.fdaLabelNote}</p>
      <DraftNote />
    </div>
  )
}

// On paper there is no color, so each look has its own border, as on the printed summary.
const PAPER_BORDER = {
  relevant: 'border-[2.5px] border-solid',
  caution: 'border-2 border-solid',
  typical: 'border border-solid',
  noData: 'border-2 border-dashed',
  notInDemo: 'border border-solid',
  failSafe: 'border-[3px] border-double',
}

// 6 · A small picture of the printed page for the doctor (Demo Patient B), in black and white.
export function PaperPanel() {
  return (
    <div className="w-[340px] max-w-full -rotate-3 border border-scale-line bg-white p-6.5 text-black shadow-[0_24px_60px_rgba(21,63,49,0.14)] motion-reduce:rotate-0">
      <p className="m-0 text-[1.0625rem] font-bold">{messages.summary.title}</p>
      <p className="mt-0.5 mb-0 text-[0.6875rem]">{paperExample.name}</p>
      <p className="mt-0.5 mb-0 text-[0.6875rem] font-bold">{messages.notices.summaryWarning}</p>
      <p className="mt-3.5 mb-1 border-b-[1.5px] border-black pb-0.5 text-xs font-bold">{messages.summary.genesHeading}</p>
      {paperExample.genes.map((g) => (
        <p key={g.name} className="m-0 flex justify-between border-b border-black/30 py-[3px] text-[0.6875rem]">
          <b>{g.name}</b>
          <span>{g.result}</span>
        </p>
      ))}
      <p className="mt-3.5 mb-1 border-b-[1.5px] border-black pb-0.5 text-xs font-bold">{messages.summary.medicinesHeading}</p>
      {paperExample.medicines.map((m) => (
        <div key={m.key} className="border-b border-black/30 py-1 text-[0.6875rem]">
          <p className="m-0 flex items-center gap-1.5">
            <span className={`inline-flex items-center gap-0.5 rounded-full border-black pr-1.5 pl-1 font-bold ${PAPER_BORDER[m.look]}`}>
              <LookIcon look={m.look} size={11} />
              {m.label}
            </span>
            <b>{m.name}</b>
          </p>
          {m.notSafe && <p className="mt-0.5 mb-0 font-bold">{messages.summary.notSafe}</p>}
        </div>
      ))}
      {/* Grey bars stand in for the footnote text. */}
      <div aria-hidden="true" className="mt-3.5 flex flex-col gap-1.5">
        <div className="h-[5px] w-[92%] bg-black/15" />
        <div className="h-[5px] w-[80%] bg-black/15" />
        <div className="h-[5px] w-[86%] bg-black/15" />
      </div>
    </div>
  )
}

// 7 · The three sourced findings (site.json, checked against docs/research/sources.md).
export function WhyPanel() {
  return (
    <ul className="m-0 flex list-none flex-col gap-6 p-0">
      {site.home.why.items.map((item) => (
        <li key={item.sourceNumber} className="border-t-[3px] border-pine pt-3.5">
          <p className="m-0 text-[2.25rem] leading-tight font-bold text-pine">{item.stat}</p>
          <p className="mt-2 mb-0 text-lg">{item.text}</p>
          <p className="mt-1.5 mb-0">
            <SourceTag number={item.sourceNumber} label={item.sourceLabel} />
          </p>
        </li>
      ))}
    </ul>
  )
}
