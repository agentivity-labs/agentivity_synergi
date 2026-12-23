import Link from 'next/link'
import type { Metadata } from 'next'
import { getAgentNames, getTemplates } from '@/data/registry'
import { getApps } from '@/data/apps'
import AppPromo from '@/components/AppPromo'
import MarketSearch from '@/components/MarketSearch'
import ShelfArt, { type ShelfArtKind } from '@/components/ShelfArt'
import { JOBS, inJob } from '@/lib/marketplace'
import { kindLabel } from '@/lib/templates'
import { appHref } from '@/lib/apps'
import { SITE_URL, START_URL, TRIAL_NOTE, WEBSITE_URL } from '@/lib/site'
import type { RootKind } from '@/data/types'

export const revalidate = 60

// The home is shared with Synergi's own card. Its title and description are the site's.
const SHARE_TITLE = 'Synergi, the AI marketplace'
const SHARE_DESCRIPTION = 'The AI marketplace. AI apps, agents, teams and automations, ready-made. Use one for your job today, or make it yours and launch it.'
const SHARE_CARD = { url: '/synergi-social-card-1200x630.png', width: 1200, height: 630, alt: 'Synergi. The AI marketplace: AI apps, agents, teams and automations, ready-made.' }

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { siteName: 'Synergi', type: 'website', locale: 'en_US', url: '/', title: SHARE_TITLE, description: SHARE_DESCRIPTION, images: [SHARE_CARD] },
  twitter: { card: 'summary_large_image', title: SHARE_TITLE, description: SHARE_DESCRIPTION, images: [SHARE_CARD.url] },
}

const PUBLISH_URL = `${WEBSITE_URL}/docs/guides/share-a-template/`

const KINDS: { kind: RootKind; label: string }[] = [
  { kind: 'team', label: 'Teams' },
  { kind: 'agent', label: 'Agents' },
  { kind: 'workflow', label: 'Automations' },
]

const STEPS = [
  { title: 'Pick one', body: 'An AI app, a team of agents, an agent or an automation, built for a real job.' },
  { title: 'Open it in Agentivity', body: 'One file carries everything. Import it in your Studio.' },
  { title: 'Make it yours', body: 'Your rules, your data, your models. Change anything, then run it.' },
]

const POPULAR = ['contract review', 'invoices', 'hiring', 'travel', 'support']


// Synergi's front: an AI marketplace for people who arrive from anywhere, dark like a gallery so the work shows. A collage of what
// is published opens it, then shelves by type and by job, the VibeApps on stage, the Solutions, how it works, and an invitation to publish.
export default async function HomePage() {
  const [templates, apps] = await Promise.all([getTemplates(), getApps()])
  // The agents of each Solution, by name, for the job cards; a Solution whose detail cannot be read shows none.
  const agentsOf = await getAgentNames(templates)
  // The jobs, one line per type: only the jobs that hold something of that type, each with a picture of it, one not already
  // shown on that line when it can (the jobs with the fewest pictures choose first, so a job with a single one keeps it).
  const jobLine = <T extends { tags: string[]; cover: { imageUrl: string } | null }>(items: T[]) => {
    const picturesOf = (job: (typeof JOBS)[number]) => items.filter((i) => inJob(i, job)).map((i) => i.cover?.imageUrl).filter((url): url is string => Boolean(url))
    const used = new Set<string>()
    const pictures = new Map<string, string | null>()
    for (const job of [...JOBS].sort((x, y) => picturesOf(x).length - picturesOf(y).length)) {
      const own = picturesOf(job)
      const picture = own.find((url) => !used.has(url)) ?? own[0] ?? null
      if (picture) used.add(picture)
      pictures.set(job.slug, picture)
    }
    return JOBS.map((job) => {
      return { job, count: items.filter((i) => inJob(i, job)).length, picture: pictures.get(job.slug) ?? null }
    }).filter((j) => j.count > 0)
  }
  const jobLines = [
    { type: 'vibeapps', label: 'AI apps', jobs: jobLine(apps) },
    { type: 'solutions', label: 'Solutions', jobs: jobLine(templates) },
  ].filter((line) => line.jobs.length > 0)

  // The hero's collage: the apps first, then the Solutions, as many as there are places.
  // A Solution made for an app (it works only with it) is never put forward here.
  const collage = [...apps.map((a) => a.cover?.imageUrl), ...templates.filter((t) => !t.madeFor).map((t) => t.cover?.imageUrl)]
    .filter((url): url is string => Boolean(url))
    .slice(0, 6)
  const shelves: { href: string; label: string; count: number; art: ShelfArtKind }[] = [
    { href: '/vibeapps', label: 'AI apps', count: apps.length, art: 'vibeapps' },
    ...KINDS.map(({ kind, label }) => ({ href: `/search?type=solutions&kind=${kind}`, label, count: templates.filter((t) => t.root.kind === kind).length, art: kind as ShelfArtKind })),
    { href: '/templates', label: 'All Solutions', count: templates.length, art: 'all' },
  ]
  const screens = apps.map((a) => a.cover?.imageUrl).filter((url): url is string => Boolean(url))

  // For search engines: the site and who publishes it, then every live item with its own page.
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Synergi',
      alternateName: 'Synergi, the AI marketplace',
      url: `${SITE_URL}/`,
      description: SHARE_DESCRIPTION,
      publisher: { '@type': 'Organization', name: 'Synergi', url: `${SITE_URL}/`, logo: `${SITE_URL}/synergi-icon-dark-512.png`, parentOrganization: { '@type': 'Organization', name: 'Agentivity', url: WEBSITE_URL } },
      potentialAction: { '@type': 'SearchAction', target: `${SITE_URL}/search?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'On Synergi',
      itemListElement: [
        ...apps.map((app) => ({ url: `${SITE_URL}/vibeapps/${app.id}`, name: app.name })),
        ...templates.map((template) => ({ url: `${SITE_URL}/templates/${template.id}`, name: template.name })),
      ].map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })),
    },
  ]

  return (
    <div className="mk">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <section className="mk-hero">
        <div className="mk-collage" aria-hidden="true">
          {collage.map((url, i) => <img key={url} src={url} alt="" className={`mk-collage-${i}`} />)}
        </div>
        <div className="wrap wrap--wide mk-hero-in">
          <h1>AI apps, agents and teams, <span className="mk-hand">ready to run<svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 13 C 70 4, 160 3, 297 9" /></svg></span></h1>
          <p className="mk-hero-line">Pick one, open it in Agentivity, make it yours.</p>
          <MarketSearch size="hero" />
          <p className="mk-popular">
            <span>Popular</span>
            {POPULAR.map((word) => <Link key={word} href={`/search?q=${encodeURIComponent(word)}`}>{word}</Link>)}
          </p>
        </div>
      </section>

      <section className="wrap wrap--wide mk-section" aria-labelledby="types-title">
        <div className="mk-section-head">
          <div>
            <h2 id="types-title" className="mk-section-title">Everything you can build, ready-made</h2>
            <p className="mk-section-line">Apps people talk to, and the teams, agents and automations behind them.</p>
          </div>
        </div>
        <div className="mk-shelves">
          {shelves.map((shelf) => (
            <Link key={shelf.href} href={shelf.href} className="mk-shelf-card">
              <span className="mk-shelf-card-head"><strong>{shelf.label}</strong><span>{shelf.count}</span></span>
              <span className="mk-shelf-card-pic"><ShelfArt kind={shelf.art} screens={screens} /></span>
            </Link>
          ))}
        </div>
      </section>

      {apps.length > 0 && (
        <section className="wrap wrap--wide mk-section" aria-labelledby="apps-title">
          <div className="mk-section-head">
            <div>
              <h2 id="apps-title" className="mk-section-title">AI apps, made to be talked to</h2>
              <p className="mk-section-line">Each one runs on a team of agents. Open it, try it, take its code.</p>
            </div>
            <Link className="mk-pill-link" href="/vibeapps">See all AI apps</Link>
          </div>
          <div className={`mk-stage mk-stage--${Math.min(apps.length, 3)}`}>
            {apps.slice(0, 3).map((app, i) => (
              <Link key={app.id} href={appHref(app)} className="mk-stage-card">
                <span className="mk-stage-media">
                  <AppPromo promo={app.preview} cover={app.cover} name={app.name} mode="page" priority={i < 2} />
                </span>
                <span className="mk-stage-text">
                  <strong>{app.name}</strong>
                  {i === 0 && <span className="mk-new">New</span>}
                </span>
                {app.tagline && <span className="mk-stage-line">{app.tagline}</span>}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="wrap wrap--wide mk-section" aria-labelledby="jobs-title">
        <div className="mk-section-head">
          <div>
            <h2 id="jobs-title" className="mk-section-title">Find one for your job</h2>
            <p className="mk-section-line">Apps people talk to, or the teams, agents and automations to run it yourself.</p>
          </div>
        </div>
        {jobLines.map((line) => (
          <div key={line.type} className="mk-job-line">
            <div className="mk-job-line-head">
              <h3>{line.label}</h3>
              <Link className="mk-pill-link" href={line.type === 'vibeapps' ? '/vibeapps' : '/templates'}>See all {line.label}</Link>
            </div>
            <div className={`mk-jobs${line.type === 'solutions' ? ' mk-jobs--wide' : ''}`}>
              {line.jobs.map(({ job, count, picture }) => {
                // A Solutions card says what is inside: the Solutions themselves and some of their agents.
                const solutions = line.type === 'solutions' ? templates.filter((t) => inJob(t, job)) : []
                const agents = [...new Set(solutions.flatMap((t) => agentsOf[t.id] ?? []))].filter((name) => !solutions.some((t) => t.name === name))
                // An AI apps card that holds a single app opens that app's page, as its card does on the AI apps page.
                const appsInJob = line.type === 'vibeapps' ? apps.filter((a) => inJob(a, job)) : []
                const href = appsInJob.length === 1 ? appHref(appsInJob[0]) : `/search?type=${line.type}&job=${job.slug}`
                return (
                  <Link key={job.slug} href={href} className={`mk-job${solutions.length ? ' mk-job--solutions' : ''}`}>
                    <span className="mk-job-pic">{picture && <img src={picture} alt="" loading="lazy" />}</span>
                    <span className="mk-job-body">
                      <span className="mk-job-text">
                        <strong>{job.name}</strong>
                        <span>{job.line}</span>
                      </span>
                      {solutions.length > 0 && (
                        <span className="mk-job-pills">
                          {solutions.map((t) => <span key={t.id} className="mk-pill mk-pill--solution">{t.name}<i>{kindLabel(t.root.kind)}</i></span>)}
                          {agents.slice(0, 2).map((name) => <span key={name} className="mk-pill">{name}</span>)}
                          {agents.length > 2 && <span className="mk-pill mk-pill--more">+{agents.length - 2} agents</span>}
                        </span>
                      )}
                    </span>
                    <span className="mk-job-count">{count}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      <section className="wrap wrap--wide mk-section" aria-labelledby="how-title">
        <h2 id="how-title" className="mk-section-title">From the shelf to your work in three steps</h2>
        <ol className="mk-steps">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className="mk-step-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mk-actions">
          <a className="mk-cta" href={START_URL}>Start your trial</a>
          <span className="trial-note">{TRIAL_NOTE}</span>
        </div>
      </section>

      <section className="wrap wrap--wide mk-publish" aria-labelledby="publish-title">
        <h2 id="publish-title">Built something with Agentivity? <span className="mk-serif">Put it on the shelf.</span></h2>
        <p>Publish it on Synergi: a Solution, an AI app. Everyone who comes looking for it finds it, with your name on it.</p>
        <a className="mk-cta" href={PUBLISH_URL}>Publish yours</a>
      </section>
    </div>
  )
}
