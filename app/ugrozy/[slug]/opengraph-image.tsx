import { getArticle, getArticlesByCategory } from '@/lib/content'
import { THREATS } from '@/data/planned'
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = 'Заслон — статья об угрозе'

export function generateStaticParams() {
  const slugs = new Set([
    ...THREATS.map((item) => item.slug),
    ...getArticlesByCategory('ugrozy').map((item) => item.slug),
  ])
  return [...slugs].map((slug) => ({ slug }))
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticle('ugrozy', slug)
  const threat = THREATS.find((item) => item.slug === slug)

  return renderOgImage({
    title: article?.title ?? threat?.title ?? 'Заслон',
    label: 'Угроза',
  })
}
