'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import MarketSearch from '@/components/MarketSearch'

interface Props {
  /** How many of each are published; left out when the marketplace could not be read. */
  counts: { templates?: number; vibeapps?: number }
}

/** Synergi's own bar, under the website's header: its name, its two shelves, and its search (the home and the results have their own). */
export default function StoreBar({ counts }: Props) {
  const path = usePathname() ?? '/'
  const links = [
    { href: '/vibeapps', label: 'AI apps', count: counts.vibeapps },
    { href: '/templates', label: 'Solutions', count: counts.templates },
  ]

  return (
    <div className="store-bar">
      <div className="wrap wrap--wide store-bar-in">
        <Link href="/" className="store-name">
          {/* eslint-disable-next-line @next/next/no-img-element -- a small local SVG */}
          <img src="/synergi-wordmark-dark.svg" alt="Synergi" width={70} height={24} /> <span>AI marketplace</span>
        </Link>
        <nav className="store-links" aria-label="Synergi">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={path.startsWith(link.href) ? 'page' : undefined}>
              {link.label}
              {link.count !== undefined && <span className="store-count">{link.count}</span>}
            </Link>
          ))}
        </nav>
        {path !== '/' && path !== '/search' && <MarketSearch />}
      </div>
    </div>
  )
}
