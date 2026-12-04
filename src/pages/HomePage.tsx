import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { About } from '../components/About'
import { Certifications } from '../components/Certifications'
import { Contact } from '../components/Contact'
import { Hero } from '../components/Hero'
import { Journey } from '../components/Journey'
import { Loader } from '../components/Loader'
import { Personality } from '../components/Personality'
import { Projects } from '../components/Projects'
import { Seo } from '../components/Seo'
import { Tech } from '../components/Tech'
import { site } from '../data/content'

const LOADER_MS = 700
const LOADER_SEEN_KEY = 'bf-loader-seen'

export function HomePage() {
  const [loading, setLoading] = useState(true)
  const [ready, setReady] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let seen = false
    try {
      seen = sessionStorage.getItem(LOADER_SEEN_KEY) === '1'
    } catch {
      /* ignore */
    }
    const delay = reduce || seen ? 120 : LOADER_MS

    const t = window.setTimeout(() => {
      setLoading(false)
      try {
        sessionStorage.setItem(LOADER_SEEN_KEY, '1')
      } catch {
        /* ignore */
      }
      window.setTimeout(() => setReady(true), reduce || seen ? 40 : 100)
    }, delay)

    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const el = document.getElementById(id)
    if (!el) return
    const t = window.setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, loading ? 400 : 80)
    return () => window.clearTimeout(t)
  }, [location.hash, loading])

  return (
    <>
      <Seo
        title={`${site.name} | BSc Computer Science Portfolio`}
        description="Blerta Ferati, BSc Computer Science. Portfolio of hackathons, data and AI training, and digital work."
        path="/"
        image={site.portraitAi.src}
      />
      <Loader visible={loading} />
      <Hero ready={ready} />
      <About />
      <Projects />
      <Certifications />
      <Tech />
      <Journey />
      <Personality />
      <Contact />
    </>
  )
}
