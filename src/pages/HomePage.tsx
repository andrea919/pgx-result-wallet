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
    <div>
      <ol aria-label={site.home.explainer.scaleLabel} className="relative m-0 grid list-none grid-flow-col auto-cols-fr p-0">
        {/* The line runs from the middle of the first circle to the middle of the last. */}
        <li
          aria-hidden="true"
          className="absolute top-2 h-0.5 bg-border"
          style={{ left: `${100 / speeds.length / 2}%`, right: `${100 / speeds.length / 2}%` }}
        />
        {speeds.map((term) => (
          <li key={term.id} className="relative flex flex-col items-center text-center">
            <span className="block h-4 w-4 rounded-full border-2 border-ink-muted bg-surface" />
            <span className="mt-2 text-sm text-ink-muted">{shortLabel(term.label)}</span>
          </li>
        ))}
      </ol>
      <div className="mt-1 flex justify-between text-sm text-ink-muted">
        <span>{site.home.explainer.slower}</span>
        <span>{site.home.explainer.faster}</span>
      </div>
    </div>
  )
}

function HomePage() {
  const { home, buttons } = site

  return (
    <>
      {/* Top section: headline on the left, explainer card on the right.
          One column on a phone, two columns from the "lg" width up. */}
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <h1 className="text-4xl leading-tight md:text-5xl">{home.headline}</h1>
          <p className="mb-6 text-xl">{home.intro}</p>
          <div className="flex flex-wrap gap-3">
            <PrimaryLink to="/demo">{buttons.previewDemo}</PrimaryLink>
            <SecondaryLink to="/research">{buttons.readResearch}</SecondaryLink>
          </div>
          <p className="mt-4 text-sm text-ink-muted">{home.prototypeNote}</p>
        </div>

        <section aria-labelledby="explainer-title" className="rounded-lg border border-border bg-surface p-4 sm:p-6">
          <h2 id="explainer-title" className="mb-2 text-xl font-bold text-ink">
            {home.explainer.title}
          </h2>
          {/* The intro line is the glossary text for "metabolizer". */}
          <p className="mb-1 text-ink-muted">{messages.glossary.metabolizer}</p>
          <p className="mb-6 text-sm text-ink-muted">{home.explainer.geneNote}</p>
          <SpeedScale />
          <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {speeds.map((term) => (
              <div key={term.id}>
                <dt className="font-bold">{term.label}</dt>
                <dd className="m-0">{term.plain}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Why it matters and how the demo works, side by side on a laptop. */}
      <div className="mt-12 grid gap-10 border-t border-border pt-8 md:grid-cols-2">
        <section>
          <h2 className="mb-3 text-2xl font-bold text-ink">{home.why.title}</h2>
          <ul className="m-0 list-disc space-y-3 pl-6">
            {home.why.items.map((item) => (
              <li key={item.sourceNumber}>
                {item.text} <SourceTag number={item.sourceNumber} label={item.sourceLabel} />
              </li>
            ))}
          </ul>
          {/* The glossary text explains "gene variant" the first time it appears. */}
          <p className="mt-3 text-sm text-ink-muted">{messages.glossary.variant}</p>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-bold text-ink">{home.how.title}</h2>
          <ol className="m-0 list-decimal space-y-3 pl-6">
            {home.how.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </>
  )
}

export default HomePage
