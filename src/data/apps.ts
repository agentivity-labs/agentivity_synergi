// The Apps, read from the Agentivity Marketplace API. Apart from the Templates (registry.ts): their own route, their own shapes.
// Like the Templates, the pages are static HTML rendered again at most once a minute, and the last good pages stay online when the
// API is down.

import { APP_FIXTURES } from './app-fixtures'
import type { AppDetail, AppSummary } from './app-types'
import { MARKETPLACE_API_URL } from './registry'

const APPS_URL = `${MARKETPLACE_API_URL}/api/v1/apps`
const PAGE_SIZE = 100 // the API maximum

// Offline data for development and tests (the same switch as the Templates'). A production build never ships it (see registry.ts).
const USE_FIXTURES = process.env.MARKETPLACE_FIXTURES === '1'

interface ApiError { error: { code: string; message: string } }
interface ApiList { data: AppSummary[]; meta: { total: number; limit: number; offset: number } }
interface ApiOne { data: AppDetail }

async function getJson<T>(url: string): Promise<{ status: number; body: T | null }> {
  const response = await fetch(url)
  const body = (await response.json().catch(() => null)) as T | ApiError | null
  if (response.status === 404) return { status: 404, body: null }
  if (!response.ok || body === null || (typeof body === 'object' && 'error' in body)) {
    const reason = body && typeof body === 'object' && 'error' in body ? `${body.error.code}: ${body.error.message}` : `HTTP ${response.status}`
    throw new Error(`Marketplace API request failed (${reason}): ${url}`)
  }
  return { status: response.status, body: body as T }
}

const summaryOf = (app: AppDetail): AppSummary => {
  const { media, template: _template, ...rest } = app
  return { ...rest, preview: media.promo.find((p) => p.ratio === '16:9') ?? media.promo[0] ?? null }
}

async function fetchAll(query = ''): Promise<AppSummary[]> {
  const apps: AppSummary[] = []
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { body } = await getJson<ApiList>(`${APPS_URL}?limit=${PAGE_SIZE}&offset=${offset}${query}`)
    const page = body!
    apps.push(...page.data)
    if (page.data.length === 0 || offset + PAGE_SIZE >= page.meta.total) break
  }
  return apps
}

/** Every published App, newest first. */
export function getApps(): Promise<AppSummary[]> {
  return USE_FIXTURES ? Promise.resolve(APP_FIXTURES.map(summaryOf)) : fetchAll()
}

/** One App with every media and its Template, or undefined when the id is unknown. */
export async function getApp(id: string): Promise<AppDetail | undefined> {
  if (USE_FIXTURES) return APP_FIXTURES.find((app) => app.id === id)
  const { body } = await getJson<ApiOne>(`${APPS_URL}/${encodeURIComponent(id)}`)
  return body?.data
}

/** The Apps built on a Template, for its page. */
export function getAppsBuiltOn(templateId: string): Promise<AppSummary[]> {
  if (USE_FIXTURES) return Promise.resolve(APP_FIXTURES.filter((app) => app.templateId === templateId).map(summaryOf))
  return fetchAll(`&template=${encodeURIComponent(templateId)}`)
}
