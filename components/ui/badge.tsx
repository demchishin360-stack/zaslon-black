import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Badge({
  children,
  variant = 'default',
  className,
}: {
  children: ReactNode
  variant?: 'default' | 'accent' | 'danger' | 'warn' | 'ok'
  className?: string }) {
  const variants = {
    default: 'border-line text-text-dim',
    accent: 'border-accent text-accent',
    danger: 'border-accent text-accent',
    warn: 'border-warning text-warning',
    ok: 'border-success text-success',
  } as const

  return (
    <span
      className={cn(
        'mono-label inline-flex items-center rounded-full border px-2.5 py-0.5 leading-none tracking-[0.12em]',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
