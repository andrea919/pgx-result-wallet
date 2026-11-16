import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { lazy, Suspense, useCallback, useRef, useState, type ReactNode } from 'react'
import site from '../../data/site.json'
import { PrimaryLink, SecondaryLink } from '../../pages/PageParts.tsx'
import type { HelixPose } from './Helix.tsx'
import HelixStill from './HelixStill.tsx'
import { CpicPanel, ExampleCard, GenePicker, PaperPanel, SpeedPanel, WhyPanel } from './StoryPanels.tsx'
import { exampleTerms } from './storyData.ts'
import { useMediaQuery, usePrefersReducedMotion } from './useMedia.ts'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// The 3D code is a separate download, loaded only here, so the demo and other pages stay light.
const Helix = lazy(() => import('./Helix.tsx'))

const { home, buttons } = site
const story = home.story
const chapters = story.chapters

// Where the helix sits behind the right half of the page in each chapter (three.js units, 0 = the middle).
// It moves aside and fades when a panel needs the room.
const POSES: HelixPose[] = [
  { x: 0.4, y: 0, scale: 1, opacity: 1, tilt: -0.3 },
  { x: -1.7, y: 0, scale: 0.95, opacity: 1, tilt: 0 },
  { x: -2.3, y: 0, scale: 0.8, opacity: 0.3, tilt: 0 },
  { x: -2.5, y: 0, scale: 0.75, opacity: 0.2, tilt: 0 },
  { x: -2.5, y: 0, scale: 0.75, opacity: 0.18, tilt: 0 },
  { x: -2.6, y: 0, scale: 0.72, opacity: 0.15, tilt: 0 },
  { x: -2.6, y: 0, scale: 0.7, opacity: 0.12, tilt: 0 },
  { x: -2.7, y: 0.2, scale: 0.8, opacity: 0.12, tilt: -0.3 },
]
const PHONE_POSE: HelixPose = { x: 0, y: 0, scale: 0.85, opacity: 1, tilt: -0.3 }

// Where each panel sits beside its chapter's text on a laptop.
const PANEL_PLACE = ['', 'lg:w-[340px] lg:justify-self-end', 'lg:w-[460px] lg:justify-self-end', 'lg:w-[460px] lg:justify-self-end', 'lg:w-[460px] lg:justify-self-end', 'lg:w-[470px] lg:justify-self-end', 'lg:w-[340px] lg:justify-self-end lg:mr-6', 'lg:w-[460px] lg:justify-self-end']

// The home page: one object (a DNA helix) and short chapters that scroll past it (.claude/rules/motion.md).
// Each chapter holds its text and its panel, in reading order, so keyboard and screen reader users meet
// them in the same order as everyone else. The page reads the same with motion off or without 3D.
function HomeStory() {
  const wide = useMediaQuery('(min-width: 1024px)')
  const reducedMotion = usePrefersReducedMotion()

  // Which chapter is in the middle of the screen, and how far the story has scrolled (0 to 1).
  const [active, setActive] = useState(0)
  const progress = useRef(0)
  // The picked gene (-1 = all six lit) and the picked CYP2D6 result, shared by every panel.
  const [gene, setGene] = useState(-1)
  const [term, setTerm] = useState(() => Math.max(0, exampleTerms.findIndex((t) => t.id === 'intermediate-metabolizer')))
  // True when the browser cannot draw 3D: the still picture is shown instead.
  const [no3d, setNo3d] = useState(false)
  const onFail = useCallback(() => setNo3d(true), [])

  const container = useRef<HTMLDivElement>(null)
  const sections = useRef<(HTMLElement | null)[]>([])

  // GSAP ScrollTrigger only watches the scroll here. Nothing is pinned or hijacked: the page scrolls normally.
  useGSAP(
    () => {
      sections.current.forEach((section, i) => {
        if (!section) return
        ScrollTrigger.create({
          trigger: section,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (self.isActive) setActive(i)
          },
        })
      })
      ScrollTrigger.create({
        trigger: container.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progress.current = self.progress
        },
      })
    },
    { scope: container, dependencies: [wide] },
  )

  // Genes lit on the helix: the picked gene (or all six) while choosing, then CYP2D6 for the codeine example.
  const lit = active === 1 ? (gene >= 0 ? [gene] : [0, 1, 2, 3, 4, 5]) : active >= 2 && active <= 5 ? [1] : []

  const helix = (pose: HelixPose, litGenes: number[]) =>
    no3d ? (
      <HelixStill lit={litGenes} />
    ) : (
      <Suspense fallback={<HelixStill lit={litGenes} />}>
        <Helix pose={pose} lit={litGenes} progress={progress} still={reducedMotion} onFail={onFail} />
      </Suspense>
    )

  // The panel that goes with each chapter.
  const panels: (ReactNode | null)[] = [
    null,
    <>
      {/* On a phone there is no helix beside the list, so a still drawing shows the lit gene. */}
      {!wide && (
        <div className="mx-auto mb-4 h-56 w-28">
          <HelixStill lit={gene >= 0 ? [gene] : [0, 1, 2, 3, 4, 5]} />
        </div>
      )}
      <GenePicker selected={gene} onSelect={setGene} />
    </>,
    <SpeedPanel term={term} onPick={setTerm} />,
    <ExampleCard term={term} onPick={setTerm} withSource={false} />,
    <ExampleCard term={term} onPick={setTerm} withSource />,
    <CpicPanel term={term} onPick={setTerm} />,
    <PaperPanel />,
    <WhyPanel />,
  ]

  const goTo = (i: number) => sections.current[i]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })

  return (
    <>
      <div ref={container} className="relative">
        {/* Laptop: the helix stays on screen behind the right half while the chapters scroll past (CSS sticky). */}
        {wide && (
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[56%]">
            <div className="sticky top-0 h-screen">{helix(POSES[active], lit)}</div>
          </div>
        )}

        {chapters.map((chapter, i) => (
          <section
            key={chapter.id}
            ref={(el) => {
              sections.current[i] = el
            }}
            aria-labelledby={`chapter-${chapter.id}`}
            className="relative grid min-h-[70vh] scroll-mt-4 content-center items-center gap-x-12 gap-y-7 py-14 lg:min-h-[88vh] lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)]"
          >
            <div>
              <p className="m-0 text-sm font-bold tracking-wider text-pine uppercase lg:text-[0.9375rem]">{chapter.kicker}</p>
              {i === 0 ? (
                <h1 id={`chapter-${chapter.id}`} className="mt-3.5 mb-0 text-[clamp(2.5rem,5.5vw,4.4rem)] leading-[1.04] tracking-tight text-pine-deep">
                  {chapter.title}
                </h1>
              ) : (
                <h2 id={`chapter-${chapter.id}`} className="mt-3.5 mb-0 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.04] font-bold tracking-tight text-pine-deep">
                  {chapter.title}
                </h2>
              )}
              <p className="mt-4.5 mb-0 max-w-[30em] text-xl leading-snug">{i === 0 ? story.lead : chapter.lead}</p>

              {i === 0 && (
                <>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <PrimaryLink to="/demo" large>
                      {buttons.previewDemo}
                    </PrimaryLink>
                    <SecondaryLink to="/research" large>
                      {buttons.readResearch}
                    </SecondaryLink>
                  </div>
                  <p className="mt-5 mb-0 max-w-[36em] text-base text-ink-muted">{home.prototypeNote}</p>
                  {/* On a phone the helix shows here, under the opening words. */}
                  {!wide && <div className="mx-auto mt-6 h-80 w-full max-w-sm">{helix(PHONE_POSE, [])}</div>}
                  <p className="mt-8 mb-0 flex items-center gap-2 text-[0.9375rem] text-ink-muted">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 5v14" />
                      <path d="M6 13l6 6 6-6" />
                    </svg>
                    {story.scrollHint}
                  </p>
                </>
              )}

              {/* A small hint to try the panel. White with a pine edge: the safety tint is kept for the doctor box. */}
              {'hint' in chapter && chapter.hint && (
                <p className="mt-5 mb-0 inline-flex items-center gap-2 rounded-full border border-pine/40 bg-surface px-3.5 py-1.5 text-[0.9375rem] font-bold text-pine">
                  {chapter.hint}
                </p>
              )}

              {i === chapters.length - 1 && (
                <div className="mt-7">
                  <PrimaryLink to="/demo" large>
                    {buttons.previewDemo}
                  </PrimaryLink>
                </div>
              )}
            </div>

            {/* The chapter's panel: beside the text on a laptop, under it on a phone.
                It brightens when its chapter is in the middle of the screen. */}
            {panels[i] && (
              <div
                className={`w-full max-w-full transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${PANEL_PLACE[i]} ${
                  !wide || i === active ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-60'
                }`}
              >
                {panels[i]}
              </div>
            )}
          </section>
        ))}

        {/* Where you are in the story. Each dot jumps to its chapter. */}
        {wide && (
          <nav aria-label={story.chaptersLabel} className="fixed top-1/2 right-4 z-10 -translate-y-1/2">
            <ol className="m-0 flex list-none flex-col gap-3 p-0">
              {chapters.map((chapter, i) => (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={chapter.title}
                    aria-current={i === active ? 'step' : undefined}
                    className={`block w-3.5 cursor-pointer rounded-full border-2 border-pine p-0 transition-[height,background-color] duration-300 motion-reduce:transition-none ${
                      i === active ? 'h-8 bg-pine' : 'h-3.5 bg-surface'
                    }`}
                  />
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>

      {/* The ending: the name, large, like a signature. The site footer below keeps the notice. */}
      <p aria-hidden="true" className="m-0 mt-10 overflow-hidden text-[clamp(2.4rem,9.4vw,8.4rem)] leading-[0.9] font-bold tracking-[-0.04em] whitespace-nowrap text-pine-deep">
        {story.wordmark}
      </p>
    </>
  )
}

export default HomeStory
