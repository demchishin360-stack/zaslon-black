'use client'

import Link from 'next/link'
import { Wordmark } from '@/components/ui/wordmark'
import { FOOTER_LINKS, SITE_NAME } from '@/lib/site'
import { Container } from '@/components/ui/container'
import { MonoLabel } from '@/components/ui/mono-label'
import { LanguageMenu } from '@/components/i18n/language-menu'
import { useI18n } from '@/components/i18n/language-provider'

export function SiteFooter() {
  const { t } = useI18n()

  const labels: Record<string, string> = {
    '/o-proekte': t.footer.about,
    '/o-proekte#istochniki': t.footer.sources,
    '/o-proekte#kak-my-pishem': t.footer.howWeWrite,
    '/konfidencialnost': t.footer.privacy,
    '/o-proekte#kontakty': t.footer.contacts,
    '/karta-sajta': t.footer.sitemap,
  }

  return (
    <footer className="mt-24 rounded-[var(--radius-panel)] border border-line bg-surface md:mt-32">
      <Container className="py-10 md:py-14">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="max-w-[420px]">
            <div className="flex items-baseline gap-2">
              <span aria-hidden="true" className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-text" />
                <Wordmark text="ЗАСЛОН" />
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-dim">
              {t.footer.tagline}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-text-dim">
              {t.footer.disclaimer}
            </p>
          </div>

          <nav aria-label={t.footer.linksAria}>
            <MonoLabel className="mb-4 block">{t.footer.service}</MonoLabel>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-dim transition-all hover:text-text"
                  >
                    {labels[link.href] ?? link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] border border-line pt-6">
          <p className="mono-label text-text-dim">
            © 2026 {SITE_NAME} · {t.footer.noTrackers}
          </p>

          <div className="flex items-center gap-3">
            <span className="mono-label text-text-dim">{t.header.language}</span>
            <LanguageMenu align="right" />
          </div>
        </div>
      </Container>
    </footer>
  )
}
