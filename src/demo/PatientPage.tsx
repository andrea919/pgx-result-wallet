import { Link, useParams } from 'react-router'
import genes from '../data/genes.json'
import messages from '../data/messages.json'
import patients from '../data/patients.json'
import DoctorBox from './DoctorBox.tsx'
import GeneScaleView from './GeneScaleView.tsx'
import MedicineCheck from './MedicineCheck.tsx'
import UploadPanel from './UploadPanel.tsx'

const text = messages.patientPage

// The patient page. It looks the patient up by the id in the address (#/demo/patient/<id>).
// It shows the patient, the medicine check, and the gene results with the upload panel.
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
    // The page has three parts, in this order: the patient, the medicine check, the gene results.
    // On a phone they stack in that order, so the check comes before the genes (DESIGN.md).
    // From "lg" up, the grid puts the patient and the genes on the left and the check on the right.
    // The "key" gives each patient a fresh page, so nothing (a check, the upload message) carries over.
    <div
      key={patient.id}
      className="grid items-start gap-x-10 gap-y-8 md:pt-4 lg:grid-cols-[1fr_1.4fr] lg:grid-rows-[auto_1fr] lg:gap-y-7"
    >
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">
        <h1 className="m-0 text-3xl leading-tight text-pine-deep md:text-[2.5rem] md:leading-[1.1]">{patient.name}</h1>
        <p className="mt-2.5 mb-0 text-[1.125rem] text-ink-muted">
          {messages.choosePatient.showsLabel} {patient.shows}
        </p>
      </div>

      <section aria-labelledby="check-heading" className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <MedicineCheck patientId={patient.id} patientName={patient.name} results={results} />
      </section>

      <section aria-labelledby="genes-heading" className="min-w-0 lg:col-start-1 lg:row-start-2">
        <div className="rounded-2xl border border-border bg-surface px-4 py-6 md:px-7.5 md:py-7">
          <h2 id="genes-heading" className="m-0 text-2xl">
            {text.genesHeading}
          </h2>
          <p className="mt-1 mb-0 text-ink-muted">{text.genesIntro}</p>
          {/* "Metabolizer" is explained once, before the first scale that uses it. */}
          <p className="mt-3 mb-0">{messages.glossary.metabolizer}</p>

          {genes.map((gene) => (
            <GeneScaleView key={gene.id} gene={gene} resultId={results[gene.id] ?? null} />
          ))}

          {/* Gene results explain. They never say what to do, so the panel points to the doctor. */}
          <DoctorBox />

          {/* The second page after the gene results: suggested questions for the doctor. */}
          <p className="mt-4 mb-0">
            <Link to={`/demo/patient/${patient.id}/questions`} className="inline-flex items-center gap-1.5 py-1.5 text-[1.125rem] font-bold">
              {messages.questionsPage.linkText}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Link>
            <span className="block text-ink-muted">{messages.questionsPage.linkHint}</span>
          </p>

          <UploadPanel />
        </div>
      </section>
    </div>
  )
}

export default PatientPage
