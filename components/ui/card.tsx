import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Card({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode
  className?: string
  interactive?: boolean }) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-card)] border border-line bg-surface-2 p-5',
        interactive &&
          'transition-all hover:border-text-mute hover:bg-surface-2/80',
        className,
      )}
    >
      {children}
    </div>
  )
}
