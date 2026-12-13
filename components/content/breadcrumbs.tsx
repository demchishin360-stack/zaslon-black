import Link from 'next/link'

export interface Crumb {
  href?: string
  label: string
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Хлебные крошки">
      <ol className="mono-label flex flex-wrap items-center gap-2 text-text-dim">
        <li>
          <Link href="/" className="transition-colors hover:text-text">
            Главная
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-text-mute">
              /
            </span>
            {item.href ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-text"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-text">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
