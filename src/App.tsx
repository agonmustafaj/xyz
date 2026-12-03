import { Route, Routes } from 'react-router-dom'
import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { Grain } from './components/Grain'
import { Nav } from './components/Nav'
import { PinGate } from './components/PinGate'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <PinGate>
      <Grain />
      <CustomCursor />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience/:slug" element={<ExperiencePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </PinGate>
  )
}
