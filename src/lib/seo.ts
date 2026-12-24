import type { Metadata } from 'next'

export function buildMetadata(o: {
  title: string
  description: string
  path: string
  noindex?: boolean
}): Metadata {
  const full = `${o.title} | Tecnofyre`
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path },
    robots: o.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: full,
      description: o.description,
      url: o.path,
      siteName: 'Tecnofyre',
      type: 'website',
      images: ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: full,
      description: o.description,
      images: ['/opengraph-image'],
    },
  }
}