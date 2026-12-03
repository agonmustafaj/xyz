import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data/content'

/** Editorial pink nerve-fiber portrait — Agon AI-section treatment, Blerta brand pinks. */
export function Portrait() {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px] lg:max-w-[460px]">
      <div
        className="pointer-events-none absolute top-[8%] left-[8%] h-[84%] w-[84%] rounded-full bg-[radial-gradient(circle_at_40%_35%,#F8DDE8_0%,#E9A9C544_42%,transparent_72%)]"
        aria-hidden="true"
      />

      <motion.div
        className="relative overflow-hidden rounded-[2rem] border border-accent/25 bg-[#0f0a0e] shadow-[0_24px_60px_rgba(197,138,167,0.22)]"
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src={site.portrait.src}
          alt={site.portrait.alt}
          width={1024}
          height={1024}
          className="block h-full w-full object-cover"
          decoding="async"
          fetchPriority="high"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(15,10,14,0.35)_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0f0a0e]/70 to-transparent"
          aria-hidden="true"
        />
      </motion.div>

      <p className="mt-4 text-center text-[10px] tracking-[0.22em] text-text/40 uppercase">
        Identity · AI-treated portrait
      </p>
    </div>
  )
}
