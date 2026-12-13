import Link from 'next/link'

/**
 * Внешние ссылки открываются в новой вкладке и помечаются стрелкой,
 * внутренние — обычным next/link.
 */
export function MdxLink({
  href,
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (!href) return <span>{children}</span>

  const isExternal = /^https?:\/\//.test(href)

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span aria-hidden="true"> ↗</span>
        <span className="sr-only"> (откроется в новой вкладке)</span>
      </a>
    )
  }

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  )
}
