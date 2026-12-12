import Link from 'next/link'
import type { ReactNode } from 'react'
import { MonoLabel } from '@/components/ui/mono-label'

export function SectionHeading({
  label,
  title,
  description,
  href,
  linkLabel,
  children,
}: {
  label?: string
  title: string
  description?: string
  href?: string
  linkLabel?: string
  children?: ReactNode
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
      <div>
        {label ? <MonoLabel>{label}</MonoLabel> : null}
        <h2 className="display-2 mt-3 text-text">{title}</h2>
        {description ? (
          <p className="mt-3 max-w-[620px] text-[0.9375rem] leading-[1.6] text-text-dim">
            {description}
          </p>
        ) : null}
        {children}
      </div>
      {href && linkLabel ? (
        <Link
          href={href}
          className="link-underline mono-label shrink-0 text-text-dim"
        >
          {linkLabel}
        </Link>
      ) : null}
    </div>
  )
}
