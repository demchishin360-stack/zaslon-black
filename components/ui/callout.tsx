import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'note' | 'danger' | 'neutral'

const variants: Record<Variant, { box: string; label: string }> = {
  note: { box: 'rounded-[var(--radius-ui)] border-l-2 border-line bg-surface', label: 'text-text' },
  danger: { box: 'rounded-[var(--radius-ui)] border-l-2 border-line bg-surface', label: 'text-text-dim' },
  neutral: { box: 'rounded-[var(--radius-ui)] border-l-2 border-line bg-surface', label: 'text-text-dim' },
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
  className?: string
}) {
  return (
    <div className={cn('rounded-[var(--radius-ui)] p-6', variants[variant].box, className)}>
      {label ? (
        <p className={cn('mono-label mb-3', variants[variant].label)}>{label}</p>
      ) : null}
      <div className="text-[1.0625rem] leading-[1.65] text-text">{children}</div>
    </div>
  )
}
