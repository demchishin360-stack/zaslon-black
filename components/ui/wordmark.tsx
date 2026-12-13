import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

function Letter({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-full border border-text-mute bg-surface text-text font-mono font-medium text-sm tracking-tight',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Wordmark({ text, className }: { text: string; className?: string }) {
  const letters = text.split('')

  return (
    <span
      className={cn('flex items-center gap-1.5', className)}
      aria-label={text}
    >
      {letters.map((letter, index) => (
        <Letter key={index}>{letter}</Letter>
      ))}
    </span>
  )
}
