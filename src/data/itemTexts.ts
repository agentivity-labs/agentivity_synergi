import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseItemText, type ItemText } from '../lib/itemText'

// The longer texts of the items, kept with the site (src/content/items): <id>.md for a Template, app-<id>.md for an AI app.
// None for an item without its file.
const DIR = join(process.cwd(), 'src', 'content', 'items')

export async function getItemText(kind: 'template' | 'app', id: string): Promise<ItemText | undefined> {
  if (!/^[a-z0-9-]{1,64}$/.test(id)) return undefined
  try {
    return parseItemText(await readFile(join(DIR, `${kind === 'app' ? 'app-' : ''}${id}.md`), 'utf8'))
  } catch {
    return undefined
  }
}
