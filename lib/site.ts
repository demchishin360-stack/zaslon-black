export const SITE_URL = 'https://zaslon-black.vercel.app'
export const SITE_NAME = 'Заслон'
export const SITE_TAGLINE = 'Личная кибербезопасность'
export const SITE_DESCRIPTION =
  'Как защититься от взлома, доксинга и угона аккаунтов — и что делать, если это уже случилось. Спокойно, по шагам, бесплатно.'

export type NavItem = {
  href: string
  label: string
  /** короткое имя для мобильного меню и хлебных крошек */
  short?: string
}

export const PRIMARY_NAV: NavItem[] = [
  { href: '/checklist', label: 'Начать', short: 'Начать' },
  { href: '/chto-delat', label: 'Что делать, если…', short: 'Что делать, если' },
  { href: '/ugrozy', label: 'Угрозы', short: 'Угрозы' },
  { href: '/instrumenty', label: 'Инструменты', short: 'Инструменты' },
  { href: '/test', label: 'Проверка', short: 'Проверка' },
  { href: '/slovar', label: 'Словарь', short: 'Словарь' },
]

export type FooterLink = {
  href: string
  label: string
  disabled?: boolean
  note?: string
}

export const FOOTER_LINKS: FooterLink[] = [
  { href: '/o-proekte', label: 'О проекте' },
  { href: '/o-proekte#istochniki', label: 'Источники' },
  { href: '/o-proekte#kak-my-pishem', label: 'Как мы пишем' },
  { href: '/konfidencialnost', label: 'Политика конфиденциальности' },
  { href: '/o-proekte#kontakty', label: 'Контакты' },
  { href: '/karta-sajta', label: 'Карта сайта' },
]
