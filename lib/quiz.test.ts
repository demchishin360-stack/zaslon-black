import { describe, expect, it } from 'vitest'
import type { ChecklistItem } from '@/data/checklists'
import {
  countYes,
  getQuizBand,
  getRecommendations,
  quizPercent,
  type QuizAnswers,
} from './quiz'
import { QUIZ_QUESTIONS } from '@/data/quiz'

function answers(value: 'yes' | 'no' | 'unknown'): QuizAnswers {
  return Object.fromEntries(
    QUIZ_QUESTIONS.map((question) => [question.id, value]),
  )
}

const items: ChecklistItem[] = [
  { id: 'b1', title: 'Первый', minutes: 5, note: '' },
  { id: 'b2', title: 'Второй', minutes: 5, note: '' },
  { id: 'b3', title: 'Третий', minutes: 5, note: '' },
  { id: 'b4', title: 'Четвёртый', minutes: 5, note: '' },
]

describe('quiz scoring', () => {
  it('считает только ответы «да»', () => {
    expect(countYes(answers('yes'))).toBe(14)
    expect(countYes(answers('no'))).toBe(0)
    expect(countYes(answers('unknown'))).toBe(0)
  })

  it('переводит баллы в проценты', () => {
    expect(quizPercent(14)).toBe(100)
    expect(quizPercent(7)).toBe(50)
    expect(quizPercent(13)).toBe(93)
    expect(quizPercent(0)).toBe(0)
  })

  it('выбирает градацию на границах', () => {
    expect(getQuizBand(14).title).toBe('Прочная база')
    expect(getQuizBand(12).title).toBe('Прочная база')
    expect(getQuizBand(11).title).toBe('Хорошо, но есть дырки')
    expect(getQuizBand(7).title).toBe('Хорошо, но есть дырки')
    expect(getQuizBand(6).title).toBe('Есть что чинить')
    expect(getQuizBand(3).title).toBe('Есть что чинить')
    expect(getQuizBand(2).title).toBe('Начни с базового чек-листа')
    expect(getQuizBand(0).title).toBe('Начни с базового чек-листа')
  })
})

describe('quiz recommendations', () => {
  it('сначала предлагает связанные с проваленными темами пункты', () => {
    const result = getRecommendations(items, [], ['b3', 'b1'], 3)

    expect(result.map((item) => item.id)).toEqual(['b3', 'b1', 'b2'])
  })

  it('не предлагает уже отмеченные пункты', () => {
    const result = getRecommendations(items, ['b1', 'b2'], [], 3)

    expect(result.map((item) => item.id)).toEqual(['b3', 'b4', 'b1'])
    expect(result).toHaveLength(3)
  })

  it('всегда возвращает три уникальных пункта', () => {
    const result = getRecommendations(items, ['b1', 'b2', 'b3', 'b4'], [], 3)

    expect(result).toHaveLength(3)
    expect(new Set(result.map((item) => item.id)).size).toBe(3)
  })
})
