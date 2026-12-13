import type { Metadata } from 'next'
import { QuizView } from '@/components/content/quiz-view'

export const metadata: Metadata = {
  title: 'Проверка — насколько ты защищён',
  description:
    'Короткий тест о цифровых привычках: 2FA, пароли, резервные копии. Результат и три шага, с которых начать.',
  alternates: { canonical: '/test' },
}

export default function TestPage() {
  return <QuizView />
}
