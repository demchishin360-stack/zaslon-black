import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/png'

type OgFont = {
  name: string
  data: ArrayBuffer
  weight: 400 | 600
  style: 'normal'
}

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength,
  ) as ArrayBuffer
}

let fontsPromise: Promise<OgFont[]> | null = null

function loadFonts(): Promise<OgFont[]> {
  fontsPromise ??= Promise.all([
    readFile(path.join(process.cwd(), 'app', 'fonts', 'og', 'inter-400-cyr.woff')),
    readFile(path.join(process.cwd(), 'app', 'fonts', 'og', 'inter-600-cyr.woff')),
  ]).then(([regular, semibold]) => [
    { name: 'Inter', data: toArrayBuffer(regular), weight: 400, style: 'normal' },
    { name: 'Inter', data: toArrayBuffer(semibold), weight: 600, style: 'normal' },
  ])

  return fontsPromise
}

/**
 * OG-картинка в стиле сайта: только типографика, линии и один акцент.
 * Генерируется на билде, внешних изображений не использует.
 */
export async function renderOgImage({
  title,
  label,
}: {
  title: string
  label: string
}) {
  const fonts = await loadFonts()
  const fontSize = title.length > 100 ? 44 : title.length > 70 ? 52 : 62

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#060606',
          color: '#EDEDED',
          padding: '64px 72px 56px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                fontFamily: 'Inter',
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: 5,
              }}
            >
              ЗАСЛОН
            </span>
            <div style={{ width: 14, height: 14, backgroundColor: '#D8FF3E' }} />
          </div>
          <span
            style={{
              fontFamily: 'Inter',
              fontSize: 18,
              fontWeight: 400,
              letterSpacing: 3,
              color: '#9A9A9A',
            }}
          >
            {label.toUpperCase()}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: 1, backgroundColor: '#1E1E1E', marginBottom: 40 }} />
          <div
            style={{
              display: 'flex',
              fontFamily: 'Inter',
              fontSize,
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: -1.5,
              maxWidth: 1030,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'Inter',
            fontSize: 18,
            color: '#6B6B6B',
          }}
        >
          <span>zaslon-black.vercel.app</span>
          <span>ЛИЧНАЯ КИБЕРБЕЗОПАСНОСТЬ</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  )
}
