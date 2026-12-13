import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = 'Заслон — личная кибербезопасность'

export default function OpengraphImage() {
  return renderOgImage({
    title: 'Понятно, что делать, если тебя взломали',
    label: 'Заслон',
  })
}
