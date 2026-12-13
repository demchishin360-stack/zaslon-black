import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CHECKLISTS, getChecklist } from '@/data/checklists'
import { ChecklistView } from '@/components/content/checklist-view'
import { pageMetadata } from '@/lib/metadata'

type Params = { set: string }

export function generateStaticParams(): Params[] {
  return CHECKLISTS.filter((item) => item.slug !== 'basic').map((item) => ({
    set: item.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { set: slug } = await params
  const item = getChecklist(slug)

  if (!item) return {}

  return pageMetadata({
    title: `${item.title} — чек-лист`,
    description: item.lead,
    path: `/checklist/${item.slug}`,
  })
}

export default async function ChecklistSetPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { set: slug } = await params

  if (slug === 'basic') notFound()

  const item = getChecklist(slug)
  if (!item) notFound()

  return <ChecklistView set={item} />
}
