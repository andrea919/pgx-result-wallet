import { Link, useParams } from 'react-router'
import genes from '../data/genes.json'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import DoctorBox from './DoctorBox.tsx'
import { fillTemplate } from './fillTemplate.ts'

const text = messages.questionsPage
// The questions for each gene, keyed by gene id ("CYP2C19", "HLA-B*57:01"...).
const byGene = text.byGene as Record<string, string[]>

// Questions for your doctor: a second page after the gene results (#/demo/patient/<id>/questions).
// For each gene it shows the patient's result and a few suggested questions.
// Questions only: it never says what to do. All the wording is in messages.json.
function QuestionsPage() {
  const { patientId } = useParams()
  const patient = patients.find((p) => p.id === patientId)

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

  // A gene with no result is null in patients.json.
  const results = patient.geneResults as Record<string, string | null>

  return (
    <div className="max-w-3xl">
      <Link to={`/demo/patient/${patient.id}`} className="inline-flex items-center gap-1.5 py-1.5">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" />
        </svg>
        {fillTemplate(text.backTo, { patient: patient.name })}
      </Link>

      <h1 className="mt-1 mb-0 text-3xl leading-tight md:text-4xl">{text.heading}</h1>
      <p className="mt-1.5 mb-0 text-[1.125rem] text-ink-muted">{patient.name}</p>
      <p className="mt-3 mb-0 text-[1.125rem]">{text.intro}</p>
      {/* The demo header and footer are hidden in print, so a printed copy keeps the notice here. */}
      <p className="mt-3 mb-0 hidden font-bold print:block">{messages.notices.summaryWarning}</p>
      {/* "Metabolizer" is explained once, before the first result that uses it, as on the patient page. */}
      <p className="mt-3 mb-0">{messages.glossary.metabolizer}</p>

      {genes.map((gene) => {
        // The result in words, from genes.json. Null when the report has no result for this gene.
        const term = gene.terms.find((t) => t.id === results[gene.id])
        // With no result, the gene's own questions do not apply, so one "no result" question replaces them.
        const questions = term ? (byGene[gene.id] ?? []) : [fillTemplate(text.noResultQuestion, { gene: gene.name })]

        return (
          <section key={gene.id} aria-labelledby={`q-${gene.id}`} className="mt-6 rounded-2xl border border-border bg-surface px-4 py-5 md:px-7">
            <h2 id={`q-${gene.id}`} className="m-0 text-2xl">
              {gene.name}
            </h2>
            <p className="mt-1 mb-0 font-bold">
              {text.resultLabel} {term ? term.label : messages.patientPage.noResultLabel}
            </p>
            {/* The same plain line as on the patient page. A missing result keeps "not good news". */}
            <p className="mt-1 mb-0 text-ink-muted">{term ? term.plain : messages.patientPage.noResultPlain}</p>
            <ul className="mt-3 mb-0 list-disc pl-6">
              {questions.map((question) => (
                <li key={question} className="mt-1.5 text-[1.125rem]">
                  {question}
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      <section aria-labelledby="q-all" className="mt-6 rounded-2xl border border-border bg-surface px-4 py-5 md:px-7">
        <h2 id="q-all" className="m-0 text-2xl">
          {text.allHeading}
        </h2>
        <ul className="mt-3 mb-0 list-disc pl-6">
          {text.allResults.map((question) => (
            <li key={question} className="mt-1.5 text-[1.125rem]">
              {question}
            </li>
          ))}
        </ul>
      </section>

      {/* The page ends the same way as the gene results: point to the doctor. */}
      <DoctorBox />
    </div>
  )
}

export default QuestionsPage
