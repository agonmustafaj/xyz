import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'
import { site } from '../data/content'

export function NotFoundPage() {
  return (
    <section className="flex min-h-[70svh] flex-col items-center justify-center px-5 py-32 text-center">
      <Seo
        title={`Page not found | ${site.name}`}
        description="That link does not lead anywhere on Blerta Ferati's portfolio."
        path="/404"
        noIndex
      />
      <p className="text-[11px] tracking-[0.28em] text-accent uppercase">404</p>
      <h1 className="font-serif mt-4 text-4xl tracking-[-0.02em] md:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-text/65">
        That link doesn’t lead anywhere on this site.
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex border border-accent/30 bg-primary/40 px-6 py-3 text-sm tracking-[0.12em] text-text uppercase transition-colors hover:bg-primary"
      >
        Back home
      </Link>
    </section>
  )
}
