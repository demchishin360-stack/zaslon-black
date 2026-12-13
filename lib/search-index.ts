import { CATEGORY_LABELS, getAllArticles, type Category } from '@/lib/content'
import { CHECKLISTS } from '@/data/checklists'
import { GLOSSARY } from '@/data/glossary'
import type { SearchEntry, SearchKind } from '@/lib/search'

const CATEGORY_KINDS: Record<Category, SearchKind> = {
  ugrozy: 'Статья',
  'chto-delat': 'Сценарий',
  instrumenty: 'Инструмент',
}

const CATEGORY_PATHS: Record<Category, string> = {
  ugrozy: '/ugrozy',
  'chto-delat': '/chto-delat',
  instrumenty: '/instrumenty',
}

const STATIC_PAGES: SearchEntry[] = [
  {
    href: '/',
    title: 'Заслон — личная кибербезопасность',
    kind: 'Страница',
    description:
      'Что делать, если тебя взломали, и как защититься заранее: почта, деньги, аккаунты, игровые сервисы.',
    tags: ['главная', 'начало', 'защита', 'взлом'],
  },
  {
    href: '/test',
    title: 'Проверка: насколько ты защищён',
    kind: 'Страница',
    description:
      'Квиз на 14 вопросов о цифровых привычках: 2FA, пароли, резервные копии. Результат от 0 до 100 и три шага.',
    tags: ['тест', 'квиз', 'проверка', 'результат'],
  },
  {
    href: '/slovar',
    title: 'Словарь терминов',
    kind: 'Страница',
    description:
      '2FA, TOTP, passkey, стилер, SIM-swap, доксинг и другие термины простыми словами, с примерами.',
    tags: ['словарь', 'термины', 'определения'],
  },
  {
    href: '/o-proekte',
    title: 'О проекте',
    kind: 'Страница',
    description:
      'Как устроен «Заслон», по каким принципам пишутся статьи, откуда берутся источники и как связаться.',
    tags: ['о проекте', 'редакция', 'источники', 'контакты'],
  },
  {
    href: '/konfidencialnost',
    title: 'Политика конфиденциальности',
    kind: 'Страница',
    description:
      'Что сайт хранит и чего не делает: без аккаунтов, cookies и трекеров. Прогресс остаётся в браузере.',
    tags: ['приватность', 'конфиденциальность', 'localstorage', 'cookies'],
  },
  {
    href: '/karta-sajta',
    title: 'Карта сайта',
    kind: 'Страница',
    description: 'Все разделы и страницы «Заслона» в одном списке.',
    tags: ['карта сайта', 'навигация', 'разделы'],
  },
]

function stripMarkdown(value: string): string {
  return value
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractHeadings(content: string): string[] {
  const withoutCode = content.replace(/```[\s\S]*?```/g, '')
  const headings: string[] = []

  for (const match of withoutCode.matchAll(/^#{2,3}\s+(.+)$/gm)) {
    const heading = stripMarkdown(match[1])
    if (heading) headings.push(heading)
  }

  return headings
}

export function buildSearchIndex(): SearchEntry[] {
  const articles: SearchEntry[] = getAllArticles().map((article) => ({
    title: article.title,
    href: `${CATEGORY_PATHS[article.category]}/${article.slug}`,
    kind: CATEGORY_KINDS[article.category],
    description: article.description,
    tags: [
      CATEGORY_LABELS[article.category],
      ...article.tags,
      ...article.summary.map(stripMarkdown),
    ],
    headings: extractHeadings(article.content),
  }))

  const checklists: SearchEntry[] = CHECKLISTS.map((set) => ({
    href: set.slug === 'basic' ? '/checklist' : `/checklist/${set.slug}`,
    title: set.title,
    kind: 'Чек-лист',
    description: set.lead,
    tags: ['чек-лист', ...set.items.map((item) => item.title)],
    headings: set.items.map((item) => item.title),
  }))

  const glossary: SearchEntry[] = GLOSSARY.map((term) => ({
    href: `/slovar#${term.slug}`,
    title: term.term,
    kind: 'Термин',
    description: `${term.definition} ${term.plain}`,
    tags: ['словарь', term.term, term.example],
  }))

  return [...articles, ...checklists, ...STATIC_PAGES, ...glossary]
}
