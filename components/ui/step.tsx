import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Step({
  number,
  title,
  children,
  meta,
  className,
}: {
  number: string
  title: string
  children?: ReactNode
  meta?: ReactNode
  className?: string }) {
  return (
    <div
      className={cn(
        'grid grid-cols-[40px_1fr] gap-x-4 rounded-[var(--radius-card)] border-t border-line py-5 md:grid-cols-[56px_1fr]',
        className,
      )}
    >
      <span className="mono-label pt-1 text-text-dim">{number}</span>
      <div>
        <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em] text-text">
          {title}
        </h3>
        {children ? (
          <div className="mt-1.5 text-[0.9375rem] leading-[1.65] text-text-dim">
            {children}
          </div>
        ) : null}
        {meta ? <div className="mt-3">{meta}</div> : null}
      </div>
    </div>
  )
}
