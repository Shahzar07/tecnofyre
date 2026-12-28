import { services, cases } from '@/lib/content'
import { slugify } from '@/lib/utils'

export default function sitemap() {
  const base = 'https://tecnofyre.com'
  const paths = [
    '',
    '/services',
    '/work',
    '/about',
    '/contact',
    ...services.map((s) => `/services/${slugify(s.title)}`),
    ...cases.map((c) => `/work/${slugify(c.title)}`),
  ]
  return paths.map((p) => ({ url: base + p, lastModified: new Date() }))
}