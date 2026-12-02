import messages from '../data/messages.json'
import { fillTemplate } from './fillTemplate.ts'
import type { QuestionGroup } from './questions.ts'

const text = messages.doctorQuestions

type Props = {
  patientName: string
  groups: QuestionGroup[]
  chosen: Record<string, boolean>
  own: string[]
  preparedOn: string
}

// The printed questions page: US letter, black and white (01-ui-design.md, "The printed page").
// Only the chosen questions, grouped as on screen, each with a box to tick and two lines for notes.
// The person's own questions come last.
function QuestionsSheet({ patientName, groups, chosen, own, preparedOn }: Props) {
  // Only the groups with at least one chosen question.
  const printed = groups
    .map((g) => ({ ...g, questions: g.questions.filter((q) => chosen[q.key]) }))
    .filter((g) => g.questions.length > 0)

  return (
    <article className="flex flex-col bg-white text-base leading-[1.4] text-black">
      <header className="flex items-end justify-between gap-4 border-b-2 border-black pb-2.5">
        <div>
          <h1 className="m-0 text-[1.6875rem] leading-tight text-black">{text.printTitle}</h1>
          <p className="mt-1 mb-0">{fillTemplate(text.printIntro, { patient: patientName, date: preparedOn })}</p>
          {/* The paper can travel without the app around it, so the notice opens the page. */}
          <p className="mt-1 mb-0 font-bold">{messages.notices.summaryWarning}</p>
        </div>
        <span className="text-[0.8125rem] font-bold">{messages.summary.appName}</span>
      </header>

      {printed.map((group) => (
        <section key={group.key} className="mt-4">
          <h2 className="m-0 flex justify-between gap-3 border-b border-black pb-0.5 text-[1.0625rem] text-black">
            {group.title}
            {group.result && <span className={`text-[0.9375rem] font-normal ${group.missing ? 'italic' : ''}`}>{group.result}</span>}
          </h2>
          {/* The paper can travel without the app, so a missing result keeps "not good news" here too. */}
          {group.missing && <p className="mt-1 mb-0 text-sm">{group.plain}</p>}
          {group.questions.map((q) => (
            <PrintedQuestion key={q.key} question={q.text} notSafe={q.notSafe} />
          ))}
        </section>
      ))}

      {own.length > 0 && (
        <section className="mt-4">
          <h2 className="m-0 border-b border-black pb-0.5 text-[1.0625rem] text-black">{text.printOwnHeading}</h2>
          {own.map((question, i) => (
            <PrintedQuestion key={i} question={question} notSafe={false} />
          ))}
        </section>
      )}

      <footer className="mt-6 flex justify-between gap-4 border-t border-black pt-2 text-[0.8125rem]">
        <span>{text.printFooter}</span>
        <b>{messages.notices.cardFooter}</b>
      </footer>
    </article>
  )
}

// One question: an empty box to tick by hand, the question, and two lines for notes.
// "break-inside-avoid" keeps a question and its lines on the same page.
function PrintedQuestion({ question, notSafe }: { question: string; notSafe: boolean }) {
  return (
    <div className="break-inside-avoid pt-2">
      <p className="m-0 flex gap-2">
        <span className="mt-0.5 size-4.5 shrink-0 border-[1.5px] border-black" aria-hidden="true" />
        <span>
          {question}
          {notSafe && <b className="block text-sm">{messages.notSafe.text}</b>}
        </span>
      </p>
      <div className="ml-6.5 mt-2.5 h-4.5 border-b border-[#9a9a9a]" />
      <div className="ml-6.5 h-5.5 border-b border-[#9a9a9a]" />
    </div>
  )
}

export default QuestionsSheet
