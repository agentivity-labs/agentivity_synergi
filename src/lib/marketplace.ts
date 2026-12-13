// What the marketplace's home and its search share: the jobs it is browsed by, and one search over Solutions and VibeApps.
// Pure rules, no fetching: the pages give them what the marketplace API served.

import type { RootKind, TemplateSummary } from '../data/types'
import type { AppSummary } from '../data/app-types'

/** A job people come for, found by the tags of what is published. The list is wider than what is online: it opens the door. */
export interface Job {
  slug: string
  name: string
  line: string
  tags: string[]
}

export const JOBS: Job[] = [
  { slug: 'finance', name: 'Finance', line: 'Invoices, expenses, purchases', tags: ['finance', 'expenses', 'procurement', 'purchasing'] },
  { slug: 'hr', name: 'People and HR', line: 'Hiring, onboarding', tags: ['hr', 'hiring', 'recruiting', 'onboarding'] },
  { slug: 'support', name: 'Support', line: 'Help desks, tickets', tags: ['support', 'it', 'helpdesk'] },
  { slug: 'sales', name: 'Sales', line: 'Quotes, leads, pricing', tags: ['sales', 'quotes', 'pricing', 'leads'] },
  { slug: 'marketing', name: 'Marketing', line: 'Content, images, social', tags: ['marketing', 'images', 'brand', 'social-media', 'content'] },
  { slug: 'legal', name: 'Legal', line: 'Contracts, compliance', tags: ['legal', 'contracts', 'compliance'] },
  { slug: 'travel', name: 'Travel', line: 'Trips, bookings', tags: ['travel', 'agency'] },
  { slug: 'health', name: 'Health and fitness', line: 'Coaching, training', tags: ['health', 'fitness', 'coaching'] },
  { slug: 'retail', name: 'Retail', line: 'Shopping, catalogues', tags: ['retail', 'shopping', 'e-commerce'] },
  { slug: 'education', name: 'Education', line: 'Courses, tutoring', tags: ['education', 'learning', 'tutoring'] },
  { slug: 'operations', name: 'Operations', line: 'Requests, approvals', tags: ['operations', 'approvals', 'procurement'] },
]

type Tagged = { tags: string[] }

/** Whether something published belongs to a job. */
export const inJob = (item: Tagged, job: Job): boolean => item.tags.some((tag) => job.tags.includes(tag))

export const jobOf = (slug: string): Job | undefined => JOBS.find((job) => job.slug === slug)

/** What the search looks in: everything, the Solutions (Templates) or the VibeApps. */
export type SearchType = 'all' | 'solutions' | 'vibeapps'

export const searchType = (value: string | undefined): SearchType => (value === 'solutions' || value === 'vibeapps' ? value : 'all')

export interface SearchQuery {
  q: string
  type: SearchType
  /** A job's slug, from its tile. */
  job?: string
  /** A Solution's kind: team, agent or workflow. */
  kind?: RootKind
}

const words = (text: string): string[] => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)

type Searchable = { name: string; tagline: string | null; description: string; tags: string[] }

/** A match when every term starts a word of the name, the line, the description or the tags (the catalogue's rule). */
function matches(item: Searchable, terms: string[]): boolean {
  if (terms.length === 0) return true
  const haystack = words([item.name, item.tagline ?? '', item.description, item.tags.join(' ')].join(' '))
  return terms.every((term) => haystack.some((word) => word.startsWith(term)))
}

/** One search over both shelves: what it finds of each, in their own order. */
export function searchAll<T extends TemplateSummary>(templates: T[], apps: AppSummary[], query: SearchQuery): { solutions: T[]; vibeapps: AppSummary[] } {
  const job = query.job ? jobOf(query.job) : undefined
  const terms = words(query.q)
  const solutions =
    query.type === 'vibeapps'
      ? []
      : templates.filter((t) => matches(t, terms) && (!job || inJob(t, job)) && (!query.kind || t.root.kind === query.kind))
  const vibeapps = query.type === 'solutions' || query.kind ? [] : apps.filter((a) => matches(a, terms) && (!job || inJob(a, job)))
  return { solutions, vibeapps }
}
