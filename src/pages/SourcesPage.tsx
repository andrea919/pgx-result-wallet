import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import messages from '../data/messages.json'
import researchSources from '../data/researchSources.json'
import ruleSources from '../data/sources.json'
import site from '../data/site.json'
import { Kicker, LightLink, NextSteps, PageHero, PageSection, Panel } from './PageParts.tsx'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// "2026-10-27" becomes "Oct 27, 2026". The text is split by hand,
// so no time zone can move the date by a day.
function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${MONTHS[month - 1]} ${day}, ${year}`
}

// A small arrow after a link that opens another site.
function OutIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h6v6" />
      <path d="M20 4l-9 9" />
      <path d="M18 14v6H4V6h6" />
    </svg>
  )
}

// Moves to a part of the page and puts keyboard focus there, so the next Tab continues from it.
// The jump is instant: nothing on this page moves (.claude/rules/motion.md).
function jumpTo(target: HTMLElement | null) {
  if (!target) return
  target.scrollIntoView()
  target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
}

// The Sources page: every rule source and every research source, in the home page's look. Nothing moves.
function SourcesPage() {
  const { sources, buttons } = site

  // "Source 12" links on other pages open this page as #/sources?source=12: jump to that entry.
  const [params] = useSearchParams()
  const wanted = params.get('source')
  useEffect(() => {
    if (wanted) jumpTo(document.getElementById(`source-${wanted}`))
  }, [wanted])
  const kindLabel = messages.summary.sourceKinds as Record<string, string>
  // Which kind of secondary source a research source is, if any (for its small tag).
  const secondaryOf = new Map(sources.secondary.flatMap((group) => group.numbers.map((n) => [n, group.label] as const)))

  const jumps = [
    { href: '#rules', label: `01 · ${sources.rulesTitle} · ${ruleSources.length}` },
    { href: '#research', label: `02 · ${sources.researchTitle} · ${researchSources.length}` },
    { href: '#secondary', label: `03 · ${sources.secondaryTitle}` },
  ]

  return (
    <>
      <PageHero kicker={sources.title} title={sources.headline} intro={sources.intro}>
        <nav aria-label={sources.onThisPage} className="mt-7">
          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {jumps.map((jump) => (
              <li key={jump.href}>
                {/* Plain anchors: the page scrolls to the section, with no animation. */}
                <a
                  href={jump.href}
                  onClick={(e) => {
                    // The address uses "#" for the page itself, so the jump is done here instead.
                    e.preventDefault()
                    jumpTo(document.querySelector<HTMLElement>(`${jump.href} h2`))
                  }}
                  className="inline-block rounded-full border border-scale-line bg-surface px-4.5 py-2 text-ink no-underline hover:border-pine">
                  {jump.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {/* 01 · The rules: one row per source, with the date it was opened. */}
      <PageSection id="rules" kicker={`01 · ${sources.rulesKicker}`} title={sources.rulesTitle}>
        <p className="mt-3.5 mb-0 max-w-[46em] text-lg">{sources.rulesIntro}</p>
        <p className="mt-2 mb-0 max-w-[46em] text-ink-muted">{messages.glossary.cpic}</p>
        <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0">
          {ruleSources.map((source) => (
            <li key={source.id}>
              <Panel className="flex flex-wrap items-center gap-x-7 gap-y-2.5 px-6 py-4.5">
                <span className="w-36 shrink-0 rounded-full border-[1.5px] border-pine px-2.5 py-0.5 text-center text-sm font-bold text-pine-deep">
                  {kindLabel[source.kind] ?? source.kind}
                </span>
                <div className="min-w-0 flex-[1_1_22rem]">
                  <p className="m-0 leading-snug font-bold break-words">{source.title}</p>
                  <p className="mt-0.5 mb-0 text-[0.9375rem] text-ink-muted">
                    {source.publisher}
                    {source.published ? ` · ${source.published}` : ''}
                  </p>
                </div>
                <span className="shrink-0 text-[0.9375rem] whitespace-nowrap">
                  <b>{sources.openedLabel}</b> {formatDate(source.openedOn)}
                </span>
                {/* Every source link says the same words, so each one's full name includes its source's title. */}
                <a href={source.url} aria-label={`${sources.openSource}: ${source.title}`} className="inline-flex shrink-0 items-center gap-1 py-2 text-[0.9375rem] whitespace-nowrap">
                  {sources.openSource}
                  <OutIcon />
                </a>
              </Panel>
            </li>
          ))}
        </ul>
      </PageSection>

      {/* 02 · The research: the numbered list from the research paper. */}
      <PageSection id="research" kicker={`02 · ${sources.researchKicker}`} title={sources.researchTitle}>
        <p className="mt-3.5 mb-0 max-w-[46em] text-lg">{sources.researchIntro}</p>
        <Panel className="mt-4 max-w-[46em] px-4 py-3 text-base">{sources.withheldNote}</Panel>
        <Panel className="mt-6 overflow-hidden">
          <ol className="m-0 list-none p-0">
            {researchSources.map((source) => (
              // The id lets the "Source 12" tags on other pages point here.
              <li key={source.number} id={`source-${source.number}`} className="flex gap-4 border-b border-border px-[clamp(1rem,3vw,1.5rem)] py-4 last:border-b-0">
                <span className="w-9 shrink-0 text-right text-lg font-bold text-pine-deep">{source.number}</span>
                <div className="min-w-0 flex-1">
                  {/* A source with no link (url is null) shows plain text: its company name is withheld. */}
                  <p className="m-0 break-words">{source.url ? <a href={source.url}>{source.text}</a> : source.text}</p>
                  {secondaryOf.has(source.number) && (
                    <p className="mt-1.5 mb-0">
                      <span className="inline-block rounded-full border border-dashed border-no-data-gray px-2.5 text-sm text-no-data-gray">
                        {secondaryOf.get(source.number)}
                      </span>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Panel>
      </PageSection>

      {/* 03 · A note on the sources: which ones are secondary. */}
      <section id="secondary" aria-labelledby="secondary-title" className="scroll-mt-6 py-8 sm:py-10">
        <div className="rounded-[18px] border-2 border-dashed border-dashed-border px-[clamp(1.125rem,4vw,2rem)] py-[clamp(1.25rem,4vw,1.875rem)]">
          <Kicker>03 · {sources.secondaryKicker}</Kicker>
          <h2 id="secondary-title" className="mt-2.5 mb-0 text-[clamp(1.5rem,3.4vw,2rem)] font-bold text-pine-deep">
            {sources.secondaryTitle}
          </h2>
          <p className="mt-2 mb-0 max-w-[46em]">{sources.secondaryIntro}</p>
          <dl className="m-0 mt-5 grid gap-x-8 gap-y-4.5 sm:grid-cols-2 lg:grid-cols-3">
            {sources.secondary.map((group) => (
              <div key={group.label}>
                <dt className="font-bold">{group.label}</dt>
                <dd className="m-0 mt-1.5">{group.numbers.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <NextSteps text={site.research.ctaText}>
        <LightLink to="/research">{buttons.readResearch}</LightLink>
        <LightLink to="/demo" outline>
          {buttons.previewDemo}
        </LightLink>
      </NextSteps>
    </>
  )
}

export default SourcesPage
