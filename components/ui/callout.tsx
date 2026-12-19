import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'note' | 'danger' | 'neutral'

const variants: Record<Variant, { box: string; label: string }> = {
  note: { box: 'rounded-[var(--radius-panel)] border border-line bg-surface p-5', label: 'text-text' },
  danger: { box: 'rounded-[var(--radius-panel)] border border-line bg-surface p-5', label: 'text-accent' },
  neutral: { box: 'rounded-[var(--radius-panel)] border border-line bg-surface p-5', label: 'text-text-dim' },
}

export function Callout({
  children,
  label,
  variant = 'note',
  className,
}: {
  children: ReactNode
  label?: string
  variant?: Variant
  className?: string }) {
  return (
    <div className={cn('p-5', variants[variant].box, className)}>
      {label ? (
        <p className={cn('mono-label mb-3', variants[variant].label)}>{label}</p>
      ) : null}
      <div className="text-[1.0625rem] leading-[1.65] text-text">{children}</div>
    </div>
  )
}
