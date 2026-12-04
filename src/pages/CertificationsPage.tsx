import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Certifications } from '../components/Certifications'
import { Seo } from '../components/Seo'
import { certificationsPage, site } from '../data/content'

export function CertificationsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Seo
        title={`Certifications | ${site.name}`}
        description={certificationsPage.intro}
        path="/certifications"
        image="/images/certs/LANGDLBFTDUU.webp"
      />
      <div className="pt-10">
        <div className="mx-auto max-w-6xl px-5 pt-20 md:px-8">
          <Link
            to="/#certifications"
            className="inline-flex items-center gap-2 text-sm tracking-[0.08em] text-text/60 uppercase transition-colors hover:text-text"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            Back
          </Link>
        </div>
        <Certifications showPageLink={false} />
      </div>
    </>
  )
}
