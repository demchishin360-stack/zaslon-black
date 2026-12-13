import Link from 'next/link'
import { Container } from '@/components/ui/container'
import { MonoLabel } from '@/components/ui/mono-label'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Страница не найдена',
  description:
    'Такой страницы нет. Ссылки на все разделы «Заслона» — на карте сайта.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <Container className="py-24 md:py-32">
      <MonoLabel>Ошибка 404</MonoLabel>
      <h1 className="display-1 mt-6 max-w-[720px]">
        Такой страницы нет
      </h1>
      <p className="lead-text mt-6 max-w-[560px]">
        Возможно, ссылка устарела или в адресе опечатка. Ничего страшного —
        всё важное есть ниже.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button href="/">На главную</Button>
        <Button href="/chto-delat" variant="secondary">
          Со мной уже случилось
        </Button>
        <Button href="/checklist" variant="secondary">
          Хочу защититься заранее
        </Button>
      </div>

      <p className="mt-10">
        <Link
          href="/karta-sajta"
          className="link-underline mono-label text-text-dim"
        >
          Карта сайта →
        </Link>
      </p>
    </Container>
  )
}
