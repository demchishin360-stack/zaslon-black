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
    accent: 'border-accent/60 text-accent',
    danger: 'border-danger/60 text-danger',
    warn: 'border-warn/60 text-warn',
    ok: 'border-ok/60 text-ok',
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
