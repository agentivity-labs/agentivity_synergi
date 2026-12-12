import Link from 'next/link'
import type { CatalogueTemplate } from '@/data/types'
import TemplateCover from '@/components/TemplateCover'
import { cardSummary, describeCounts, kindLabel } from '@/lib/templates'

interface Props {
  template: CatalogueTemplate
  priority?: boolean
}

/** One Template on the shelf: its picture first (its line shows on it under the pointer), then its name and what it holds. */
export default function TemplateCard({ template, priority = false }: Props) {
  return (
    <article className="shot">
      <div className="shot-media">
        <TemplateCover template={template} priority={priority} />
        <p className="shot-over" aria-hidden="true">{cardSummary(template)}</p>
      </div>
      <div className="shot-meta">
        <h3 className="shot-name">
          {/* The link stretches over the whole card (see .shot-link::after). */}
          <Link href={`/templates/${template.id}`} className="shot-link">{template.name}</Link>
        </h3>
        <span className="pill">{kindLabel(template.root.kind)}</span>
      </div>
      <p className="shot-sub">{describeCounts(template.counts)} · By {template.author.name}</p>
    </article>
  )
}
