import type { Metadata } from 'next'
import { getAgentNames, getTemplates } from '@/data/registry'
import Catalogue from '@/components/Catalogue'
import { TRIAL_NOTE, WEBSITE_URL } from '@/lib/site'

const STEPS = [
  { title: 'Pick a Template', body: 'Each one is a complete Solution: a team, an automation or an agent, with everything it needs.' },
  { title: 'Download the file', body: 'One file carries everything. No account is needed to download it.' },
  { title: 'Import it in the Studio', body: 'In the Agentivity Studio, open Templates, then Import from file. Then make it yours.' },
]

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Solutions: ready-made AI teams, agents and automations',
  description: 'Ready-made AI Solutions by Agentivity. Each Template is a complete Solution in one file: its team or automation, its agents and its data tables.',
  alternates: { canonical: '/templates' },
}

// The Templates' shelf: one line to say what they are, then the catalogue straight away, how to use one, and the way to the Studio.
export default async function TemplatesPage() {
  const templates = await getTemplates()
  const agentsOf = await getAgentNames(templates)

  return (
    <>
      <section className="wrap wrap--wide store-intro">
        <div className="store-intro-text">
          <h1>Ready-made AI Solutions. <span>Import one, make it yours.</span></h1>
          <p>A Template is a complete Solution in one file. Download it, import it in the Studio, and adapt it to the way you work.</p>
        </div>
        <div className="store-intro-links">
          <a className="text-link" href="#how">How to use one</a>
          <a className="text-link" href={`${WEBSITE_URL}/how-it-works`}>See how Agentivity works</a>
        </div>
      </section>

      <section className="wrap wrap--wide store-shelf" id="catalogue" aria-label="Templates">
        <Catalogue templates={templates} agentsOf={agentsOf} />
      </section>

      <section className="wrap wrap--wide store-how" id="how" aria-labelledby="how-title">
        <h2 id="how-title">How to use one: three steps, no code.</h2>
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="steps-n" aria-hidden="true">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap wrap--wide" aria-labelledby="cta-title">
        <div className="store-cta">
          <div>
            <h2 id="cta-title">No Studio yet? Start today.</h2>
            <p>Try it in the cloud, or install the Community edition on your own server. <span className="trial-note">{TRIAL_NOTE}</span></p>
          </div>
          <div className="store-cta-actions">
            <a className="btn btn--yellow" href={`${WEBSITE_URL}/start`}>Build your first team</a>
            <a className="btn btn--ghost" href={`${WEBSITE_URL}/community`}>Install Community</a>
            <a className="btn btn--ghost" href={`${WEBSITE_URL}/pricing`}>See the editions</a>
          </div>
        </div>
      </section>
    </>
  )
}
