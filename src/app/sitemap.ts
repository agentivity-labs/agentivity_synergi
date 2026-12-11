import type { MetadataRoute } from 'next'
import { getApps } from '@/data/apps'
import { getTemplates } from '@/data/registry'
import { SITE_URL } from '@/lib/site'

// /sitemap.xml: the catalogue and one entry per published Template, then the VibeApps and one entry per VibeApp. Rendered again at most once a minute, like the pages,
// so a Template published on the marketplace is listed without a build.
export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [templates, apps] = await Promise.all([getTemplates(), getApps()])
  const latest = templates.reduce((max, template) => (template.updatedAt > max ? template.updatedAt : max), '')
  return [
    { url: `${SITE_URL}/`, lastModified: latest || undefined, changeFrequency: 'daily', priority: 1 },
    ...templates.map((template) => ({
      url: `${SITE_URL}/templates/${template.id}`,
      lastModified: template.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/vibeapps`, changeFrequency: 'weekly', priority: 0.9 },
    ...apps.map((app) => ({ url: `${SITE_URL}/vibeapps/${app.id}`, lastModified: app.updatedAt, changeFrequency: 'weekly' as const, priority: 0.8 })),
  ]
}
