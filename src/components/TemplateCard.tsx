import Link from 'next/link'
import type { CatalogueTemplate } from '@/data/types'
import TemplateCover from '@/components/TemplateCover'
import { cardSummary, describeCounts, kindLabel, madeForTip } from '@/lib/templates'
import AppsIcon from '@/components/AppsIcon'

interface Props {
  template: CatalogueTemplate
  /** Its agents by name, when known: shown as pills. */
  agents?: string[]
  priority?: boolean
}

/** One Solution, the same card as the home's: landscape, its picture tilted under a light veil, then its name, its line and
 *  what it holds as pills (a few agents by name, then the rest of its content). */
export default function TemplateCard({ template, agents = [], priority = false }: Props) {
  const named = agents.filter((name) => name !== template.name)
  // The rest of its content, without what the kind label already says ("1 automation" on an automation) or the agents already named.
  const own = `1 ${kindLabel(template.root.kind).toLowerCase()}`
  const rest = describeCounts(template.counts).split(' · ').filter((part) => part && part !== own && !(named.length > 0 && / agents?$/.test(part)))
  return (
    <Link href={`/templates/${template.id}`} className="mk-job mk-job--solutions">
      <span className="mk-job-pic">
        <TemplateCover template={template} priority={priority} />
        {template.madeFor && <span className="made-for-badge" title={madeForTip(template.madeFor.app)}><AppsIcon />For VibeApps</span>}
      </span>
      <span className="mk-job-body">
        <span className="mk-job-text">
          <strong>{template.name}</strong>
          <span>{cardSummary(template, 90)}</span>
        </span>
        <span className="mk-job-pills">
          {named.slice(0, 2).map((name) => <span key={name} className="mk-pill">{name}</span>)}
          {named.length > 2 && <span className="mk-pill mk-pill--more">+{named.length - 2} agents</span>}
          {rest.map((part) => <span key={part} className="mk-pill mk-pill--more">{part}</span>)}
        </span>
      </span>
      <span className="mk-job-count mk-job-kind">{kindLabel(template.root.kind)}</span>
    </Link>
  )
}
