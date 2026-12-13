'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { PRIMARY_NAV } from '@/lib/site'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/container'
import { Wordmark } from '@/components/ui/wordmark'
import { SearchDialog } from '@/components/search/search-dialog'

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
        return
      }

      if (event.key !== 'Tab' || !menuRef.current) return

      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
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

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-40 rounded-b-[var(--radius-ui)] border-b border-line bg-bg">
        <Container className="flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            className="flex items-baseline gap-2"
            aria-label="Заслон — на главную"
          >
            <span aria-hidden="true" className="flex items-center gap-1.5">
              <Wordmark text="ЗАСЛОН" />
            </span>
          </Link>

          <nav aria-label="Основная навигация" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {PRIMARY_NAV.map((item) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative inline-block py-2 text-[0.9375rem] transition-colors hover:text-text',
                        active ? 'text-text' : 'text-text-dim',
                        active &&
                          'after:absolute after:inset-x-0 after:-bottom-[9px] after:h-px after:bg-text-mute',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <SearchDialog />

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="mono-label flex items-center gap-2 rounded-[var(--radius-ui)] border border-text-mute px-3 py-2 text-text transition-colors hover:border-text-mute lg:hidden"
            >
              Меню
              <span aria-hidden="true" className="text-text-dim">
                +
              </span>
            </button>
          </div>
        </Container>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Меню сайта"
        hidden={!open}
        className="fixed inset-0 z-50 flex flex-col bg-bg lg:hidden"
      >
        <div className="rounded-[var(--radius-ui)] border-b border-line">
          <Container className="flex h-16 items-center justify-between">
            <span aria-hidden="true" className="flex items-center gap-1.5">
              <Wordmark text="ЗАСЛОН" />
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => {
                setOpen(false)
                triggerRef.current?.focus()
              }}
              className="mono-label rounded-[var(--radius-ui)] border border-text-mute px-3 py-2 text-text transition-colors hover:border-text-mute"
            >
              Закрыть
              <span aria-hidden="true" className="ml-2 text-text-dim">
                ×
              </span>
            </button>
          </Container>
        </div>

        <nav aria-label="Мобильная навигация" className="flex-1 overflow-y-auto">
          <Container className="py-8">
            <ul>
              {PRIMARY_NAV.map((item, index) => {
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href} className="rounded-[var(--radius-ui)] border-b border-line">
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-5"
                    >
                      <span className="mono-label w-8 shrink-0 text-text-dim">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={cn(
                          'text-2xl font-semibold tracking-[-0.02em]',
                          active ? 'text-text' : 'text-text-dim',
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Container>
        </nav>

        <Container className="rounded-[var(--radius-ui)] border-t border-line py-6">
          <p className="text-sm leading-relaxed text-text-dim">
            Ни аккаунтов, ни трекеров. Всё работает в твоём браузере.
          </p>
        </Container>
      </div>
    </>
  )
}
