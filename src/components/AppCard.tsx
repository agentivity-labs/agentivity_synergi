import Link from 'next/link'
import type { AppSummary } from '@/data/app-types'
import AppPromo from '@/components/AppPromo'
import { appLine } from '@/lib/apps'

interface Props {
  app: AppSummary
  priority?: boolean
}

/** One VibeApp on the shelf: its promo card alone, in its own format, playing under the pointer, its name shown on it. */
export default function AppCard({ app, priority = false }: Props) {
  return (
    <Link href={`/vibeapps/${app.id}`} className="app-tile" aria-label={`${app.name}: ${appLine(app)}`}>
      <AppPromo promo={app.preview} cover={app.cover} name={app.name} mode="card" priority={priority} />
      <span className="shot-over shot-over--app" aria-hidden="true"><b>{app.name}</b> {appLine(app)}</span>
    </Link>
  )
}
