import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/components/ui/container'
import { PageHeader } from '@/components/ui/page-header'
import { StatusNote } from '@/components/ui/status-note'
import { MonoLabel } from '@/components/ui/mono-label'

export const metadata: Metadata = {
  title: 'Словарь терминов',
  description:
    '2FA, TOTP, passkey, стилер, SIM-swap, доксинг и другие термины из статей — простыми словами, с примерами.',
  alternates: { canonical: '/slovar' },
}

const EXAMPLES = ['2FA', 'Стилер', 'SIM-swap', 'Фишинг', 'Доксинг']

export default function GlossaryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Словарь"
        title="Термины без снобизма"
        lead="Короткие определения того, что встречается в статьях: одно-два предложения, «по-простому», пример и ссылка на материал."
      />

      <Container className="py-12 md:py-16">
        <div className="max-w-[720px]">
          <StatusNote>
            <p>
              Словарь наполняется. Каждый термин получит якорь, чтобы ссылку
              можно было отправить в переписке.
            </p>
          </StatusNote>

          <div className="mt-10">
            <MonoLabel className="mb-4 block">Например</MonoLabel>
            <ul className="flex flex-wrap gap-2">
              {EXAMPLES.map((term) => (
                <li
                  key={term}
                  className="border border-line px-3 py-1.5 text-sm text-text-dim"
                >
                  {term}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-10 text-[0.9375rem] leading-relaxed text-text-dim">
            Пока словарь готовится, незнакомые слова можно встретить в{' '}
            <Link href="/checklist" className="link-underline text-text">
              базовом чек-листе
            </Link>{' '}
            — там каждый пункт раскрывается с пояснением.
          </p>
        </div>
      </Container>
    </>
  )
}
