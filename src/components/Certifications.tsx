import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { certificationsPage, courseraCerts } from '../data/content'
import { SectionReveal } from './SectionReveal'

type Props = {
  /** Limit cards on the homepage preview. */
  limit?: number
  showPageLink?: boolean
}

export function Certifications({ limit, showPageLink = true }: Props) {
  const items = typeof limit === 'number' ? courseraCerts.slice(0, limit) : courseraCerts

  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 bg-bg-alt py-24 md:py-32"
      aria-labelledby="certifications-heading"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionReveal>
          <p className="mb-4 text-[11px] tracking-[0.28em] text-accent uppercase">
            {certificationsPage.eyebrow}
          </p>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2
                id="certifications-heading"
                className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.05] tracking-[-0.02em]"
              >
                {certificationsPage.heading}
              </h2>
              <p className="mt-4 text-text/65">{certificationsPage.intro}</p>
            </div>
            <p className="text-sm tracking-[0.14em] text-text/45 uppercase">
              {courseraCerts.length} credentials
            </p>
          </div>
        </SectionReveal>

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-6">
          {items.map((cert, index) => (
            <li key={cert.id}>
              <SectionReveal delay={Math.min(index * 0.04, 0.2)}>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full border border-accent/20 bg-bg transition-colors hover:border-accent/45"
                >
                  <div className="aspect-[16/9] overflow-hidden border-b border-accent/15 bg-bg-alt">
                    <img
                      src={cert.image}
                      alt={`Coursera certificate: ${cert.title}`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="p-3 sm:p-5">
                    <p className="text-[10px] tracking-[0.14em] text-accent uppercase sm:text-[11px] sm:tracking-[0.16em]">
                      {cert.issuer}
                    </p>
                    <h3 className="font-serif mt-1.5 text-base leading-snug tracking-[-0.02em] sm:mt-2 sm:text-xl">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-[11px] leading-relaxed text-text/55 sm:mt-3 sm:text-sm">
                      {cert.completed} · ID: {cert.id}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] tracking-[0.12em] text-accent uppercase sm:mt-5 sm:gap-2 sm:text-xs sm:tracking-[0.14em]">
                      Verify
                      <ArrowUpRight size={14} strokeWidth={1.5} />
                    </span>
                  </div>
                </a>
              </SectionReveal>
            </li>
          ))}
        </ul>

        {showPageLink && (
          <SectionReveal className="mt-12">
            <Link
              to="/certifications"
              className="inline-flex items-center gap-2 text-sm tracking-[0.12em] text-accent uppercase transition-opacity hover:opacity-70"
            >
              View all certifications
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
          </SectionReveal>
        )}
      </div>
    </section>
  )
}
