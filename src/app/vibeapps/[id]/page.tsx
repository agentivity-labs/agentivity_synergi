import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getApp, getApps } from '@/data/apps'
import AppPromo from '@/components/AppPromo'
import { SITE_URL } from '@/lib/site'
import { downloadUrl, fileNameOf, formatSize, isOwnSite, mainPromo, ratioUse, sdkLabel } from '@/lib/apps'
import { formatDate, languageName, paragraphs, truncate } from '@/lib/templates'

interface Props {
  params: Promise<{ id: string }>
}

export const revalidate = 60

// The Apps known at build time are ready at once; a newer one is rendered on its first visit, then kept as static HTML.
export async function generateStaticParams() {
  const apps = await getApps()
  return apps.map((app) => ({ id: app.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const app = await getApp(id)
  if (!app) return {}
  const description = truncate(app.tagline ? `${app.tagline} ${app.description}` : app.description, 160)
  const cover = app.media.cover && app.media.cover.imageUrl.startsWith('http') ? app.media.cover : null
  const promo = mainPromo(app.media.promo)
  return {
    title: `${app.name}: a VibeApp`,
    description,
    keywords: app.tags,
    alternates: { canonical: `/vibeapps/${app.id}` },
    openGraph: {
      type: 'article',
      title: app.name,
      description,
      url: `/vibeapps/${app.id}`,
      images: cover ? [{ url: cover.imageUrl, alt: cover.alt ?? app.name }] : undefined,
      videos: promo?.mp4 && promo.mp4.url.startsWith('http') ? [{ url: promo.mp4.url, type: 'video/mp4' }] : undefined,
    },
    twitter: { card: cover ? 'summary_large_image' : 'summary', title: app.name, description, images: cover ? [cover.imageUrl] : undefined },
  }
}

export default async function AppPage({ params }: Props) {
  const { id } = await params
  const app = await getApp(id)
  if (!app) notFound()

  const { author, links, media } = app
  const promo = mainPromo(media.promo)
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description: app.description,
    url: `${SITE_URL}/vibeapps/${app.id}`,
    applicationCategory: 'BusinessApplication',
    softwareVersion: app.version,
    license: app.codeLicense,
    keywords: app.tags.join(', '),
    dateModified: app.updatedAt,
    author: { '@type': 'Organization', name: author.name, ...(author.url ? { url: author.url } : {}) },
    sameAs: [links.page, links.code],
    ...(media.cover && media.cover.imageUrl.startsWith('http') ? { image: media.cover.imageUrl } : {}),
  }

  // What can be shared: each ratio of the animation (its MP4 and its GIF), else the cover until the animation is made.
  const shares = media.promo.flatMap((p) => [
    ...(p.mp4 ? [{ key: `${p.ratio}-mp4`, ratio: p.ratio, label: `${p.ratio} · MP4`, use: ratioUse(p.ratio), url: p.mp4.url, bytes: p.mp4.bytes, file: fileNameOf(app.id, p.ratio, 'mp4') }] : []),
    ...(p.gif ? [{ key: `${p.ratio}-gif`, ratio: p.ratio, label: `${p.ratio} · GIF`, use: ratioUse(p.ratio), url: p.gif.url, bytes: p.gif.bytes, file: fileNameOf(app.id, p.ratio, 'gif') }] : []),
  ])
  const coverExtension = media.cover?.imageUrl.match(/\.(png|jpe?g|webp)(?:\?|$)/)?.[1] ?? 'png'

  return (
    <article className="app-detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />

      {/* The showroom: the App's promo card large, in its own format, on a dark stage, with what to do next. */}
      <section className="app-show">
        <div className="wrap wrap--wide">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/vibeapps">VibeApps</Link><span aria-hidden="true">/</span><span>{app.name}</span></nav>
          <header className="app-show-head">
            <div className="app-show-title">
              <p className="detail-kicker">
                <span className="pill pill--yellow">VibeApp</span>
                <span>{sdkLabel(app.sdk)} · {app.codeLicense} · By {author.name}</span>
              </p>
              <h1>{app.name}</h1>
              {app.tagline && <p className="detail-lead">{app.tagline}</p>}
            </div>
            <div className="app-actions">
              {app.template && (
                <Link className="btn btn--yellow" href={`/templates/${app.template.id}`}>Use the Template</Link>
              )}
              <a className="btn btn--white" href={links.code} target="_blank" rel="noopener noreferrer">See the code</a>
              <a className="btn btn--ghost" href={links.page} {...(isOwnSite(links.page) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>See the page</a>
              {links.demo && <a className="btn btn--ghost" href={links.demo} target="_blank" rel="noopener noreferrer">Try the demo</a>}
            </div>
          </header>
          <div className="app-stage">
            <AppPromo promo={promo} cover={media.cover} name={app.name} mode="page" priority />
          </div>
        </div>
      </section>

      <div className="wrap detail">
      <div className="detail-layout">
        <div className="detail-main">
          <section aria-labelledby="about-title">
            <h2 className="h3" id="about-title">What it does</h2>
            <div className="prose">
              {paragraphs(app.description).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            {app.tags.length > 0 && (
              <ul className="tags" aria-label="Tags">
                {app.tags.map((tag) => <li key={tag} className="tag">{tag}</li>)}
              </ul>
            )}
          </section>

          {media.screenshots.length > 0 && (
            <section aria-labelledby="screens-title">
              <h2 className="h3" id="screens-title">Screens</h2>
              <ul className="app-shots">
                {media.screenshots.map((shot, index) => (
                  <li key={`${index}-${shot.imageUrl}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- served by the marketplace */}
                    <img src={shot.imageUrl} alt={shot.alt ?? `${app.name}, screen ${index + 1}`} width={shot.width ?? undefined} height={shot.height ?? undefined} loading="lazy" decoding="async" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="share-title">
            <h2 className="h3" id="share-title">Share it</h2>
            <p className="hint">
              {shares.length > 0 ? 'The animation in each format, ready to post.' : 'Its picture, ready to post.'}
            </p>
            <ul className="app-share">
              {shares.map((share) => (
                <li key={share.key}>
                  <span className="app-share-what"><strong>{share.label}</strong><span>{share.use} · {formatSize(share.bytes)}</span></span>
                  <a className="btn btn--sm btn--line" href={downloadUrl(share.url, share.file)} download={share.file}>Download</a>
                </li>
              ))}
              {media.cover && (
                <li>
                  <span className="app-share-what"><strong>Picture · {coverExtension.toUpperCase()}</strong><span>Any post</span></span>
                  <a className="btn btn--sm btn--line" href={downloadUrl(media.cover.imageUrl, fileNameOf(app.id, 'cover', coverExtension))} download={fileNameOf(app.id, 'cover', coverExtension)}>
                    Download
                  </a>
                </li>
              )}
            </ul>
          </section>
        </div>

        <aside className="detail-side" aria-label="How it is made">
          {app.template && (
            <div className="side-card side-card--navy">
              <h2 className="side-title">Built on a Template</h2>
              <p className="side-how">
                <strong>{app.template.name}.</strong> {app.template.tagline ?? 'The agents behind the app, ready to import in the Studio.'}
              </p>
              <Link className="btn btn--yellow btn--block" href={`/templates/${app.template.id}`}>Use the Template</Link>
            </div>
          )}

          <div className="side-card">
            <h2 className="side-title">Details</h2>
            <dl className="facts">
              <div><dt>Built with</dt><dd>{sdkLabel(app.sdk)}</dd></div>
              <div><dt>Code licence</dt><dd>{app.codeLicense}</dd></div>
              <div><dt>Version</dt><dd>{app.version}</dd></div>
              <div><dt>Language</dt><dd>{languageName(app.language)}</dd></div>
              {formatDate(app.updatedAt) && <div><dt>Updated</dt><dd>{formatDate(app.updatedAt)}</dd></div>}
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
      </div>
    </article>
  )
}
