import { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { BackToTop } from './components/BackToTop'
import { Footer } from './components/Footer'
import { Grain } from './components/Grain'
import { Nav } from './components/Nav'
import { site } from './data/content'
import { CertificationsPage } from './pages/CertificationsPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import './index.css'

/**
 * Authenticated shell — lazy-loaded after PIN unlock so the gate
 * does not download framer-motion / route / gallery bundles.
 */
export default function SiteApp() {
  useEffect(() => {
    const href =
      site.portraitAi.srcSet?.split(',')[0]?.trim().split(' ')[0] || site.portraitAi.src
    const existing = document.querySelector(`link[rel="preload"][as="image"][href="${href}"]`)
    if (existing) return

    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'image'
    link.href = href
    link.setAttribute('fetchpriority', 'high')
    if (site.portraitAi.srcSet) {
      link.setAttribute('imagesrcset', site.portraitAi.srcSet)
      link.setAttribute('imagesizes', site.portraitAi.sizes || '420px')
    }
    document.head.appendChild(link)

    return () => {
      link.remove()
    }
  }, [])

  return (
    <BrowserRouter>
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
    </BrowserRouter>
  )
}
