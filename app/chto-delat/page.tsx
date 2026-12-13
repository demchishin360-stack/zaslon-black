import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticlesByCategory } from '@/lib/content'
import { SCENARIOS } from '@/data/planned'
import { Container } from '@/components/ui/container'
import { EntryCard } from '@/components/ui/entry-card'
import { PageHeader } from '@/components/ui/page-header'
import { Callout } from '@/components/ui/callout'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Что делать, если… — пошаговые планы',
  description:
    'Взломали почту, угнали аккаунт, списали деньги, потерял доступ к 2FA — что делать в первые 10 минут и дальше.',
  path: '/chto-delat',
})

export default function IncidentHubPage() {
  const published = new Map(
    getArticlesByCategory('chto-delat').map((article) => [
      article.slug,
      article,
    ]),
  )

  return (
    <>
      <PageHeader
        eyebrow="Инцидент-респонс"
        title="Что делать, если…"
        lead="Выбери свою ситуацию. На каждой странице сверху — три действия в первые 10 минут, потом подробный план, список того, чего делать нельзя, и куда жаловаться."
      />

      <Container className="py-12 md:py-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {SCENARIOS.map((scenario) => {
            const article = published.get(scenario.slug)
            return (
              <EntryCard
                key={scenario.slug}
                href={`/chto-delat/${scenario.slug}`}
                label={scenario.label}
                title={scenario.title}
                description={scenario.description}
                meta={article ? `${article.readingTime} мин` : 'скоро'}
                headingLevel={2}
              />
            )
          })}
        </div>

        <div className="mt-10 max-w-[720px]">
          <Callout variant="neutral" label="Если не знаешь, с чего начать">
            <p>
              Сначала закрой почту: через неё восстанавливают остальные
              аккаунты. Если доступа к почте нет — переходи к сценарию
              «Взломали почту» и действуй оттуда.
            </p>
            <p className="mt-3">
              <Link href="/checklist" className="link-underline">
                Базовый чек-лист на 15 минут →
              </Link>
            </p>
          </Callout>

          <p className="mono-label mt-8 text-text-dim">
            Мы не юридическая помощь и не сервис восстановления аккаунтов.
            Если тебе угрожают — обращайся в полицию и на горячие линии.
          </p>
        </div>
      </Container>
    </>
  )
}
