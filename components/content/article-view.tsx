import {
  CATEGORY_LABELS,
  CATEGORY_PATHS,
  getRelatedArticles,
  type Article,
} from '@/lib/content'
import { formatDateRu, formatDateShort } from '@/lib/format'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import { extractToc } from '@/lib/toc'
import { Container } from '@/components/ui/container'
import { Callout } from '@/components/ui/callout'
import { MonoLabel } from '@/components/ui/mono-label'
import { Breadcrumbs } from '@/components/content/breadcrumbs'
import { Mdx } from '@/components/content/mdx'
import { Toc } from '@/components/content/toc'
import { Sources } from '@/components/content/sources'
import { RelatedLinks, Disclaimers } from '@/components/content/related'
import { JsonLd } from '@/components/seo/json-ld'

export function ArticleView({ article }: { article: Article }) {
  const toc = extractToc(article.content)
  const related = getRelatedArticles(article)
  const categoryPath = CATEGORY_PATHS[article.category]
  const canonical = `${SITE_URL}${categoryPath}/${article.slug}`

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    inLanguage: 'ru',
    datePublished: article.updated,
    dateModified: article.updated,
    mainEntityOfPage: canonical,
    image: `${canonical}/opengraph-image`,
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.svg` },
    },
    keywords: article.tags.join(', '),
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Главная',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: CATEGORY_LABELS[article.category],
        item: `${SITE_URL}${categoryPath}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: canonical,
      },
    ],
  }

  return (
    <article>
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbLd} />

      <header className="rounded-[var(--radius-ui)] border-b border-line">
        <Container className="py-8 md:py-12">
          <Breadcrumbs
            items={[
              { href: categoryPath, label: CATEGORY_LABELS[article.category] },
              { label: article.title },
            ]}
          />

          <MonoLabel className="mt-8 block">
            {CATEGORY_LABELS[article.category]} · {article.difficulty}
          </MonoLabel>

          <h1 className="display-1 mt-4 max-w-[900px] text-text">
            {article.title}
          </h1>

          <p className="lead-text mt-6 max-w-[720px]">{article.description}</p>

          <div className="mono-label mt-6 flex flex-wrap gap-x-6 gap-y-2 text-text-dim">
            <span>Обновлено: {formatDateRu(article.updated)}</span>
            <span>{article.readingTime} мин чтения</span>
          </div>
        </Container>
      </header>

      <Container className="py-10 md:py-14">
        <div className="grid gap-12 xl:grid-cols-[minmax(0,720px)_220px] xl:gap-16">
          <div className="min-w-0">
            {article.summary.length > 0 ? (
              <Callout label="Коротко">
                <ul className="space-y-2">
                  {article.summary.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="text-text-dim">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Callout>
            ) : null}

            <div className="prose-zaslon mt-10">
              <Mdx source={article.content} />
            </div>

            <div className="mt-10 rounded-[var(--radius-ui)] border-t border-line pt-4">
              <p className="mono-label text-text-dim">
                Обновлено: {formatDateShort(article.updated)} · Тема:{' '}
                {article.tags.join(' · ')}
              </p>
            </div>

            <Sources items={article.sources} />

            <Disclaimers />

            <RelatedLinks
              items={related.map((item) => ({
                href: `${categoryPath}/${item.slug}`,
                label: item.title,
                meta: `${item.readingTime} мин`,
              }))}
            />
          </div>

          <Toc items={toc} />
        </div>
      </Container>
    </article>
  )
}
