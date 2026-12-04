import { Route, Routes } from 'react-router-dom'
import { BackToTop } from './components/BackToTop'
import { Footer } from './components/Footer'
import { Grain } from './components/Grain'
import { Nav } from './components/Nav'
import { PinGate } from './components/PinGate'
import { CertificationsPage } from './pages/CertificationsPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <PinGate>
      <Grain />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/experience/:slug" element={<ExperiencePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </PinGate>
  )
}
