import type { Metadata } from 'next'
import Script from 'next/script'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import StoreBar from '@/components/StoreBar'
import { getTemplates } from '@/data/registry'
import { getApps } from '@/data/apps'
import { SITE_URL } from '@/lib/site'
import '@/styles/globals.css'

// Same typefaces as the main website: Instrument Serif for headlines, Hanken Grotesk for everything else.
const FONTS = 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Synergi by Agentivity: the AI marketplace', template: '%s | Synergi by Agentivity' },
  description: 'The AI marketplace. AI apps, agents, teams and automations, ready-made. Use one for your job today, or make it yours and launch it.',
  openGraph: { siteName: 'Synergi by Agentivity', type: 'website', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.svg' },
}

// The counts of the two sections, for the store bar; a section the marketplace could not give is shown without one.
async function sectionCounts() {
  const [templates, apps] = await Promise.allSettled([getTemplates(), getApps()])
  return {
    templates: templates.status === 'fulfilled' ? templates.value.length : undefined,
    vibeapps: apps.status === 'fulfilled' ? apps.value.length : undefined,
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const counts = await sectionCounts()
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <StoreBar counts={counts} />
        <main id="main">{children}</main>
        <SiteFooter />
        {/* The <agentivity-graph> web component. Its icon font must stay in the same folder as the script. */}
        <Script src="/vendor/agentivity-graph/agentivity-graph.js" strategy="afterInteractive" />
      </body>
    </html>
  )
}
