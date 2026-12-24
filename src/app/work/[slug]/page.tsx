import { buildMetadata } from '@/lib/seo'
import { cases, caseLabel } from '@/lib/content'
import { slugify } from '@/lib/utils'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = cases.find((x) => slugify(x.title) === slug)
  if (!c) return {}
  return buildMetadata({
    title: `${c.title} (${caseLabel(c)})`,
    description: c.summary ?? `${c.title}: a concept project for ${c.niche}.`,
    path: `/work/${slug}`,
  })
}