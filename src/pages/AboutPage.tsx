import type { ReactNode } from 'react'
import site from '../data/site.json'
import { LightLink, NextSteps, PageHero, PageSection, Panel } from './PageParts.tsx'

// Small icons for "What it is not". The "icon" word in site.json picks one. They carry no meaning alone.
const icons: Record<string, ReactNode> = {
  person: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </>
  ),
  document: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <line x1="8" y1="8" x2="16" y2="8" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="8" y1="16" x2="12" y2="16" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <line x1="16" y1="16" x2="21" y2="21" />
    </>
  ),
  building: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V8l7-4 7 4v13" />
      <line x1="9" y1="21" x2="9" y2="13" />
      <line x1="15" y1="21" x2="15" y2="13" />
    </>
  ),
}

// The About page: who built it, what it is not, and privacy, in the home page's look. Nothing moves.
function AboutPage() {
  const { about, buttons } = site

  return (
    <>
      <PageHero kicker={about.title} title={about.headline} intro={about.intro} />

      {/* 01 · Who built it. */}
      <PageSection kicker={`01 · ${about.builtTitle}`} title={about.team.map((person) => person.name).join(' and ')}>
        <ul className="m-0 mt-6 grid list-none gap-5 p-0 md:grid-cols-2">
          {about.team.map((person) => (
            <li key={person.name}>
              <Panel className="flex items-center gap-4.5 p-7">
                {/* The initial in a circle stands in for a photo. No photos of people are used. */}
                <span aria-hidden="true" className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-pine text-[1.625rem] font-bold text-pine-deep">
                  {person.name.charAt(0)}
                </span>
                <span>
                  <b className="block text-2xl">{person.name}</b>
                  <span className="text-ink-muted">{person.detail}</span>
                </span>
              </Panel>
            </li>
          ))}
        </ul>
      </PageSection>

      {/* 02 · What it is not: the three promises, large and plain. */}
      <PageSection kicker={`02 · ${about.notTitle}`} title={about.notHeadline}>
        <ul className="m-0 mt-7 grid list-none gap-5 p-0 md:grid-cols-2">
          {about.not.map((item) => (
            <li key={item.headline}>
              <Panel className="flex h-full flex-col gap-3.5 p-7">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-pine">
                  {icons[item.icon]}
                </svg>
                <p className="m-0 text-xl leading-snug font-bold">{item.headline}</p>
                <p className="m-0 text-ink-muted">{item.text}</p>
              </Panel>
            </li>
          ))}
        </ul>
      </PageSection>

      {/* 03 · Your privacy, plainly. */}
      <section aria-labelledby="privacy-title" className="py-8 sm:py-10">
        <Panel className="flex flex-wrap gap-x-14 gap-y-6 px-[clamp(1.25rem,5vw,3rem)] py-[clamp(1.5rem,4.5vw,2.5rem)]">
          <div className="min-w-0 flex-[1_1_18rem]">
            <p className="m-0 text-sm font-bold tracking-wider text-pine uppercase sm:text-[0.9375rem]">03 · {about.privacyTitle}</p>
            <h2 id="privacy-title" className="mt-3 mb-0 text-[clamp(1.625rem,3.6vw,2.25rem)] leading-tight font-bold text-pine-deep">
              {about.privacyHeadline}
            </h2>
          </div>
          <ul className="m-0 flex min-w-0 flex-[1_1_24rem] list-disc flex-col gap-2.5 pl-5.5 text-lg">
            {about.privacy.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Panel>
      </section>

      <NextSteps text={about.ctaText}>
        <LightLink to="/demo">{buttons.previewDemo}</LightLink>
        <LightLink to="/research" outline>
          {buttons.readResearch}
        </LightLink>
      </NextSteps>
    </>
  )
}

export default AboutPage
