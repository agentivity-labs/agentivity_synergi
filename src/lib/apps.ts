// The words and addresses of the Apps' pages. Pure: tested alone.
import type { AppPromo, AppRatio, AppSdk, AppSummary } from '../data/app-types'

const SDK_LABEL: Record<AppSdk, string> = { react: 'React SDK', flutter: 'Flutter SDK', other: 'Agentivity API' }

export const sdkLabel = (sdk: AppSdk): string => SDK_LABEL[sdk] ?? 'Agentivity'

/** The ratio as CSS writes it. */
export const aspectOf = (ratio: AppRatio): string => ratio.replace(':', ' / ')

/** Where a page is shared: X and LinkedIn's own share pages, the page's address in them (they show its picture from the page). */
export function shareLinks(url: string, text: string): { x: string; linkedin: string } {
  const u = encodeURIComponent(url)
  return {
    x: `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${u}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
  }
}

/** The promo a page shows first: the 16:9 one, else the first there is. */
export const mainPromo = (promo: AppPromo[]): AppPromo | null => promo.find((p) => p.ratio === '16:9') ?? promo[0] ?? null

/** The line under an App's name on a card: its tagline, else the start of its description. */
export function appLine(app: Pick<AppSummary, 'tagline' | 'description'>): string {
  const text = app.tagline?.trim() || app.description.trim()
  return text.length > 140 ? `${text.slice(0, 139).trimEnd()}…` : text
}

/** Whether an address is the site of the App's author rather than ours. */
export const isOwnSite = (url: string): boolean => !/^https:\/\/(www\.)?agentivity\.io\//.test(url)

/** What is shared of an App: its page on agentivity.io, made to draw people in (its film, its screens, its story); the sheet here
 *  when it has no page or its page is on its author's site, so that sharing it still leads to its Template. */
export const shareUrl = (pageUrl: string | null, sheetUrl: string): string => (!pageUrl || isOwnSite(pageUrl) ? sheetUrl : pageUrl)

/** Where a VibeApp leads from a card or a list: its page on agentivity.io, made to draw people in, when it has one; its sheet
 *  here otherwise (no page, or a page on its author's site). */
export const appHref = (app: { id: string; links: { page: string | null } }): string =>
  app.links.page && !isOwnSite(app.links.page) ? app.links.page : `/vibeapps/${app.id}`
