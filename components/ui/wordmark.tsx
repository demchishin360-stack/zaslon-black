import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

// Dot-matrix алфавит: каждая буква — сетка 5x7, где 1 = белый кружок
type LetterMatrix = number[][]

const DOT_MATRIX: Record<string, LetterMatrix> = {
  'З': [
    [1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1],
    [0, 0, 0, 1, 0],
    [0, 0, 1, 0, 0],
    [1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
  ],
  'А': [
    [0, 0, 1, 0, 0],
    [0, 1, 0, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  'С': [
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  'Л': [
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  'О': [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  'Н': [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
}

function Dot({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-block h-3 w-3 rounded-full',
        active ? 'bg-text' : 'bg-transparent',
      )}
    />
  )
}

function Letter({ matrix }: { matrix: LetterMatrix }) {
  return (
    <span className="inline-block">
      {matrix.map((row, y) => (
        <span key={y} className="block flex items-center gap-0">
          {row.map((cell, x) => (
            <Dot key={x} active={cell === 1} />
          ))}
        </span>
      ))}
    </span>
  )
}

export function Wordmark({ text, className }: { text: string; className?: string }) {
  return (
    <span
      className={cn('flex items-center gap-1.5', className)}
      aria-label={text}
    >
      {text.split('').map((letter, index) => {
        const matrix = DOT_MATRIX[letter.toUpperCase()]
        return matrix ? (
          <Letter key={index} matrix={matrix} />
        ) : (
          // Fallback: буква не найдена в матрице — пустой placeholder
          <span key={index} className="inline-block w-[32px]" />
        )
      })}
    </span>
  )
}
