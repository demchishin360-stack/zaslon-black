import type { Metadata } from 'next'
import Link from 'next/link'
import { getArticlesByCategory } from '@/lib/content'
import { NEXT_WAVE, THREATS } from '@/data/planned'
import { Container } from '@/components/ui/container'
import { EntryCard } from '@/components/ui/entry-card'
import { PageHeader } from '@/components/ui/page-header'
import { MonoLabel } from '@/components/ui/mono-label'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Угрозы — как распознать и защититься',
  description:
    'Фишинг, стилеры, угон сессии, SIM-swap, доксинг и массовые жалобы: признаки атаки и защитные шаги без инструкций для атакующих.',
  path: '/ugrozy',
})

export default function ThreatsPage() {
  const published = new Map(
    getArticlesByCategory('ugrozy').map((article) => [article.slug, article]),
  )

  return (
    <>
      <PageHeader
        eyebrow="Статьи"
        title="Угрозы"
        lead="Как устроена атака — на уровне идеи, чтобы ты узнавал признаки. Без пошаговых инструкций, которые можно применить против человека."
      />

      <Container className="py-12 md:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {THREATS.map((threat) => {
            const article = published.get(threat.slug)
            return (
              <EntryCard
                key={threat.slug}
                href={`/ugrozy/${threat.slug}`}
                label={threat.label}
                title={threat.title}
                description={threat.description}
                meta={article ? `${article.readingTime} мин` : 'скоро'}
                headingLevel={2}
              />
            )
          })}
        </div>

        <div className="mt-16 max-w-[720px] rounded-[var(--radius-ui)] border-t border-line pt-8">
          <MonoLabel className="mb-4 block">Следующая волна</MonoLabel>
          <ul className="space-y-2 text-[0.9375rem] leading-relaxed text-text-dim">
            {NEXT_WAVE.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-text-dim">
            Материалы появятся позже. Ссылки не публикуем заранее, чтобы не
            вести в пустоту.
          </p>
          <p className="mt-8 text-[0.9375rem] leading-relaxed text-text-dim">
            Если не знаешь, с чего начать, открой{' '}
            <Link href="/checklist" className="link-underline">
              базовый чек-лист
            </Link>{' '}
            — он закрывает самые частые сценарии без чтения теории.
          </p>
        </div>
      </Container>
    </>
  )
}
