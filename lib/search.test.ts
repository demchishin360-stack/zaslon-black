import { describe, expect, it } from 'vitest'
import {
  highlightParts,
  normalize,
  searchEntries,
  tokenize,
  type SearchEntry,
} from './search'

const entries: SearchEntry[] = [
  {
    title: 'Фишинг и фейковая поддержка',
    href: '/ugrozy/fishing',
    kind: 'Статья',
    description: 'Как распознать поддельное письмо и не ввести пароль.',
    tags: ['фишинг', 'почта', 'ссылки'],
    headings: ['Как отличить подделку', 'Что делать'],
  },
  {
    title: 'Стилеры и игровые моды',
    href: '/ugrozy/stilery',
    kind: 'Статья',
    description: 'Почему чит для игры может стоить аккаунта.',
    tags: ['стилер', 'Steam', 'игры'],
    headings: ['Как работает заражение'],
  },
  {
    title: 'Менеджер паролей',
    href: '/instrumenty/menedzher-parolej',
    kind: 'Инструмент',
    description: 'Как выбрать хранилище паролей и не потерять доступ.',
    tags: ['пароли', '2FA'],
  },
]

describe('search', () => {
  it('нормализует регистр и ё', () => {
    expect(normalize('  Ёлка  ')).toBe('елка')
    expect(tokenize('2FA, фишинг!')).toEqual(['2fa', 'фишинг'])
  })

  it('находит по заголовку, тегам и подзаголовкам', () => {
    expect(searchEntries(entries, 'фишинг')[0].entry.href).toBe(
      '/ugrozy/fishing',
    )
    expect(searchEntries(entries, 'steam')[0].entry.href).toBe(
      '/ugrozy/stilery',
    )
    expect(searchEntries(entries, 'заражение')[0].entry.href).toBe(
      '/ugrozy/stilery',
    )
  })

  it('требует все слова запроса', () => {
    expect(searchEntries(entries, 'фишинг пароль')).toHaveLength(1)
    expect(searchEntries(entries, 'фишинг steam')).toHaveLength(0)
  })

  it('ранжирует заголовок выше описания', () => {
    const results = searchEntries(entries, 'пароли')
    expect(results[0].entry.href).toBe('/instrumenty/menedzher-parolej')
  })

  it('подсвечивает совпадения', () => {
    const parts = highlightParts('2FA и passkey', '2fa')
    expect(parts.some((part) => part.match && part.text === '2FA')).toBe(true)
  })

  it('возвращает пустой список для пустого запроса', () => {
    expect(searchEntries(entries, '   ')).toEqual([])
  })
})
