/**
 * Обёртка над localStorage из docs/04-tech.md.
 *
 * Все функции безопасны на сервере и в приватном режиме: если хранилище
 * недоступно, чтение возвращает null, а запись — false. Никаких исключений
 * наружу, чтобы интерфейс работал даже без сохранения прогресса.
 */

export type ChecklistState = {
  done: string[]
  updatedAt: number
}

export type QuizFlag = {
  passed: boolean
  /** ISO-дата прохождения */
  date: string
}

const CHECKLIST_PREFIX = 'cs:checklist:'
const QUIZ_KEY = 'cs:quiz'
const PROBE_KEY = 'cs:probe'

function safeStorage(): Storage | null {
  if (typeof window === 'undefined') return null

  try {
    const storage = window.localStorage
    storage.setItem(PROBE_KEY, '1')
    storage.removeItem(PROBE_KEY)
    return storage
  } catch {
    return null
  }
}

export function isStorageAvailable(): boolean {
  return safeStorage() !== null
}

export function checklistStorageKey(set: string): string {
  return `${CHECKLIST_PREFIX}${set}`
}

function removeQuietly(storage: Storage, key: string) {
  try {
    storage.removeItem(key)
  } catch {
    // Хранилище могло стать недоступным между чтением и удалением.
  }
}

export function readChecklist(
  set: string,
  storage: Storage | null = safeStorage(),
): ChecklistState | null {
  if (!storage) return null

  const key = checklistStorageKey(set)

  try {
    const raw = storage.getItem(key)
    if (!raw) return null

    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) {
      removeQuietly(storage, key)
      return null
    }

    const { done, updatedAt } = parsed as Record<string, unknown>
    if (
      !Array.isArray(done) ||
      typeof updatedAt !== 'number' ||
      !Number.isFinite(updatedAt)
    ) {
      removeQuietly(storage, key)
      return null
    }

    return {
      done: [
        ...new Set(done.filter((id): id is string => typeof id === 'string')),
      ],
      updatedAt,
    }
  } catch {
    removeQuietly(storage, key)
    return null
  }
}

export function writeChecklist(
  set: string,
  state: ChecklistState,
  storage: Storage | null = safeStorage(),
): boolean {
  if (!storage) return false

  try {
    storage.setItem(
      checklistStorageKey(set),
      JSON.stringify({
        done: [...new Set(state.done)],
        updatedAt: state.updatedAt,
      }),
    )
    return true
  } catch {
    return false
  }
}

export function clearChecklist(
  set: string,
  storage: Storage | null = safeStorage(),
): boolean {
  if (!storage) return false

  try {
    storage.removeItem(checklistStorageKey(set))
    return true
  } catch {
    return false
  }
}

export function readQuizFlag(
  storage: Storage | null = safeStorage(),
): QuizFlag | null {
  if (!storage) return null

  try {
    const raw = storage.getItem(QUIZ_KEY)
    if (!raw) return null

    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) {
      removeQuietly(storage, QUIZ_KEY)
      return null
    }

    const { passed, date } = parsed as Record<string, unknown>
    if (passed !== true || typeof date !== 'string' || date.length === 0) {
      removeQuietly(storage, QUIZ_KEY)
      return null
    }

    return { passed: true, date }
  } catch {
    removeQuietly(storage, QUIZ_KEY)
    return null
  }
}

export function writeQuizFlag(
  date: string,
  storage: Storage | null = safeStorage(),
): boolean {
  if (!storage) return false

  try {
    storage.setItem(QUIZ_KEY, JSON.stringify({ passed: true, date }))
    return true
  } catch {
    return false
  }
}
