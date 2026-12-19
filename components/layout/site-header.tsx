'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { PRIMARY_NAV } from '@/lib/site'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/container'
import { Wordmark } from '@/components/ui/wordmark'
import { SearchDialog } from '@/components/search/search-dialog'
import { LanguageMenu } from '@/components/i18n/language-menu'
import { useI18n } from '@/components/i18n/language-provider'

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(true)
  const lastScrollY = useRef(0)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const navLabels: Record<string, string> = {
    '/checklist': t.nav.start,
    '/chto-delat': t.nav.scenarios,
    '/ugrozy': t.nav.threats,
    '/instrumenty': t.nav.tools,
    '/test': t.nav.check,
    '/slovar': t.nav.glossary,
  }

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        setHeaderVisible(false)
      } else if (currentScrollY < lastScrollY.current || currentScrollY <= 80) {
        setHeaderVisible(true)
      }
      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
      <header
        className={cn(
          'fixed top-0 z-40 left-0 right-0 border-b border-line bg-surface transition-transform duration-300 ease-out',
          headerVisible ? 'translate-y-0' : '-translate-y-full',
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 px-5 md:px-10">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2"
            aria-label={t.header.homeAria}
          >
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-text" />
              <Wordmark text="ЗАСЛОН" />
            </span>
          </Link>

          <nav aria-label={t.header.mainNav} className="hidden min-w-0 lg:flex items-center gap-2">
            <ul className="flex items-center gap-1 xl:gap-2">
              {PRIMARY_NAV.map((item) => {
                const active = isActive(pathname, item.href)
                const label = navLabels[item.href] ?? item.label
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative flex items-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-[0.8125rem] font-medium mono-label tracking-[0.1em] uppercase transition-all duration-200 xl:px-3 xl:text-[0.9375rem] xl:tracking-[0.12em]',
                        active
                          ? 'bg-surface-2 text-text'
                          : 'text-text-dim hover:bg-surface-2 hover:text-text',
                      )}
                    >
                      {label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden md:block">
              <LanguageMenu />
            </div>
            <SearchDialog />

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={t.header.openMenu}
              className="mono-label flex h-9 w-9 items-center justify-center rounded-full border border-text-mute px-0 text-text transition-all duration-200 hover:bg-surface-2 hover:border-text-mute lg:hidden"
            >
              <span className="text-xs font-medium">+</span>
            </button>
          </div>
        </Container>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.header.menu}
        hidden={!open}
        className="fixed inset-0 z-50 flex flex-col bg-surface lg:hidden"
      >
        <div className="border-b border-line">
          <Container className="flex h-16 items-center justify-between">
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-text" />
              <Wordmark text="ЗАСЛОН" />
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => {
                setOpen(false)
                triggerRef.current?.focus()
              }}
              aria-label={t.header.closeMenu}
              className="mono-label flex h-9 w-9 items-center justify-center rounded-full border border-text-mute px-0 text-text transition-all duration-200 hover:bg-surface-2 hover:border-text-mute"
            >
              <span className="text-xs font-medium">×</span>
            </button>
          </Container>
        </div>

        <nav aria-label={t.header.mobileNav} className="flex-1 overflow-y-auto">
          <Container className="py-8 px-5 md:px-10">
            <ul className="space-y-2">
              {PRIMARY_NAV.map((item, index) => {
                const active = isActive(pathname, item.href)
                const label = navLabels[item.href] ?? item.label
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'flex items-center gap-4 rounded-[var(--radius-card)] px-3 py-4 transition-all duration-200',
                        active
                          ? 'bg-surface-2 text-text'
                          : 'hover:bg-surface-2 hover:text-text',
                      )}
                    >
                      <span className="mono-label w-8 shrink-0 text-text-dim">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={cn(
                          'text-xl font-semibold tracking-[-0.02em]',
                          active ? 'text-text' : 'text-text-dim',
                        )}
                      >
                        {label}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className="mt-8 border-t border-line pt-6">
              <p className="mono-label mb-3 text-text-dim">{t.header.languages}</p>
              <LanguageMenu align="left" />
            </div>
          </Container>
        </nav>

        <Container className="mt-8 border-t border-line pt-6">
          <p className="text-sm leading-relaxed text-text-dim">
            {t.common.menuNote}
          </p>
        </Container>
      </div>
    </>
  )
}
