'use client'

import { useEffect, useRef, useState } from 'react'
import type { AppPicture, AppPromo as Promo } from '@/data/app-types'
import { aspectOf } from '@/lib/apps'

interface Props {
  promo: Promo | null
  cover: AppPicture | null
  name: string
  /** On a card: still until the pointer is on it. On the App's page: playing from the start. */
  mode: 'card' | 'page'
  priority?: boolean
}

/**
 * The animation of an App: its MP4 in a loop, muted, with its first picture until it plays; its GIF where there is no MP4; its cover
 * when it has no animation yet. People who asked their system for less motion get the still picture, and can start it themselves.
 */
export default function AppPromo({ promo, cover, name, mode, priority = false }: Props) {
  const video = useRef<HTMLVideoElement>(null)
  const [reduced, setReduced] = useState(false)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)
    const onChange = () => setReduced(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const playing = mode === 'page' ? !reduced : hover && !reduced
  useEffect(() => {
    const element = video.current
    if (!element) return
    if (playing) void element.play().catch(() => {})
    else element.pause()
  }, [playing])

  const still = promo?.posterUrl ?? cover?.imageUrl ?? null
  const ratio = promo ? aspectOf(promo.ratio) : '3 / 2'
  const alt = cover?.alt?.trim() || name

  return (
    <div className="app-promo" style={{ aspectRatio: ratio }} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
      {promo?.mp4 ? (
        <video
          ref={video}
          src={promo.mp4.url}
          poster={still ?? undefined}
          muted
          loop
          playsInline
          preload={mode === 'page' ? 'auto' : 'none'}
          controls={mode === 'page' && reduced}
          aria-label={`Animation of ${name}`}
        />
      ) : promo?.gif && (playing || !still) ? (
        // eslint-disable-next-line @next/next/no-img-element -- served by the marketplace
        <img src={promo.gif.url} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />
      ) : still ? (
        // eslint-disable-next-line @next/next/no-img-element -- served by the marketplace
        <img src={still} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <div className="app-promo-empty" aria-hidden="true" />
      )}
      {promo && mode === 'card' && <span className="app-promo-badge" aria-hidden="true">▶</span>}
    </div>
  )
}
