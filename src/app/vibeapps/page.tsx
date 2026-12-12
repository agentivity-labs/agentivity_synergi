import type { Metadata } from 'next'
import { getApps } from '@/data/apps'
import AppCard from '@/components/AppCard'
import { WEBSITE_URL } from '@/lib/site'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'VibeApps: apps built with Agentivity',
  description: 'Set the goal. The VibeApp handles the rest. Apps built with Agentivity, each with its code, its page and the Template it is built on.',
  alternates: { canonical: '/vibeapps' },
}

// The VibeApps' shelf: the founder's VibeApp line, then each app's promo card, newest first.
export default async function VibeAppsPage() {
  const apps = await getApps()

  return (
    <>
      <section className="wrap wrap--wide store-intro">
        <div className="store-intro-text">
          <h1>Set the goal. <span>The VibeApp handles the rest.</span></h1>
          <p>
            Apps built with Agentivity, each with its code and its page. When one is built on a Template, you can import the same agents
            and make the app yours.
          </p>
        </div>
        <div className="store-intro-links">
          <a className="text-link" href={`${WEBSITE_URL}/vibeapps`}>What is a VibeApp?</a>
        </div>
      </section>

      <section className="wrap wrap--wide store-shelf" id="vibeapps" aria-label="VibeApps">
        <p className="results-count">{apps.length} {apps.length === 1 ? 'VibeApp' : 'VibeApps'}</p>
        {apps.length > 0 && (
          <div className="app-grid">
            {apps.map((app, index) => <AppCard key={app.id} app={app} priority={index < 4} />)}
          </div>
        )}
      </section>
    </>
  )
}
