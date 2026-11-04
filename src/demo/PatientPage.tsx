import { Link, useParams } from 'react-router'
import genes from '../data/genes.json'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import GeneScaleView from './GeneScaleView.tsx'
import UploadPanel from './UploadPanel.tsx'

const text = messages.patientPage

// The patient page. It looks the patient up by the id in the address (#/demo/patient/<id>).
// Left column: the gene results and the upload panel. Right column: the medicine check (next step of the build).
function PatientPage() {
  const { patientId } = useParams()
  const patient = patients.find((p) => p.id === patientId)

  if (!patient) {
    return (
      <>
        <h1>{text.notFound}</h1>
        <p>
          <Link to="/demo">{text.backToList}</Link>
        </p>
      </>
    )
  }

  // A gene with no result is null in patients.json.
  const results = patient.geneResults as Record<string, string | null>

  return (
    // Two columns from "lg" up, one column below. The "key" gives each patient a fresh page,
    // so nothing (such as the upload message) carries over when the patient changes.
    <div key={patient.id} className="grid items-start gap-10 md:pt-4 lg:grid-cols-[1fr_1.4fr]">
      <section aria-labelledby="patient-name" className="min-w-0">
        <h1 id="patient-name" className="m-0 text-3xl leading-tight text-pine-deep md:text-[2.5rem] md:leading-[1.1]">
          {patient.name}
        </h1>
        <p className="mt-2.5 mb-0 text-[1.125rem] text-ink-muted">
          {messages.choosePatient.showsLabel} {patient.shows}
        </p>

        <div className="mt-7 rounded-2xl border border-border bg-surface px-4 py-6 md:px-7.5 md:py-7">
          <h2 className="m-0 text-2xl">{text.genesHeading}</h2>
          <p className="mt-1 mb-0 text-ink-muted">{text.genesIntro}</p>
          {/* "Metabolizer" is explained once, before the first scale that uses it. */}
          <p className="mt-3 mb-0">{messages.glossary.metabolizer}</p>

          {genes.map((gene) => (
            <GeneScaleView key={gene.id} gene={gene} resultId={results[gene.id] ?? null} />
          ))}

          {/* The doctor box, on the safety tint with a person icon, as on the result cards (DESIGN.md).
              Gene results explain. They never say what to do, so the panel points to the doctor. */}
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-safety-tint px-5 py-4">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-pine"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
            </svg>
            <p className="m-0 text-[1.125rem]">{messages.doctorPointer.text}</p>
          </div>

          <UploadPanel />
        </div>
      </section>

      {/* Placeholder until the medicine check is built (roadmap Step 4, next item). */}
      <section className="min-w-0">
        <p className="m-0 text-ink-muted">{text.medicineCheckComing}</p>
      </section>
    </div>
  )
}

export default PatientPage
