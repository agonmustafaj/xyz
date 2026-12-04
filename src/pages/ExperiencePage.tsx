import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  experiencePath,
  experiences,
  getExperience,
  site,
  type Experience,
} from '../data/content'
import { SectionReveal } from '../components/SectionReveal'
import { Seo } from '../components/Seo'

const kindLabel: Record<Experience['kind'], string> = {
  hackathon: 'Hackathon',
  certification: 'Certification',
  education: 'Education',
  learning: 'Learning',
  milestone: 'Milestone',
}

function Gallery({ images }: { images: NonNullable<Experience['images']> }) {
  const [active, setActive] = useState(0)
  const current = images[active]

  return (
    <div className="space-y-4">
      <figure className="overflow-hidden border border-accent/20 bg-bg-alt">
        <img
          src={current.src}
          alt={current.alt}
          className="aspect-[16/10] w-full object-cover"
          decoding="async"
          fetchPriority="high"
        />
        <figcaption className="border-t border-accent/15 px-4 py-3 text-sm text-text/55">
          {current.alt}
        </figcaption>
      </figure>
      {images.length > 1 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className={`block aspect-[4/3] w-full overflow-hidden border transition-opacity ${
                  i === active
                    ? 'border-accent opacity-100'
                    : 'border-accent/15 opacity-70 hover:opacity-100'
                }`}
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={i === active}
              >
                <img
                  src={img.src}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function ExperiencePage() {
  const { slug = '' } = useParams()
  const experience = getExperience(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!experience) {
    return <Navigate to="/" replace />
  }

  const index = experiences.findIndex((e) => e.slug === experience.slug)
  const prev = index > 0 ? experiences[index - 1] : undefined
  const next = index < experiences.length - 1 ? experiences[index + 1] : undefined
  const heroImage = experience.images?.[0]?.src ?? site.portraitAi.src

  return (
    <article className="pb-24 md:pb-32">
      <Seo
        title={`${experience.title} | ${site.name}`}
        description={experience.summary}
        path={`/experience/${experience.slug}`}
        image={heroImage}
        type="article"
      />
      <header className="relative overflow-hidden border-b border-accent/15 bg-bg-alt pt-28 pb-16 md:pt-32 md:pb-20">
        <div
          className="grid-faint pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm tracking-[0.08em] text-text/60 uppercase transition-colors hover:text-text"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            Back
          </Link>
          <p className="mt-10 text-[11px] tracking-[0.28em] text-accent uppercase">
            {kindLabel[experience.kind]} · {experience.date}
          </p>
          <p className="mt-3 text-[11px] tracking-[0.18em] text-text/45 uppercase">
            {experience.eyebrow}
          </p>
          <h1 className="font-serif mt-4 max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.05] tracking-[-0.02em] text-balance">
            {experience.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text/70">
            {experience.summary}
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-14 px-5 pt-14 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-20">
        <SectionReveal>
          <div className="space-y-5 text-base leading-relaxed text-text/75 md:text-lg">
            {experience.body.map((para) => (
              <p key={para.slice(0, 56)}>{para}</p>
            ))}
          </div>
          {experience.quote && (
            <blockquote className="mt-10 border-l border-accent/35 pl-5 text-lg leading-relaxed text-text/75 italic">
              “{experience.quote}”
            </blockquote>
          )}
          {experience.tech && experience.tech.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-accent/20 pt-8">
              {experience.tech.map((t) => (
                <li
                  key={t}
                  className="text-xs tracking-[0.14em] text-text/50 uppercase"
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
        </SectionReveal>

        {experience.images && experience.images.length > 0 && (
          <SectionReveal delay={0.08}>
            <Gallery images={experience.images} />
          </SectionReveal>
        )}
      </div>

      <nav
        className="mx-auto mt-20 max-w-6xl border-t border-accent/20 px-5 pt-10 md:px-8"
        aria-label="More experiences"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-stretch sm:justify-between">
          {prev ? (
            <Link
              to={experiencePath(prev.slug)}
              className="group flex max-w-sm flex-col gap-2 transition-opacity hover:opacity-80"
            >
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-text/45 uppercase">
                <ArrowLeft size={14} strokeWidth={1.5} />
                Previous
              </span>
              <span className="font-serif text-xl tracking-[-0.02em] group-hover:text-accent">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={experiencePath(next.slug)}
              className="group flex max-w-sm flex-col gap-2 sm:items-end sm:text-right transition-opacity hover:opacity-80"
            >
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-text/45 uppercase">
                Next
                <ArrowRight size={14} strokeWidth={1.5} />
              </span>
              <span className="font-serif text-xl tracking-[-0.02em] group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          ) : null}
        </div>
      </nav>
    </article>
  )
}
