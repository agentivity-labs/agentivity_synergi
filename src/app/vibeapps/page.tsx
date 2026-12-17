import type { Metadata } from 'next'
import { getApps } from '@/data/apps'
import AppCard from '@/components/AppCard'
import { WEBSITE_URL } from '@/lib/site'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'AI apps built with Agentivity',
  description: 'Apps run by a team of AI agents. Set the goal. The VibeApp handles the rest. Each app comes with its code, its page and the Template it is built on.',
  alternates: { canonical: '/vibeapps' },
}

// The VibeApps' shelf: what a VibeApp is (an app run by a team of AI agents, with the founder's VibeApp line), then each app's
// promo card, newest first.
export default async function VibeAppsPage() {
  const apps = await getApps()

  return (
    <>
      <section className="wrap wrap--wide store-intro">
        <div className="store-intro-text">
          <h1>Apps run by a team of AI agents. <span>Not just screens.</span></h1>
          <p>
            Set the goal. The VibeApp handles the rest: behind each app, AI agents ask, read, check and do the work. Each app comes with
            its code and its page. When one is built on a Template, you can import the same agents and make the app yours.
          </p>
        </div>
        <div className="store-intro-links">
          <a className="text-link" href={`${WEBSITE_URL}/vibeapps`}>What is a VibeApp?</a>
        </div>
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
