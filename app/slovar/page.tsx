import type { Metadata } from 'next'
import { GLOSSARY } from '@/data/glossary'
import { GlossaryView } from '@/components/content/glossary-view'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Словарь терминов',
  description:
    '2FA, TOTP, passkey, стилер, SIM-swap, доксинг и другие термины из статей — простыми словами, с примерами.',
  path: '/slovar',
})

export default function GlossaryPage() {
  return <GlossaryView terms={GLOSSARY} />
}
