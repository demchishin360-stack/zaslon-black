import Link from 'next/link'
import { Wordmark } from '@/components/ui/wordmark'
import { FOOTER_LINKS, SITE_NAME } from '@/lib/site'
import { Container } from '@/components/ui/container'
import { MonoLabel } from '@/components/ui/mono-label'

export function SiteFooter() {
  return (
    <footer className="mt-24 rounded-[var(--radius-ui)] border-t border-line md:mt-32">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="max-w-[420px]">
            <div className="flex items-baseline gap-2">
            <span aria-hidden="true" className="flex items-center gap-1.5">
              <Wordmark text="ЗАСЛОН" />
            </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-dim">
              Личная кибербезопасность: как защититься заранее и что делать,
              если уже случилось.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-text-dim">
              Мы не юридическая помощь и не сервис восстановления аккаунтов.
              Если тебе угрожают — обращайся в полицию и на горячие линии.
            </p>
          </div>

          <nav aria-label="Ссылки в подвале">
            <MonoLabel className="mb-4 block">Сервис</MonoLabel>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-dim transition-colors hover:text-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-ui)] border-t border-line pt-6">
          <p className="mono-label text-text-dim">
            © 2026 {SITE_NAME} · без трекеров
          </p>

          <div className="flex items-center gap-2" aria-label="Язык сайта">
            <span
              aria-current="true"
              className="mono-label rounded-[var(--radius-ui)] border border-text-mute px-2 py-1 text-text"
            >
              Рус
            </span>
            <span
              title="Английская версия появится позже"
              className="mono-label rounded-[var(--radius-ui)] border border-line px-2 py-1 text-text-dim"
            >
              Eng · скоро
            </span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
