import type { Metadata } from 'next'
import { Container } from '@/components/ui/container'
import { PageHeader } from '@/components/ui/page-header'
import { StatusNote } from '@/components/ui/status-note'
import { MonoLabel } from '@/components/ui/mono-label'

export const metadata: Metadata = {
  title: 'Проверка — насколько ты защищён',
  description:
    'Короткий тест о цифровых привычках: 2FA, пароли, резервные копии. Результат и три шага, с которых начать.',
  alternates: { canonical: '/test' },
}

const PREVIEW = [
  'Пароль от почты отличается от паролей в соцсетях?',
  'Включена 2FA в почте?',
  '2FA — приложение или ключ, а не SMS?',
  'Коды восстановления сохранены офлайн?',
]

export default function TestPage() {
  return (
    <>
      <PageHeader
        eyebrow="Проверка"
        title="Насколько ты защищён"
        lead="Четырнадцать вопросов про привычки, а не про технику. Ответы не уходят с устройства, результат — от 0 до 100 и три шага, с которых начать."
      />

      <Container className="py-12 md:py-16">
        <div className="max-w-[720px]">
          <StatusNote>
            <p>
              Квиз собирается. Ниже — как он будет устроен и о чём спросит.
              Ответы будут храниться только в памяти браузера.
            </p>
          </StatusNote>

          <div className="mt-10">
            <MonoLabel className="mb-4 block">Примеры вопросов</MonoLabel>
            <ol className="border-t border-line">
              {PREVIEW.map((question, index) => (
                <li
                  key={question}
                  className="grid grid-cols-[40px_1fr] gap-4 border-b border-line py-4 text-[0.9375rem] leading-relaxed md:grid-cols-[56px_1fr]"
                >
                  <span className="mono-label text-text-dim">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-text">{question}</span>
                </li>
              ))}
            </ol>
          </div>

          <ul className="mt-8 space-y-2 text-[0.9375rem] leading-relaxed text-text-dim">
            <li>Варианты ответа: «да», «нет», «не знаю».</li>
            <li>Результат: 0–100 и четыре градации без стыда.</li>
            <li>В конце — ровно три рекомендации со ссылками на чек-лист.</li>
            <li>Регистрация, почта и телефон не нужны.</li>
          </ul>
        </div>
      </Container>
    </>
  )
}
