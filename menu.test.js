import { describe, expect, test } from 'bun:test'
import './modPanel.js'
import './plural.js'
import './mortarUi.js'
import './menu.js'

const sections = (...args) => globalThis.mortarBuildSections(...args)
const labels = (data) => sections(data).map((section) => section.label)

describe('mortarBuildSections', () => {
  test('shows This mod, Updates, Other profiles, Required by, and Problems only with content', () => {
    const empty = {
      connected: true,
      kind: 'mod',
      profileName: '',
      installed: false,
    }
    expect(labels(empty)).toEqual([])

    const full = {
      connected: true,
      kind: 'mod',
      profileName: 'Main',
      installed: true,
      version: '1.2.3',
      pinned: true,
      skipVersion: '1.0.0',
      skipSources: ['thunderstore'],
      nexusNewer: true,
      updateCount: 2,
      alsoIn: [{ profile: 'Co-op', version: '1.1.0' }],
      requiredBy: ['Pathoschild.ContentPatcher'],
      requiredByNames: ['Content Patcher'],
      problems: [{ text: 'Missing dependency' }, { text: 'Broken' }],
    }
    expect(labels(full)).toEqual([
      'This mod',
      'Updates',
      'Other profiles',
      'Required by',
      'Problems',
    ])
    const byLabel = Object.fromEntries(
      sections(full).map((section) => [section.label, section.lines.map((line) => line.text)]),
    )
    expect(byLabel['This mod']).toContain('Version 1.2.3 in this profile')
    expect(byLabel['This mod']).toContain('Pinned at this version')
    expect(byLabel['This mod']).toContain('Skipped source: Thunderstore')
    const pinnedReason = sections({
      connected: true,
      kind: 'mod',
      profileName: 'Main',
      installed: true,
      version: '1.0.0',
      pinned: true,
      pinReason: 'SVE stable',
    })
    const reasonLines = pinnedReason
      .find((section) => section.label === 'This mod')
      .lines.map((line) => line.text)
    expect(reasonLines).toContain('Pinned: SVE stable')
    expect(byLabel.Updates).toEqual([
      'Nexus has a newer version',
      'Update available in 2 of your profiles',
    ])
    expect(byLabel['Other profiles']).toEqual(['Co-op (version 1.1.0)'])
    expect(byLabel['Required by'][0]).toBe('1 mod in this profile')
    expect(byLabel['Required by']).toContain('Content Patcher')
    expect(byLabel.Problems).toEqual(['Missing dependency', 'Broken'])
  })
})

describe('mortarMenuModData', () => {
  test('counts profiles whose installed version is older than the page, and host-marked updates', () => {
    const data = globalThis.mortarMenuModData(
      {
        open: { profile: 'Main', version: '1.0.0' },
        others: [
          { profile: 'B', version: '0.9.0' },
          { profile: 'C', version: '1.1.0', updateAvailable: true },
        ],
      },
      '1.1.0',
    )
    const mainOlderPlusBOlderPlusCMarked = 3
    expect(data.updateCount).toBe(mainOlderPlusBOlderPlusCMarked)
    expect(data.nexusNewer).toBe(true)
  })
  test('not in the profile when there is no installed version', () => {
    const data = globalThis.mortarMenuModData({ open: { profile: 'Main', version: '' } }, '1.0.0')
    expect(data.installed).toBe(false)
    expect(globalThis.mortarStatusDot(data)).toBe(null)
  })
})
