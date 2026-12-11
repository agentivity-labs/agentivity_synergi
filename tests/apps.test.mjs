// The words and addresses of the Apps' pages, on the offline fixtures.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { APP_FIXTURES } from '../src/data/app-fixtures.ts'
import { appLine, aspectOf, downloadUrl, fileNameOf, formatSize, isOwnSite, mainPromo, ratioUse, sdkLabel } from '../src/lib/apps.ts'

test('fixtures have the shape of the marketplace API for Apps', () => {
  assert.ok(APP_FIXTURES.length >= 2)
  for (const app of APP_FIXTURES) {
    assert.match(app.id, /^[a-z0-9-]{3,64}$/)
    assert.match(app.links.code, /^https:\/\//)
    assert.match(app.links.page, /^https:\/\//)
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

test('a file of the marketplace is saved, not opened, under a readable name', () => {
  const stored = 'https://abc.supabase.co/storage/v1/object/public/app-media/momentum/promo-16x9.mp4?v=1a2b3c'
  assert.equal(downloadUrl(stored, 'momentum-16x9.mp4'), `${stored}&download=momentum-16x9.mp4`)
  assert.equal(downloadUrl('https://abc.supabase.co/storage/v1/object/public/app-media/x.gif', 'x.gif'), 'https://abc.supabase.co/storage/v1/object/public/app-media/x.gif?download=x.gif')
  assert.equal(downloadUrl('https://elsewhere.example/x.gif', 'x.gif'), 'https://elsewhere.example/x.gif')
  assert.equal(fileNameOf('momentum', '9:16', 'gif'), 'momentum-9x16.gif')
  assert.equal(fileNameOf('momentum', 'cover', 'png'), 'momentum-cover.png')
})

test('the words of an App', () => {
  assert.equal(sdkLabel('react'), 'React SDK')
  assert.equal(ratioUse('9:16'), 'Shorts, Reels')
  assert.equal(aspectOf('16:9'), '16 / 9')
  assert.equal(formatSize(2_400_000), '2.3 MB')
  assert.equal(formatSize(640 * 1024), '640 KB')
  assert.equal(appLine({ tagline: null, description: 'x'.repeat(200) }).length, 140)
  assert.ok(!isOwnSite('https://www.agentivity.io/apps/momentum/'))
  assert.ok(isOwnSite('https://ledger.example.net'))
})
