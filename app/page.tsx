import type { Metadata } from 'next'
import { getLatestArticles } from '@/lib/content'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'
import { JsonLd } from '@/components/seo/json-ld'
import { HomeContent } from '@/components/content/home-content'

const HOME_TITLE = `${SITE_NAME} — личная кибербезопасность`

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': '/rss.xml' },
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
  },
}

getLatestArticles(3)

const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: 'ru',
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <HomeContent />
    </>
  )
}
