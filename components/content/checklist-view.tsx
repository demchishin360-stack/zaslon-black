import Link from 'next/link'
import type { ChecklistSet } from '@/data/checklists'
import { CHECKLISTS } from '@/data/checklists'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/container'
import { MonoLabel } from '@/components/ui/mono-label'
import { PageHeader } from '@/components/ui/page-header'
import { Badge } from '@/components/ui/badge'

const PLANNED_SETS = [
  'Стример / контентмейкер',
  'Родитель',
  'Малый бизнес',
]

export function ChecklistView({ set }: { set: ChecklistSet }) {
  return (
    <>
      <PageHeader
        eyebrow="Чек-лист"
        title={set.title}
        lead={set.lead}
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{set.items.length} пунктов</Badge>
            <Badge>1–15 минут на пункт</Badge>
            <Badge variant="accent">Бесплатно</Badge>
          </div>
        }
      />

      <Container className="py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav aria-label="Наборы чек-листов" className="lg:sticky lg:top-24 lg:self-start">
            <MonoLabel className="mb-4 block">Наборы</MonoLabel>
            <ul className="space-y-1">
              {CHECKLISTS.map((item) => {
                const href =
                  item.slug === 'basic' ? '/checklist' : `/checklist/${item.slug}`
                const active = item.slug === set.slug
                return (
                  <li key={item.slug}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex items-baseline justify-between gap-3 border-l-2 py-2 pl-3 text-[0.9375rem] transition-colors',
                        active
                          ? 'border-accent text-text'
                          : 'border-line text-text-dim hover:border-text-mute hover:text-text',
                      )}
                    >
                      <span>{item.title}</span>
                      <span className="mono-label text-text-dim">
                        {item.items.length}
                      </span>
                    </Link>
                  </li>
                )
              })}
              {PLANNED_SETS.map((title) => (
                <li key={title}>
                  <span className="flex items-baseline justify-between gap-3 border-l-2 border-line py-2 pl-3 text-[0.9375rem] text-text-dim">
                    <span>{title}</span>
                    <span className="mono-label">скоро</span>
                  </span>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-6 border-l-2 border-line bg-surface px-4 py-3 text-sm leading-relaxed text-text-dim">
              Отметки и сохранение прогресса появятся вместе с остальными
              инструментами. Пока это список для чтения: каждый пункт
              раскрывается, чтобы объяснить, зачем он нужен.
            </p>

            <ol className="border-t border-line">
              {set.items.map((item) => (
                <li key={item.id} className="border-b border-line">
                  <details className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                      <span
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 border border-text-mute"
                      />
                      <span className="flex-1 text-[0.9375rem] leading-snug text-text md:text-base">
                        {item.title}
                      </span>
                      <span className="mono-label shrink-0 text-text-dim">
                        {item.minutes} мин
                      </span>
                    </summary>
                    <div className="pb-5 pl-8 text-sm leading-[1.65] text-text-dim">
                      {item.note}
                    </div>
                  </details>
                </li>
              ))}
            </ol>

            <p className="mono-label mt-6 text-text-dim">
              Когда всё отмечено — вернись через месяц и проверь, что ничего
              не отключилось.
            </p>
          </div>
        </div>
      </Container>
    </>
  )
}
