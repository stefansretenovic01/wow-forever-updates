import { priest } from '@/data/classes/priest'
import { buildPath, decodeBuild } from '@/talents/encode'
import {
  canRefund,
  emptyBuild,
  isTreeReachable,
  refund,
  spend,
  spentInTree,
  totalSpent,
  type BuildState,
} from '@/talents/rules'
import { describe, expect, it } from 'vitest'

const shadow = priest.trees.find((t) => t.id === 'shadow-magic')!
const talent = (id: string) => shadow.talents.find((x) => x.id === id)!

function put(state: BuildState, id: string, times: number): BuildState {
  let next = state
  for (let i = 0; i < times; i++) next = spend(priest, next, shadow, talent(id))
  return next
}

/**
 * A 30-point Shadow build with row 1 sitting at exactly its tier minimum —
 * five points, all in one talent. That is the shape that exposes the bug: the
 * whole tree below rests on those five points.
 */
const DEEP_SHADOW = [
  ['shadow-focus', 5], // row 1 — exactly the 5 that row 2 depends on
  ['shadow-affinity', 3], // row 2
  ['improved-shadow-word-pain', 2],
  ['shadow-reach', 2],
  ['improved-mind-blast', 5], // row 3
  ['mind-flay', 1],
  ['improved-mind-flay', 2],
  ['improved-fade', 2], // row 4
  ['vampiric-embrace', 1],
  ['shadow-weaving', 3],
  ['silence', 1], // row 5
  ['devouring-contagion', 2],
  ['early-demise', 1], // row 6
] as const

function deepShadowBuild(): BuildState {
  let s = emptyBuild()
  for (const [id, n] of DEEP_SHADOW) s = put(s, id, n)
  return s
}

describe('refunding cannot strand a build (regression)', () => {
  it('refuses to pull a point out from under a tier that is still in use', () => {
    const s = deepShadowBuild()
    expect(spentInTree(s.build, 'shadow-magic')).toBe(30)

    // Shadow Focus is row 1. Dropping it to 4/5 would leave every talent below
    // it unreachable, so the refund must be refused outright.
    expect(canRefund(priest, s.build, shadow, talent('shadow-focus'))).toBe(false)
    expect(refund(priest, s, shadow, talent('shadow-focus'))).toBe(s)
  })

  it('allows the same refund once the points above it are gone', () => {
    let s = deepShadowBuild()
    // Unwind everything except row 1, deepest first.
    for (const [id, n] of [...DEEP_SHADOW].reverse()) {
      if (id === 'shadow-focus') continue
      for (let i = 0; i < n; i++) s = refund(priest, s, shadow, talent(id))
    }
    expect(spentInTree(s.build, 'shadow-magic')).toBe(5)
    expect(canRefund(priest, s.build, shadow, talent('shadow-focus'))).toBe(true)
  })

  it('keeps every reachable refund available from the deep build', () => {
    // The deepest talents must always be removable — otherwise the build would
    // be a dead end with no way back.
    const s = deepShadowBuild()
    expect(canRefund(priest, s.build, shadow, talent('early-demise'))).toBe(true)
    expect(canRefund(priest, s.build, shadow, talent('devouring-contagion'))).toBe(true)
  })
})

describe('every reachable state survives the URL round trip', () => {
  /** Walks a build through spends and refunds, asserting the link always holds. */
  function assertRoundTrip(state: BuildState) {
    const path = buildPath(priest, state)
    const match = path.match(/^\/[^/]+(?:\/([^?]+))?(?:\?o=(.*))?$/)
    expect(match, `unparseable path: ${path}`).not.toBeNull()

    const decoded = decodeBuild(priest, match![1], match![2])
    expect(decoded.build, `lost the build at ${path}`).toEqual(state.build)
    expect(decoded.order, `lost the order at ${path}`).toEqual(state.order)
  }

  it('holds for the deep 30-point Shadow build', () => {
    assertRoundTrip(deepShadowBuild())
  })

  it('holds after every legal refund from that build', () => {
    const base = deepShadowBuild()
    for (const t of shadow.talents) {
      if (!canRefund(priest, base.build, shadow, t)) continue
      const after = refund(priest, base, shadow, t)
      expect(isTreeReachable(priest, after.build, shadow)).toBe(true)
      assertRoundTrip(after)
    }
  })

  it('holds across a long random walk of spends and refunds', () => {
    let rng = 20260913
    const next = () => (rng = (rng * 1103515245 + 12345) % 2147483648) / 2147483648

    let s = emptyBuild()
    for (let step = 0; step < 600; step++) {
      const tree = priest.trees[Math.floor(next() * priest.trees.length)]
      const t = tree.talents[Math.floor(next() * tree.talents.length)]
      s = next() < 0.72 ? spend(priest, s, tree, t) : refund(priest, s, tree, t)
      assertRoundTrip(s)
    }
    expect(totalSpent(s.build)).toBeGreaterThan(0)
  })
})
