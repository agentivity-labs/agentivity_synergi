import Link from 'next/link'
import type { AppSummary } from '@/data/app-types'
import AppPromo from '@/components/AppPromo'
import { appLine, sdkLabel } from '@/lib/apps'

const VISIBLE_TAGS = 3

interface Props {
  app: AppSummary
  priority?: boolean
}

/** One VibeApp in the list: its animation (still until the pointer is on it), its name, a line, how it is made and who made it. */
export default function AppCard({ app, priority = false }: Props) {
  const hiddenTags = app.tags.length - VISIBLE_TAGS
  return (
    <article className="card app-card">
      <AppPromo promo={app.preview} cover={app.cover} name={app.name} mode="card" priority={priority} />
      <div className="card-body">
        <h3>
          {/* The link stretches over the whole card (see .card-link::after). */}
          <Link href={`/vibeapps/${app.id}`} className="card-link">{app.name}</Link>
        </h3>
        <p className="card-summary">{appLine(app)}</p>
        <div className="card-foot">
          <p className="card-contents">
            {sdkLabel(app.sdk)} · {app.codeLicense} <span className="card-author">· By {app.author.name}</span>
          </p>
          {app.tags.length > 0 && (
            <ul className="tags" aria-label="Tags">
              {app.tags.slice(0, VISIBLE_TAGS).map((tag) => <li key={tag} className="tag">{tag}</li>)}
              {hiddenTags > 0 && <li className="tag tag--more" aria-label={`${hiddenTags} more tags`}>+{hiddenTags}</li>}
            </ul>
          )}
        </div>
      </div>
    </article>
  )
}
