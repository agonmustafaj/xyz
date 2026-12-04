import { motion, useReducedMotion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { contact, site } from '../data/content'
import { LinkedInIcon } from './icons'

/**
 * Agon-minded About identity card: photo + name/role + LinkedIn/email CTAs,
 * recolored to Blerta brand pinks (no decorative rose circle, no dark navy).
 */
export function BrandPortrait() {
  const reduce = useReducedMotion()

  return (
    <motion.article
      className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-[1.75rem] border border-accent/25 bg-bg shadow-[0_24px_60px_rgba(197,138,167,0.16)] lg:mx-0 lg:max-w-none"
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`${site.name} profile`}
    >
      {/* Photo plane */}
      <div className="relative aspect-[5/5.4] overflow-hidden bg-bg-alt">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 50% 35%, rgba(248,221,232,0.9) 0%, rgba(244,234,240,0.55) 45%, #F4EAF0 100%)',
          }}
          aria-hidden="true"
        />
        <img
          src={site.portraitPhoto.src}
          alt={site.portraitPhoto.alt}
          width={1200}
          height={1300}
          className="relative z-[1] block h-full w-full object-cover object-[50%_18%]"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Identity */}
      <div className="bg-bg px-5 pt-5 pb-4 sm:px-6">
        <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-text uppercase">
          <span
            className="inline-block h-2 w-2 shrink-0 rounded-full bg-secondary shadow-[0_0_0_3px_rgba(233,169,197,0.35)]"
            aria-hidden="true"
          />
          {site.initials}
        </p>
        <h3 className="mt-3 font-serif text-[1.85rem] leading-none tracking-[-0.02em] text-text sm:text-[2.05rem]">
          {site.name}
        </h3>
        <p className="mt-2.5 text-sm text-text/60 sm:text-[0.95rem]">
          BSc Computer Science
        </p>
      </div>

      {/* Actions */}
      <div className="border-t border-accent/15 bg-bg-alt/80 px-5 pt-4 pb-5 sm:px-6">
        <ul className="flex gap-2.5">
          <li>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-bg text-text/80 transition-colors hover:border-accent/45 hover:bg-primary/60 hover:text-text"
              aria-label="Blerta Ferati on LinkedIn"
            >
              <LinkedInIcon size={17} />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-bg text-text/80 transition-colors hover:border-accent/45 hover:bg-primary/60 hover:text-text"
              aria-label={`Email ${contact.email}`}
            >
              <Mail size={17} strokeWidth={1.6} />
            </a>
          </li>
        </ul>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-2xl border border-accent/30 bg-bg px-3 py-3 text-center text-[12px] font-medium tracking-[0.06em] text-text transition-colors hover:border-accent/55 hover:bg-primary/50"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center justify-center rounded-2xl bg-accent px-3 py-3 text-center text-[12px] font-medium tracking-[0.06em] text-bg transition-colors hover:bg-secondary hover:text-text"
          >
            Email
          </a>
        </div>
      </div>
    </motion.article>
  )
}
