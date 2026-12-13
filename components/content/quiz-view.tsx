'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { MonoLabel } from '@/components/ui/mono-label'
import { PageHeader } from '@/components/ui/page-header'
import { CHECKLISTS } from '@/data/checklists'
import { QUIZ_QUESTIONS } from '@/data/quiz'
import {
  countYes,
  getQuizBand,
  getRecommendations,
  quizPercent,
  type QuizAnswer,
  type QuizAnswers,
  type QuizBand,
} from '@/lib/quiz'
import {
  readChecklist,
  readQuizFlag,
  writeQuizFlag,
} from '@/lib/storage'
import { useMounted } from '@/lib/use-mounted'
import { cn } from '@/lib/cn'

const OPTIONS: { value: QuizAnswer; label: string }[] = [
  { value: 'yes', label: 'Да' },
  { value: 'no', label: 'Нет' },
  { value: 'unknown', label: 'Не знаю' },
]

type QuizResult = {
  yes: number
  percent: number
  band: QuizBand
}

function formatDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function QuizView() {
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const [result, setResult] = useState<QuizResult | null>(null)
  const [doneIds, setDoneIds] = useState<string[]>(
    () => readChecklist('basic')?.done ?? [],
  )
  const [lastPassed, setLastPassed] = useState<string | null>(
    () => readQuizFlag()?.date ?? null,
  )
  const [storageOk, setStorageOk] = useState(true)
  const mounted = useMounted()

  const resultRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (result) resultRef.current?.focus()
  }, [result])

  const answered = Object.keys(answers).length
  const total = QUIZ_QUESTIONS.length
  const allAnswered = answered === total

  const recommendations = useMemo(() => {
    if (!result) return []
    const preferred = QUIZ_QUESTIONS.filter(
      (question) => answers[question.id] !== 'yes',
    ).map((question) => question.checklistId)

    return getRecommendations(
      CHECKLISTS[0].items,
      doneIds,
      preferred,
      3,
    )
  }, [result, answers, doneIds])

  function choose(id: string, value: QuizAnswer) {
    setAnswers((current) => ({ ...current, [id]: value }))
    if (result) setResult(null)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!allAnswered) return

    const yes = countYes(answers)
    setDoneIds(readChecklist('basic')?.done ?? [])
    setResult({
      yes,
      percent: quizPercent(yes),
      band: getQuizBand(yes),
    })

    const saved = writeQuizFlag(new Date().toISOString())
    if (!saved) {
      setStorageOk(false)
    } else {
      setLastPassed(new Date().toISOString())
    }
  }

  function restart() {
    setAnswers({})
    setResult(null)
    formRef.current?.querySelector<HTMLInputElement>('input')?.focus()
  }

  return (
    <>
      <PageHeader
        eyebrow="Проверка"
        title="Насколько ты защищён"
        lead="Четырнадцать вопросов про привычки, а не про технику. Ответы не уходят с устройства, результат — от 0 до 100 и три шага, с которых начать."
      />

      <Container className="py-12 md:py-16">
        <div className="max-w-[720px]">
          {mounted && lastPassed ? (
            <p className="mono-label mb-6 text-text-dim">
              Последняя проверка: {formatDate(lastPassed)}
            </p>
          ) : null}

          <form ref={formRef} onSubmit={submit} noValidate>
            <div className="flex items-baseline justify-between gap-4 rounded-[var(--radius-ui)] border-y border-line py-3">
              <MonoLabel>Вопросы</MonoLabel>
              <p className="mono-label text-text-dim" aria-live="polite">
                Отвечено {answered} / {total}
              </p>
            </div>

            <div>
              {QUIZ_QUESTIONS.map((question, index) => {
                const selected = answers[question.id]
                return (
                  <fieldset
                    key={question.id}
                    className="rounded-[var(--radius-ui)] border-b border-line py-5"
                  >
                    <legend className="w-full">
                      <span className="grid grid-cols-[32px_1fr] items-baseline gap-3">
                        <span className="mono-label text-text-dim">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[0.9375rem] leading-snug text-text md:text-base">
                          {question.question}
                        </span>
                      </span>
                    </legend>

                    <div className="mt-3 flex flex-wrap gap-2 pl-0 md:pl-11">
                      {OPTIONS.map((option) => {
                        const active = selected === option.value
                        return (
                          <label
                            key={option.value}
                          className={cn(
                            'flex cursor-pointer items-center gap-2 rounded-[var(--radius-ui)] border px-4 py-2 text-sm transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-text-mute',
                            active
                              ? 'border-text bg-surface-2 text-text'
                              : 'border-line text-text-dim hover:border-text-mute hover:text-text',
                          )}
                          >
                            <input
                              type="radio"
                              name={question.id}
                              value={option.value}
                              checked={active}
                              onChange={() => choose(question.id, option.value)}
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={cn(
                                'h-2 w-2 border rounded-full',
                                active
                                  ? 'border-text bg-text'
                                  : 'border-text-mute bg-transparent',
                              )}
                            />
                            {option.label}
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>
                )
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={!allAnswered}
                className={cn(
                  'inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-text px-6 py-3 text-sm font-semibold text-bg transition-colors',
                  allAnswered
                    ? 'hover:bg-surface-2'
                    : 'cursor-not-allowed opacity-40',
                )}
              >
                Показать результат
              </button>
              <p className="text-sm text-text-dim">
                {allAnswered
                  ? 'Все вопросы отвечены. Ответы останутся в памяти до перезагрузки.'
                  : 'Ответь на все вопросы — тогда покажем результат.'}
              </p>
            </div>

            {mounted && !storageOk ? (
              <p className="mt-4 rounded-[var(--radius-ui)] border-l-2 border-line pl-3 text-sm leading-relaxed text-text-dim">
                Браузер не разрешает сохранять данные (например, в приватном
                режиме). Проверка работает, но отметка о прохождении не
                сохранится.
              </p>
            ) : null}
          </form>

          {result ? (
            <div
              ref={resultRef}
              tabIndex={-1}
              role="status"
              aria-live="polite"
              aria-labelledby="quiz-result"
              className="mt-10 rounded-[var(--radius-ui)] border border-line bg-surface p-6 md:p-8"
            >
              <MonoLabel>Результат</MonoLabel>

              <p className="mt-3 flex items-end gap-2">
                <span className="display-2 text-text">{result.percent}</span>
                <span className="mono-label pb-2 text-text-dim">из 100</span>
              </p>

              <h2 id="quiz-result" className="heading-3 mt-4">
                {result.band.title}
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-text-dim">
                {result.band.message}
              </p>
              <p className="mono-label mt-3 text-text-dim">
                «Да» — {result.yes} из {total} ответов
              </p>

              <div className="mt-8">
                <MonoLabel className="mb-3 block">
                  Три шага для тебя
                </MonoLabel>
                <ol className="rounded-[var(--radius-ui)] border-t border-line">
                  {recommendations.map((item, index) => (
                    <li
                      key={item.id}
                      className="grid grid-cols-[32px_1fr] gap-3 rounded-[var(--radius-ui)] border-b border-line py-4"
                    >
                      <span className="mono-label pt-1 text-text-dim">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <Link
                          href={`/checklist#${item.id}`}
                          className="link-underline text-[0.9375rem] leading-snug text-text"
                        >
                          {item.title}
                        </Link>
                        <p className="mono-label mt-1 text-text-dim">
                          {item.minutes} мин · базовый чек-лист
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-sm leading-relaxed text-text-dim">
                  Если уже отмечал шаги в чек-листе, рекомендации это учли.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={restart}
                  className="mono-label rounded-[var(--radius-ui)] border border-line px-4 py-2 text-text transition-colors hover:border-text-mute"
                >
                  Пройти заново
                </button>
                <Button href="/checklist" variant="secondary">
                  Открыть чек-лист
                </Button>
              </div>
            </div>
          ) : null}

          <p className="mt-10 text-sm leading-relaxed text-text-dim">
            Проверка не заменяет настройки — она показывает, что стоит сделать
            первым. Если уже что-то случилось, начни с раздела{' '}
            <Link href="/chto-delat" className="link-underline">
              «Что делать, если»
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  )
}
