import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getTemplate, getTemplates } from '@/data/registry'
import { getApps, getAppsBuiltOn } from '@/data/apps'
import WarnIcon from '@/components/WarnIcon'
import { appHref } from '@/lib/apps'
import TemplateCover from '@/components/TemplateCover'
import TemplateGraph from '@/components/TemplateGraph'
import ItemTextBlock from '@/components/ItemTextBlock'
import { getItemText } from '@/data/itemTexts'
import { SITE_URL, WEBSITE_URL } from '@/lib/site'
import { contentIndent, describeCounts, describeRequirements, formatBytes, formatDate, kindLabel, languageName, paragraphs, truncate } from '@/lib/templates'

interface Props {
  params: Promise<{ id: string }>
}

export const revalidate = 60

// The Templates known at build time are ready at once; a newer one is rendered on its first visit, then kept as static HTML.
export async function generateStaticParams() {
  const templates = await getTemplates()
  return templates.map((template) => ({ id: template.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const template = await getTemplate(id)
  if (!template) return {}
  // The item's own title and description when it has its longer text; otherwise from its record.
  const text = await getItemText('template', template.id)
  const description = text?.meta.description || truncate(template.tagline ? `${template.tagline} ${template.description}` : template.description, 160)
  // The Open Graph picture is the cover itself, served by the marketplace. Fixture covers are inline pictures: not shareable.
  const image = template.cover && template.cover.imageUrl.startsWith('http') ? [{ url: template.cover.imageUrl, alt: template.cover.alt ?? template.name }] : undefined
  return {
    title: text?.meta.title ? text.meta.title : `${template.name} — ${kindLabel(template.root.kind)} template`,
    description,
    keywords: template.tags,
    alternates: { canonical: `/templates/${template.id}` },
    openGraph: { type: 'article', title: template.name, description, url: `/templates/${template.id}`, images: image },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: template.name, description, images: image?.map((entry) => entry.url) },
  }
}

const ROOT_HEADING: Record<string, string> = {
  team: 'The team at a glance',
  workflow: 'The automation at a glance',
  agent: 'The agent at a glance',
}

export default async function TemplatePage({ params }: Props) {
  const { id } = await params
  const template = await getTemplate(id)
  if (!template) notFound()

  const requirements = describeRequirements(template.requires)
  const text = await getItemText('template', template.id)
  // The VibeApps built on it: a link to each (a VibeApp is not a Template; its page is under /vibeapps). None when the list cannot be read.
  const builtOn = await getAppsBuiltOn(template.id).catch(() => [])
  // Made for an app: it works only with that app, so the page says so before anything else, and links to the app.
  const madeFor = template.madeFor ?? null
  const madeForApp = madeFor ? (await getApps().catch(() => [])).find((app) => app.name === madeFor.app) : undefined
  const madeForHref = madeForApp ? appHref(madeForApp) : '/vibeapps'
  const { author } = template
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: template.name,
    description: template.description,
    url: `${SITE_URL}/templates/${template.id}`,
    inLanguage: template.language,
    version: template.version,
    keywords: template.tags.join(', '),
    dateModified: template.updatedAt,
    author: { '@type': 'Organization', name: author.name, ...(author.url ? { url: author.url } : {}) },
    ...(template.cover && template.cover.imageUrl.startsWith('http') ? { image: template.cover.imageUrl } : {}),
    ...(template.license ? { license: template.license } : {}),
  }

  return (
    <article className="wrap detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />

      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/templates">Solutions</Link><span aria-hidden="true">/</span><span>{template.name}</span></nav>

      <header className="detail-head">
        <p className="detail-kicker">
          <span className="pill pill--navy">{kindLabel(template.root.kind)}</span>
          <span>{describeCounts(template.counts)}</span>
        </p>
        <h1>{template.name}</h1>
        {/* Without a tagline the description speaks for itself, further down. */}
        {template.tagline && <p className="detail-lead">{template.tagline}</p>}
      </header>

      {madeFor && (
        <div className="made-for" role="alert">
          <span className="made-for-ic"><WarnIcon /></span>
          <div>
            <p className="made-for-title">Works only with the {madeFor.app} app</p>
            <p>
              It reads data the app gives it (who it works for, what it works on). Imported alone, it runs on demo values: enough
              to see how it is built, not to use it. To use it, run the app.
            </p>
            <Link className="made-for-link" href={madeForHref}>See the {madeFor.app} app →</Link>
          </div>
        </div>
      )}

      <div className="detail-layout">
        <div className="detail-main">
          <TemplateCover template={template} priority />

          <section aria-labelledby="graph-title">
            <h2 className="h3" id="graph-title">{ROOT_HEADING[template.root.kind] ?? 'At a glance'}</h2>
            <p className="hint">
              {template.root.kind === 'team' ? 'Drag to move, scroll or pinch to zoom.' : 'The view follows the steps as they run. Drag to move, scroll or pinch to zoom.'}
            </p>
            <TemplateGraph
              src={template.rootUrl}
              source={template.rootSource}
              label={`Interactive diagram of ${template.name}`}
              interactive
              autoplay
              camera={template.root.kind === 'team' ? 'fit' : 'follow'}
            />
          </section>

          <section aria-labelledby="about-title">
            <h2 className="h3" id="about-title">What it does</h2>
            <div className="prose">
              {paragraphs(template.description).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            {template.tags.length > 0 && (
              <ul className="tags tags--links" aria-label="Tags">
                {template.tags.map((tag) => (
                  <li key={tag}><Link className="tag" href={`/?tag=${encodeURIComponent(tag)}#catalogue`}>{tag}</Link></li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="contents-title">
            <details className="contents" open>
              <summary>
                <h2 className="h3" id="contents-title">What is inside</h2>
                <span className="contents-count">{template.contents.length} {template.contents.length === 1 ? 'item' : 'items'}</span>
              </summary>
              <ul className="contents-list">
                {template.contents.map((item) => (
                  <li key={item.id} style={{ paddingLeft: `${contentIndent(item) * 22}px` }}>
                    <span className="pill">{kindLabel(item.kind)}</span>
                    <span className="contents-text">
                      <strong>{item.name}</strong>
                      {item.role && <span>{item.role}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          </section>

          {text && <ItemTextBlock text={text} name={template.name} />}
        </div>

        <aside className="detail-side" aria-label="Download and details">
          <div className="side-card side-card--navy">
            {madeFor && <p className="side-warn"><WarnIcon />Works only with the {madeFor.app} app.</p>}
            {template.fileUrl ? (
              <a className="btn btn--yellow btn--block" href={template.fileUrl} download={`${template.id}.template.json`}>
                Download
              </a>
            ) : (
              <p className="side-note">Offline fixtures: there is no file to download.</p>
            )}
            <p className="side-how"><strong>How to use it.</strong> In the Studio: Templates &gt; Import from file. Everything in the Template is created as your own copy.</p>
            <p className="side-meta">One file · {formatBytes(template.sizeBytes)}</p>
          </div>

          {builtOn.length > 0 && !madeFor && (
            <div className="side-card">
              <h2 className="side-title">{builtOn.length === 1 ? 'An AI app built on it' : 'AI apps built on it'}</h2>
              <ul className="side-list">
                {builtOn.map((app) => (
                  <li key={app.id}><Link className="text-link" href={appHref(app)}>{app.name}</Link>{app.tagline ? ` · ${app.tagline}` : ''}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="side-card">
            <h2 className="side-title">What you need</h2>
            {requirements.length === 0 ? (
              <p>Nothing besides the Agentivity Studio.</p>
            ) : (
              <ul className="side-list">
                <li>The Agentivity Studio</li>
                {requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
              </ul>
            )}
            <a className="text-link" href={`${WEBSITE_URL}/start`}>No Studio yet? Start your trial</a>
          </div>

          <div className="side-card">
            <h2 className="side-title">Details</h2>
            <dl className="facts">
              <div><dt>Version</dt><dd>{template.version}</dd></div>
              <div><dt>Language</dt><dd>{languageName(template.language)}</dd></div>
              {template.license && <div><dt>Licence</dt><dd>{template.license}</dd></div>}
              {formatDate(template.updatedAt) && <div><dt>Updated</dt><dd>{formatDate(template.updatedAt)}</dd></div>}
            </dl>
          </div>

          <div className="side-card">
            <h2 className="side-title">Author</h2>
            <div className="author">
              {author.avatarUrl && (
                // eslint-disable-next-line @next/next/no-img-element -- served by the marketplace
                <img className="author-avatar" src={author.avatarUrl} alt="" width={48} height={48} loading="lazy" />
              )}
              <div>
                {author.url ? (
                  <a className="author-name text-link" href={author.url} target="_blank" rel="noopener noreferrer">{author.name}</a>
                ) : (
                  <p className="author-name">{author.name}</p>
                )}
                {author.bio && <p className="author-bio">{author.bio}</p>}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </article>
  )
}
