import type { MetadataRoute } from 'next'
import { getApps } from '@/data/apps'
import { getTemplates } from '@/data/registry'
import { SITE_URL } from '@/lib/site'

// /sitemap.xml: the home, the Solutions and one entry per published Template, then the AI apps and one entry per app. Each date
// is the last real change of what the page shows (the marketplace moves updatedAt only when an item's content changes). Rendered again at most once a minute, like the pages,
// so a Template published on the marketplace is listed without a build.
export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [templates, apps] = await Promise.all([getTemplates(), getApps()])
  const newest = (items: { updatedAt: string }[]) => items.reduce((max, item) => (item.updatedAt > max ? item.updatedAt : max), '') || undefined
  const latestTemplate = newest(templates)
  const latestApp = newest(apps)
  const latest = newest([...templates, ...apps])
  return [
    { url: `${SITE_URL}/`, lastModified: latest, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/templates`, lastModified: latestTemplate, changeFrequency: 'weekly', priority: 0.9 },
    ...templates.map((template) => ({
      url: `${SITE_URL}/templates/${template.id}`,
      lastModified: template.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/vibeapps`, lastModified: latestApp, changeFrequency: 'weekly', priority: 0.9 },
    ...apps.map((app) => ({ url: `${SITE_URL}/vibeapps/${app.id}`, lastModified: app.updatedAt, changeFrequency: 'weekly' as const, priority: 0.8 })),
  ]
}
