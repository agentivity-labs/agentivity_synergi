import type { Metadata } from 'next'
import { getApps } from '@/data/apps'
import AppCard from '@/components/AppCard'
import SectionSwitch from '@/components/SectionSwitch'
import { WEBSITE_URL } from '@/lib/site'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'VibeApps: apps built with Agentivity',
  description: 'Set the goal. The VibeApp handles the rest. Apps built with Agentivity, each with its code, its page and the Template it is built on.',
  alternates: { canonical: '/vibeapps' },
}

// The VibeApps section of Synergi, laid out like the Templates' home: the founder's VibeApp line, then the list, newest first.
export default async function VibeAppsPage() {
  const apps = await getApps()

  return (
    <>
      <div className="wrap">
        <SectionSwitch current="vibeapps" />
      </div>
      <section className="wrap hero">
        <p className="eyebrow">Synergi · VibeApps built with Agentivity</p>
        <h1>Set the goal. <em className="mark">The VibeApp handles the rest.</em></h1>
        <p className="hero-sub">
          Apps built with Agentivity, each with its code and its page. When one is built on a Template, you can import the same agents
          and make the app yours.
        </p>
        <div className="actions">
          <a className="btn btn--navy" href="#vibeapps">See the VibeApps</a>
          <a className="btn btn--line" href={`${WEBSITE_URL}/vibeapps`}>What is a VibeApp?</a>
        </div>
      </section>

      <section className="band band--mist" id="vibeapps" aria-labelledby="vibeapps-title">
        <div className="wrap wrap--wide sec">
          <header className="sec-head">
            <p className="eyebrow">VibeApps</p>
            <h2 className="h2" id="vibeapps-title">Find a <em>starting point.</em></h2>
          </header>
          {apps.length > 0 && (
            <div className="card-grid app-grid">
              {apps.map((app, index) => <AppCard key={app.id} app={app} priority={index < 3} />)}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
