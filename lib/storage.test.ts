import { describe, expect, it } from 'vitest'
import {
  checklistStorageKey,
  clearChecklist,
  readChecklist,
  readQuizFlag,
  writeChecklist,
  writeQuizFlag,
} from './storage'

function memoryStorage(): Storage {
  const data = new Map<string, string>()

  return {
    get length() {
      return data.size
    },
    clear() {
      data.clear()
    },
    getItem(key) {
      return data.get(key) ?? null
    },
    key(index) {
      return [...data.keys()][index] ?? null
    },
    removeItem(key) {
      data.delete(key)
    },
    setItem(key, value) {
      data.set(key, String(value))
    },
  }
}

describe('checklist storage', () => {
  it('сохраняет и читает отметки, убирая дубли', () => {
    const storage = memoryStorage()

    expect(
      writeChecklist(
        'basic',
        { done: ['b1', 'b2', 'b1'], updatedAt: 1000 },
        storage,
      ),
    ).toBe(true)

    expect(readChecklist('basic', storage)).toEqual({
      done: ['b1', 'b2'],
      updatedAt: 1000,
    })
  })

  it('возвращает null, если прогресса ещё нет', () => {
    expect(readChecklist('basic', memoryStorage())).toBeNull()
  })

  it('удаляет битый JSON и возвращает null', () => {
    const storage = memoryStorage()
    storage.setItem(checklistStorageKey('basic'), '{not json')

    expect(readChecklist('basic', storage)).toBeNull()
    expect(storage.getItem(checklistStorageKey('basic'))).toBeNull()
  })

  it('удаляет данные неверной формы', () => {
    const storage = memoryStorage()
    storage.setItem(
      checklistStorageKey('basic'),
      JSON.stringify({ done: 'b1', updatedAt: 'вчера' }),
    )

    expect(readChecklist('basic', storage)).toBeNull()
    expect(storage.getItem(checklistStorageKey('basic'))).toBeNull()
  })

  it('сбрасывает прогресс', () => {
    const storage = memoryStorage()
    writeChecklist('basic', { done: ['b1'], updatedAt: 1 }, storage)

    expect(clearChecklist('basic', storage)).toBe(true)
    expect(readChecklist('basic', storage)).toBeNull()
  })

  it('не падает без доступного хранилища', () => {
    expect(readChecklist('basic', null)).toBeNull()
    expect(writeChecklist('basic', { done: [], updatedAt: 1 }, null)).toBe(false)
    expect(clearChecklist('basic', null)).toBe(false)
  })
})

describe('quiz flag', () => {
  it('сохраняет дату прохождения', () => {
    const storage = memoryStorage()
    const date = '2026-12-13T10:00:00.000Z'

    expect(writeQuizFlag(date, storage)).toBe(true)
    expect(readQuizFlag(storage)).toEqual({ passed: true, date })
  })

  it('игнорирует повреждённую отметку', () => {
    const storage = memoryStorage()
    storage.setItem('cs:quiz', JSON.stringify({ passed: false, date: '' }))

    expect(readQuizFlag(storage)).toBeNull()
    expect(storage.getItem('cs:quiz')).toBeNull()
  })

  it('работает без хранилища', () => {
    expect(readQuizFlag(null)).toBeNull()
    expect(writeQuizFlag('2026-12-13', null)).toBe(false)
  })
})
