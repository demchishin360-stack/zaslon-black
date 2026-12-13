const MONTHS = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
]

/** 2026-12-13 → «13 декабря 2026» — без Intl, чтобы результат был одинаковым везде. */
export function formatDateRu(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return iso

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])

  return `${day} ${MONTHS[month - 1]} ${year}`
}

/** 2026-12-13 → «13.12.2026» для компактных метаданных. */
export function formatDateShort(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return iso
  return `${match[3]}.${match[2]}.${match[1]}`
}
