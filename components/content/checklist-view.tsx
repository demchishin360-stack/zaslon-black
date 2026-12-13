'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { ChecklistSet } from '@/data/checklists'
import { CHECKLISTS } from '@/data/checklists'
import { useChecklist } from '@/lib/checklist-store'
import { cn } from '@/lib/cn'
import { Container } from '@/components/ui/container'
import { MonoLabel } from '@/components/ui/mono-label'
import { PageHeader } from '@/components/ui/page-header'
import { Badge } from '@/components/ui/badge'

export function ChecklistView({ set }: { set: ChecklistSet }) {
  const { done, persisted, toggle, reset } = useChecklist(set.slug)
  const [confirmReset, setConfirmReset] = useState(false)

  const total = set.items.length
  const allowed = useMemo(
    () => new Set(set.items.map((item) => item.id)),
    [set],
  )
  const checkedIds = done.filter((id) => allowed.has(id))
  const count = checkedIds.length
  const percent = total === 0 ? 0 : Math.round((count / total) * 100)
  const complete = count === total && total > 0
  const doneSet = new Set(checkedIds)

  function handleReset() {
    reset()
    setConfirmReset(false)
  }

  return (
    <>
      <PageHeader
        eyebrow="Чек-лист"
        title={set.title}
        lead={set.lead}
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{total} пунктов</Badge>
            <Badge>1–15 минут на пункт</Badge>
            <Badge variant="default">Бесплатно</Badge>
          </div>
        }
      />

      <Container className="py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav
            aria-label="Наборы чек-листов"
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <MonoLabel className="mb-4 block">Наборы</MonoLabel>
            <ul className="space-y-1">
              {CHECKLISTS.map((item) => {
                const href =
                  item.slug === 'basic'
                    ? '/checklist'
                    : `/checklist/${item.slug}`
                const active = item.slug === set.slug
                return (
                  <li key={item.slug}>
                    <Link
                      href={href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex items-baseline justify-between gap-3 rounded-[var(--radius-ui)] border-l-2 py-2 pl-3 text-[0.9375rem] transition-colors',
                        active
                          ? 'border-line text-text'
                          : 'border-line text-text-dim hover:border-text-mute hover:text-text',
                      )}
                    >
                      <span>{item.title}</span>
                      <span className="mono-label text-text-dim">
                        {item.items.length}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div>
            <section
              aria-label="Прогресс чек-листа"
              className="rounded-[var(--radius-ui)] border border-line bg-surface p-5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <MonoLabel>Отмечено</MonoLabel>
                <p className="font-mono text-sm text-text">
                  <span aria-live="polite">
                    {count} / {total}
                  </span>
                  <span className="ml-2 text-text-dim">{percent}%</span>
                </p>
              </div>

              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={count}
                aria-label="Выполнено пунктов"
                className="mt-3 h-1 w-full bg-line"
              >
                <div
                  className="h-full bg-text-mute transition-[width] duration-150"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm leading-relaxed text-text-dim">
                  {complete
                    ? 'Всё отмечено. Вернись через месяц и проверь, что ничего не отключилось.'
                    : 'Отмечай пункты по мере выполнения. Прогресс останется в этом браузере.'}
                </p>

                {count > 0 || confirmReset ? (
                  <div className="flex items-center gap-3">
                    {confirmReset ? (
                      <>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="mono-label rounded-[var(--radius-ui)] border border-line px-2 py-1 text-text transition-colors hover:bg-surface-2 hover:text-text"
                        >
                          Точно сбросить
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="mono-label rounded-[var(--radius-ui)] border border-line px-2 py-1 text-text-dim transition-colors hover:border-text-mute hover:text-text"
                        >
                          Отмена
                        </button>
                      </>
                    ) : (
                      <button
                          type="button"
                          onClick={() => setConfirmReset(true)}
                          className="mono-label rounded-[var(--radius-ui)] border border-line px-2 py-1 text-text-dim transition-colors hover:border-text-mute hover:text-text"
                        >
                        Сбросить
                      </button>
                    )}
                  </div>
                ) : null}
              </div>

              {!persisted ? (
                <p className="mt-4 border-l-2 border-line pl-3 text-sm leading-relaxed text-text-dim">
                  Браузер не разрешает сохранять данные (например, в приватном
                  режиме). Отметки работают, но пропадут после перезагрузки.
                </p>
              ) : null}
            </section>

            <ol className="mt-8 rounded-[var(--radius-ui)] border-t border-line">
              {set.items.map((item) => {
                const checked = doneSet.has(item.id)
                return (
                  <li
                    key={item.id}
                    id={item.id}
                    className="scroll-mt-24 rounded-[var(--radius-ui)] border-b border-line"
                  >
                    <label className="flex cursor-pointer items-start gap-4 py-4">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(item.id)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                           'mt-0.5 grid h-4 w-4 shrink-0 place-items-center border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-text-mute',
                          checked
                            ? 'border-text bg-text'
                            : 'border-text-mute bg-transparent',
                        )}
                      >
                        {checked ? (
                          <svg
                            viewBox="0 0 12 12"
                            className="h-3 w-3 text-bg"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M2.5 6.5 5 9l4.5-6" />
                          </svg>
                        ) : null}
                      </span>
                      <span
                        className={cn(
                          'flex-1 text-[0.9375rem] leading-snug transition-colors md:text-base',
                          checked
                            ? 'text-text-dim line-through decoration-text-mute'
                            : 'text-text',
                        )}
                      >
                        {item.title}
                      </span>
                      <span className="mono-label shrink-0 pt-1 text-text-dim">
                        {item.minutes} мин
                      </span>
                    </label>

                    <details className="group pb-4 pl-8">
                      <summary className="mono-label inline-flex cursor-pointer list-none items-center gap-2 py-1 text-text-dim transition-colors hover:text-text [&::-webkit-details-marker]:hidden">
                        <span
                          aria-hidden="true"
                          className="text-text-mute group-open:hidden"
                        >
                          +
                        </span>
                        <span
                          aria-hidden="true"
                          className="hidden text-text-mute group-open:inline"
                        >
                          −
                        </span>
                        Зачем это
                      </summary>
                      <div className="mt-2 max-w-[620px] text-sm leading-[1.65] text-text-dim">
                        {item.note}
                      </div>
                    </details>
                  </li>
                )
              })}
            </ol>

            <p className="mt-8 text-sm leading-relaxed text-text-dim">
              Не знаешь, с чего начать? Пройди{' '}
              <Link href="/test" className="link-underline">
                короткую проверку
              </Link>{' '}
              — она покажет три первых шага именно для тебя.
            </p>
          </div>
        </div>
      </Container>
    </>
  )
}
