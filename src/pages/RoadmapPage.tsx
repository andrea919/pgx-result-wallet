import site from '../data/site.json'
import { BulletList, PageSection, TextPage } from './PageParts.tsx'

function RoadmapPage() {
  const { roadmap } = site

  return (
    <TextPage title={roadmap.title}>
      <p>{roadmap.intro}</p>

      <PageSection title={roadmap.stepsTitle}>
        {/* One white card per step. An ordered list keeps the order for screen readers. */}
        <ol className="m-0 list-none space-y-4 p-0">
          {roadmap.steps.map((step) => (
            <li key={step.title} className="rounded-lg border border-border bg-surface p-5">
              <h3 className="mb-2 text-lg font-bold text-ink">{step.title}</h3>
              <p className="m-0">
                <strong>{roadmap.whenLabel}</strong> {step.when}
              </p>
              <p className="m-0">
                <strong>{roadmap.goalLabel}</strong> {step.goal}
              </p>
              {step.checkpoint && (
                <p className="m-0">
                  <strong>{roadmap.checkpointLabel}</strong> {step.checkpoint}
                </p>
              )}
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection title={roadmap.laterTitle}>
        <p>{roadmap.laterIntro}</p>
        <BulletList>
          {roadmap.later.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </BulletList>
      </PageSection>
    </TextPage>
  )
}

export default RoadmapPage
