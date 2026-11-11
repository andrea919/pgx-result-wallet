import { Route, Routes } from 'react-router'
import DemoLayout from './components/DemoLayout.tsx'
import ScrollToTop from './components/ScrollToTop.tsx'
import SiteLayout from './components/SiteLayout.tsx'
import ChoosePatientPage from './demo/ChoosePatientPage.tsx'
import PatientPage from './demo/PatientPage.tsx'
import SummaryPage from './demo/SummaryPage.tsx'
import AboutPage from './pages/AboutPage.tsx'
import HomeStory from './site/home/HomeStory.tsx'
import IdeaPage from './pages/IdeaPage.tsx'
import ResearchPage from './pages/ResearchPage.tsx'
import RoadmapPage from './pages/RoadmapPage.tsx'
import SourcesPage from './pages/SourcesPage.tsx'

// The list of all routes. Each page lives in its own file, so this file rarely changes.
function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Website pages share the site header and footer. */}
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomeStory />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/idea" element={<IdeaPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/sources" element={<SourcesPage />} />
          <Route path="/about" element={<AboutPage />} />
          {/* Any unknown path shows the home page. */}
          <Route path="*" element={<HomeStory />} />
        </Route>

        {/* Demo screens share the dark demo header. */}
        <Route element={<DemoLayout />}>
          <Route path="/demo" element={<ChoosePatientPage />} />
          <Route path="/demo/patient/:patientId" element={<PatientPage />} />
          <Route path="/demo/patient/:patientId/summary" element={<SummaryPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
