import Link from 'next/link'
import { cn } from '@/lib/cn'
import { MonoLabel } from '@/components/ui/mono-label'

export function EntryCard({
  href,
  label,
  title,
  description,
  meta,
  className,
}: {
  href: string
  label: string
  title: string
  description: string
  /** справа внизу: время чтения или пометка «скоро» */
  meta?: string
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'group flex h-full flex-col border border-line bg-surface p-6 transition-colors duration-150 hover:border-text-mute hover:bg-surface-2',
        className,
      )}
    >
      <MonoLabel tone="dim">{label}</MonoLabel>
      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.01em] text-text">
        {title}
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-dim">
        {description}
      </p>
      <span className="mono-label mt-6 flex items-center justify-between gap-3 text-text-dim">
        <span
          aria-hidden="true"
          className="text-text-mute transition-colors group-hover:text-accent"
        >
          →
        </span>
        {meta ? <span>{meta}</span> : null}
      </span>
    </Link>
  )
}
