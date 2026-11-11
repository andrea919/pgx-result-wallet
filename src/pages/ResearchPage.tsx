import site from '../data/site.json'
import { LightLink, NextSteps, PageHero, PageSection, Panel, SourceTag } from './PageParts.tsx'

// The Research page: a still, serious summary of the research paper, in the home page's look.
// The two key findings use the same reviewed wording as the home page (site.json, home.why).
function ResearchPage() {
  const { research, home, buttons } = site
  const findings = home.why.items.filter((item) => item.sourceNumber === 12 || item.sourceNumber === 14)

  return (
    <>
      <PageHero kicker={research.title} title={research.headline} intro={research.intro} />

      {/* 01 · The core problem, set large like a quote. */}
      <section aria-labelledby="problem-title" className="py-6 sm:py-8">
        <Panel className="px-[clamp(1.25rem,5.5vw,3.5rem)] py-[clamp(1.5rem,5vw,3rem)]">
          <h2 id="problem-title" className="m-0 text-sm font-bold tracking-wider text-ink-muted uppercase sm:text-[0.9375rem]">
            01 · {research.problemTitle}
          </h2>
          <p className="mt-4 mb-0 max-w-[26em] text-[clamp(1.5rem,3.6vw,2.25rem)] leading-tight font-bold text-pine-deep">{research.problem}</p>
        </Panel>
      </section>

      {/* 02 · Key findings: the figure large, the sentence under it, the source last. */}
      <PageSection kicker={`02 · ${research.findingsTitle}`} title={research.findingsHeadline}>
        <ul className="m-0 mt-7 grid list-none gap-8 p-0 md:grid-cols-2">
          {findings.map((item) => (
            <li key={item.sourceNumber} className="border-t-[3px] border-pine pt-5">
              <p className="m-0 text-[clamp(2rem,5vw,3rem)] leading-[1.05] font-bold text-pine">{item.stat}</p>
              <p className="mt-3.5 mb-0 text-lg">{item.text}</p>
              <p className="mt-2.5 mb-0">
                <SourceTag number={item.sourceNumber} label={item.sourceLabel} />
              </p>
            </li>
          ))}
        </ul>
      </PageSection>

      {/* 03 · Gaps in everyday care: three numbered panels. */}
      <PageSection kicker={`03 · ${research.gapsTitle}`} title={research.gapsHeadline}>
        <p className="mt-3.5 mb-0 max-w-[36em] text-lg">{research.gapsIntro}</p>
        <ol className="m-0 mt-7 grid list-none gap-5 p-0 md:grid-cols-3">
          {research.gaps.map((gap, i) => (
            <li key={gap.text}>
              <Panel className="flex h-full flex-col gap-3.5 p-7">
                <span aria-hidden="true" className="text-[2.5rem] leading-none font-bold text-scale-point">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="m-0 text-xl leading-snug font-bold">{gap.text}</p>
                {/* Only some gaps have a source number in the research notes. */}
                {gap.sourceNumber !== undefined && gap.sourceLabel !== undefined && (
                  <p className="mt-auto mb-0">
                    <SourceTag number={gap.sourceNumber} label={gap.sourceLabel} />
                  </p>
                )}
              </Panel>
            </li>
          ))}
        </ol>
      </PageSection>

      <NextSteps text={research.ctaText}>
        <LightLink to="/sources">{research.sourcesLink}</LightLink>
        <LightLink to="/demo" outline>
          {buttons.previewDemo}
        </LightLink>
      </NextSteps>
    </>
  )
}

export default ResearchPage
