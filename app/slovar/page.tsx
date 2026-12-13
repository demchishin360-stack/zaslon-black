import type { Metadata } from 'next'
import Link from 'next/link'
import { GLOSSARY, type GlossaryTerm } from '@/data/glossary'
import { Container } from '@/components/ui/container'
import { PageHeader } from '@/components/ui/page-header'
import { MonoLabel } from '@/components/ui/mono-label'

export const metadata: Metadata = {
  title: 'Словарь терминов',
  description:
    '2FA, TOTP, passkey, стилер, SIM-swap, доксинг и другие термины из статей — простыми словами, с примерами.',
  alternates: { canonical: '/slovar' },
}

const LETTER_IDS: Record<string, string> = {
  А: 'a',
  Б: 'b',
  В: 'v',
  Г: 'g',
  Д: 'd',
  Е: 'e',
  Ж: 'zh',
  З: 'z',
  И: 'i',
  К: 'k',
  Л: 'l',
  М: 'm',
  Н: 'n',
  О: 'o',
  П: 'p',
  Р: 'r',
  С: 's',
  Т: 't',
  У: 'u',
  Ф: 'f',
  Х: 'h',
  Ц: 'ts',
  Ч: 'ch',
  Ш: 'sh',
  Щ: 'sch',
  Э: 'ee',
  Ю: 'yu',
  Я: 'ya',
}

function letterId(letter: string): string {
  if (/^[A-Z]$/.test(letter)) return `letter-lat-${letter.toLowerCase()}`
  return `letter-${LETTER_IDS[letter] ?? letter.toLowerCase()}`
}

function groupTerms(terms: GlossaryTerm[]) {
  const groups = new Map<string, GlossaryTerm[]>()

  for (const term of terms) {
    const letter = term.term[0].toLocaleUpperCase('ru-RU')
    const list = groups.get(letter)
    if (list) list.push(term)
    else groups.set(letter, [term])
  }

  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b, 'ru'))
}

export default function GlossaryPage() {
  const groups = groupTerms(GLOSSARY)

  return (
    <>
      <PageHeader
        eyebrow="Словарь"
        title="Термины без снобизма"
        lead={`${GLOSSARY.length} терминов из статей: одно-два предложения, «по-простому», пример и ссылка на материал.`}
        meta={
          <MonoLabel tone="dim">
            Каждый термин — с якорем для переписки
          </MonoLabel>
        }
      />

      <Container className="py-12 md:py-16">
        <div className="grid gap-12 xl:grid-cols-[220px_minmax(0,720px)] xl:gap-16">
          <nav aria-label="Указатель словаря" className="xl:sticky xl:top-24 xl:self-start">
            <MonoLabel tone="dim" className="mb-4 block">
              По буквам
            </MonoLabel>
            <ul className="flex flex-wrap gap-1.5 xl:grid xl:grid-cols-5">
              {groups.map(([letter]) => (
                <li key={letter}>
                  <a
                    href={`#${letterId(letter)}`}
                    className="flex h-9 min-w-9 items-center justify-center border border-line px-2 text-sm text-text-dim transition-colors hover:border-text-mute hover:text-text"
                  >
                    {letter}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            {groups.map(([letter, terms]) => (
              <section
                key={letter}
                id={letterId(letter)}
                aria-labelledby={`${letterId(letter)}-title`}
                className="scroll-mt-24 border-t border-line first:border-t-0"
              >
                <h2
                  id={`${letterId(letter)}-title`}
                  className="mono-label py-4 text-text-dim"
                >
                  {letter}
                </h2>

                <dl>
                  {terms.map((term) => (
                    <div
                      key={term.slug}
                      id={term.slug}
                      className="scroll-mt-24 border-t border-line py-7"
                    >
                      <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-xl font-semibold tracking-[-0.01em] text-text">
                          {term.term}
                        </span>
                        <a
                          href={`#${term.slug}`}
                          aria-label={`Ссылка на термин «${term.term}»`}
                          className="mono-label text-text-dim transition-colors hover:text-accent"
                        >
                          #
                        </a>
                      </dt>
                      <dd className="mt-3 space-y-4 text-[0.9375rem] leading-relaxed text-text-dim">
                        <p className="text-text">{term.definition}</p>
                        <p>
                          <span className="mono-label mr-2 text-text-dim">
                            По-простому:
                          </span>
                          {term.plain}
                        </p>
                        <p className="border-l-2 border-line py-1 pl-4">
                          <span className="mono-label mr-2 text-text-dim">
                            Пример:
                          </span>
                          {term.example}
                        </p>
                        {term.related ? (
                          <p>
                            <Link
                              href={term.related.href}
                              className="link-underline"
                            >
                              {term.related.label} →
                            </Link>
                          </p>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}

            <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-text-dim">
              Словарь будет расширяться: к публикации — около 50 терминов.
              Если встретил незнакомое слово в статье и его здесь нет, напиши
              через{' '}
              <Link href="/o-proekte#kontakty" className="link-underline">
                контакты
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </>
  )
}
