// The words and addresses of the Apps' pages. Pure: tested alone.
import type { AppPromo, AppRatio, AppSdk, AppSummary, AppTeam, AppTeamMember } from '../data/app-types'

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

/** Where a VibeApp leads from a card or a list: its page whenever it has one (ours or its author's), its sheet here otherwise. */
export const appHref = (app: { id: string; links: { page: string | null } }): string => app.links.page ?? `/vibeapps/${app.id}`

/** The chip of a team on a card: "13 AI agents", "5 AI coaches", "1 AI agent". */
export function teamLabel(team: Pick<AppTeam, 'count' | 'noun'>): string {
  const noun = team.noun?.trim() || 'agents'
  return `${team.count} AI ${team.count === 1 ? noun.replace(/s$/, '') : noun}`
}

/** The portraits a card shows (the lead first, at most `max`), and how many agents are left for the "+N". */
export function teamFaces(team: AppTeam, max = 5): { shown: AppTeamMember[]; more: number } {
  const withPortrait = team.members.filter((m) => m.imageUrl)
  const lead = withPortrait.find((m) => m.name === team.lead)
  const ordered = lead ? [lead, ...withPortrait.filter((m) => m !== lead)] : withPortrait
  const shown = ordered.slice(0, max)
  return { shown, more: Math.max(0, team.count - shown.length) }
}
