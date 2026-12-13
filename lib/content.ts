import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

export type Category = 'ugrozy' | 'chto-delat' | 'instrumenty'

export type Difficulty = 'базовый' | 'средний'

export interface ArticleSource {
  label: string
  url: string
  /** дата обращения, YYYY-MM-DD */
  date: string
}

export interface ArticleFrontmatter {
  title: string
  description: string
  slug: string
  category: Category
  tags: string[]
  difficulty: Difficulty
  updated: string
  summary: string[]
  sources: ArticleSource[]
  draft: boolean
  /** только для сценариев «что делать, если»: три действия в первые 10 минут */
  firstActions?: string[]
}

export interface Article extends ArticleFrontmatter {
  content: string
  readingTime: number
}

export const CATEGORY_LABELS: Record<Category, string> = {
  ugrozy: 'Угроза',
  'chto-delat': 'Что делать, если',
  instrumenty: 'Инструмент',
}

export const CATEGORY_PATHS: Record<Category, string> = {
  ugrozy: '/ugrozy',
  'chto-delat': '/chto-delat',
  instrumenty: '/instrumenty',
}

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'ru')
const CATEGORIES: Category[] = ['ugrozy', 'chto-delat', 'instrumenty']
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function fail(file: string, message: string): never {
  const relative = path.relative(process.cwd(), file)
  throw new Error(`[content] ${relative}: ${message}`)
}

function isString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function assertStringArray(
  value: unknown,
  file: string,
  field: string,
  min: number,
  max: number,
): string[] {
  if (!Array.isArray(value) || value.length < min || value.length > max) {
    fail(file, `${field}: нужен массив из ${min}–${max} пунктов`)
  }
  return value.map((item, index) => {
    if (!isString(item)) fail(file, `${field}[${index}]: нужна непустая строка`)
    return item
  })
}

function assertSources(value: unknown, file: string): ArticleSource[] {
  if (!Array.isArray(value) || value.length === 0) {
    fail(file, 'sources: нужен хотя бы один источник')
  }

  return value.map((source, index) => {
    if (typeof source !== 'object' || source === null) {
      fail(file, `sources[${index}]: нужен объект { label, url, date }`)
    }
    const { label, url, date } = source as Record<string, unknown>

    if (!isString(label)) fail(file, `sources[${index}].label: нужна строка`)
    if (!isString(url) || !/^https?:\/\//.test(url)) {
      fail(file, `sources[${index}].url: нужна ссылка http(s)`)
    }
    if (!isString(date) || !DATE_RE.test(date)) {
      fail(file, `sources[${index}].date: нужна дата YYYY-MM-DD`)
    }

    return { label, url, date }
  })
}

function countWords(content: string): number {
  const plain = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`|~[\]]/g, ' ')
    .replace(/\]\([^)]*\)/g, ' ')
  return plain.split(/\s+/).filter((word) => word.length > 1).length
}

export function estimateReadingTime(content: string): number {
  return Math.max(1, Math.ceil(countWords(content) / 180))
}

function readArticle(file: string, category: Category): Article {
  const raw = fs.readFileSync(file, 'utf8')
  const { data, content } = matter(raw)
  const fm = data as Record<string, unknown>

  if (!isString(fm.title)) fail(file, 'title: нужна непустая строка')
  if (!isString(fm.description)) fail(file, 'description: нужна непустая строка')
  if (!isString(fm.slug)) fail(file, 'slug: нужна непустая строка')

  const fileName = path.basename(file, '.mdx')
  if (fm.slug !== fileName) {
    fail(file, `slug "${fm.slug}" не совпадает с именем файла "${fileName}"`)
  }
  if (fm.category !== category) {
    fail(file, `category "${String(fm.category)}" не совпадает с папкой "${category}"`)
  }
  if (!isString(fm.updated) || !DATE_RE.test(fm.updated)) {
    fail(file, 'updated: нужна дата YYYY-MM-DD')
  }
  const descriptionLength = fm.description.trim().length
  if (descriptionLength < 120 || descriptionLength > 160) {
    fail(
      file,
      `description: ${descriptionLength} символов, нужно 120–160 (для карточки и SEO)`,
    )
  }
  if (fm.difficulty !== 'базовый' && fm.difficulty !== 'средний') {
    fail(file, 'difficulty: "базовый" или "средний"')
  }
  if (fm.draft !== undefined && typeof fm.draft !== 'boolean') {
    fail(file, 'draft: true или false')
  }

  const summary = assertStringArray(fm.summary, file, 'summary', 3, 5)
  const tags = assertStringArray(fm.tags, file, 'tags', 1, 8)
  const sources = assertSources(fm.sources, file)

  let firstActions: string[] | undefined
  if (category === 'chto-delat') {
    firstActions = assertStringArray(fm.firstActions, file, 'firstActions', 3, 3)
  } else if (fm.firstActions !== undefined) {
    fail(file, 'firstActions допустим только для category: chto-delat')
  }

  return {
    title: fm.title.trim(),
    description: fm.description.trim(),
    slug: fm.slug,
    category,
    tags,
    difficulty: fm.difficulty,
    updated: fm.updated,
    summary,
    sources,
    draft: fm.draft === true,
    firstActions,
    content,
    readingTime: estimateReadingTime(content),
  }
}

let cache: Article[] | null = null

export function getAllArticles(): Article[] {
  if (cache) return cache

  const articles: Article[] = []

  for (const category of CATEGORIES) {
    const dir = path.join(CONTENT_ROOT, category)
    if (!fs.existsSync(dir)) continue

    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.mdx') || file.startsWith('_')) continue
      const article = readArticle(path.join(dir, file), category)
      if (!article.draft) articles.push(article)
    }
  }

  cache = articles.sort(
    (a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title, 'ru'),
  )
  return cache
}

export function getArticlesByCategory(category: Category): Article[] {
  return getAllArticles().filter((article) => article.category === category)
}

export function getArticle(category: Category, slug: string): Article | undefined {
  return getAllArticles().find(
    (article) => article.category === category && article.slug === slug,
  )
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return getAllArticles()
    .filter((item) => item.category === article.category && item.slug !== article.slug)
    .slice(0, limit)
}

export function getLatestArticles(limit = 3): Article[] {
  return getAllArticles().slice(0, limit)
}
