'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { GlossaryTerm } from '@/data/glossary'
import { Container } from '@/components/ui/container'
import { PageHeader } from '@/components/ui/page-header'
import { MonoLabel } from '@/components/ui/mono-label'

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

function normalize(value: string): string {
  return value.toLocaleLowerCase('ru-RU').replaceAll('ё', 'е')
}

function matches(term: GlossaryTerm, query: string): boolean {
  if (!query) return true
  const haystack = normalize(
    [term.term, term.definition, term.plain, term.example].join(' '),
  )
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token))
}

export function GlossaryView({ terms }: { terms: GlossaryTerm[] }) {
  const [query, setQuery] = useState('')
  const [letter, setLetter] = useState<string | null>(null)

  const letters = useMemo(() => {
    const unique = new Set(
      terms.map((term) => term.term[0].toLocaleUpperCase('ru-RU')),
    )
    return [...unique].sort((a, b) => a.localeCompare(b, 'ru'))
  }, [terms])

  const filtered = useMemo(
    () =>
      terms.filter(
        (term) =>
          matches(term, query) &&
          (letter === null ||
            term.term[0].toLocaleUpperCase('ru-RU') === letter),
      ),
    [terms, query, letter],
  )

  const groups = useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>()
    for (const term of filtered) {
      const key = term.term[0].toLocaleUpperCase('ru-RU')
      const list = map.get(key)
      if (list) list.push(term)
      else map.set(key, [term])
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b, 'ru'))
  }, [filtered])

  const filterActive = query.trim().length > 0 || letter !== null

  function resetFilters() {
    setQuery('')
    setLetter(null)
  }

  return (
    <>
      <PageHeader
        eyebrow="Словарь"
        title="Термины без снобизма"
        lead={`${terms.length} терминов из статей: одно-два предложения, «по-простому», пример и ссылка на материал.`}
        meta={
          <MonoLabel tone="dim">
            Каждый термин — с якорем для переписки
          </MonoLabel>
        }
      />

      <Container className="py-12 md:py-16">
        <div className="grid gap-12 xl:grid-cols-[220px_minmax(0,720px)] xl:gap-16">
          <div className="xl:sticky xl:top-24 xl:self-start">
            <label
              htmlFor="glossary-search"
              className="mono-label mb-3 block text-text-dim"
            >
              Поиск по словарю
            </label>
            <input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="2FA, стилер, доксинг…"
              className="h-11 w-full rounded-[var(--radius-ui)] border border-text-mute bg-surface px-3 text-sm text-text placeholder:text-text-dim focus:border-text-mute focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />

            <nav aria-label="Фильтр по буквам" className="mt-6">
              <MonoLabel tone="dim" className="mb-3 block">
                По буквам
              </MonoLabel>
              <div className="flex flex-wrap gap-1.5 xl:grid xl:grid-cols-5">
                <button
                  type="button"
                  onClick={() => setLetter(null)}
                  aria-pressed={letter === null}
                className={
                  letter === null
                    ? 'mono-label flex h-9 min-w-9 items-center justify-center rounded-[var(--radius-ui)] border border-line px-2 text-text'
                    : 'mono-label flex h-9 min-w-9 items-center justify-center rounded-[var(--radius-ui)] border border-line px-2 text-text-dim transition-colors hover:border-text-mute hover:text-text'
                }
                >
                  Все
                </button>
                {letters.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLetter(item)}
                    aria-pressed={letter === item}
                    aria-label={`Термины на букву ${item}`}
                    className={
                      letter === item
                    ? 'flex h-9 min-w-9 items-center justify-center rounded-[var(--radius-ui)] border border-line px-2 text-sm text-text'
                    : 'flex h-9 min-w-9 items-center justify-center rounded-[var(--radius-ui)] border border-line px-2 text-sm text-text-dim transition-colors hover:border-text-mute hover:text-text'
                    }
                  >
                    {item}
                  </button>
                ))}
              </div>
            </nav>

            <p className="mono-label mt-5 text-text-dim" aria-live="polite">
              Найдено {filtered.length} из {terms.length}
            </p>

            {filterActive ? (
              <button
                type="button"
                onClick={resetFilters}
                className="mono-label mt-3 text-text-dim underline decoration-line underline-offset-4 transition-colors hover:text-text"
              >
                Сбросить фильтр
              </button>
            ) : null}
          </div>

          <div>
            {groups.length === 0 ? (
              <div className="rounded-[var(--radius-ui)] border border-line bg-surface p-6">
                <p className="text-[0.9375rem] leading-relaxed text-text-dim">
                  Такого термина пока нет. Попробуй другое слово или букву —
                  или предложи термин через{' '}
                  <Link href="/o-proekte#kontakty" className="link-underline">
                    контакты
                  </Link>
                  .
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mono-label mt-4 rounded-[var(--radius-ui)] border border-line px-3 py-2 text-text transition-colors hover:bg-surface-2"
                >
                  Показать весь словарь
                </button>
              </div>
            ) : (
              groups.map(([groupLetter, groupTerms]) => (
                <section
                  key={groupLetter}
                  id={letterId(groupLetter)}
                  aria-labelledby={`${letterId(groupLetter)}-title`}
                  className="scroll-mt-24 rounded-[var(--radius-ui)] border-t border-line first:border-t-0"
                >
                  <h2
                    id={`${letterId(groupLetter)}-title`}
                    className="mono-label py-4 text-text-dim"
                  >
                    {groupLetter}
                  </h2>

                  <dl>
                    {groupTerms.map((term) => (
                      <div
                        key={term.slug}
                        id={term.slug}
                        className="scroll-mt-24 rounded-[var(--radius-ui)] border-t border-line py-7"
                      >
                        <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="text-xl font-semibold tracking-[-0.01em] text-text">
                            {term.term}
                          </span>
                          <a
                            href={`#${term.slug}`}
                            aria-label={`Ссылка на термин «${term.term}»`}
                            className="mono-label text-text-dim transition-colors hover:text-text"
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
                          <p className="rounded-[var(--radius-ui)] border-t border-line py-1 pl-4">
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
              ))
            )}

            <p className="mt-10 rounded-[var(--radius-ui)] border-t border-line pt-6 text-sm leading-relaxed text-text-dim">
              Словарь будет расширяться: к публикации — около 50 терминов. Если
              встретил незнакомое слово в статье и его здесь нет, напиши через{' '}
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
