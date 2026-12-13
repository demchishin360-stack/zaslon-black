import type { Metadata } from 'next'
import { CHECKLISTS } from '@/data/checklists'
import { ChecklistView } from '@/components/content/checklist-view'
import { pageMetadata } from '@/lib/metadata'

const set = CHECKLISTS[0]

export const metadata: Metadata = pageMetadata({
  title: 'Защити себя за 15 минут — базовый чек-лист',
  description:
    'Двенадцать шагов, которые закрывают самые частые способы угона аккаунтов: 2FA, менеджер паролей, коды восстановления, сессии и PIN на SIM.',
  path: '/checklist',
})

export default function ChecklistPage() {
  return <ChecklistView set={set} />
}
