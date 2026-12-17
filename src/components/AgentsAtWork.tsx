import type { AppTeamMember } from '@/data/app-types'

interface Props {
  /** Portraits of agents from the apps on the shelf (served by the marketplace API, never hardcoded). */
  faces: AppTeamMember[]
}

/** What a VibeApp is, as a picture on one 9-second loop: you set the goal, it goes to a team of AI agents, they run the app
 *  (each agent in turn takes a part of it, its portrait on that part), and it comes back done. CSS only, still for people
 *  who prefer less motion. */
export default function AgentsAtWork({ faces }: Props) {
  const team = faces.slice(0, 4)
  if (team.length === 0) return null
  const at = (i: number) => team[i % team.length]
  return (
    <div
      className="aw"
      role="img"
      aria-label="You set the goal, a team of AI agents receives it and runs the app for you, part by part, and it is done."
    >
      <div className="aw-st" aria-hidden="true">
        <div className="aw-vis">
          <div className="aw-you">
            <span className="aw-bub">Here&apos;s what I need…</span>
            <span className="aw-av">You</span>
          </div>
        </div>
        <span className="aw-cap">You set the goal</span>
      </div>

      <Link kind="l1" />

      <div className="aw-st" aria-hidden="true">
        <div className="aw-vis">
          <div className="aw-team">
            {team.map((m, i) => (
              // eslint-disable-next-line @next/next/no-img-element -- served by the marketplace
              <img key={`${m.name}-${i}`} src={m.imageUrl!} alt="" style={{ ['--i' as string]: i }} decoding="async" />
            ))}
          </div>
        </div>
        <span className="aw-cap">A team of AI agents</span>
      </div>

      <Link kind="l2" />

      <div className="aw-st" aria-hidden="true">
        <div className="aw-vis">
          <div className="aw-app">
            <div className="aw-top"><i /><i /><i /><u /></div>
            <div className="aw-ab">
              <div className="aw-sb"><s /><s /><s /><s /></div>
              <div className="aw-el aw-k" style={{ ['--i' as string]: 0 }}>
                <Badge m={at(0)} /><b /><em />
              </div>
              <div className="aw-el aw-k" style={{ ['--i' as string]: 1 }}>
                <Badge m={at(1)} /><b /><em />
              </div>
              <div className="aw-el" style={{ ['--i' as string]: 2 }}>
                <Badge m={at(2)} />
                <div className="aw-ch">
                  <i style={{ height: '45%' }} /><i style={{ height: '70%' }} /><i className="y" style={{ height: '58%' }} />
                  <i style={{ height: '85%' }} /><i className="y" style={{ height: '100%' }} />
                </div>
              </div>
              <div className="aw-el aw-ls" style={{ ['--i' as string]: 3 }}>
                <Badge m={at(3)} />
                <span><s /><u /></span><span><s /><u style={{ flex: 0.7 }} /></span><span><s /><u style={{ flex: 0.85 }} /></span>
              </div>
            </div>
          </div>
        </div>
        <span className="aw-cap">They run the app</span>
      </div>

      <Link kind="l3" />

      <div className="aw-st" aria-hidden="true">
        <div className="aw-vis">
          <span className="aw-done">
            <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            Done
          </span>
        </div>
        <span className="aw-cap">For you</span>
      </div>
    </div>
  )
}

function Badge({ m }: { m: AppTeamMember }) {
  // eslint-disable-next-line @next/next/no-img-element -- served by the marketplace
  return <img className="aw-badge" src={m.imageUrl!} alt="" decoding="async" />
}

/** An arrow between two steps: three chevrons that light up one after the other when the work passes. */
function Link({ kind }: { kind: 'l1' | 'l2' | 'l3' }) {
  return (
    <div className={`aw-ln aw-${kind}`} aria-hidden="true">
      {[0, 1, 2].map((j) => (
        <svg key={j} viewBox="0 0 12 20" style={{ ['--j' as string]: j }}><path d="M2 2l8 8-8 8" /></svg>
      ))}
    </div>
  )
}
