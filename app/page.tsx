import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { EntryCard } from '@/components/ui/entry-card'
import { MonoLabel } from '@/components/ui/mono-label'
import { SectionHeading } from '@/components/ui/section-heading'
import { Step } from '@/components/ui/step'
import { CHECKLISTS } from '@/data/checklists'
import { THREATS } from '@/data/planned'
import {
  CATEGORY_LABELS,
  CATEGORY_PATHS,
  getLatestArticles,
} from '@/lib/content'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'
import { JsonLd } from '@/components/seo/json-ld'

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

const startSteps = CHECKLISTS[0].items.slice(0, 3)
const latestArticles = getLatestArticles(3)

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
      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <div className="flex items-center gap-2 mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-text" />
            <MonoLabel className="text-text">Личная кибербезопасность</MonoLabel>
          </div>
          <h1 className="display-1 mt-4 max-w-[860px] text-text">
            Понятно, что делать, если тебя взломали
          </h1>
          <p className="lead-text mt-6 max-w-[620px]">
            «Заслон» объясняет, как закрыть доступ к почте, деньгам и игровым
            аккаунтам заранее — и что делать по шагам, если это уже случилось.
            Без жаргона, без запугивания, без платных обещаний.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/chto-delat" size="lg" variant="primary">
              Со мной уже случилось
            </Button>
            <Button href="/checklist" size="lg" variant="secondary">
              Хочу защититься заранее
            </Button>
          </div>

          <p className="mono-label mt-6 text-text-dim">
            Бесплатно · регистрация не нужна · начинать с почты
          </p>
        </Container>
      </section>

      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <SectionHeading
            label="Начать"
            title="С чего начать за 15 минут"
            description="Порядок важен: сначала почта, потому что через неё восстанавливают всё остальное."
            href="/checklist"
            linkLabel="Весь чек-лист →"
          />

          <div>
            {startSteps.map((item, index) => (
              <Step
                key={item.id}
                number={String(index + 1).padStart(2, '0')}
                title={item.title}
                meta={
                  <MonoLabel tone="dim">{item.minutes} мин</MonoLabel>
                }
              >
                {item.note}
              </Step>
            ))}
            <div className="rounded-[var(--radius-card)] border-t border-line" />
          </div>
        </Container>
      </section>

      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <SectionHeading
            label="Угрозы"
            title="Что чаще всего приводит к угону"
            description="Статьи о том, как распознать атаку и закрыть её последствия. Начни с фишинга и стилеров."
            href="/ugrozy"
            linkLabel="Все статьи →"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {THREATS.map((threat) => (
              <EntryCard
                key={threat.slug}
                href={`/ugrozy/${threat.slug}`}
                label={threat.label}
                title={threat.title}
                description={threat.description}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <SectionHeading
            label="Инструменты"
            title="Проверить, что уже включено"
            description="Короткая самопроверка на 14 вопросов и словарь терминов — чтобы понимать, о чём вообще речь."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[var(--radius-card)] border border-line bg-surface-2 p-5">
              <MonoLabel tone="dim">Проверка</MonoLabel>
              <h3 className="heading-3 mt-4 text-text">
                Насколько ты защищён — квиз на 3 минуты
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-dim">
                Ответы не уходят с устройства. В конце — три шага, с которых
                начать.
              </p>
              <Button href="/test" variant="secondary" className="mt-6">
                Пройти проверку
              </Button>
            </div>

            <div className="rounded-[var(--radius-card)] border border-line bg-surface-2 p-5">
              <MonoLabel tone="dim">Словарь</MonoLabel>
              <h3 className="heading-3 mt-4 text-text">
                Что такое стилер, 2FA и SIM-swap
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-dim">
                Простые определения без снобизма. Ссылки на статьи, где термин
                встречается.
              </p>
              <Button href="/slovar" variant="secondary" className="mt-6">
                Открыть словарь
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <SectionHeading label="Обновления" title="Свежие материалы" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <EntryCard
                key={`${article.category}-${article.slug}`}
                href={`${CATEGORY_PATHS[article.category]}/${article.slug}`}
                label={CATEGORY_LABELS[article.category]}
                title={article.title}
                description={article.description}
                meta={`${article.readingTime} мин`}
              />
            ))}
          </div>

          <p className="mt-8">
            <Link
              href="/ugrozy"
              className="link-underline text-[0.9375rem] text-text-dim"
            >
              Все статьи об угрозах →
            </Link>
          </p>
        </Container>
      </section>

      <section>
        <Container className="py-12 md:py-18">
          <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-5 md:p-7">
            <MonoLabel className="text-text">Доверие</MonoLabel>
            <p className="mt-4 max-w-[720px] text-xl font-semibold leading-snug tracking-[-0.01em] md:text-2xl">
              Ни аккаунтов, ни трекеров, ни рекламы. Всё работает в твоём
              браузере.
            </p>
            <p className="mt-3 max-w-[640px] text-[0.9375rem] leading-[1.65] text-text-dim">
              Прогресс чек-листов хранится только на твоём устройстве. Мы не
              собираем почту, не просим телефон и не знаем, кто ты.
            </p>
            <p className="mt-6">
              <Link
                href="/o-proekte"
                className="link-underline mono-label text-text-dim"
              >
                Как устроен проект →
              </Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
