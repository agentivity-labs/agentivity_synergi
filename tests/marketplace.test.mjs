// One search over Solutions and VibeApps, and the jobs the marketplace is browsed by.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { JOBS, inJob, jobOf, searchAll, searchType } from '../src/lib/marketplace.ts'

const template = (id, kind, tags, name = id) => ({ id, name, tagline: null, description: '', tags, language: 'en', root: { kind, id, name } })
const app = (id, tags, name = id) => ({ id, name, tagline: null, description: '', tags })

const templates = [template('invoice-clerk', 'agent', ['finance'], 'Invoice Clerk'), template('cv-screening', 'workflow', ['hr'], 'CV Screening')]
const apps = [app('trip-agency', ['travel'], 'Trip Agency'), app('momentum', ['fitness'], 'Momentum')]

test('a search looks in both shelves, or in the one asked for', () => {
  assert.deepEqual(searchAll(templates, apps, { q: '', type: 'all' }).solutions.length, 2)
  assert.deepEqual(searchAll(templates, apps, { q: '', type: 'all' }).vibeapps.length, 2)
  assert.deepEqual(searchAll(templates, apps, { q: '', type: 'solutions' }).vibeapps, [])
  assert.deepEqual(searchAll(templates, apps, { q: '', type: 'vibeapps' }).solutions, [])
  assert.deepEqual(searchAll(templates, apps, { q: 'trip', type: 'all' }).vibeapps.map((a) => a.id), ['trip-agency'])
  assert.deepEqual(searchAll(templates, apps, { q: 'invoice', type: 'all' }).solutions.map((t) => t.id), ['invoice-clerk'])
})

test('a job and a kind narrow the search; a kind leaves only Solutions', () => {
  assert.deepEqual(searchAll(templates, apps, { q: '', type: 'all', job: 'health' }).vibeapps.map((a) => a.id), ['momentum'])
  const agents = searchAll(templates, apps, { q: '', type: 'all', kind: 'agent' })
  assert.deepEqual(agents.solutions.map((t) => t.id), ['invoice-clerk'])
  assert.deepEqual(agents.vibeapps, [])
})

test('the jobs are found by tags, and an unknown type means everything', () => {
  assert.ok(inJob({ tags: ['procurement'] }, jobOf('finance')))
  assert.ok(!inJob({ tags: ['travel'] }, jobOf('finance')))
  assert.equal(new Set(JOBS.map((j) => j.slug)).size, JOBS.length)
  assert.equal(searchType('nope'), 'all')
})
