import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getArticle, getArticlesByCategory } from '@/lib/content'
import { THREATS } from '@/data/planned'
import { buildArticleMetadata } from '@/lib/article-metadata'
import { pageMetadata } from '@/lib/metadata'
import { ArticleView } from '@/components/content/article-view'
import { Container } from '@/components/ui/container'
import { PageHeader } from '@/components/ui/page-header'
import { StatusNote } from '@/components/ui/status-note'
import { MonoLabel } from '@/components/ui/mono-label'

type Params = { slug: string }

const ARTICLE_OUTLINE = [
  'Почему это важно — один живой пример без запугивания',
  'Как это работает — механизм, а не инструкция',
  'Признаки — 5–7 конкретных вещей, которые видно глазами',
  'Что делать — шаги в первом лице',
  'Как проверить себя за 5 минут',
  'Если уже случилось — три шага и ссылка на сценарий',
]

export function generateStaticParams(): Params[] {
  const slugs = new Set([
    ...THREATS.map((item) => item.slug),
    ...getArticlesByCategory('ugrozy').map((item) => item.slug),
  ])
  return [...slugs].map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle('ugrozy', slug)
  if (article) return buildArticleMetadata(article)

  const threat = THREATS.find((item) => item.slug === slug)
  if (!threat) return {}

  return pageMetadata({
    title: threat.title,
    description: threat.description,
    path: `/ugrozy/${threat.slug}`,
    noindex: true,
  })
}

export default async function ThreatPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const article = getArticle('ugrozy', slug)
  if (article) return <ArticleView article={article} />

  const threat = THREATS.find((item) => item.slug === slug)
  if (!threat) notFound()

  return (
    <>
      <PageHeader
        eyebrow="Угроза"
        title={threat.title}
        lead={threat.description}
        meta={<MonoLabel tone="dim">Статья · материал готовится</MonoLabel>}
      />

      <Container className="py-12 md:py-16">
        <div className="max-w-[720px]">
          <StatusNote>
            <p>
              Статья пишется по редакционному шаблону. Пока ниже — её структура:
              что именно ты сможешь узнать и сделать.
            </p>
          </StatusNote>

          <ul className="mt-8 rounded-[var(--radius-ui)] border-t border-line">
            {ARTICLE_OUTLINE.map((item) => (
              <li
                key={item}
                className="rounded-[var(--radius-ui)] border-b border-line py-4 text-[0.9375rem] leading-relaxed text-text-dim"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-10 text-[0.9375rem] leading-relaxed text-text-dim">
            Тем временем:{' '}
            <Link href="/checklist" className="link-underline">
              открой базовый чек-лист
            </Link>
            . Он короткий и работает без чтения теории.
          </p>

          <p className="mt-10 text-sm leading-relaxed text-text-dim">
            Инструкции могут устаревать: интерфейсы платформ меняются. Дата
            обновления будет указана в каждой статье.
          </p>
        </div>
      </Container>
    </>
  )
}
