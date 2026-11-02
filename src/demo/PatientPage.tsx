import { Link, useParams } from 'react-router'
import patients from '../data/patients.json'

// Placeholder. For now it only looks the patient up by the id in the address
// (#/demo/patient/<id>). The real patient page is the next step of the build.
function PatientPage() {
  const { patientId } = useParams()
  const patient = patients.find((p) => p.id === patientId)

  if (!patient) {
    return (
      <>
        <h1>Patient not found.</h1>
        <p>
          <Link to="/demo">
            Back to the patient list
          </Link>
        </p>
      </>
    )
  }

  return (
    <>
      <h1>{patient.name}</h1>
      <p>The patient page is the next step of the build.</p>
    </>
  )
}

export default PatientPage
