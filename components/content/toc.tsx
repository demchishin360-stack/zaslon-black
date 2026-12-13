import type { TocItem } from '@/lib/toc'
import { MonoLabel } from '@/components/ui/mono-label'

export function Toc({ items }: { items: TocItem[] }) {
  if (items.length === 0) return null

  return (
    <aside className="hidden xl:block">
      <nav aria-label="Содержание" className="sticky top-24">
        <MonoLabel className="mb-4 block">Содержание</MonoLabel>
        <ul className="space-y-2 rounded-[var(--radius-ui)] border-l border-line">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`block border-l border-transparent py-1 text-sm leading-snug text-text-dim transition-colors hover:border-text-mute hover:text-text ${
                  item.level === 3 ? 'pl-6' : 'pl-4'
                }`}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
