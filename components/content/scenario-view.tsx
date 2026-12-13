import Link from 'next/link'
import {
  CATEGORY_LABELS,
  CATEGORY_PATHS,
  getRelatedArticles,
  type Article,
} from '@/lib/content'
import { formatDateRu, formatDateShort } from '@/lib/format'
import { SCENARIOS } from '@/data/planned'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import { extractToc } from '@/lib/toc'
import { Container } from '@/components/ui/container'
import { MonoLabel } from '@/components/ui/mono-label'
import { Breadcrumbs } from '@/components/content/breadcrumbs'
import { Mdx } from '@/components/content/mdx'
import { Toc } from '@/components/content/toc'
import { Sources } from '@/components/content/sources'
import { RelatedLinks, Disclaimers } from '@/components/content/related'
import { JsonLd } from '@/components/seo/json-ld'

export function ScenarioView({ article }: { article: Article }) {
  const toc = extractToc(article.content)
  const related = getRelatedArticles(article)
  const categoryPath = CATEGORY_PATHS[article.category]
  const canonical = `${SITE_URL}${categoryPath}/${article.slug}`
  const others = SCENARIOS.filter((item) => item.slug !== article.slug).slice(0, 4)

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: article.title,
    description: article.description,
    inLanguage: 'ru',
    dateModified: article.updated,
    mainEntityOfPage: canonical,
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.svg` },
    },
    step: (article.firstActions ?? []).map((action, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text: action,
    })),
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: CATEGORY_LABELS[article.category],
        item: `${SITE_URL}${categoryPath}`,
      },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonical },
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
            {CATEGORY_LABELS[article.category]}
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
            {article.firstActions && article.firstActions.length > 0 ? (
              <section
                aria-labelledby="first-actions"
                className="rounded-[var(--radius-ui)] border border-line bg-surface p-6 md:p-8"
              >
                <h2 id="first-actions" className="mono-label text-text">
                  Стоп. Дыши. Вот что сделать в первые 10 минут
                </h2>
                <ol className="mt-6 space-y-5">
                  {article.firstActions.map((action, index) => (
                    <li
                      key={action}
                      className="grid grid-cols-[40px_1fr] items-start gap-3 md:gap-4"
                    >
                      <span className="mono-label pt-1.5 text-text-dim">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-lg font-semibold leading-snug tracking-[-0.01em] md:text-xl">
                        {action}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            <div className={article.firstActions ? 'prose-zaslon mt-12' : 'prose-zaslon'}>
              <Mdx source={article.content} />
            </div>

            <div className="mt-10 rounded-[var(--radius-ui)] border-t border-line pt-4">
              <p className="mono-label text-text-dim">
                Обновлено: {formatDateShort(article.updated)}
              </p>
            </div>

            <Sources items={article.sources} />

            <Disclaimers />

            {related.length > 0 ? (
              <RelatedLinks
                title="Другие сценарии"
                items={related.map((item) => ({
                  href: `${categoryPath}/${item.slug}`,
                  label: item.title,
                }))}
              />
            ) : (
              <RelatedLinks
                title="Другие сценарии"
                items={others.map((item) => ({
                  href: `/chto-delat/${item.slug}`,
                  label: item.title,
                }))}
              />
            )}

            <p className="mt-8 text-sm leading-relaxed text-text-dim">
              Если не нашёл свою ситуацию — посмотри{' '}
              <Link href="/chto-delat" className="link-underline">
                все сценарии
              </Link>{' '}
              или начни с{' '}
              <Link href="/checklist" className="link-underline">
                базового чек-листа
              </Link>
              .
            </p>
          </div>

          <Toc items={toc} />
        </div>
      </Container>
    </article>
  )
}
