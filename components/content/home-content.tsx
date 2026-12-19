'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { EntryCard } from '@/components/ui/entry-card'
import { MonoLabel } from '@/components/ui/mono-label'
import { SectionHeading } from '@/components/ui/section-heading'
import { Step } from '@/components/ui/step'
import { CHECKLISTS } from '@/data/checklists'
import { THREATS } from '@/data/planned'
import { getLatestArticles } from '@/lib/content'
import { useI18n } from '@/components/i18n/language-provider'

const startSteps = CHECKLISTS[0].items.slice(0, 3)
const latestArticles = getLatestArticles(3)

export function HomeContent() {
  const { t, lang } = useI18n()

  const threatTitles: Record<string, string> =
    lang === 'en'
      ? {
          fishing: 'Phishing and fake support: 7 signs not to click',
          stilery: 'Stealers: why a "mod" or cheat can cost your account',
          'ugon-sessii': 'Session hijacking: how cookies are stolen and why 2FA is not always enough',
          'sim-swap': 'SIM swap: how numbers are taken over and how to slow it down',
          doksing: 'Doxxing: how to reduce your digital footprint',
          snos: 'Mass-report abuse: how to protect your account',
        }
      : {}

  const threatDescs: Record<string, string> =
    lang === 'en'
      ? {
          fishing: 'How to tell a real message from a fake by address, urgency, and behavior.',
          stilery: 'How an innocent-looking file steals passwords and cookies, and what to check after.',
          'ugon-sessii': 'Why an app code may not help, and how to close a stolen session.',
          'sim-swap': 'SIM PIN, recovery codes, and what to do if your signal disappears.',
          doksing: 'What is already visible in search and how to remove it without illusions.',
          snos: 'Why accounts get blocked by report waves and what helps in appeals.',
        }
      : {}

  const checklistTitles: Record<string, string> =
    lang === 'en'
      ? {
          b1: 'Turn on 2FA for email — use an app, not SMS',
          b2: 'Use a password manager and make your email password unique',
          b3: 'Save recovery codes offline: print them or keep in a notebook',
        }
      : {}

  const checklistNotes: Record<string, string> =
    lang === 'en'
      ? {
          b1: 'Email recovers every other account. If it is taken over, the rest can follow. An authenticator app does not depend on your mobile network.',
          b2: 'Reused passwords are the main cause of chain compromises. A password manager remembers long passwords for you.',
          b3: 'Codes are needed if your phone is lost or the 2FA app is deleted. Keep them offline, not in cloud chats.',
        }
      : {}

  return (
    <>
      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <div className="mb-8 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-text" />
            <MonoLabel className="text-text">{t.home.eyebrow}</MonoLabel>
          </div>
          <h1 className="display-1 mt-4 max-w-[860px] text-text">
            {t.home.title}
          </h1>
          <p className="lead-text mt-6 max-w-[620px]">{t.home.lead}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/chto-delat" size="lg" variant="primary">
              {t.home.ctaIncident}
            </Button>
            <Button href="/checklist" size="lg" variant="secondary">
              {t.home.ctaProtect}
            </Button>
          </div>

          <p className="mono-label mt-6 text-text-dim">{t.home.note}</p>
        </Container>
      </section>

      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <SectionHeading
            label={t.home.startLabel}
            title={t.home.startTitle}
            description={t.home.startDesc}
            href="/checklist"
            linkLabel={t.home.startLink}
          />

          <div>
            {startSteps.map((item, index) => (
              <Step
                key={item.id}
                number={String(index + 1).padStart(2, '0')}
                title={checklistTitles[item.id] ?? item.title}
                meta={<MonoLabel tone="dim">{item.minutes} {t.home.min}</MonoLabel>}
              >
                {checklistNotes[item.id] ?? item.note}
              </Step>
            ))}
            <div className="rounded-[var(--radius-card)] border-t border-line" />
          </div>
        </Container>
      </section>

      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <SectionHeading
            label={t.home.threatsLabel}
            title={t.home.threatsTitle}
            description={t.home.threatsDesc}
            href="/ugrozy"
            linkLabel={t.home.threatsLink}
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {THREATS.map((threat) => (
              <EntryCard
                key={threat.slug}
                href={`/ugrozy/${threat.slug}`}
                label={threat.label}
                title={threatTitles[threat.slug] ?? threat.title}
                description={threatDescs[threat.slug] ?? threat.description}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <SectionHeading
            label={t.home.toolsLabel}
            title={t.home.toolsTitle}
            description={t.home.toolsDesc}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[var(--radius-card)] border border-line bg-surface-2 p-5">
              <MonoLabel tone="dim">{t.home.quizLabel}</MonoLabel>
              <h3 className="heading-3 mt-4 text-text">{t.home.quizTitle}</h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-dim">
                {t.home.quizDesc}
              </p>
              <Button href="/test" variant="secondary" className="mt-6">
                {t.home.quizBtn}
              </Button>
            </div>

            <div className="rounded-[var(--radius-card)] border border-line bg-surface-2 p-5">
              <MonoLabel tone="dim">{t.home.glossaryLabel}</MonoLabel>
              <h3 className="heading-3 mt-4 text-text">{t.home.glossaryTitle}</h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.6] text-text-dim">
                {t.home.glossaryDesc}
              </p>
              <Button href="/slovar" variant="secondary" className="mt-6">
                {t.home.glossaryBtn}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="rounded-[var(--radius-panel)] border border-line bg-surface">
        <Container className="py-12 md:py-18">
          <SectionHeading label={t.home.updatesLabel} title={t.home.updatesTitle} />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <EntryCard
                key={`${article.category}-${article.slug}`}
                href={`/ugrozy/${article.slug}`}
                label={t.home.threatsLabel}
                title={article.title}
                description={article.description}
                meta={`${article.readingTime} ${t.home.min}`}
              />
            ))}
          </div>

          <p className="mt-8">
            <Link
              href="/ugrozy"
              className="link-underline text-[0.9375rem] text-text-dim"
            >
              {t.home.allThreats}
            </Link>
          </p>
        </Container>
      </section>

      <section>
        <Container className="py-12 md:py-18">
          <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-5 md:p-7">
            <MonoLabel className="text-text">{t.home.trustLabel}</MonoLabel>
            <p className="mt-4 max-w-[720px] text-xl font-semibold leading-snug tracking-[-0.01em] md:text-2xl">
              {t.home.trustTitle}
            </p>
            <p className="mt-3 max-w-[640px] text-[0.9375rem] leading-[1.65] text-text-dim">
              {t.home.trustDesc}
            </p>
            <p className="mt-6">
              <Link
                href="/o-proekte"
                className="link-underline mono-label text-text-dim"
              >
                {t.home.aboutLink}
              </Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  )
}
