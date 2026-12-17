// The words and addresses of the Apps' pages, on the offline fixtures.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { APP_FIXTURES } from '../src/data/app-fixtures.ts'
import { appHref, appLine, aspectOf, isOwnSite, mainPromo, sdkLabel, shareLinks, shareUrl, teamFaces, teamLabel } from '../src/lib/apps.ts'

test('fixtures have the shape of the marketplace API for Apps', () => {
  assert.ok(APP_FIXTURES.length >= 2)
  for (const app of APP_FIXTURES) {
    assert.match(app.id, /^[a-z0-9-]{3,64}$/)
    assert.match(app.links.code, /^https:\/\//)
    if (app.links.page !== null) assert.match(app.links.page, /^https:\/\//)
    assert.ok(['react', 'flutter', 'other'].includes(app.sdk))
    assert.ok(app.codeLicense.length > 0)
  }
  assert.ok(APP_FIXTURES.some((app) => app.media.promo.length === 0), 'one App has no animation yet')
  assert.ok(APP_FIXTURES.some((app) => app.template === null), 'one App is built on no Template')
})

test('the promo shown first is the 16:9 one, else the first there is', () => {
  const ledger = APP_FIXTURES.find((app) => app.id === 'example-ledger')
  assert.equal(mainPromo(ledger.media.promo).ratio, '16:9')
  assert.equal(mainPromo(ledger.media.promo.filter((p) => p.ratio !== '16:9')).ratio, '1:1')
  assert.equal(mainPromo([]), null)
})

test('a page is shared on X and LinkedIn by its address', () => {
  const links = shareLinks('https://synergi.agentivity.io/vibeapps/momentum', 'Momentum: five coaches & one plan')
  assert.equal(links.x, 'https://x.com/intent/post?text=Momentum%3A%20five%20coaches%20%26%20one%20plan&url=https%3A%2F%2Fsynergi.agentivity.io%2Fvibeapps%2Fmomentum')
  assert.equal(links.linkedin, 'https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fsynergi.agentivity.io%2Fvibeapps%2Fmomentum')
})

test('the words of an App', () => {
  assert.equal(sdkLabel('react'), 'React SDK')
  assert.equal(aspectOf('16:9'), '16 / 9')
  assert.equal(appLine({ tagline: null, description: 'x'.repeat(200) }).length, 140)
  assert.ok(!isOwnSite('https://www.agentivity.io/apps/momentum/'))
  assert.ok(isOwnSite('https://ledger.example.net'))
})

test("an App is shared by its page on agentivity.io, by its sheet when its page is on its author's site", () => {
  const sheet = 'https://synergi.agentivity.io/vibeapps/momentum'
  assert.equal(shareUrl('https://www.agentivity.io/apps/momentum/', sheet), 'https://www.agentivity.io/apps/momentum/')
  assert.equal(shareUrl('https://ledger.example.net', sheet), sheet)
  assert.equal(shareUrl(null, sheet), sheet)
})

test('a VibeApp leads to its page whenever it has one, to its sheet here otherwise', () => {
  assert.equal(appHref({ id: 'momentum', links: { page: 'https://www.agentivity.io/apps/momentum/' } }), 'https://www.agentivity.io/apps/momentum/')
  assert.equal(appHref({ id: 'ledger', links: { page: 'https://ledger.example.net' } }), 'https://ledger.example.net')
  assert.equal(appHref({ id: 'ledger', links: { page: null } }), '/vibeapps/ledger')
})

test('a team chip says how many agents, in the noun the publisher chose', () => {
  assert.equal(teamLabel({ count: 13, noun: 'agents' }), '13 AI agents')
  assert.equal(teamLabel({ count: 5, noun: 'coaches' }), '5 AI coaches')
  assert.equal(teamLabel({ count: 1, noun: 'agents' }), '1 AI agent')
  assert.equal(teamLabel({ count: 3, noun: '' }), '3 AI agents')
})

test('a card shows the lead first, at most five portraits, and counts every other agent in the +N', () => {
  const team = APP_FIXTURES[0].team
  const { shown, more } = teamFaces(team)
  assert.equal(shown[0].name, 'Head Coach')
  assert.equal(shown.length, 3) // the member without a portrait is not shown
  assert.equal(more, 4) // count 7, 3 shown
  const big = { count: 13, noun: 'agents', lead: null, members: Array.from({ length: 9 }, (_, i) => ({ name: `A${i}`, role: null, imageUrl: 'x' })) }
  assert.deepEqual([teamFaces(big).shown.length, teamFaces(big).more], [5, 8])
})
