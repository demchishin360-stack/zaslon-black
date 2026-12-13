import type { Metadata } from 'next'
import { CATEGORY_PATHS, type Article } from '@/lib/content'
import { SITE_NAME } from '@/lib/site'

export function buildArticleMetadata(article: Article): Metadata {
  const path = `${CATEGORY_PATHS[article.category]}/${article.slug}`

  return {
    title: article.title,
    description: article.description,
    keywords: article.tags,
    alternates: {
      canonical: path,
      languages: { ru: path, 'x-default': path },
      types: { 'application/rss+xml': '/rss.xml' },
    },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.description,
      url: path,
      siteName: SITE_NAME,
      locale: 'ru_RU',
      publishedTime: article.updated,
      modifiedTime: article.updated,
      tags: article.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
    },
  }
}
