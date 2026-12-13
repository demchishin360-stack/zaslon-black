import type { Metadata } from 'next'
import { QuizView } from '@/components/content/quiz-view'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Проверка — насколько ты защищён',
  description:
    'Короткий тест о цифровых привычках: 2FA, пароли, резервные копии. Результат и три шага, с которых начать.',
  path: '/test',
})

export default function TestPage() {
  return <QuizView />
}
