'use client'

// A page shared by its address: on X, on LinkedIn (each opens its own share page), or copied.
import { useState } from 'react'
import { shareLinks } from '@/lib/apps'

interface Props {
  url: string
  /** The words that go with the link on X. */
  text: string
}

export default function ShareButtons({ url, text }: Props) {
  const [copied, setCopied] = useState(false)
  const links = shareLinks(url, text)

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy this link', url)
    }
  }

  return (
    <div className="share-row">
      <a className="btn btn--sm btn--line" href={links.x} target="_blank" rel="noopener noreferrer">Share on X</a>
      <a className="btn btn--sm btn--line" href={links.linkedin} target="_blank" rel="noopener noreferrer">Share on LinkedIn</a>
      <button type="button" className="btn btn--sm btn--line" onClick={copy} aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</button>
    </div>
  )
}
