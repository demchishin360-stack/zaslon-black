import type { Metadata } from 'next'
import { CHECKLISTS } from '@/data/checklists'
import { ChecklistView } from '@/components/content/checklist-view'

const set = CHECKLISTS[0]

export const metadata: Metadata = {
  title: 'Защити себя за 15 минут — базовый чек-лист',
  description:
    'Двенадцать шагов, которые закрывают самые частые способы угона аккаунтов: 2FA, менеджер паролей, коды восстановления, сессии и PIN на SIM.',
  alternates: { canonical: '/checklist' },
}

export default function ChecklistPage() {
  return <ChecklistView set={set} />
}
