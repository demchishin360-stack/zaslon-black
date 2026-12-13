'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'
import {
  highlightParts,
  searchEntries,
  type SearchEntry,
} from '@/lib/search'
import { cn } from '@/lib/cn'

const EXAMPLES = ['2FA', 'фишинг', 'стилер', 'Steam', 'деньги']

function Highlight({ text, query }: { text: string; query: string }) {
  return (
    <>
      {highlightParts(text, query).map((part, index) =>
        part.match ? (
          <mark key={index} className="bg-transparent text-text">
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  )
}

export function SearchDialog() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [entries, setEntries] = useState<SearchEntry[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [active, setActive] = useState(0)

  const triggerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const entriesRef = useRef<SearchEntry[] | null>(null)

  const loadIndex = useCallback(async () => {
    if (entriesRef.current) return

    setLoading(true)
    setError(false)

    try {
      const response = await fetch('/search-index.json')
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data: unknown = await response.json()
      if (!Array.isArray(data)) throw new Error('bad index')

      entriesRef.current = data as SearchEntry[]
      setEntries(entriesRef.current)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  const closeDialog = useCallback((restoreFocus = true) => {
    setOpen(false)
    setQuery('')
    setActive(0)
    if (restoreFocus) {
      triggerRef.current?.focus()
    }
  }, [])

  const openDialog = useCallback(() => {
    setOpen(true)
    void loadIndex()
  }, [loadIndex])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        openDialog()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [openDialog])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeDialog()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])',
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const current = document.activeElement

      if (event.shiftKey && current === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && current === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, closeDialog])

  const results = useMemo(
    () => (entries ? searchEntries(entries, query, 8) : []),
    [entries, query],
  )

  useEffect(() => {
    if (!open || !query.trim()) return
    document
      .getElementById(`search-result-${active}`)
      ?.scrollIntoView({ block: 'nearest' })
  }, [active, open, query])

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((current) => Math.min(current + 1, results.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((current) => Math.max(current - 1, 0))
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault()
      router.push(results[active].entry.href)
      closeDialog(false)
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openDialog}
        aria-label="Поиск по сайту"
        aria-haspopup="dialog"
        className="grid h-10 w-10 place-items-center rounded-[var(--radius-ui)] border border-line text-text-dim transition-colors hover:border-text-mute hover:text-text"
      >
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="m13 13 4.5 4.5" />
        </svg>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[60] overflow-y-auto bg-bg/90 px-4 pb-16 pt-[8vh] md:pt-[12vh]"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) closeDialog()
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-title"
            className="mx-auto w-full max-w-[640px] rounded-[var(--radius-ui)] border border-line bg-bg"
          >
            <h2 id="search-title" className="sr-only">
              Поиск по сайту
            </h2>

            <div className="flex items-center gap-3 rounded-[var(--radius-ui)] border-b border-line px-4">
              <svg
                viewBox="0 0 20 20"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-text-dim"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="m13 13 4.5 4.5" />
              </svg>

              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActive(0)
                }}
                onKeyDown={onInputKeyDown}
                placeholder="2FA, фишинг, Steam…"
                aria-label="Поиск по сайту"
                role="combobox"
                aria-expanded={results.length > 0}
                aria-autocomplete="list"
                aria-controls={results.length > 0 ? 'search-results' : undefined}
                aria-activedescendant={
                  results[active] ? `search-result-${active}` : undefined
                }
                className="h-14 w-full rounded-[var(--radius-ui)] bg-transparent text-base text-text placeholder:text-text-dim [&::-webkit-search-cancel-button]:hidden"
              />

              <button
                type="button"
                onClick={() => closeDialog()}
                className="mono-label shrink-0 rounded-[var(--radius-ui)] border border-line px-2 py-1 text-text-dim transition-colors hover:border-text-mute hover:text-text"
              >
                Esc
              </button>
            </div>

            <p className="sr-only" aria-live="polite">
              {query.trim() && !loading && !error
                ? `Найдено: ${results.length}`
                : ''}
            </p>

            <div className="max-h-[60vh] overflow-y-auto">
              {error ? (
                <div className="p-5">
                  <p className="text-sm leading-relaxed text-text-dim">
                    Не удалось загрузить поисковый индекс. Проверь соединение и
                    попробуй ещё раз.
                  </p>
                  <button
                    type="button"
                    onClick={() => void loadIndex()}
                    className="mono-label mt-4 rounded-[var(--radius-ui)] border border-line px-3 py-2 text-text transition-colors hover:border-text-mute"
                  >
                    Повторить
                  </button>
                </div>
              ) : loading && query.trim() ? (
                <p className="p-5 text-sm text-text-dim">
                  Загружаем поисковый индекс…
                </p>
              ) : !query.trim() ? (
                <div className="p-5">
                  <p className="text-sm leading-relaxed text-text-dim">
                    Ищи по статьям, сценариям, чек-листам и словарю. Например:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {EXAMPLES.map((example) => (
                      <button
                        key={example}
                        type="button"
                        onClick={() => {
                          setQuery(example)
                          setActive(0)
                          inputRef.current?.focus()
                        }}
                        className="mono-label rounded-[var(--radius-ui)] border border-line px-3 py-1.5 text-text-dim transition-colors hover:border-text-mute hover:text-text"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="p-5">
                  <p className="text-sm leading-relaxed text-text-dim">
                    Ничего не нашлось. Попробуй короче: «2FA», «деньги»,
                    «Steam» или «словарь».
                  </p>
                </div>
              ) : (
                <ul id="search-results" role="listbox" aria-label="Результаты поиска">
                  {results.map(({ entry }, index) => (
                    <li
                      key={`${entry.href}-${entry.title}`}
                      role="presentation"
                    >
                      <Link
                        id={`search-result-${index}`}
                        href={entry.href}
                        role="option"
                        aria-selected={index === active}
                        onClick={() => closeDialog(false)}
                        onMouseEnter={() => setActive(index)}
                          className={cn(
                            'flex min-h-14 items-start gap-3 rounded-[var(--radius-ui)] border-b border-line px-4 py-3 transition-colors',
                          index === active ? 'bg-surface-2' : 'bg-transparent',
                        )}
                      >
                        <span className="mono-label mt-1 w-[92px] shrink-0 text-text-dim">
                          {entry.kind}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[0.9375rem] text-text">
                            <Highlight text={entry.title} query={query} />
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-text-dim">
                            {entry.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 rounded-[var(--radius-ui)] border-t border-line px-4 py-2">
              <p className="mono-label text-text-dim">
                ↑ ↓ — выбрать · Enter — открыть
              </p>
              <p className="mono-label hidden text-text-dim sm:block">Ctrl K</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
