'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface Props {
  /** How many of each are published; left out when the marketplace could not be read. */
  counts: { templates?: number; vibeapps?: number }
}

/** Synergi's own bar, under the website's header and on every page: its two sections, always in sight. */
export default function StoreBar({ counts }: Props) {
  const path = usePathname() ?? '/'
  const section = path.startsWith('/vibeapps') ? 'vibeapps' : 'templates'
  const tabs = [
    { key: 'templates', href: '/', label: 'Templates', count: counts.templates },
    { key: 'vibeapps', href: '/vibeapps', label: 'VibeApps', count: counts.vibeapps },
  ] as const

  return (
    <div className="store-bar">
      <div className="wrap wrap--wide store-bar-in">
        <nav className="store-tabs" aria-label="Synergi">
          {tabs.map((tab) => (
            <Link key={tab.key} href={tab.href} aria-current={section === tab.key ? 'page' : undefined}>
              {tab.label}
              {tab.count !== undefined && <span className="store-count">{tab.count}</span>}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
