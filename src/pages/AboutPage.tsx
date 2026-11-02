import site from '../data/site.json'
import { BulletList, PageSection, TextPage } from './PageParts.tsx'

function AboutPage() {
  const { about } = site

  return (
    <TextPage title={about.title}>
      <PageSection title={about.builtTitle}>
        {about.built.map((sentence) => (
          <p key={sentence}>{sentence}</p>
        ))}
        {/* The names are not decided yet. The JSON keeps a TODO for the team. */}
        <p>{about.teamNamesShown}</p>
      </PageSection>

      <PageSection title={about.notTitle}>
        <BulletList>
          {about.not.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </BulletList>
      </PageSection>
    </TextPage>
  )
}

export default AboutPage
