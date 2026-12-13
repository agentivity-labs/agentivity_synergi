import { WEBSITE_URL } from '@/lib/site'

/** What each shelf of the home shows: drawn from what it holds, never a picture cropped out of another format. */
export type ShelfArtKind = 'vibeapps' | 'team' | 'agent' | 'workflow' | 'all'

// The agents' portraits made for the VibeApps (Trip Agency, Momentum), served by the website.
const face = (path: string) => `${WEBSITE_URL}/media/apps/${path}.webp`
const TEAM = [
  { src: face('trip-agency/team/flights'), role: 'Flights' },
  { src: face('momentum/coaches/training'), role: 'Training' },
  { src: face('trip-agency/team/hotels'), role: 'Hotels' },
  { src: face('momentum/coaches/nutrition'), role: 'Nutrition' },
  { src: face('trip-agency/team/trip-manager'), role: 'Manager' },
  { src: face('trip-agency/team/dining'), role: 'Dining' },
  { src: face('trip-agency/team/budget'), role: 'Budget' },
  { src: face('momentum/coaches/head'), role: 'Head coach' },
  { src: face('trip-agency/team/activities'), role: 'Activities' },
]
const AGENT = { src: face('trip-agency/team/trip-manager'), role: 'Trip manager' }
const APPROVER = face('trip-agency/team/documents')

function Faces({ count }: { count: number }) {
  return (
    <span className={`sa-faces sa-faces--${count}`}>
      {TEAM.slice(0, count).map((f, i) => (
        <span key={f.src} className={`sa-face sa-face--c${i % 4}`}>
          <img src={f.src} alt="" loading="lazy" />
          {count > 4 && <span>{f.role}</span>}
        </span>
      ))}
    </span>
  )
}

function Chain({ small = false }: { small?: boolean }) {
  const steps = [
    { label: 'New request', icon: <path d="M13 2 4 14h7l-1 8 9-12h-7z" /> },
    { label: 'Check it', icon: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></> },
    { label: 'Approve', face: APPROVER },
    { label: 'Done', icon: <path d="m5 12 5 5 9-10" /> },
  ]
  return (
    <span className={`sa-chain${small ? ' sa-chain--small' : ''}`}>
      {steps.map((step) => (
        <span key={step.label} className="sa-step">
          <span className="sa-step-dot">
            {step.face ? <img src={step.face} alt="" loading="lazy" /> : <svg viewBox="0 0 24 24" aria-hidden="true">{step.icon}</svg>}
          </span>
          {!small && <span className="sa-step-label">{step.label}</span>}
        </span>
      ))}
    </span>
  )
}

export default function ShelfArt({ kind, screens = [] }: { kind: ShelfArtKind; screens?: string[] }) {
  if (kind === 'team') return <span className="sa"><Faces count={9} /></span>
  if (kind === 'agent') {
    return (
      <span className="sa sa--agent">
        <img src={AGENT.src} alt="" loading="lazy" />
        <span className="sa-tag">{AGENT.role}</span>
      </span>
    )
  }
  if (kind === 'workflow') return <span className="sa"><Chain /></span>
  if (kind === 'vibeapps') {
    return (
      <span className="sa sa--apps">
        {screens.slice(0, 2).reverse().map((src, i, all) => (
          <span key={src} className={`sa-screen${i === all.length - 1 ? ' sa-screen--front' : ''}`}><img src={src} alt="" loading="lazy" /></span>
        ))}
      </span>
    )
  }
  return (
    <span className="sa sa--all">
      <span className="sa-mini sa-mini--0"><Faces count={4} /></span>
      <span className="sa-mini sa-mini--1"><img src={AGENT.src} alt="" loading="lazy" /></span>
      <span className="sa-mini sa-mini--2"><Chain small /></span>
    </span>
  )
}
