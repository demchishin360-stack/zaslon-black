import Link from 'next/link'
import { cn } from '@/lib/cn'
import { MonoLabel } from '@/components/ui/mono-label'

export function EntryCard({
  href,
  label,
  title,
  description,
  meta,
  headingLevel = 3,
  className,
}: {
  href: string
  label: string
  title: string
  description: string
  /** справа внизу: время чтения или пометка «скоро» */
  meta?: string
  /** 2 — если карточки идут сразу после h1, без промежуточного заголовка секции */
  headingLevel?: 2 | 3
  className?: string
}) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2'

  return (
    <Link
      href={href}
      className={cn(
        'group flex h-full flex-col rounded-[var(--radius-ui)] border border-line bg-surface p-6 transition-colors duration-150 hover:border-text-mute hover:bg-surface-2',
        className,
      )}
    >
      <MonoLabel tone="dim">{label}</MonoLabel>
      <Heading className="mt-4 text-xl font-semibold leading-snug tracking-[-0.01em] text-text">
        {title}
      </Heading>
      <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-dim">
        {description}
      </p>
      <span className="mono-label mt-6 flex items-center justify-between gap-3 text-text-dim">
        <span
          aria-hidden="true"
          className="text-text-mute transition-colors group-hover:text-text-dim"
        >
          →
        </span>
        {meta ? <span>{meta}</span> : null}
      </span>
    </Link>
  )
}
