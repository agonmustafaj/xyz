import { useEffect } from 'react'

export type SeoProps = {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article'
  noIndex?: boolean
}

const SITE_URL = 'https://blertaferati.netlify.app'
const DEFAULT_IMAGE = `${SITE_URL}/images/blerta-portrait-nerve.jpg` // jpg for social crawlers

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function Seo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  noIndex = false,
}: SeoProps) {
  useEffect(() => {
    const url = `${SITE_URL}${path === '/' ? '/' : path}`
    const absImage = image.startsWith('http') ? image : `${SITE_URL}${image}`

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', absImage)
    upsertMeta('property', 'og:site_name', 'Blerta Ferati')
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', absImage)
    upsertLink('canonical', url)
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow')
  }, [title, description, path, image, type, noIndex])

  return null
}
