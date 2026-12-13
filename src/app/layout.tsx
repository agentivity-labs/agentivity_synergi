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
  // Bing Webmaster Tools: proves the site is ours.
  verification: { other: { 'msvalidate.01': '9F8E1C8938D350EC37F9715A31993A8B' } },
  // Synergi's own mark: the SVG where it is read, the ICO and PNGs elsewhere, a tile for phones' home screens.
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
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
