import type { ChecklistItem } from '@/data/checklists'
import { QUIZ_QUESTIONS } from '@/data/quiz'

export type QuizAnswer = 'yes' | 'no' | 'unknown'

export type QuizAnswers = Record<string, QuizAnswer>

export type QuizBand = {
  min: number
  max: number
  title: string
  message: string
}

export const QUIZ_BANDS: QuizBand[] = [
  {
    min: 12,
    max: 14,
    title: 'Прочная база',
    message: 'Закрой оставшееся и вернись через месяц.',
  },
  {
    min: 7,
    max: 11,
    title: 'Хорошо, но есть дырки',
    message: 'Начни с 2FA и менеджера паролей.',
  },
  {
    min: 3,
    max: 6,
    title: 'Есть что чинить',
    message: 'Не всё сразу: три шага из списка ниже.',
  },
  {
    min: 0,
    max: 2,
    title: 'Начни с базового чек-листа',
    message: '15 минут — и станет заметно лучше.',
  },
]

export const QUIZ_TOTAL = QUIZ_QUESTIONS.length

export function countYes(answers: QuizAnswers): number {
  return QUIZ_QUESTIONS.reduce(
    (total, question) => total + (answers[question.id] === 'yes' ? 1 : 0),
    0,
  )
}

export function quizPercent(yes: number, total: number = QUIZ_TOTAL): number {
  if (total <= 0) return 0
  return Math.round((yes / total) * 100)
}

export function getQuizBand(yes: number): QuizBand {
  return (
    QUIZ_BANDS.find((band) => yes >= band.min && yes <= band.max) ??
    QUIZ_BANDS[QUIZ_BANDS.length - 1]
  )
}

/**
 * Три рекомендации: невыполненные пункты базового чек-листа.
 * Сначала идут те, что связаны с ответами «нет» и «не знаю», затем остальные.
 * Если отмечено всё, список добирается пунктами для повторной проверки.
 */
export function getRecommendations(
  items: ChecklistItem[],
  doneIds: readonly string[],
  preferredIds: readonly string[] = [],
  limit = 3,
): ChecklistItem[] {
  const done = new Set(doneIds)
  const byId = new Map(items.map((item) => [item.id, item]))
  const result: ChecklistItem[] = []

  for (const id of preferredIds) {
    const item = byId.get(id)
    if (item && !done.has(id) && !result.includes(item)) result.push(item)
    if (result.length >= limit) return result
  }

  for (const item of items) {
    if (result.length >= limit) break
    if (!done.has(item.id) && !result.includes(item)) result.push(item)
  }

  for (const item of items) {
    if (result.length >= limit) break
    if (!result.includes(item)) result.push(item)
  }

  return result.slice(0, limit)
}
