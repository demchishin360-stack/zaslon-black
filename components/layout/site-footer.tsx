import Link from 'next/link'
import { Wordmark } from '@/components/ui/wordmark'
import { FOOTER_LINKS, SITE_NAME } from '@/lib/site'
import { Container } from '@/components/ui/container'
import { MonoLabel } from '@/components/ui/mono-label'

export function SiteFooter() {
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
                    className="text-sm text-text-dim transition-all hover:text-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-card)] border border-line pt-6">
          <p className="mono-label text-text-dim">
            © 2026 {SITE_NAME} · без трекеров
          </p>

          <div className="flex items-center gap-2" aria-label="Язык сайта">
            <span
              aria-current="true"
              className="mono-label rounded-full border border-text px-2 py-0.5 text-text tracking-[0.12em] uppercase"
            >
              Рус
            </span>
            <span
              title="Английская версия появится позже"
              className="mono-label rounded-full border border-line px-2 py-0.5 text-text-dim tracking-[0.12em] uppercase"
            >
              Eng · скоро
            </span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
