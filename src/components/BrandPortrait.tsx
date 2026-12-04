import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data/content'

/**
 * Agon-minded About portrait: soft brand-pink field, intentional inset crop,
 * single rose accent mark. Not a plain photo dump.
 */
export function BrandPortrait() {
  const reduce = useReducedMotion()

  return (
    <motion.figure
      className="relative mx-auto w-full max-w-[340px] lg:mx-0 lg:max-w-none"
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Soft brand atmosphere field */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden"
        style={{
          background:
            'linear-gradient(165deg, #F8DDE8 0%, #FFF9FB 48%, #F4EAF0 100%)',
        }}
      >
        {/* Faint grid for craft atmosphere */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(197,138,167,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(197,138,167,0.35) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'linear-gradient(to bottom, black 0%, transparent 92%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, transparent 92%)',
          }}
          aria-hidden="true"
        />

        {/* Inset portrait plane - left-biased like the brand-frame ref */}
        <div className="absolute inset-[11%_18%_11%_11%] overflow-hidden shadow-[0_18px_50px_rgba(197,138,167,0.18)]">
          <img
            src={site.portraitPhoto.src}
            alt={site.portraitPhoto.alt}
            width={900}
            height={1200}
            className="block h-full w-full object-cover object-[50%_12%]"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Rose accent mark - right of the face plane */}
        <motion.span
          className="pointer-events-none absolute top-[28%] right-[9%] h-2.5 w-2.5 rounded-full bg-secondary"
          aria-hidden="true"
          animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Soft secondary bloom near accent */}
        <span
          className="pointer-events-none absolute top-[24%] right-[5%] h-16 w-16 rounded-full bg-accent/15 blur-2xl"
          aria-hidden="true"
        />
      </div>
      <figcaption className="sr-only">{site.portraitPhoto.alt}</figcaption>
    </motion.figure>
  )
}
