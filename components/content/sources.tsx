import type { ArticleSource } from '@/lib/content'
import { formatDateRu } from '@/lib/format'
import { MonoLabel } from '@/components/ui/mono-label'

export function Sources({ items }: { items: ArticleSource[] }) {
  return (
    <section aria-labelledby="sources" className="mt-16 rounded-[var(--radius-ui)] border-t border-line pt-8">
      <h2 id="sources" className="mono-label text-text-dim">
        Источники
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((source) => (
          <li key={source.url} className="text-sm leading-relaxed text-text-dim">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              {source.label}
              <span aria-hidden="true"> ↗</span>
              <span className="sr-only"> (откроется в новой вкладке)</span>
            </a>
            <span className="block text-text-dim">
              дата обращения: {formatDateRu(source.date)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
