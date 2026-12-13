import { getArticle, getArticlesByCategory } from '@/lib/content'
import { SCENARIOS } from '@/data/planned'
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = 'Заслон — что делать, если'

export function generateStaticParams() {
  const slugs = new Set([
    ...SCENARIOS.map((item) => item.slug),
    ...getArticlesByCategory('chto-delat').map((item) => item.slug),
  ])
  return [...slugs].map((slug) => ({ slug }))
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticle('chto-delat', slug)
  const scenario = SCENARIOS.find((item) => item.slug === slug)

  return renderOgImage({
    title: article?.title ?? scenario?.title ?? 'Заслон',
    label: 'Что делать, если',
  })
}
