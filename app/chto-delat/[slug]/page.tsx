import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getArticle, getArticlesByCategory } from '@/lib/content'
import { SCENARIOS } from '@/data/planned'
import { buildArticleMetadata } from '@/lib/article-metadata'
import { pageMetadata } from '@/lib/metadata'
import { ScenarioView } from '@/components/content/scenario-view'
import { Container } from '@/components/ui/container'
import { PageHeader } from '@/components/ui/page-header'
import { StatusNote } from '@/components/ui/status-note'
import { Callout } from '@/components/ui/callout'
import { MonoLabel } from '@/components/ui/mono-label'

type Params = { slug: string }

const PLAN_OUTLINE = [
  { number: '01', title: 'Первые 10 минут', text: 'Три действия, которые останавливают потерю доступа и денег.' },
  { number: '02', title: 'Первый час', text: 'Возврат доступа, проверка сессий, уведомление близких и сервисов.' },
  { number: '03', title: 'Первый день', text: 'Заявления, обращения в поддержку, фиксация доказательств.' },
  { number: '04', title: 'Первая неделя', text: 'Как убедиться, что доступ не вернули обратно и данные не всплыли.' },
]

export function generateStaticParams(): Params[] {
  const slugs = new Set([
    ...SCENARIOS.map((item) => item.slug),
    ...getArticlesByCategory('chto-delat').map((item) => item.slug),
  ])
  return [...slugs].map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle('chto-delat', slug)
  if (article) return buildArticleMetadata(article)

  const scenario = SCENARIOS.find((item) => item.slug === slug)
  if (!scenario) return {}

  return pageMetadata({
    title: `${scenario.title} — что делать`,
    description: scenario.description,
    path: `/chto-delat/${scenario.slug}`,
    noindex: true,
  })
}

export default async function ScenarioPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const article = getArticle('chto-delat', slug)
  if (article) return <ScenarioView article={article} />

  const scenario = SCENARIOS.find((item) => item.slug === slug)
  if (!scenario) notFound()

  const others = SCENARIOS.filter((item) => item.slug !== scenario.slug).slice(0, 4)

  return (
    <>
      <PageHeader
        eyebrow="Что делать, если"
        title={scenario.title}
        lead={scenario.description}
        meta={<MonoLabel tone="dim">Сценарий · материал готовится</MonoLabel>}
      />

      <Container className="py-12 md:py-16">
        <div className="max-w-[720px]">
          <StatusNote>
            <p>
              Мы пишем этот сценарий, а не копируем общие советы. Пока здесь
              есть план страницы и правила, которые верны почти всегда, — чтобы
              ты не остался без опоры прямо сейчас.
            </p>
          </StatusNote>

          <div className="mt-10">
            <MonoLabel className="mb-4 block">Что будет на странице</MonoLabel>
            <ol className="rounded-[var(--radius-ui)] border-t border-line">
              {PLAN_OUTLINE.map((item) => (
                <li
                  key={item.number}
                  className="grid grid-cols-[40px_1fr] gap-x-4 rounded-[var(--radius-ui)] border-b border-line py-4 md:grid-cols-[56px_1fr]"
                >
                  <span className="mono-label pt-1 text-text-dim">
                    {item.number}
                  </span>
                  <div>
                    <p className="font-semibold text-text">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-text-dim">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <Callout
            variant="neutral"
            label="Чего не делать · общие правила"
            className="mt-10"
          >
            <ul className="space-y-2">
              <li>Не платить вымогателям: оплата не возвращает доступ.</li>
              <li>
                Не удалять переписку, письма и чеки — это доказательства для
                поддержки и полиции.
              </li>
              <li>
                Не писать атакующему и не спорить с ним: это даёт ему больше
                информации.
              </li>
              <li>
                Не пересылать никому коды из SMS и приложения 2FA, даже
                «сотруднику поддержки».
              </li>
            </ul>
          </Callout>

          <div className="mt-10 rounded-[var(--radius-ui)] border-t border-line pt-6">
            <MonoLabel className="mb-4 block">Другие ситуации</MonoLabel>
            <ul className="space-y-2">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/chto-delat/${item.slug}`}
                    className="link-underline text-[0.9375rem] text-text-dim"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-10 text-sm leading-relaxed text-text-dim">
            Мы не юридическая помощь и не сервис восстановления аккаунтов.
            Инструкции могут устаревать: интерфейсы платформ меняются.
          </p>
        </div>
      </Container>
    </>
  )
}
