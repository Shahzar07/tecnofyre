import { buildMetadata } from '@/lib/seo'
import { serviceSeo } from '@/lib/content'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const seo = serviceSeo[slug]
  if (!seo) return {}
  return buildMetadata({
    title: seo.title,
    description: seo.description,
    path: `/services/${slug}`,
  })
}