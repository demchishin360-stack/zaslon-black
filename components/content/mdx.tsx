import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypeSlug from 'rehype-slug'
import { Callout } from '@/components/ui/callout'
import { MdxLink } from '@/components/content/mdx-link'

const components = {
  a: MdxLink,
  Callout,
}

export function Mdx({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          rehypePlugins: [rehypeSlug],
        },
      }}
    />
  )
}
