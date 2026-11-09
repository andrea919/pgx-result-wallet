import messages from '../data/messages.json'
import sources from '../data/sources.json'
import type { Ref } from 'react'
import {
  medicineNames,
  showsNotSafeLine,
  type CardInput,
  type GeneResults,
  type Medicine,
  type Rule,
} from './checkMedicine.ts'
import { basedOn, formatDate, geneNames } from './describe.ts'
import LookIcon, { type Look } from './LookIcon.tsx'
import DoctorBox from './DoctorBox.tsx'
import { fillTemplate } from './fillTemplate.ts'

const text = messages.medicineCheck

// One color per look, for the badge and the left edge (DESIGN.md, "Result types").
// Red is only for "relevant". The badge background is the same color, faint.
// "No data" has a dashed edge and the fail-safe card a double edge, so color is never the only cue.
const LOOKS: Record<Look, { badge: string; edge: string }> = {
  relevant: { badge: 'text-relevant-red bg-relevant-red/10', edge: 'border-l-relevant-red' },
  caution: { badge: 'text-caution-ochre bg-caution-ochre/10', edge: 'border-l-caution-ochre' },
  typical: { badge: 'text-typical-slate bg-typical-slate/10', edge: 'border-l-typical-slate' },
  noData: { badge: 'text-no-data-gray bg-no-data-gray/10', edge: 'border-l-no-data-gray [border-left-style:dashed]' },
  notInDemo: { badge: 'text-no-data-gray bg-no-data-gray/10', edge: 'border-l-no-data-gray' },
  failSafe: { badge: 'text-ink bg-ink/10', edge: 'border-l-ink [border-left-style:double]' },
}

type Props = {
  card: CardInput
  patientName: string
  results: GeneResults
  // Lets the "not in this demo" card offer the seven medicines again.
  onPick: (medicineName: string) => void
  // The medicine heading. The check moves focus here after a pick from the card's own list.
  headingRef: Ref<HTMLHeadingElement>
}

// The result card. Every look uses the same layout, in the order of 01-ui-design.md ("Result cards"):
// badge, medicine, what it is based on, explanation, not-safe line, doctor box, words, source.
// All the wording comes from src/data/. This component only puts it in place.
function ResultCard({ card, patientName, results, onPick, headingRef }: Props) {
  const look: Look = card.kind === 'rule' ? (card.rule.resultType as Look) : card.kind
  const label = card.kind === 'failSafe' ? messages.failSafe.label : messages.resultTypes[look as keyof typeof messages.resultTypes].label

  return (
    <article className={`mt-7 rounded-2xl border border-l-8 border-border bg-surface px-5 pt-6 pb-5 md:px-8 md:pt-7 ${LOOKS[look].edge}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className={`inline-flex items-center gap-2 rounded-full py-1.5 pr-4 pl-3 text-[1.125rem] font-bold ${LOOKS[look].badge}`}>
          <LookIcon look={look} />
          {label}
        </span>
        <span className="text-[1rem] text-ink-muted">{fillTemplate(text.forPatient, { patient: patientName })}</span>
      </div>

      {/* tabIndex -1: code can move focus here, but Tab does not stop on it.
          overflow-wrap: a long typed word breaks instead of running off a phone screen. */}
      <h3 ref={headingRef} tabIndex={-1} className="mt-4.5 mb-0 text-3xl leading-tight [overflow-wrap:anywhere] md:text-4xl">
        {/* The searched text is shown as plain text only. React never reads it as code. */}
        {card.kind === 'notInDemo' ? fillTemplate(messages.notInDemo.searchedLabel, { searched: card.searched }) : card.medicine.name}
      </h3>

      {card.kind === 'rule' && <RuleBody medicine={card.medicine} rule={card.rule} results={results} />}

      {card.kind === 'noData' && (
        <p className="mt-4.5 mb-0 max-w-[40em] text-[1.125rem]">
          {/* Warfarin depends on two genes, so it has its own sentence. */}
          {fillTemplate(card.medicine.geneIds.length > 1 ? messages.noData.twoGenes : messages.noData.oneGene, {
            medicine: card.medicine.name,
            genesNeeded: geneNames(card.medicine.geneIds),
            genesMissing: geneNames(card.missingGeneIds),
          })}
        </p>
      )}

      {card.kind === 'failSafe' && <p className="mt-4.5 mb-0 max-w-[40em] text-[1.125rem]">{messages.failSafe.text}</p>}

      {card.kind === 'notInDemo' && <p className="mt-4.5 mb-0 max-w-[40em] text-[1.125rem]">{messages.notInDemo.text}</p>}

      {/* The not-safe line, in bold. showsNotSafeLine is tested for every kind of card. */}
      {showsNotSafeLine(card) && <p className="mt-3.5 mb-0 text-[1.125rem] font-bold">{messages.notSafe.text}</p>}

      {card.kind === 'notInDemo' && <SuggestionList onPick={onPick} />}

      <DoctorBox />

      {card.kind === 'rule' && <Glossary rule={card.rule} />}
      {card.kind === 'rule' && <SourceLines rule={card.rule} />}

      <p className="mt-3.5 mb-0 text-[0.9375rem] text-ink-muted">{messages.notices.cardFooter}</p>
    </article>
  )
}

// The part of the card that comes from a rule in rules.json.
function RuleBody({ medicine, rule, results }: { medicine: Medicine; rule: Rule; results: GeneResults }) {
  return (
    <>
      {/* "Based on CYP2C19: Poor metabolizer". For warfarin, both genes. */}
      <p className="mt-1.5 mb-0 text-[1.125rem] text-ink-muted">
        {text.basedOnLabel} {basedOn(medicine, results)}
      </p>
      {rule.resultType === 'typical' && (
        <p className="mt-4.5 mb-0 text-[1.125rem]">{fillTemplate(messages.typicalCard.lead, { medicine: medicine.name })}</p>
      )}
      <p className="mt-4.5 mb-0 max-w-[40em] text-[1.125rem]">{rule.explanation}</p>
    </>
  )
}

// "Words on this card": short definitions of the harder words, closed until the person opens them.
function Glossary({ rule }: { rule: Rule }) {
  if (rule.glossaryTerms.length === 0) return null
  return (
    <details className="mt-4 border-t border-border pt-3">
      <summary className="cursor-pointer py-1.5 font-bold text-pine">{text.glossaryHeading}</summary>
      <dl className="mt-2 mb-0">
        {rule.glossaryTerms.map((id) => (
          <div key={id} className="mt-2">
            <dt className="font-bold">{text.glossaryNames[id as keyof typeof text.glossaryNames]}</dt>
            <dd className="m-0">{messages.glossary[id as keyof typeof messages.glossary]}</dd>
          </div>
        ))}
      </dl>
    </details>
  )
}

// Source, where in the source and the date it was opened, for each source of the rule.
// "cardWhere" is the short place in the source. The longer "where" holds notes for reviewers
// that can quote the source's dose wording, so the card never shows it (02-data-design.md).
function SourceLines({ rule }: { rule: Rule }) {
  const labels = messages.sourceLine
  return (
    <div className="mt-4.5 flex flex-col gap-2 border-t border-dashed border-scale-line pt-3.5 text-[0.9375rem]">
      {rule.sources.map((s) => {
        const source = sources.find((x) => x.id === s.sourceId)!
        return (
          <p key={s.sourceId} className="m-0">
            <b>{labels.sourceLabel}</b> {source.title}. <b>{labels.whereLabel}</b> {s.cardWhere}. <b>{labels.checkedLabel}</b>{' '}
            {formatDate(s.openedOn)}.
          </p>
        )
      })}
      {/* Every rule is a draft until a teammate checks it against its source (02-data-design.md). */}
      {!rule.verified && <p className="m-0 text-ink-muted italic">{messages.notices.draftRule}</p>}
    </div>
  )
}

// The seven medicines again, on the "not in this demo" card.
function SuggestionList({ onPick }: { onPick: (name: string) => void }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2.5">
      <span className="text-ink-muted">{text.suggestionsLabel}</span>
      {medicineNames.map((name) => (
        <button
          key={name}
          type="button"
          onClick={() => onPick(name)}
          className="min-h-11 cursor-pointer rounded-full border border-scale-line bg-surface px-4.5 py-2 text-ink"
        >
          {name}
        </button>
      ))}
    </div>
  )
}

export default ResultCard
