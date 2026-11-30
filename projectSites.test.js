import { expect, test } from 'bun:test'
import './mortarUi.js'
import './plural.js'
import './settings.js'
import './listingMarks.js'
import './projectSites.js'

const { curseforge, vsmoddb } = globalThis.mortarProjectSites
const link = (href, textContent = '') => ({ href, textContent })

test('only the site own Install anchor is picked up', () => {
  const origin = 'https://www.curseforge.com'
  const target = (href) => ({ closest: () => ({ href }) })
  const install = `${origin}/sims4/c/s/install/5`
  expect(globalThis.mortarProjectInstallAnchor(curseforge, target(install), origin)).toBe(install)
  expect(globalThis.mortarProjectInstallAnchor(vsmoddb, target(install), origin)).toBeUndefined()
  expect(
    globalThis.mortarProjectInstallAnchor(curseforge, { closest: () => null }, origin),
  ).toBeUndefined()
})

test('the overlay names a connection problem or the profile, else nothing', () => {
  const ok = { protocol: 3, state: 'ready', connected: true }
  expect(globalThis.mortarProjectOverlay(ok, undefined, true)).toBe('In Mortar profile')
  expect(globalThis.mortarProjectOverlay(ok, undefined, false)).toBeUndefined()
  expect(
    globalThis.mortarProjectOverlay({ protocol: 3, state: 'notRunning' }, undefined, true),
  ).toBe("Mortar isn't running")
})

test('unparseable listing hrefs are ignored and an Install URL without a file id is not resolved', async () => {
  expect(curseforge.listingKeys(link('http://['))).toEqual([])
  expect(vsmoddb.listingKeys(link('not a url'))).toEqual([])
  const fetchText = () => {
    throw new Error('HTML is not fetched when the path has no file id')
  }
  expect(
    await curseforge.resolveLink('https://www.curseforge.com/sims4/create-a-sim/x', fetchText),
  ).toBeUndefined()
  expect(await curseforge.resolveLink('not a url', fetchText)).toBeUndefined()
})
