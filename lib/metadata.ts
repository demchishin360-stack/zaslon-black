import type { Metadata } from 'next'
import { SITE_NAME } from '@/lib/site'

/**
 * Метаданные статической страницы.
 *
 * `openGraph` и `twitter` в Next не наследуются от layout по полям:
 * если страница задаёт их, она должна задать всё целиком. Иначе соцсети
 * показывают заголовок главной на всех внутренних страницах.
 */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  /** Заголовок без «— Заслон»: шаблон добавит его сам. */
  title: string
  description: string
  /** Путь от корня: `/checklist`, без домена. */
  path: string
  noindex?: boolean
}): Metadata {
  const fullTitle = `${title} — ${SITE_NAME}`

  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': '/rss.xml' },
    },
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}
