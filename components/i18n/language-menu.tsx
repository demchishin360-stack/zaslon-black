'use client'

import { useEffect, useRef, useState } from 'react'
import { LANGUAGES, type LangCode } from '@/lib/i18n'
import { useI18n } from '@/components/i18n/language-provider'
import { cn } from '@/lib/cn'

export function LanguageMenu({ align = 'right' }: { align?: 'left' | 'right' }) {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = LANGUAGES.find((l) => l.code === lang)

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.header.selectLanguage}
        className="mono-label inline-flex h-9 items-center gap-2 rounded-full border border-line px-3 text-text-dim transition-all duration-200 hover:border-text-mute hover:bg-surface-2 hover:text-text"
      >
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="10" cy="10" r="7.25" />
          <path d="M2.75 10h14.5M10 2.75c2.5 2.1 3.75 4.6 3.75 7.25S12.5 15.15 10 17.25C7.5 15.15 6.25 12.65 6.25 10S7.5 4.85 10 2.75Z" />
        </svg>
        <span className="hidden sm:inline">{current?.native ?? t.header.language}</span>
        <span className="sm:hidden">{lang.toUpperCase()}</span>
      </button>

      {open ? (
        <div
          className={cn(
            'absolute top-full z-50 mt-2 w-[min(320px,calc(100vw-2rem))] rounded-[var(--radius-card)] border border-line bg-surface p-2 shadow-[0_8px_30px_rgba(0,0,0,0.35)]',
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          <p className="mono-label px-3 py-2 text-text-dim">{t.header.languages}</p>
          <ul
            role="listbox"
            aria-label={t.header.languages}
            className="max-h-[320px] overflow-y-auto"
          >
            {LANGUAGES.map((l) => {
              const selected = l.code === lang
              return (
                <li key={l.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      setLang(l.code as LangCode)
                      setOpen(false)
                    }}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left text-sm transition-colors',
                      selected
                        ? 'bg-surface-2 text-text'
                        : 'text-text-dim hover:bg-surface-2 hover:text-text',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="mono-label w-7 shrink-0 text-text-dim">
                        {l.code.toUpperCase()}
                      </span>
                      <span className="truncate">{l.native}</span>
                    </span>
                    {selected ? (
                      <span aria-hidden="true" className="text-text">●</span>
                    ) : null}
                  </button>
                </li>
              )
            })}
          </ul>
          {lang !== 'ru' && lang !== 'en' ? (
            <p className="mt-2 border-t border-line px-3 pt-3 text-xs leading-relaxed text-text-dim">
              UI language is applied. Full article translations are coming later.
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
