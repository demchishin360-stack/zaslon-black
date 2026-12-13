import type { ReactNode } from 'react'

/**
 * Честная пометка о том, что материал ещё не написан.
 * Используется вместо пустого текста и вместо выдуманного содержимого.
 */
export function StatusNote({ children }: { children?: ReactNode }) {
  return (
    <div className="rounded-[var(--radius-ui)] border border-line bg-surface p-6">
      <p className="mono-label text-text-dim">Материал готовится</p>
      <div className="mt-3 max-w-[640px] text-[1.0625rem] leading-[1.65] text-text">
        {children ?? (
          <p>
            Эта страница уже существует, чтобы ссылки не вели в пустоту. Текст
            появится позже — без выдуманных шагов и советов.
          </p>
        )}
      </div>
    </div>
  )
}
