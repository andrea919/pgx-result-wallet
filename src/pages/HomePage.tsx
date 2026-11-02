import type { ReactNode } from 'react'
import genes from '../data/genes.json'
import messages from '../data/messages.json'
import site from '../data/site.json'
import { PrimaryLink, SecondaryLink, SourceTag } from './PageParts.tsx'

// The explainer uses the CYP2D6 terms from genes.json, sorted from slower to faster.
// Nothing is copied here, so the card always matches the data files.
const cyp2d6 = genes.find((gene) => gene.id === 'CYP2D6')
const speeds = [...(cyp2d6?.terms ?? [])].sort((a, b) => a.order - b.order)

// "Poor metabolizer" becomes "Poor", so four labels fit side by side on a phone.
// The full label is still shown in the list below the scale.
function shortLabel(label: string) {
  return label.replace(/ metabolizer$/i, '')
}

// The scale is display-only: plain circles on a line.
// No colors for good or bad, and no point is highlighted.
function SpeedScale() {
  return (
    <div className="-mx-2 sm:mx-0">
      {/* The negative margin gives "Intermediate" enough room on a phone. "min-w-0" and "break-words" are a safety net, so a long label wraps instead of pushing the page sideways. */}
      <ol aria-label={site.home.explainer.scaleLabel} className="relative m-0 grid list-none grid-flow-col auto-cols-fr p-0">
        {/* The line runs from the middle of the first circle to the middle of the last. */}
        <li
          aria-hidden="true"
          className="absolute top-2 h-0.5 bg-border"
          style={{ left: `${100 / speeds.length / 2}%`, right: `${100 / speeds.length / 2}%` }}
        />
        {speeds.map((term) => (
          <li key={term.id} className="relative flex min-w-0 flex-col items-center text-center">
            <span className="block h-[18px] w-[18px] rounded-full border-2 border-ink-muted bg-surface" />
            <span className="mt-2 max-w-full break-words text-sm text-ink sm:text-base">{shortLabel(term.label)}</span>
          </li>
        ))}
      </ol>
      {/* The arrows are decoration, so screen readers skip them. The words say the same thing. */}
      <div className="mt-1 flex justify-between text-sm text-ink-muted">
        <span>
          <span aria-hidden="true">← </span>
          {site.home.explainer.slower}
        </span>
        <span>
          {site.home.explainer.faster}
          <span aria-hidden="true"> →</span>
        </span>
      </div>
    </div>
  )
}

// The small icons beside "What every answer does". They are drawn here, so no image file is loaded.
// The "icon" word in site.json picks one. They use the current text color (pine) and carry no meaning alone.
const promiseIcons: Record<string, ReactNode> = {
  message: <path d="M4 5h16v11H8l-4 4z" />,
  document: (
    <>
      <path d="M6 3h9l4 4v14H6z" />
      <line x1="9" y1="12" x2="16" y2="12" />
      <line x1="9" y1="16" x2="14" y2="16" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </>
  ),
  // A dashed circle with a question mark: the "missing" look.
  missing: (
    <>
      <circle cx="12" cy="12" r="9" strokeDasharray="3 3" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.5" />
      <circle cx="12" cy="17" r="0.6" fill="currentColor" />
    </>
  ),
}

function PromiseIcon({ name }: { name: string }) {
  return (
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
      {promiseIcons[name]}
    </svg>
  )
}

function HomePage() {
  const { home, buttons } = site

  return (
    <>
      {/* Top section: headline on the left, explainer card on the right.
          One column on a phone, two columns from the "lg" width up. */}
      <div className="grid items-center gap-10 py-4 lg:grid-cols-2 lg:gap-14 lg:py-10">
        <div>
          <p className="m-0 mb-5 text-base font-bold tracking-wider text-pine uppercase">{home.eyebrow}</p>
          <h1 className="m-0 text-[clamp(2.75rem,6vw,4rem)] leading-[1.04] tracking-tight text-pine-deep">{home.headline}</h1>
          <p className="mt-7 mb-0 max-w-[34em] text-xl">{home.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <PrimaryLink to="/demo" large>
              {buttons.previewDemo}
            </PrimaryLink>
            <SecondaryLink to="/research" large>
              {buttons.readResearch}
            </SecondaryLink>
          </div>
          <p className="mt-5 mb-0 max-w-[36em] text-base text-ink-muted">{home.prototypeNote}</p>
        </div>

        <section aria-labelledby="explainer-title" className="rounded-2xl border border-border bg-surface p-4 sm:p-9">
          <h2 id="explainer-title" className="m-0 text-2xl font-bold text-ink sm:text-[1.625rem]">
            {home.explainer.title}
          </h2>
          {/* This is the glossary text for "metabolizer". */}
          <p className="mt-2.5 mb-0 text-ink-muted">{messages.glossary.metabolizer}</p>
          <div className="mt-8">
            <SpeedScale />
          </div>
          <dl className="mt-6 mb-0 grid gap-x-7 gap-y-4 text-base sm:grid-cols-2">
            {speeds.map((term) => (
              <div key={term.id}>
                <dt className="font-bold">{term.label}</dt>
                <dd className="m-0 mt-0.5">{term.plain}</dd>
              </div>
            ))}
          </dl>
          {/* Says that "normal" is about speed only, never about safety. */}
          <p className="mt-6 mb-0 border-t border-border pt-4 text-base text-ink-muted">{home.explainer.normalNote}</p>
        </section>
      </div>

      {/* Why it matters: one block per sourced finding, with a big figure and a sentence under it.
          The figure sits on its own line, so long ones like "About 30 percent fewer" wrap on a phone. */}
      <section aria-labelledby="why-title" className="mt-10 rounded-2xl border border-border bg-surface p-5 sm:p-10">
        <h2 id="why-title" className="m-0 text-4xl font-bold text-pine-deep">
          {home.why.title}
        </h2>
        <ul className="m-0 mt-8 grid list-none gap-8 p-0 md:grid-cols-3 md:gap-10">
          {home.why.items.map((item) => (
            <li key={item.sourceNumber} className="border-t-[3px] border-pine pt-5">
              <p className="m-0 text-4xl leading-tight font-bold text-pine">{item.stat}</p>
              <p className="mt-4 mb-0 text-lg">{item.text}</p>
              <p className="mt-2.5 mb-0">
                <SourceTag number={item.sourceNumber} label={item.sourceLabel} />
              </p>
            </li>
          ))}
        </ul>
        {/* The glossary text explains "gene variant" the first time it appears. */}
        <p className="mt-8 mb-0 text-base text-ink-muted">{messages.glossary.variant}</p>
      </section>

      {/* How the demo works (numbered steps) next to "What every answer does". */}
      <div className="mt-10 grid gap-10 py-4 lg:grid-cols-2 lg:gap-14">
        <section aria-labelledby="how-title">
          <h2 id="how-title" className="m-0 text-4xl font-bold text-pine-deep">
            {home.how.title}
          </h2>
          <ol className="m-0 mt-8 flex list-none flex-col gap-5 p-0">
            {home.how.steps.map((step, index) => (
              <li key={step} className="flex items-start gap-4">
                {/* The number sits in a pine circle. White on pine passes the contrast check. */}
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pine font-bold text-surface">
                  {index + 1}
                </span>
                <span className="pt-1.5 text-lg">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <PrimaryLink to="/demo" large>
              {buttons.previewDemo}
            </PrimaryLink>
          </div>
        </section>

        <section aria-labelledby="promise-title" className="self-start rounded-2xl border border-border bg-surface p-5 sm:p-9">
          <h2 id="promise-title" className="m-0 text-2xl font-bold text-ink sm:text-[1.625rem]">
            {home.promise.title}
          </h2>
          <ul className="m-0 mt-5 flex list-none flex-col gap-4 p-0">
            {home.promise.items.map((item) => (
              <li key={item.lead} className="flex gap-3.5">
                <PromiseIcon name={item.icon} />
                <span>
                  <b>{item.lead}</b> {item.text}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}

export default HomePage
