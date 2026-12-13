import type { Metadata } from 'next'
import Link from 'next/link'
import { SCENARIOS, THREATS, TOOLS } from '@/data/planned'
import { Container } from '@/components/ui/container'
import { PageHeader } from '@/components/ui/page-header'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Карта сайта',
  description: 'Все разделы и страницы «Заслона» в одном списке.',
  path: '/karta-sajta',
})

const STATIC_PAGES = [
  { href: '/', label: 'Главная' },
  { href: '/checklist', label: 'Базовый чек-лист' },
  { href: '/checklist/gamer', label: 'Чек-лист геймера' },
  { href: '/checklist/streamer', label: 'Чек-лист стримера' },
  { href: '/checklist/parent', label: 'Чек-лист родителя' },
  { href: '/checklist/business', label: 'Чек-лист малого бизнеса' },
  { href: '/test', label: 'Проверка — квиз' },
  { href: '/slovar', label: 'Словарь' },
  { href: '/o-proekte', label: 'О проекте' },
  { href: '/konfidencialnost', label: 'Политика конфиденциальности' },
  { href: '/karta-sajta', label: 'Карта сайта' },
]

function LinkList({
  title,
  items,
}: {
  title: string
  items: { href: string; label: string }[]
}) {
  return (
    <div>
      <h2 className="mono-label mb-4 block">{title}</h2>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="link-underline text-[0.9375rem] text-text-dim"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function SitemapPage() {
  return (
    <>
      <PageHeader
        eyebrow="Навигация"
        title="Карта сайта"
        lead="Всё, что есть на сайте, в одном списке. Если чего-то не хватает — значит, этого пока нет."
      />

      <Container className="py-12 md:py-16">
        <div className="grid gap-12 md:grid-cols-2">
          <LinkList title="Разделы" items={STATIC_PAGES} />

          <LinkList
            title="Что делать, если…"
            items={[
              { href: '/chto-delat', label: 'Все сценарии' },
              ...SCENARIOS.map((item) => ({
                href: `/chto-delat/${item.slug}`,
                label: item.title,
              })),
            ]}
          />

          <LinkList
            title="Угрозы"
            items={[
              { href: '/ugrozy', label: 'Все статьи' },
              ...THREATS.map((item) => ({
                href: `/ugrozy/${item.slug}`,
                label: item.title,
              })),
            ]}
          />

          <LinkList
            title="Инструменты"
            items={[
              { href: '/instrumenty', label: 'Все разборы' },
              ...TOOLS.map((item) => ({
                href: `/instrumenty/${item.slug}`,
                label: item.title,
              })),
            ]}
          />
        </div>
      </Container>
    </>
  )
}
