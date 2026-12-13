'use client'

import { useCallback, useSyncExternalStore } from 'react'
import {
  checklistStorageKey,
  clearChecklist,
  readChecklist,
  writeChecklist,
} from './storage'

export type ChecklistSnapshot = {
  done: string[]
  updatedAt: number
  /** false, если браузер не дал сохранить данные */
  persisted: boolean
}

const EMPTY: ChecklistSnapshot = {
  done: [],
  updatedAt: 0,
  persisted: true,
}

type Entry = {
  raw: string | null
  snapshot: ChecklistSnapshot
  /** данные живут только в памяти: хранилище недоступно */
  memory?: boolean
}

const entries = new Map<string, Entry>()
const listeners = new Map<string, Set<() => void>>()

function readRaw(set: string): string | null {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage.getItem(checklistStorageKey(set))
  } catch {
    return null
  }
}

function emit(set: string) {
  listeners.get(set)?.forEach((listener) => listener())
}

export function getChecklistSnapshot(set: string): ChecklistSnapshot {
  if (typeof window === 'undefined') return EMPTY

  const cached = entries.get(set)
  if (cached?.memory) return cached.snapshot

  const raw = readRaw(set)
  if (cached && cached.raw === raw) return cached.snapshot

  const parsed = readChecklist(set)
  const snapshot: ChecklistSnapshot = parsed
    ? { done: parsed.done, updatedAt: parsed.updatedAt, persisted: true }
    : EMPTY

  entries.set(set, { raw, snapshot })
  return snapshot
}

export function subscribeChecklist(set: string, onChange: () => void): () => void {
  const setListeners = listeners.get(set) ?? new Set<() => void>()
  setListeners.add(onChange)
  listeners.set(set, setListeners)

  const onStorage = (event: StorageEvent) => {
    if (event.key !== checklistStorageKey(set)) return
    entries.delete(set)
    onChange()
  }

  window.addEventListener('storage', onStorage)

  return () => {
    setListeners.delete(onChange)
    if (setListeners.size === 0) listeners.delete(set)
    window.removeEventListener('storage', onStorage)
  }
}

export function updateChecklist(set: string, done: string[]): void {
  const snapshot: ChecklistSnapshot = {
    done: [...new Set(done)],
    updatedAt: Date.now(),
    persisted: true,
  }

  const saved = writeChecklist(set, snapshot)

  if (saved) {
    entries.set(set, { raw: readRaw(set), snapshot })
  } else {
    entries.set(set, {
      raw: null,
      snapshot: { ...snapshot, persisted: false },
      memory: true,
    })
  }

  emit(set)
}

export function resetChecklist(set: string): void {
  const saved = clearChecklist(set)

  if (saved) {
    entries.set(set, { raw: null, snapshot: EMPTY })
  } else {
    const previousRaw = entries.get(set)?.raw ?? null
    entries.set(set, {
      raw: previousRaw,
      snapshot: { ...EMPTY, persisted: false },
      memory: true,
    })
  }

  emit(set)
}

export function useChecklist(set: string) {
  const subscribe = useCallback(
    (onChange: () => void) => subscribeChecklist(set, onChange),
    [set],
  )
  const getSnapshot = useCallback(() => getChecklistSnapshot(set), [set])
  const getServerSnapshot = useCallback(() => EMPTY, [])

  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  )

  const toggle = useCallback(
    (id: string) => {
      const current = snapshot.done
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]

      updateChecklist(set, next)
    },
    [set, snapshot.done],
  )

  const reset = useCallback(() => resetChecklist(set), [set])

  return {
    done: snapshot.done,
    persisted: snapshot.persisted,
    toggle,
    reset,
  }
}
