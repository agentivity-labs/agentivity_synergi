import Link from 'next/link'
import type { AppSummary } from '@/data/app-types'
import AppPromo from '@/components/AppPromo'
import { appHref, appLine, teamFaces, teamLabel } from '@/lib/apps'

interface Props {
  app: AppSummary
  priority?: boolean
}

/** One VibeApp on the shelf: its promo card, in its own format, playing under the pointer. With its team (sent from the
 *  workspace, approved in Ops), a band under it says it is an agentic app: its name, the agents' portraits, how many there are,
 *  and its line. Without a team, the name and line show on the picture under the pointer, as before. */
export default function AppCard({ app, priority = false }: Props) {
  const team = app.team && app.team.count > 0 ? app.team : null
  const faces = team ? teamFaces(team) : null
  return (
    <Link href={appHref(app)} className={team ? 'app-tile app-tile--team' : 'app-tile'} aria-label={`${app.name}: ${appLine(app)}${team ? ` (${teamLabel(team)})` : ''}`}>
      <AppPromo promo={app.preview} cover={app.cover} name={app.name} mode="card" priority={priority} />
      {team && faces ? (
        <span className="app-band" aria-hidden="true">
          <b className="app-band-name">{app.name}</b>
          <span className="app-band-team">
            {faces.shown.length > 0 && (
              <span className="app-faces">
                {faces.shown.map((m) => (
                  // eslint-disable-next-line @next/next/no-img-element -- served by the marketplace
                  <img key={m.name} src={m.imageUrl!} alt="" title={m.role ? `${m.name}: ${m.role}` : m.name} loading="lazy" decoding="async" />
                ))}
                {faces.more > 0 && <i>+{faces.more}</i>}
              </span>
            )}
            <span className="app-band-chip">{teamLabel(team)}</span>
          </span>
          <span className="app-band-line">{appLine(app)}</span>
        </span>
      ) : (
        <span className="shot-over shot-over--app" aria-hidden="true"><b>{app.name}</b> {appLine(app)}</span>
      )}
    </Link>
  )
}
