import type { MetadataRoute } from 'next'
import { CATEGORY_PATHS, getAllArticles } from '@/lib/content'
import { CHECKLISTS } from '@/data/checklists'
import { SITE_URL } from '@/lib/site'

const STATIC_PATHS = [
  '/',
  '/checklist',
  ...CHECKLISTS.filter((set) => set.slug !== 'basic').map(
    (set) => `/checklist/${set.slug}`,
  ),
  '/chto-delat',
  '/ugrozy',
  '/instrumenty',
  '/test',
  '/slovar',
  '/o-proekte',
  '/konfidencialnost',
  '/karta-sajta',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = new Map<string, MetadataRoute.Sitemap[number]>()

  for (const path of STATIC_PATHS) {
    entries.set(path, {
      url: `${SITE_URL}${path}`,
      changeFrequency: 'monthly',
      priority: path === '/' ? 1 : 0.7,
    })
  }

  for (const article of getAllArticles()) {
    const path = `${CATEGORY_PATHS[article.category]}/${article.slug}`
    entries.set(path, {
      url: `${SITE_URL}${path}`,
      lastModified: new Date(`${article.updated}T00:00:00Z`),
      changeFrequency: 'monthly',
      priority: 0.8,
    })
  }

  return [...entries.values()]
}
