// Shapes served by the Agentivity Marketplace API for Apps (`/api/v1/apps`). An App is not a Template: it is an application built with
// Agentivity, with its own code and its own page. It may name the Template it is built on.

export type AppSdk = 'react' | 'flutter' | 'other'
export type AppRatio = '16:9' | '1:1' | '9:16'

export interface AppAuthor {
  id: string | null
  name: string
  url: string | null
  avatarUrl: string | null
  bio: string | null
}

export interface AppLinks {
  /** Where its code is: any Git host. */
  code: string
  /** Its page: ours, or the author's own site. */
  /** Its own page, when it has one: wished for, not required (its sheet here is its page otherwise). */
  page: string | null
  demo: string | null
}

export interface AppPicture {
  imageUrl: string
  alt: string | null
  width: number | null
  height: number | null
}

/** The promo animation in one ratio: an MP4 to play, a GIF where video does not play, the first picture to show before it plays. */
export interface AppPromo {
  ratio: AppRatio
  width: number | null
  height: number | null
  durationS: number | null
  posterUrl: string | null
  mp4: { url: string; bytes: number } | null
  gif: { url: string; bytes: number } | null
}

/** A member of an App's team, as the Studio sent it from the workspace and Ops approved it: only the agents with a portrait. */
export interface AppTeamMember {
  name: string
  role: string | null
  imageUrl: string | null
}

/** The team of AI agents behind an App. `count` is every agent of it (nested teams included), so it can be above
 *  `members.length`; `noun` is what they are called ("agents" by default, "coaches"…); `lead` names the member who leads it. */
export interface AppTeam {
  count: number
  noun: string
  lead: string | null
  members: AppTeamMember[]
}

export interface AppSummary {
  id: string
  version: string
  name: string
  tagline: string | null
  description: string
  tags: string[]
  language: string
  author: AppAuthor
  links: AppLinks
  codeLicense: string
  sdk: AppSdk
  /** The Template it is built on, by its id; null when it names none. */
  templateId: string | null
  cover: AppPicture | null
  /** The promo a card plays when the pointer is on it. */
  preview: AppPromo | null
  /** The team of AI agents that runs it; null for an App sent without its team. */
  team: AppTeam | null
  publishedAt: string
  updatedAt: string
}

export interface AppDetail extends Omit<AppSummary, 'preview'> {
  media: { cover: AppPicture | null; promo: AppPromo[]; screenshots: AppPicture[] }
  /** The Template it is built on, when that one is online. */
  template: { id: string; name: string; tagline: string | null; coverUrl: string | null } | null
}
