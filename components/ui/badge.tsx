import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Badge({
  children,
  variant = 'default',
  className,
}: {
  children: ReactNode
  variant?: 'default' | 'accent' | 'danger' | 'warn' | 'ok'
  className?: string
}) {
  const variants = {
    default: 'border-line text-text-dim',
    accent: 'border-line text-text',
    danger: 'border-line text-text-dim',
    warn: 'border-line text-text-dim',
    ok: 'border-line text-text-dim',
  } as const

  return (
    <span
      className={cn(
        'mono-label inline-flex items-center rounded-full border px-2 py-1 leading-none',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
