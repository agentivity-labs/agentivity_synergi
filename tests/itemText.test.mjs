// Run with `npm test`. The items' longer texts: their front matter, subheads, steps and bold parts.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { parseItemText, runs } from '../src/lib/itemText.ts'

test('a text is read into its front matter and blocks', () => {
  const text = parseItemText('---\nid: demo\nkind: Team\ntitle: "A title: here"\ndescription: "One line."\n---\n\n### Who it is for\nSome people,\non two lines.\n\n### What it does\n1. The **Lead** asks.\n2. The others work.\n')
  assert.deepEqual(text.meta, { id: 'demo', kind: 'Team', title: 'A title: here', description: 'One line.' })
  assert.deepEqual(text.blocks, [
    { type: 'heading', text: 'Who it is for' },
    { type: 'paragraph', text: 'Some people, on two lines.' },
    { type: 'heading', text: 'What it does' },
    { type: 'list', items: ['The **Lead** asks.', 'The others work.'] },
  ])
  assert.deepEqual(runs('The **Lead** asks.'), [{ text: 'The ', bold: false }, { text: 'Lead', bold: true }, { text: ' asks.', bold: false }])
})

test('every item text has its id, a title of 60 characters or fewer and a description of 155 or fewer', () => {
  const dir = new URL('../src/content/items/', import.meta.url)
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    const { meta, blocks } = parseItemText(readFileSync(new URL(file, dir), 'utf8'))
    assert.equal(file.replace(/^app-/, '').replace(/\.md$/, ''), meta.id, file)
    assert.ok(meta.title && meta.title.length <= 60, `${file} title`)
    assert.ok(meta.description && meta.description.length <= 155, `${file} description`)
    assert.ok(blocks.length > 0, file)
  }
})
