import { motion, useReducedMotion } from 'framer-motion'
import { site } from '../data/content'

/**
 * Hero AI nerve portrait, Agon homepage sculpture treatment,
 * recolored to Blerta brand pinks.
 */
export function Portrait() {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto flex w-full max-w-[380px] items-center justify-center lg:max-w-[420px]">
      <div className="relative aspect-square w-full">
        {/* Orbit rings */}
        <div
          className="pointer-events-none absolute inset-[-10%] rounded-full border border-secondary/45 shadow-[0_0_0_12px_rgba(248,221,232,0.35)]"
          style={
            reduce
              ? undefined
              : { animation: 'bf-orbit-spin 28s linear infinite' }
          }
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-[-18%] rounded-full border border-dashed border-accent/40"
          style={
            reduce
              ? undefined
              : {
                  animation: 'bf-orbit-spin 38s linear infinite reverse',
                  maskImage:
                    'conic-gradient(from 40deg, #000 0 55%, transparent 55% 70%, #000 70% 100%)',
                  WebkitMaskImage:
                    'conic-gradient(from 40deg, #000 0 55%, transparent 55% 70%, #000 70% 100%)',
                }
          }
          aria-hidden="true"
        />

        <motion.div
          className="absolute inset-0 z-[1] overflow-hidden rounded-full border border-secondary/40 bg-[radial-gradient(circle_at_30%_20%,rgba(248,221,232,0.22),transparent_45%),radial-gradient(circle_at_70%_80%,rgba(197,138,167,0.18),transparent_50%),#0a0709] shadow-[0_0_80px_rgba(233,169,197,0.35),0_0_40px_rgba(197,138,167,0.25)]"
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src={site.portraitAi.src}
            srcSet={site.portraitAi.srcSet}
            sizes={site.portraitAi.sizes}
            alt={site.portraitAi.alt}
            width={1024}
            height={1024}
            className="block h-full w-full scale-[1.02] object-cover object-top"
            decoding="async"
            fetchPriority="high"
          />
        </motion.div>
      </div>

      <style>{`
        @keyframes bf-orbit-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
