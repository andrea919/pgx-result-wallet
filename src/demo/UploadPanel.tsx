import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import messages from '../data/messages.json'

const text = messages.upload

// The simulated upload. The person picks a file and sees "Report received".
// The file is never opened, read, sent or kept: the code only copies its name.
function UploadPanel() {
  // The chosen file's name, or null before a file is picked. Lives in memory only.
  const [fileName, setFileName] = useState<string | null>(null)
  // The real file picker is hidden. The visible button opens it.
  const inputRef = useRef<HTMLInputElement>(null)
  // The "Report received" heading. Focus moves there once a file is picked, because the
  // button that had focus disappears. Without this, keyboard users would land at the top of the page.
  const receivedRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (fileName !== null) receivedRef.current?.focus()
  }, [fileName])

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (file) setFileName(file.name)
    // Clear the picker, so the browser lets go of the file right away.
    event.target.value = ''
  }

  return (
    <div className="mt-6 rounded-xl border-2 border-dashed border-dashed-border px-4 py-5 md:px-6">
      {/* role="status": a screen reader reads the message out when it appears. */}
      <div role="status">
        {fileName !== null && (
          <div className="flex items-start gap-3">
            {/* A document icon. */}
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-pine"
            >
              <path d="M6 3h9l4 4v14H6z" />
              <path d="M14 3v5h5" />
            </svg>
            <div className="min-w-0">
              {/* tabIndex -1: the heading can take focus from code, but Tab does not stop on it. */}
              <h3 ref={receivedRef} tabIndex={-1} className="m-0 text-[1.1875rem]">
                {text.receivedTitle}
              </h3>
              <p className="mt-1 mb-0 break-words">
                {text.fileLabel} {fileName}
              </p>
              <p className="mt-1 mb-0">{text.receivedNote}</p>
            </div>
          </div>
        )}
      </div>

      {fileName === null && (
        <>
          <h3 className="m-0 text-[1.1875rem]">{text.panelTitle}</h3>
          <p className="mt-1 mb-0 text-ink-muted">{text.panelHint}</p>
          {/* Same warning as on the patient list: the demo is for made-up patients only. */}
          <p className="mt-1 mb-3.5 font-bold">{messages.notices.noRealResults}</p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border-2 border-pine bg-surface px-5 py-2.5 font-bold text-pine"
          >
            {/* An upload arrow icon. */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 15V4" />
              <path d="M7 9l5-5 5 5" />
              <path d="M4 15v4h16v-4" />
            </svg>
            {text.button}
          </button>
          <input ref={inputRef} type="file" accept="application/pdf,image/*" hidden onChange={handleChange} />
        </>
      )}
    </div>
  )
}

export default UploadPanel
