import messages from '../data/messages.json'

// The box that points to the doctor: the safety tint, a person icon and the fixed text.
// Used under the gene results and on every result card (DESIGN.md keeps the safety tint for this box only).
function DoctorBox() {
  return (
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
  )
}

export default DoctorBox
