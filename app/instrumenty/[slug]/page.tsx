import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { TOOLS } from '@/data/planned'
import { Container } from '@/components/ui/container'
import { PageHeader } from '@/components/ui/page-header'
import { StatusNote } from '@/components/ui/status-note'
import { MonoLabel } from '@/components/ui/mono-label'
import { pageMetadata } from '@/lib/metadata'

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return TOOLS.map((tool) => ({ slug: tool.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const tool = TOOLS.find((item) => item.slug === slug)

  if (!tool) return {}

  return pageMetadata({
    title: tool.title,
    description: tool.description,
    path: `/instrumenty/${tool.slug}`,
    noindex: true,
  })
}

const OUTLINE = [
  'Что решает — задача простыми словами',
  'Бесплатный вариант — что можно сделать без денег',
  'Ограничения — где бесплатного не хватает',
  'На что смотреть при выборе — 3–5 критериев',
  'Как проверить, что работает',
]

export default async function ToolPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const tool = TOOLS.find((item) => item.slug === slug)

  if (!tool) notFound()

  return (
    <>
      <PageHeader
        eyebrow="Инструмент"
        title={tool.title}
        lead={tool.description}
        meta={<MonoLabel tone="dim">Разбор · материал готовится</MonoLabel>}
      />

      <Container className="py-12 md:py-16">
        <div className="max-w-[720px]">
          <StatusNote>
            <p>
              Разбор готовится. Пока ниже — структура: без рейтингов и
              партнёрских ссылок, с честным бесплатным вариантом.
            </p>
          </StatusNote>

          <ul className="mt-8 rounded-[var(--radius-ui)] border-t border-line">
            {OUTLINE.map((item) => (
              <li
                key={item}
                className="rounded-[var(--radius-ui)] border-b border-line py-4 text-[0.9375rem] leading-relaxed text-text-dim"
              >
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-10 text-[0.9375rem] leading-relaxed text-text-dim">
            Пока материала нет, посмотри{' '}
            <Link href="/checklist" className="link-underline">
              чек-лист
            </Link>{' '}
            — там те же задачи в виде действий.
          </p>
        </div>
      </Container>
    </>
  )
}
