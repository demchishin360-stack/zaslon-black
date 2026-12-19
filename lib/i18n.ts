export type LangCode =
  | 'ru'
  | 'en'
  | 'es'
  | 'de'
  | 'fr'
  | 'pt'
  | 'zh'
  | 'ja'
  | 'ar'
  | 'hi'
  | 'tr'
  | 'pl'
  | 'uk'
  | 'kk'
  | 'it'
  | 'ko'

export type LanguageOption = {
  code: LangCode
  label: string
  native: string
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'ru', label: 'Russian', native: 'Русский' },
  { code: 'en', label: 'English', native: 'English' },
  { code: 'es', label: 'Spanish', native: 'Español' },
  { code: 'de', label: 'German', native: 'Deutsch' },
  { code: 'fr', label: 'French', native: 'Français' },
  { code: 'pt', label: 'Portuguese', native: 'Português' },
  { code: 'zh', label: 'Chinese', native: '中文' },
  { code: 'ja', label: 'Japanese', native: '日本語' },
  { code: 'ar', label: 'Arabic', native: 'العربية' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'tr', label: 'Turkish', native: 'Türkçe' },
  { code: 'pl', label: 'Polish', native: 'Polski' },
  { code: 'uk', label: 'Ukrainian', native: 'Українська' },
  { code: 'kk', label: 'Kazakh', native: 'Қазақша' },
  { code: 'it', label: 'Italian', native: 'Italiano' },
  { code: 'ko', label: 'Korean', native: '한국어' },
]

export const DEFAULT_LANG: LangCode = 'ru'
export const LANG_STORAGE_KEY = 'zaslon:lang'

export type Messages = {
  nav: {
    start: string
    scenarios: string
    threats: string
    tools: string
    check: string
    glossary: string
  }
  header: {
    homeAria: string
    mainNav: string
    mobileNav: string
    menu: string
    openMenu: string
    closeMenu: string
    search: string
    language: string
    languages: string
    selectLanguage: string
  }
  footer: {
    tagline: string
    disclaimer: string
    service: string
    about: string
    sources: string
    howWeWrite: string
    privacy: string
    contacts: string
    sitemap: string
    noTrackers: string
    linksAria: string
  }
  home: {
    eyebrow: string
    title: string
    lead: string
    ctaIncident: string
    ctaProtect: string
    note: string
    startLabel: string
    startTitle: string
    startDesc: string
    startLink: string
    threatsLabel: string
    threatsTitle: string
    threatsDesc: string
    threatsLink: string
    toolsLabel: string
    toolsTitle: string
    toolsDesc: string
    quizLabel: string
    quizTitle: string
    quizDesc: string
    quizBtn: string
    glossaryLabel: string
    glossaryTitle: string
    glossaryDesc: string
    glossaryBtn: string
    updatesLabel: string
    updatesTitle: string
    allThreats: string
    trustLabel: string
    trustTitle: string
    trustDesc: string
    aboutLink: string
    min: string
  }
  search: {
    aria: string
    title: string
    placeholder: string
    examples: string
    notFound: string
    loading: string
    error: string
    retry: string
    found: string
    navigate: string
    open: string
  }
  common: {
    home: string
    soon: string
    skipToContent: string
    menuNote: string
  }
}

export const ru: Messages = {
  nav: {
    start: 'Начать',
    scenarios: 'Что делать, если…',
    threats: 'Угрозы',
    tools: 'Инструменты',
    check: 'Проверка',
    glossary: 'Словарь',
  },
  header: {
    homeAria: 'Заслон — на главную',
    mainNav: 'Основная навигация',
    mobileNav: 'Мобильная навигация',
    menu: 'Меню сайта',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    search: 'Поиск по сайту',
    language: 'Язык',
    languages: 'Языки',
    selectLanguage: 'Выбрать язык',
  },
  footer: {
    tagline:
      'Личная кибербезопасность: как защититься заранее и что делать, если уже случилось.',
    disclaimer:
      'Мы не юридическая помощь и не сервис восстановления аккаунтов. Если тебе угрожают — обращайся в полицию и на горячие линии.',
    service: 'Сервис',
    about: 'О проекте',
    sources: 'Источники',
    howWeWrite: 'Как мы пишем',
    privacy: 'Политика конфиденциальности',
    contacts: 'Контакты',
    sitemap: 'Карта сайта',
    noTrackers: 'без трекеров',
    linksAria: 'Ссылки в подвале',
  },
  home: {
    eyebrow: 'Личная кибербезопасность',
    title: 'Понятно, что делать, если тебя взломали',
    lead: '«Заслон» объясняет, как закрыть доступ к почте, деньгам и игровым аккаунтам заранее — и что делать по шагам, если это уже случилось. Без жаргона, без запугивания, без платных обещаний.',
    ctaIncident: 'Со мной уже случилось',
    ctaProtect: 'Хочу защититься заранее',
    note: 'Бесплатно · регистрация не нужна · начинать с почты',
    startLabel: 'Начать',
    startTitle: 'С чего начать за 15 минут',
    startDesc:
      'Порядок важен: сначала почта, потому что через неё восстанавливают всё остальное.',
    startLink: 'Весь чек-лист →',
    threatsLabel: 'Угрозы',
    threatsTitle: 'Что чаще всего приводит к угону',
    threatsDesc:
      'Статьи о том, как распознать атаку и закрыть её последствия. Начни с фишинга и стилеров.',
    threatsLink: 'Все статьи →',
    toolsLabel: 'Инструменты',
    toolsTitle: 'Проверить, что уже включено',
    toolsDesc:
      'Короткая самопроверка на 14 вопросов и словарь терминов — чтобы понимать, о чём вообще речь.',
    quizLabel: 'Проверка',
    quizTitle: 'Насколько ты защищён — квиз на 3 минуты',
    quizDesc:
      'Ответы не уходят с устройства. В конце — три шага, с которых начать.',
    quizBtn: 'Пройти проверку',
    glossaryLabel: 'Словарь',
    glossaryTitle: 'Что такое стилер, 2FA и SIM-swap',
    glossaryDesc:
      'Простые определения без снобизма. Ссылки на статьи, где термин встречается.',
    glossaryBtn: 'Открыть словарь',
    updatesLabel: 'Обновления',
    updatesTitle: 'Свежие материалы',
    allThreats: 'Все статьи об угрозах →',
    trustLabel: 'Доверие',
    trustTitle:
      'Ни аккаунтов, ни трекеров, ни рекламы. Всё работает в твоём браузере.',
    trustDesc:
      'Прогресс чек-листов хранится только на твоём устройстве. Мы не собираем почту, не просим телефон и не знаем, кто ты.',
    aboutLink: 'Как устроен проект →',
    min: 'мин',
  },
  search: {
    aria: 'Поиск по сайту',
    title: 'Поиск по сайту',
    placeholder: '2FA, фишинг, Steam…',
    examples: 'Ищи по статьям, сценариям, чек-листам и словарю. Например:',
    notFound: 'Ничего не нашлось. Попробуй короче: «2FA», «деньги», «Steam» или «словарь».',
    loading: 'Загружаем поисковый индекс…',
    error: 'Не удалось загрузить поисковый индекс. Проверь соединение и попробуй ещё раз.',
    retry: 'Повторить',
    found: 'Найдено',
    navigate: '↑ ↓ — выбрать · Enter — открыть',
    open: 'Открыть поиск',
  },
  common: {
    home: 'Главная',
    soon: 'скоро',
    skipToContent: 'Перейти к содержанию',
    menuNote: 'Ни аккаунтов, ни трекеров. Всё работает в твоём браузере.',
  },
}

export const en: Messages = {
  nav: {
    start: 'Start',
    scenarios: 'What to do if…',
    threats: 'Threats',
    tools: 'Tools',
    check: 'Checkup',
    glossary: 'Glossary',
  },
  header: {
    homeAria: 'Zaslon — home',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    menu: 'Site menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    search: 'Search the site',
    language: 'Language',
    languages: 'Languages',
    selectLanguage: 'Select language',
  },
  footer: {
    tagline:
      'Personal cybersecurity: how to protect yourself in advance and what to do if it already happened.',
    disclaimer:
      'We are not legal aid and not an account recovery service. If you are being threatened, contact the police or local support lines.',
    service: 'Service',
    about: 'About',
    sources: 'Sources',
    howWeWrite: 'How we write',
    privacy: 'Privacy policy',
    contacts: 'Contacts',
    sitemap: 'Sitemap',
    noTrackers: 'no trackers',
    linksAria: 'Footer links',
  },
  home: {
    eyebrow: 'Personal cybersecurity',
    title: 'Clear steps if you got hacked',
    lead: 'Zaslon explains how to secure your email, money, and game accounts in advance — and what to do step by step if it already happened. No jargon, no fear-mongering, no paid promises.',
    ctaIncident: 'It already happened',
    ctaProtect: 'I want to protect myself',
    note: 'Free · no sign-up · start with email',
    startLabel: 'Start',
    startTitle: 'Where to start in 15 minutes',
    startDesc:
      'Order matters: secure email first, because everything else is recovered through it.',
    startLink: 'Full checklist →',
    threatsLabel: 'Threats',
    threatsTitle: 'What most often leads to account takeover',
    threatsDesc:
      'Articles on how to recognize an attack and limit the damage. Start with phishing and stealers.',
    threatsLink: 'All articles →',
    toolsLabel: 'Tools',
    toolsTitle: 'Check what is already enabled',
    toolsDesc:
      'A short 14-question self-check and a glossary so you know what the terms mean.',
    quizLabel: 'Checkup',
    quizTitle: 'How protected are you — a 3-minute quiz',
    quizDesc:
      'Answers stay on your device. At the end — three steps to start with.',
    quizBtn: 'Take the checkup',
    glossaryLabel: 'Glossary',
    glossaryTitle: 'What are stealers, 2FA, and SIM swap',
    glossaryDesc:
      'Plain definitions without snobbery. Links to articles where the term appears.',
    glossaryBtn: 'Open glossary',
    updatesLabel: 'Updates',
    updatesTitle: 'Latest materials',
    allThreats: 'All threat articles →',
    trustLabel: 'Trust',
    trustTitle:
      'No accounts, no trackers, no ads. Everything works in your browser.',
    trustDesc:
      'Checklist progress is stored only on your device. We do not collect email, do not ask for a phone number, and do not know who you are.',
    aboutLink: 'How this project works →',
    min: 'min',
  },
  search: {
    aria: 'Search the site',
    title: 'Search the site',
    placeholder: '2FA, phishing, Steam…',
    examples: 'Search articles, scenarios, checklists, and glossary. For example:',
    notFound: 'Nothing found. Try shorter: "2FA", "money", "Steam", or "glossary".',
    loading: 'Loading search index…',
    error: 'Could not load the search index. Check your connection and try again.',
    retry: 'Retry',
    found: 'Found',
    navigate: '↑ ↓ — select · Enter — open',
    open: 'Open search',
  },
  common: {
    home: 'Home',
    soon: 'soon',
    skipToContent: 'Skip to content',
    menuNote: 'No accounts, no trackers. Everything works in your browser.',
  },
}

export const MESSAGES: Partial<Record<LangCode, Messages>> = {
  ru,
  en,
}

export function getMessages(lang: LangCode): Messages {
  return MESSAGES[lang] ?? en
}
