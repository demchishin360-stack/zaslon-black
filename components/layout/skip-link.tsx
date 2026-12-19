'use client'

import Link from 'next/link'
import { useI18n } from '@/components/i18n/language-provider'

export function SkipLink() {
  const { t } = useI18n()
  return (
    <a
      href="#main"
      className="mono-label sr-only bg-text px-4 py-3 text-bg focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] tracking-[0.12em] uppercase"
    >
      {t.common.skipToContent}
    </a>
  )
}
