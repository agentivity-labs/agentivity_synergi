import type { Metadata } from 'next'
import { getApps } from '@/data/apps'
import AppCard from '@/components/AppCard'
import AgentsAtWork from '@/components/AgentsAtWork'
import type { AppSummary, AppTeamMember } from '@/data/app-types'
import { WEBSITE_URL } from '@/lib/site'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'AI apps built with Agentivity',
  description: 'AI agents give apps superpowers: apps run by a team of AI agents. Set the goal. The VibeApp handles the rest. Each app comes with its code, its page and the Template it is built on.',
  alternates: { canonical: '/vibeapps' },
}

// The VibeApps' shelf: what a VibeApp is (an app run by a team of AI agents, with the founder's VibeApp line), then each app's
// promo card, newest first.
/** Agents' portraits for the strip, from the apps' own teams: each app's lead first (one per app), then the others. */
function portraitsOf(apps: AppSummary[], max = 6): AppTeamMember[] {
  const teams = apps.map((a) => a.team?.members.filter((m) => m.imageUrl) ?? [])
  const leads = apps.map((a, i) => teams[i].find((m) => m.name === a.team?.lead) ?? teams[i][0]).filter(Boolean) as AppTeamMember[]
  const rest = teams.flat().filter((m) => !leads.includes(m))
  return [...leads, ...rest].slice(0, max)
}

export default async function VibeAppsPage() {
  const apps = await getApps()
  const faces = portraitsOf(apps)

  return (
    <>
      <section className="wrap wrap--wide store-intro store-intro--agents">
        <div className="store-intro-text">
          <h1>AI agents give apps superpowers.</h1>
          <p>Apps run by a team of AI agents. Set the goal. The VibeApp handles the rest.</p>
          <a className="text-link" href={`${WEBSITE_URL}/vibeapps`}>What is a VibeApp?</a>
        </div>
        {faces.length > 0 && <AgentsAtWork faces={faces} />}
      </section>

      <section className="wrap wrap--wide store-shelf" id="vibeapps" aria-label="AI apps">
        <p className="results-count">{apps.length} {apps.length === 1 ? 'AI app' : 'AI apps'}</p>
        {apps.length > 0 && (
          <div className="app-grid">
            {apps.map((app, index) => <AppCard key={app.id} app={app} priority={index < 4} />)}
          </div>
        )}
      </section>
    </>
  )
}
