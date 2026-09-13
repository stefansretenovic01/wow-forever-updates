import { CLASSES, hasTalentData } from '@/data/roster'
import { CLASSIC_RULES, type TalentTree, type WowClass } from '@/data/types'
import { describe, expect, it } from 'vitest'
import { buildPath, decodeBuild, deriveOrder, encodeOrder, encodeRanks } from '../encode'
import { canSpend, emptyBuild, orderedTalents, spend, totalSpent, type BuildState } from '../rules'

/**
 * The codec is a pure function of any `WowClass`, so these tests run against a
 * synthetic one rather than a transcribed class. The real classes are still
 * being corrected against the recordings, and a rank fix in `data/classes/`
 * should not turn the URL suite red.
 *
 * What the encoding actually depends on is the shape: several trees, row-major
 * ordering within each, and a row-7 talent that no short build can support.
 */
const ROWS: ReadonlyArray<readonly [row: number, cols: readonly number[]]> = [
  [1, [1, 2, 3]],
  [2, [1, 2]],
  [3, [1, 2]],
  [4, [1, 2]],
  [5, [1, 2]],
  [6, [2]],
  [7, [2]],
]

function fixtureTree(id: string): TalentTree {
  return {
    id,
    name: id,
    icon: '',
    talents: ROWS.flatMap(([row, cols]) =>
      cols.map((col) => ({
        id: `${id}-r${row}c${col}`,
        name: `${id} r${row}c${col}`,
        icon: '',
        maxRank: 5,
        pos: { row, col },
        description: 'Fixture talent.',
      })),
    ),
  }
}

/** 13 talents per tree, 39 in all — inside the 64-symbol order alphabet. */
const fixture: WowClass = {
  id: 'fixture',
  name: 'Fixture',
  color: '#FFFFFF',
  icon: '',
  ...CLASSIC_RULES,
  trees: [fixtureTree('alpha'), fixtureTree('beta'), fixtureTree('gamma')],
}

/** Row-major index 12 of a tree: the row-7 capstone, gated behind 30 points. */
const CAPSTONE = 'alpha-r7c2'

const tree = (id: string) => fixture.trees.find((t) => t.id === id)!
const talent = (treeId: string, talentId: string) =>
  tree(treeId).talents.find((t) => t.id === talentId)!

function spendN(state: BuildState, treeId: string, talentId: string, times: number) {
  let next = state
  for (let i = 0; i < times; i++) next = spend(fixture, next, tree(treeId), talent(treeId, talentId))
  return next
}

/** Spends `points` at random into legal talents, for round-trip fuzzing. */
function randomBuild(points: number, seed: number): BuildState {
  let rng = seed
  const next = () => (rng = (rng * 1103515245 + 12345) % 2147483648) / 2147483648

  let state = emptyBuild()
  for (let i = 0; i < points * 40 && totalSpent(state.build) < points; i++) {
    const t = fixture.trees[Math.floor(next() * fixture.trees.length)]
    const candidates = t.talents.filter((x) => canSpend(fixture, state.build, t, x))
    if (!candidates.length) continue
    state = spend(fixture, state, t, candidates[Math.floor(next() * candidates.length)])
  }
  return state
}

describe('encodeRanks', () => {
  it('is empty for an untouched build', () => {
    expect(encodeRanks(fixture, {})).toBe('')
  })

  it('writes one digit per talent, row-major, trailing zeros trimmed', () => {
    const s = spendN(emptyBuild(), 'alpha', 'alpha-r1c1', 3)
    // alpha-r1c1 is the first talent of the alpha tree in row-major order.
    expect(encodeRanks(fixture, s.build)).toBe('3')
  })

  it('keeps interior zeros and pads earlier trees when a later one is used', () => {
    const s = spendN(emptyBuild(), 'gamma', 'gamma-r1c2', 2)
    const parts = encodeRanks(fixture, s.build).split('-')
    expect(parts).toHaveLength(3)
    expect(parts[0]).toBe('')
    expect(parts[1]).toBe('')
    expect(parts[2]).toBe('02')
  })
})

describe('round trip', () => {
  it('restores ranks and order for hand-built states', () => {
    let s = spendN(emptyBuild(), 'alpha', 'alpha-r1c2', 1)
    s = spendN(s, 'alpha', 'alpha-r1c1', 4)
    s = spendN(s, 'alpha', 'alpha-r2c1', 4)

    const path = buildPath(fixture, s)
    const [, , ranks, query] = path.match(/^\/([^/]+)\/([^?]+)(?:\?o=(.*))?$/)!
    const decoded = decodeBuild(fixture, ranks, query)

    expect(decoded.build).toEqual(s.build)
    expect(decoded.order).toEqual(s.order)
  })

  it('survives fuzzed builds at several point totals', () => {
    for (const [points, seed] of [
      [1, 7],
      [11, 13],
      [31, 29],
      [51, 101],
    ] as const) {
      const s = randomBuild(points, seed)
      const path = buildPath(fixture, s)
      const match = path.match(/^\/[^/]+(?:\/([^?]+))?(?:\?o=(.*))?$/)!
      const decoded = decodeBuild(fixture, match[1], match[2])

      expect(decoded.build).toEqual(s.build)
      expect(decoded.order).toEqual(s.order)
    }
  })

  it('omits the order param when the order is the canonical one', () => {
    const s = spendN(emptyBuild(), 'alpha', 'alpha-r1c1', 3)
    expect(buildPath(fixture, s)).toBe('/fixture/3')
  })

  it('includes the order param when the order is not canonical', () => {
    let s = spendN(emptyBuild(), 'alpha', 'alpha-r1c2', 1)
    s = spendN(s, 'alpha', 'alpha-r1c1', 1)
    expect(buildPath(fixture, s)).toContain('?o=')
  })

  it('has no path segment for an empty build', () => {
    expect(buildPath(fixture, emptyBuild())).toBe('/fixture')
  })
})

describe('deriveOrder', () => {
  it('produces a legal sequence reaching the target build', () => {
    const s = randomBuild(31, 5)
    const derived = deriveOrder(fixture, s.build)
    expect(derived).not.toBeNull()
    expect(derived!).toHaveLength(totalSpent(s.build))
  })

  it('rejects a build no legal sequence can reach', () => {
    // The capstone sits on row 7 with no supporting points anywhere.
    expect(deriveOrder(fixture, { alpha: { [CAPSTONE]: 1 } })).toBeNull()
  })
})

describe('malformed input', () => {
  it('falls back to an empty build', () => {
    const cases: Array<[string | undefined, string | undefined]> = [
      [undefined, undefined],
      ['', undefined],
      ['zzz', undefined],
      ['9', undefined], // alpha-r1c1 only has 5 ranks
      ['1-1-1-1-1', undefined], // more trees than the class has
      ['5'.repeat(200), undefined], // longer than the tree
      ['0000000000001', undefined], // row 7 talent with nothing supporting it
    ]
    for (const [ranks, order] of cases) {
      expect(decodeBuild(fixture, ranks, order)).toEqual(emptyBuild())
    }
  })

  it('ignores an order string that does not replay to the decoded ranks', () => {
    const s = spendN(emptyBuild(), 'alpha', 'alpha-r1c1', 3)
    const ranks = encodeRanks(fixture, s.build)

    const decoded = decodeBuild(fixture, ranks, 'ZZZ')
    expect(decoded.build).toEqual(s.build)
    expect(decoded.order).toEqual(deriveOrder(fixture, s.build))
  })

  it('ignores an order string whose picks are individually illegal', () => {
    const s = spendN(emptyBuild(), 'alpha', 'alpha-r1c1', 1)
    const ranks = encodeRanks(fixture, s.build)
    // Points at a row-7 talent, which can never be the first pick.
    const bogus = encodeOrder(fixture, [{ treeId: 'alpha', talentId: CAPSTONE }])!

    const decoded = decodeBuild(fixture, ranks, bogus)
    expect(decoded.build).toEqual(s.build)
    expect(decoded.order).toHaveLength(1)
    expect(decoded.order[0].talentId).toBe('alpha-r1c1')
  })
})

describe('order alphabet', () => {
  it('covers every talent in each shipped class', () => {
    for (const cls of CLASSES.filter(hasTalentData)) {
      const count = cls.trees.reduce((n, t) => n + orderedTalents(t).length, 0)
      expect(
        encodeOrder(cls, [{ treeId: cls.trees[0].id, talentId: cls.trees[0].talents[0].id }]),
        `${cls.id} has ${count} talents, more than the 64-symbol alphabet`,
      ).not.toBeNull()
    }
  })
})
