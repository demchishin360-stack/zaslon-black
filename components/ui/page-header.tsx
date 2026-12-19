import type { ReactNode } from 'react'
import { Container } from '@/components/ui/container'
import { MonoLabel } from '@/components/ui/mono-label'

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
  meta,
}: {
  eyebrow?: string
  title: string
  lead?: string
  children?: ReactNode
  meta?: ReactNode }) {
  return (
    <header className="rounded-[var(--radius-panel)] border border-line bg-surface">
      <Container className="py-10 md:py-14">
        {eyebrow ? <MonoLabel>{eyebrow}</MonoLabel> : null}
        <h1 className="display-1 mt-4 max-w-[900px] text-text">{title}</h1>
        {lead ? <p className="lead-text mt-6 max-w-[640px]">{lead}</p> : null}
        {meta ? <div className="mt-6">{meta}</div> : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </header>
  )
}
