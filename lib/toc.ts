import GithubSlugger from 'github-slugger'

export interface TocItem {
  id: string
  text: string
  level: 2 | 3
}

function cleanInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_]/g, '')
    .replace(/<[^>]+>/g, '')
    .trim()
}

/**
 * Оглавление строится из тех же заголовков, что видит читатель.
 * slugger тот же, что у rehype-slug, поэтому якоря совпадают.
 */
export function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger()
  const items: TocItem[] = []
  let inCodeBlock = false

  for (const line of markdown.split('\n')) {
    if (line.trimStart().startsWith('```')) {
      inCodeBlock = !inCodeBlock
      continue
    }
    if (inCodeBlock) continue

    const match = /^(##|###)\s+(.+?)\s*$/.exec(line)
    if (!match) continue

    const text = cleanInlineMarkdown(match[2])
    if (!text) continue

    items.push({
      id: slugger.slug(text),
      text,
      level: match[1] === '##' ? 2 : 3,
    })
  }

  return items
}
