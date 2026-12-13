import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Card({
  children,
  className,
  interactive = false,
}: {
  children: ReactNode
  className?: string
  interactive?: boolean
}) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-ui)] border border-line bg-surface p-6',
        interactive && 'transition-colors duration-150 hover:border-text-mute hover:bg-surface-2',
        className,
      )}
    >
      {children}
    </div>
  )
}
