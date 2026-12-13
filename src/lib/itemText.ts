// The longer text of an item (src/content/items/<id>.md): who it is for, what it does, an example, what a person decides, how to
// make it yours. A small Markdown: a front matter (id, kind, title, description), "### " subheads, numbered lists, paragraphs and
// **bold**. Pure: tested alone; the page reads the file.

export interface ItemTextMeta { id: string; kind: string; title: string; description: string }
export type ItemBlock = { type: 'heading'; text: string } | { type: 'paragraph'; text: string } | { type: 'list'; items: string[] }
export interface ItemText { meta: ItemTextMeta; blocks: ItemBlock[] }

/** A run of text with its **bold** parts. */
export type Run = { text: string; bold: boolean }
export const runs = (text: string): Run[] =>
  text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((part) => (part.startsWith('**') && part.endsWith('**') ? { text: part.slice(2, -2), bold: true } : { text: part, bold: false }))

export function parseItemText(source: string): ItemText {
  const text = source.replace(/\r\n/g, '\n')
  const front = /^---\n([\s\S]*?)\n---\n?/.exec(text)
  const meta: Record<string, string> = {}
  for (const line of (front?.[1] ?? '').split('\n')) {
    const m = /^(\w+):\s*(.*)$/.exec(line)
    if (m) meta[m[1]] = m[2].trim().replace(/^"(.*)"$/, '$1')
  }
  const blocks: ItemBlock[] = []
  let paragraph: string[] = []
  const flush = () => { if (paragraph.length) blocks.push({ type: 'paragraph', text: paragraph.join(' ') }); paragraph = [] }
  for (const raw of text.slice(front ? front[0].length : 0).split('\n')) {
    const line = raw.trim()
    const item = /^\d+\.\s+(.*)$/.exec(line)
    if (!line) flush()
    else if (line.startsWith('### ')) { flush(); blocks.push({ type: 'heading', text: line.slice(4).trim() }) }
    else if (item) {
      flush()
      const last = blocks[blocks.length - 1]
      if (last?.type === 'list') last.items.push(item[1])
      else blocks.push({ type: 'list', items: [item[1]] })
    } else paragraph.push(line)
  }
  flush()
  return { meta: { id: meta.id ?? '', kind: meta.kind ?? '', title: meta.title ?? '', description: meta.description ?? '' }, blocks }
}
