/**
 * Общие типы и чистые функции поиска. Этот модуль не читает файлы,
 * поэтому его можно безопасно импортировать в клиентский компонент.
 */

export type SearchKind =
  | 'Статья'
  | 'Сценарий'
  | 'Инструмент'
  | 'Чек-лист'
  | 'Страница'
  | 'Термин'

export type SearchEntry = {
  title: string
  href: string
  kind: SearchKind
  description: string
  tags: string[]
  /** подзаголовки статьи — участвуют в поиске, но не показываются */
  headings?: string[]
}

export type SearchResult = {
  entry: SearchEntry
  score: number
}

export function normalize(value: string): string {
  return value
    .toLocaleLowerCase('ru-RU')
    .replaceAll('ё', 'е')
    .replace(/\s+/g, ' ')
    .trim()
}

export function tokenize(query: string): string[] {
  return normalize(query)
    .split(/[^\p{L}\p{N}+#.-]+/u)
    .map((token) => token.replace(/^[.-]+|[.-]+$/g, ''))
    .filter((token) => token.length > 0)
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function scoreField(
  field: string | undefined,
  tokens: string[],
  weight: number,
): number {
  if (!field) return 0
  const haystack = normalize(field)
  let score = 0

  for (const token of tokens) {
    const position = haystack.indexOf(token)
    if (position === -1) continue
    score += weight
    // Совпадение в начале слова ценнее, чем внутри.
    if (position === 0 || /[\s—–:,(]/.test(haystack[position - 1])) {
      score += 1
    }
  }

  return score
}

export function scoreEntry(entry: SearchEntry, tokens: string[]): number {
  if (tokens.length === 0) return 0

  const title = normalize(entry.title)
  const tags = entry.tags.join(' ')
  const headings = entry.headings?.join(' ') ?? ''

  // Все слова запроса должны найтись хотя бы где-то в записи.
  const haystack = [title, entry.description, tags, headings]
    .map(normalize)
    .join(' ')
  if (!tokens.every((token) => haystack.includes(token))) return 0

  let score = 0
  score += scoreField(entry.title, tokens, 8)
  score += scoreField(tags, tokens, 4)
  score += scoreField(headings, tokens, 3)
  score += scoreField(entry.description, tokens, 2)

  const phrase = tokens.join(' ')
  if (title.includes(phrase)) score += 6
  if (title.startsWith(tokens[0])) score += 4

  return score
}

export function searchEntries(
  entries: SearchEntry[],
  query: string,
  limit = 8,
): SearchResult[] {
  const tokens = tokenize(query)
  if (tokens.length === 0) return []

  return entries
    .map((entry) => ({ entry, score: scoreEntry(entry, tokens) }))
    .filter((result) => result.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || a.entry.title.localeCompare(b.entry.title, 'ru'),
    )
    .slice(0, limit)
}

export type HighlightPart = {
  text: string
  match: boolean
}

/** Делит строку на обычные и совпавшие с запросом части для подсветки. */
export function highlightParts(text: string, query: string): HighlightPart[] {
  const tokens = [...new Set(tokenize(query))]
    .filter((token) => token.length > 1)
    .sort((a, b) => b.length - a.length)

  if (tokens.length === 0) return [{ text, match: false }]

  const pattern = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'giu')
  const parts = text.split(pattern).filter((part) => part.length > 0)

  return parts.map((part) => ({
    text: part,
    match: tokens.includes(normalize(part)),
  }))
}
