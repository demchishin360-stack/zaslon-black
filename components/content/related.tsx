import Link from 'next/link'
import { MonoLabel } from '@/components/ui/mono-label'

export interface RelatedItem {
  href: string
  label: string
  meta?: string
}

export function RelatedLinks({
  title = 'Читать дальше',
  items,
}: {
  title?: string
  items: RelatedItem[]
}) {
  if (items.length === 0) return null

  return (
    <section aria-labelledby="related" className="mt-12 rounded-[var(--radius-ui)] border-t border-line pt-8">
      <h2 id="related" className="mono-label text-text-dim">
        {title}
      </h2>
      <ul className="mt-4">
        {items.map((item) => (
          <li key={item.href} className="rounded-[var(--radius-ui)] border-b border-line">
            <Link
              href={item.href}
              className="group flex items-baseline justify-between gap-4 py-4"
            >
              <span className="text-[0.9375rem] leading-snug text-text transition-colors group-hover:text-text-dim">
                {item.label}
              </span>
              {item.meta ? (
                <span className="mono-label shrink-0 text-text-dim">
                  {item.meta}
                </span>
              ) : (
                <span aria-hidden="true" className="text-text-dim">
                  →
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Disclaimers() {
  return (
    <div className="mt-12 rounded-[var(--radius-ui)] border border-line bg-surface px-5 py-4">
      <MonoLabel className="mb-3 block">Важно</MonoLabel>
      <ul className="space-y-2 text-sm leading-relaxed text-text-dim">
        <li>
          Мы не юридическая помощь и не сервис восстановления аккаунтов. Мы
          объясняем, что делать, но не действуем за тебя.
        </li>
        <li>
          Инструкции могут устаревать: интерфейсы платформ меняются. Дата
          обновления указана выше.
        </li>
        <li>
          Если тебе угрожают или шантажируют — обращайся в полицию и на горячие
          линии, а не только к нам.
        </li>
      </ul>
    </div>
  )
}
