import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'default' | 'dim' | 'mute'

const tones: Record<Tone, string> = {
  default: 'text-text',
  dim: 'text-text-dim',
  mute: 'text-text-mute',
}

export function MonoLabel({
  children,
  tone = 'dim',
  as: Tag = 'span',
  className,
}: {
  children: ReactNode
  tone?: Tone
  as?: 'span' | 'p' | 'div'
  className?: string
}) {
  return (
    <Tag className={cn('mono-label', tones[tone], className)}>{children}</Tag>
  )
}
