'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  LANGUAGES,
  getMessages,
  type LangCode,
  type Messages,
} from '@/lib/i18n'

type I18nContextValue = {
  lang: LangCode
  setLang: (lang: LangCode) => void
  t: Messages
}

const I18nContext = createContext<I18nContextValue | null>(null)
const LANG_EVENT = 'zaslon:lang-change'

function isLang(value: string | null): value is LangCode {
  return !!value && LANGUAGES.some((l) => l.code === value)
}

function readLang(): LangCode {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
    return isLang(saved) ? saved : DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(LANG_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(LANG_EVENT, callback)
  }
}

function getSnapshot(): LangCode {
  return readLang()
}

function getServerSnapshot(): LangCode {
  return DEFAULT_LANG
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const setLang = useCallback((next: LangCode) => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // ignore
    }
    document.documentElement.lang = next
    window.dispatchEvent(new Event(LANG_EVENT))
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, t: getMessages(lang) }),
    [lang, setLang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    return {
      lang: DEFAULT_LANG,
      setLang: () => {},
      t: getMessages(DEFAULT_LANG),
    }
  }
  return ctx
}
