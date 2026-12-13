import type { Metadata } from 'next'
import { GLOSSARY } from '@/data/glossary'
import { GlossaryView } from '@/components/content/glossary-view'

export const metadata: Metadata = {
  title: 'Словарь терминов',
  description:
    '2FA, TOTP, passkey, стилер, SIM-swap, доксинг и другие термины из статей — простыми словами, с примерами.',
  alternates: { canonical: '/slovar' },
}

export default function GlossaryPage() {
  return <GlossaryView terms={GLOSSARY} />
}
