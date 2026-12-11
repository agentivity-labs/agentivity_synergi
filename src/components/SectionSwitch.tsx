import Link from 'next/link'

interface Props {
  current: 'templates' | 'vibeapps'
}

/** The two sections of Synergi: the Templates and the VibeApps. Synergi's own, not the website's header. */
export default function SectionSwitch({ current }: Props) {
  return (
    <nav className="section-switch" aria-label="Synergi">
      <Link href="/" aria-current={current === 'templates' ? 'page' : undefined}>Templates</Link>
      <Link href="/vibeapps" aria-current={current === 'vibeapps' ? 'page' : undefined}>VibeApps</Link>
    </nav>
  )
}
