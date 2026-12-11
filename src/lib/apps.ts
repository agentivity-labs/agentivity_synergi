// The words and addresses of the Apps' pages. Pure: tested alone.
import type { AppPromo, AppRatio, AppSdk, AppSummary } from '../data/app-types'

const SDK_LABEL: Record<AppSdk, string> = { react: 'React SDK', flutter: 'Flutter SDK', other: 'Agentivity API' }

export const sdkLabel = (sdk: AppSdk): string => SDK_LABEL[sdk] ?? 'Agentivity'

/** Where a ratio is posted. */
const RATIO_USE: Record<AppRatio, string> = { '16:9': 'X, LinkedIn', '1:1': 'LinkedIn, Instagram', '9:16': 'Shorts, Reels' }

export const ratioUse = (ratio: AppRatio): string => RATIO_USE[ratio]

/** The ratio as CSS writes it. */
export const aspectOf = (ratio: AppRatio): string => ratio.replace(':', ' / ')

/** The name a downloaded file is saved under: `<app>-<ratio>.<ext>`. */
export function fileNameOf(appId: string, ratio: AppRatio | 'cover', format: string): string {
  return `${appId}-${ratio.replace(':', 'x')}.${format}`
}

/**
 * An address that makes the browser save the file instead of opening it. The marketplace's storage (Supabase) does that when asked
 * with `download=<name>`; any other address is left as it is (the link's `download` attribute does it on the same site).
 */
export function downloadUrl(url: string, fileName: string): string {
  if (!/^https:\/\/[^/]+\/storage\/v1\/object\/public\//.test(url)) return url
  return `${url}${url.includes('?') ? '&' : '?'}download=${encodeURIComponent(fileName)}`
}

/** The promo a page shows first: the 16:9 one, else the first there is. */
export const mainPromo = (promo: AppPromo[]): AppPromo | null => promo.find((p) => p.ratio === '16:9') ?? promo[0] ?? null

/** The line under an App's name on a card: its tagline, else the start of its description. */
export function appLine(app: Pick<AppSummary, 'tagline' | 'description'>): string {
  const text = app.tagline?.trim() || app.description.trim()
  return text.length > 140 ? `${text.slice(0, 139).trimEnd()}…` : text
}

/** "2.4 MB", "640 KB". */
export function formatSize(bytes: number): string {
  return bytes >= 1024 * 1024 ? `${Math.round((bytes / 1024 / 1024) * 10) / 10} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
}

/** Whether an address is the site of the App's author rather than ours. */
export const isOwnSite = (url: string): boolean => !/^https:\/\/(www\.)?agentivity\.io\//.test(url)
