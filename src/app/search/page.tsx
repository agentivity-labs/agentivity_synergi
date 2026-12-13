import type { Metadata } from 'next'
import Link from 'next/link'
import { getAgentNames, getTemplates } from '@/data/registry'
import { getApps } from '@/data/apps'
import AppCard from '@/components/AppCard'
import TemplateCard from '@/components/TemplateCard'
import MarketSearch from '@/components/MarketSearch'
import { jobOf, searchAll, searchType } from '@/lib/marketplace'
import { kindLabel } from '@/lib/templates'
import type { RootKind } from '@/data/types'
import { WEBSITE_URL } from '@/lib/site'

export const metadata: Metadata = { title: 'Search', robots: { index: false, follow: true } }

interface Props {
  searchParams: Promise<{ q?: string; type?: string; job?: string; kind?: string }>
}

const KINDS: RootKind[] = ['team', 'agent', 'workflow']

// One search over Solutions and VibeApps, from the search box, a job's tile or a kind of Solution.
export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams
  const q = (params.q ?? '').trim()
  const type = searchType(params.type)
  const job = params.job ? jobOf(params.job) : undefined
  const kind = KINDS.find((k) => k === params.kind)
  const [templates, apps] = await Promise.all([getTemplates(), getApps()])
  const found = searchAll(templates, apps, { q, type, job: job?.slug, kind })
  const total = found.solutions.length + found.vibeapps.length
  const agentsOf = await getAgentNames(found.solutions)

  const title = job ? job.name : kind ? `${kindLabel(kind)}s` : q ? `“${q}”` : type === 'vibeapps' ? 'AI apps' : type === 'solutions' ? 'Solutions' : 'Everything'

  return (
    <>
      <section className="wrap wrap--wide mk-results-head">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Synergi</Link><span aria-hidden="true">/</span><span>Search</span></nav>
        <h1>{title}</h1>
        {job && <p>{job.line}</p>}
        <MarketSearch q={q} type={type} />
        <p className="results-count" role="status">{total} {total === 1 ? 'result' : 'results'}</p>
      </section>

      {found.vibeapps.length > 0 && (
        <section className="wrap wrap--wide mk-shelf" aria-labelledby="found-apps">
          <h2 id="found-apps" className="mk-shelf-title">AI apps</h2>
          <div className="app-grid">{found.vibeapps.map((app, i) => <AppCard key={app.id} app={app} priority={i < 3} />)}</div>
        </section>
      )}
      {found.solutions.length > 0 && (
        <section className="wrap wrap--wide mk-shelf" aria-labelledby="found-solutions">
          <h2 id="found-solutions" className="mk-shelf-title">Solutions</h2>
          <div className="mk-jobs mk-jobs--wide">{found.solutions.map((t, i) => <TemplateCard key={t.id} template={t} agents={agentsOf[t.id]} priority={i < 3} />)}</div>
        </section>
      )}
      {total === 0 && (
        <section className="wrap wrap--wide mk-shelf">
          <div className="mk-empty">
            <h2>Nothing here yet. Be the first.</h2>
            <p>Build it in Agentivity, then publish it on Synergi for everyone who comes looking.</p>
            <div className="mk-actions">
              <a className="btn btn--navy" href={`${WEBSITE_URL}/docs/guides/share-a-template/`}>Publish yours</a>
              <Link className="text-link" href="/">Back to Synergi</Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
