'use client'

import Link from 'next/link'
import { useI18n } from '@/components/i18n/language-provider'

export interface Crumb {
  href?: string
  label: string
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t } = useI18n()
  return (
    <nav aria-label={t.common.home}>
      <ol className="mono-label flex flex-wrap items-center gap-2 text-text-dim">
        <li>
          <Link href="/" className="transition-colors hover:text-text">
            {t.common.home}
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
