import type { Metadata } from 'next'
import { TOOLS } from '@/data/planned'
import { Container } from '@/components/ui/container'
import { EntryCard } from '@/components/ui/entry-card'
import { PageHeader } from '@/components/ui/page-header'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Инструменты — разбор по задачам',
  description:
    'Менеджер паролей, 2FA, проверка утечек, приватность, резервные копии и passkeys: что решает, бесплатный вариант и ограничения.',
  path: '/instrumenty',
})

export default function ToolsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Инструменты"
        title="Не топ-10, а разбор по задачам"
        lead="Для каждой задачи — что она решает, какой бесплатный вариант существует, в чём его ограничения и на что смотреть при выборе."
      />

      <Container className="py-12 md:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((tool) => (
            <EntryCard
              key={tool.slug}
              href={`/instrumenty/${tool.slug}`}
              label={tool.label}
              title={tool.title}
              description={tool.description}
              headingLevel={2}
            />
          ))}
        </div>

        <p className="mono-label mt-10 text-text-dim">
          Мы не продаём рекламу и не получаем комиссию за ссылки. Если
          инструмент платный, рядом всегда указан бесплатный вариант.
        </p>
      </Container>
    </>
  )
}
