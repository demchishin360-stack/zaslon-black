/**
 * План разделов из docs/02-structure.md.
 *
 * Пока материал не написан, страница существует и честно сообщает об этом.
 * Никаких «скоро» вместо ссылок и никаких пустых маршрутов.
 */

export type ContentState = 'planned' | 'ready'

export interface SectionEntry {
  slug: string
  title: string
  description: string
  /** моно-метка категории в карточке */
  label: string
  state: ContentState
}

export const SCENARIOS: SectionEntry[] = [
  {
    slug: 'pochta',
    title: 'Взломали почту',
    description:
      'Почта — ключ от всех остальных аккаунтов. Закрываем её первой.',
    label: 'ПОЧТА',
    state: 'planned',
  },
  {
    slug: 'social',
    title: 'Взломали Telegram, Discord, Steam или соцсеть',
    description:
      'Что делать, если пишут от твоего имени, а в аккаунт не пускают.',
    label: 'АККАУНТЫ',
    state: 'planned',
  },
  {
    slug: 'dengi',
    title: 'Списали деньги с карты',
    description:
      'Порядок действий, от которого зависит, вернут ли деньги банк.',
    label: 'ДЕНЬГИ',
    state: 'planned',
  },
  {
    slug: 'vykup',
    title: 'Угнали аккаунт и требуют выкуп',
    description:
      'Почему платить бесполезно и как вернуть доступ через поддержку.',
    label: 'ВЫКУП',
    state: 'planned',
  },
  {
    slug: 'sextortion',
    title: 'Угрожают публикацией интимных фото',
    description:
      'Спокойный план без паники: что не отправлять, куда жаловаться.',
    label: 'ШАНТАЖ',
    state: 'planned',
  },
  {
    slug: 'doksing',
    title: 'Доксят или травят, и это вышло за пределы интернета',
    description:
      'Как убрать личные данные из выдачи и что делать с угрозами.',
    label: 'ДОКСИНГ',
    state: 'planned',
  },
  {
    slug: 'blokirovka',
    title: 'Аккаунт заблокировали после массовых жалоб',
    description:
      'Как подать апелляцию и что приложить, чтобы её рассмотрели.',
    label: 'БЛОКИРОВКА',
    state: 'planned',
  },
  {
    slug: 'poterya-2fa',
    title: 'Потерял доступ к 2FA или телефону',
    description:
      'Смена номера, потерянный телефон, SIM-swap — по шагам.',
    label: 'ДОСТУП',
    state: 'planned',
  },
  {
    slug: 'virus',
    title: 'Подозрение на стилер или вирус на компьютере',
    description:
      'Как проверить, что именно утекло, и какие пароли менять первыми.',
    label: 'ВРЕДОНОСЫ',
    state: 'planned',
  },
  {
    slug: 'utechki',
    title: 'Утекли данные — проверить и что делать',
    description:
      'Где проверить свою почту и какие действия реально нужны.',
    label: 'УТЕЧКИ',
    state: 'planned',
  },
]

export const THREATS: SectionEntry[] = [
  {
    slug: 'fishing',
    title: 'Фишинг и фейковая поддержка: 7 признаков, после которых не кликаешь',
    description:
      'Как отличить настоящее письмо от подделки — по адресу, срокам и поведению.',
    label: 'ФИШИНГ',
    state: 'planned',
  },
  {
    slug: 'stilery',
    title: 'Стилеры: почему чит или «мод» для игры может стоить аккаунта',
    description:
      'Как безобидный файл забирает пароли и куки, и что проверить после.',
    label: 'СТИЛЕРЫ',
    state: 'planned',
  },
  {
    slug: 'ugon-sessii',
    title: 'Угон сессии: как крадут куки и почему 2FA не всегда спасает',
    description:
      'Почему код из приложения не помог, и как закрыть украденную сессию.',
    label: 'СЕССИИ',
    state: 'planned',
  },
  {
    slug: 'sim-swap',
    title: 'SIM-swap: как угоняют номер и как это замедлить',
    description:
      'PIN на SIM, коды восстановления и что делать, если сеть пропала.',
    label: 'SIM-SWAP',
    state: 'planned',
  },
  {
    slug: 'doksing',
    title: 'Доксинг: как уменьшить цифровой след',
    description:
      'Что о тебе уже видно в поиске и как это убрать без иллюзий.',
    label: 'ДОКСИНГ',
    state: 'planned',
  },
  {
    slug: 'snos',
    title: '«Снос» аккаунта: массовые жалобы и как защититься',
    description:
      'Почему аккаунт блокируют пачкой жалоб и что помогает в апелляции.',
    label: 'БЛОКИРОВКИ',
    state: 'planned',
  },
]

/** Статьи следующей волны: появятся после MVP, ссылки не обещаем заранее. */
export const NEXT_WAVE: string[] = [
  'OAuth-фишинг: «войди через Google» и отдал доступ',
  'Пароли: менеджер, passkeys и почему SMS-2FA хуже приложения',
  'Публичный Wi-Fi и поддельные точки доступа',
  'Шантаж интимными фото: почему платить нельзя',
  'Мошенничество с криптой и «инвестициями»',
  'Резервные копии и коды восстановления',
]

export const TOOLS: SectionEntry[] = [
  {
    slug: 'menedzher-parolej',
    title: 'Менеджер паролей: как выбрать и что важно',
    description:
      'Что реально защищает, а что маркетинг. Бесплатные варианты тоже есть.',
    label: 'ПАРОЛИ',
    state: 'planned',
  },
  {
    slug: '2fa',
    title: '2FA: приложение, SMS или аппаратный ключ',
    description:
      'Чем отличаются способы второго фактора и какой выбрать под себя.',
    label: '2FA',
    state: 'planned',
  },
  {
    slug: 'proverka-utechek',
    title: 'Проверка утечек: где проверить и что делать с результатом',
    description:
      'Как не отдать свою почту мошенникам в процессе проверки.',
    label: 'УТЕЧКИ',
    state: 'planned',
  },
  {
    slug: 'privatnost',
    title: 'Приватность: чек-лист по платформам',
    description:
      'Что закрыть в Google, Apple, Telegram, Discord и соцсетях.',
    label: 'ПРИВАТНОСТЬ',
    state: 'planned',
  },
  {
    slug: 'rezervnye-kopii',
    title: 'Резервные копии: чтобы не потерять всё',
    description:
      'Простая схема 3-2-1 и проверка, что копия действительно открывается.',
    label: 'БЭКАПЫ',
    state: 'planned',
  },
  {
    slug: 'passkeys',
    title: 'Passkeys: где уже работает и зачем это тебе',
    description:
      'Вход без пароля: плюсы, ограничения и что делать со старыми паролями.',
    label: 'PASSKEYS',
    state: 'planned',
  },
]

export const SECTIONS = {
  scenarios: {
    title: 'Что делать, если…',
    href: '/chto-delat',
    note: 'Инцидент-респонс',
  },
  threats: {
    title: 'Угрозы',
    href: '/ugrozy',
    note: 'Статьи',
  },
  tools: {
    title: 'Инструменты',
    href: '/instrumenty',
    note: 'Разбор по задачам',
  },
} as const
