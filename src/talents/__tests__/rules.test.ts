import { CLASSIC_RULES, type WowClass } from '@/data/types'
import { describe, expect, it } from 'vitest'
import {
  canRefund,
  canSpend,
  describeRank,
  emptyBuild,
  orderedTalents,
  rankOf,
  refund,
  requiredLevel,
  spend,
  spentInTree,
  tierUnlocked,
  totalSpent,
  type BuildState,
} from '../rules'

/**
 * A tiny synthetic class, so the rules tests don't move every time the real
 * talent data is corrected.
 */
const fixture: WowClass = {
  id: 'test',
  name: 'Test',
  color: '#ffffff',
  icon: 'test',
  ...CLASSIC_RULES,
  trees: [
    {
      id: 'alpha',
      name: 'Alpha',
      icon: 'a',
      talents: [
        { id: 'a1', name: 'A1', icon: 'i', maxRank: 5, pos: { row: 1, col: 1 }, description: 'x' },
        { id: 'a2', name: 'A2', icon: 'i', maxRank: 2, pos: { row: 1, col: 2 }, description: 'x' },
        {
          id: 'a3',
          name: 'A3',
          icon: 'i',
          maxRank: 1,
          pos: { row: 2, col: 1 },
          requires: { row: 1, col: 2 },
          description: 'x',
        },
        { id: 'a4', name: 'A4', icon: 'i', maxRank: 5, pos: { row: 3, col: 1 }, description: 'x' },
        {
          id: 'a5',
          name: 'A5',
          icon: 'i',
          maxRank: 3,
          pos: { row: 2, col: 2 },
          description: 'gain {0} and {1}',
          ranks: ['1|one', '2|two', '3|three'],
        },
      ],
    },
    {
      id: 'beta',
      name: 'Beta',
      icon: 'b',
      talents: [
        { id: 'b1', name: 'B1', icon: 'i', maxRank: 5, pos: { row: 1, col: 1 }, description: 'x' },
        { id: 'b2', name: 'B2', icon: 'i', maxRank: 5, pos: { row: 2, col: 1 }, description: 'x' },
      ],
    },
  ],
}

const alpha = fixture.trees[0]
const beta = fixture.trees[1]
const talent = (treeId: string, id: string) => {
  const tree = fixture.trees.find((t) => t.id === treeId)!
  return tree.talents.find((t) => t.id === id)!
}

/** Spends `times` points into a talent, asserting nothing. */
function spendN(state: BuildState, treeId: string, talentId: string, times: number) {
  const tree = fixture.trees.find((t) => t.id === treeId)!
  let next = state
  for (let i = 0; i < times; i++) next = spend(fixture, next, tree, talent(treeId, talentId))
  return next
}

describe('ordering', () => {
  it('sorts talents row-major regardless of data file order', () => {
    expect(orderedTalents(alpha).map((t) => t.id)).toEqual(['a1', 'a2', 'a3', 'a5', 'a4'])
  })
})

describe('tier gating', () => {
  it('locks row 2 until 5 points are in the tree', () => {
    let s = emptyBuild()
    expect(tierUnlocked(fixture, s.build, 'alpha', 2)).toBe(false)

    s = spendN(s, 'alpha', 'a1', 4)
    expect(spentInTree(s.build, 'alpha')).toBe(4)
    expect(tierUnlocked(fixture, s.build, 'alpha', 2)).toBe(false)

    s = spendN(s, 'alpha', 'a1', 1)
    expect(tierUnlocked(fixture, s.build, 'alpha', 2)).toBe(true)
    expect(tierUnlocked(fixture, s.build, 'alpha', 3)).toBe(false)
  })

  it('counts tiers per tree, not across the class', () => {
    let s = spendN(emptyBuild(), 'alpha', 'a1', 5)
    expect(tierUnlocked(fixture, s.build, 'beta', 2)).toBe(false)
    s = spendN(s, 'beta', 'b1', 5)
    expect(tierUnlocked(fixture, s.build, 'beta', 2)).toBe(true)
  })

  it('refuses a spend on a locked row', () => {
    const s = spendN(emptyBuild(), 'alpha', 'a1', 4)
    expect(canSpend(fixture, s.build, alpha, talent('alpha', 'a5'))).toBe(false)
  })
})

describe('prerequisites', () => {
  it('requires the prerequisite at max rank, not merely started', () => {
    let s = spendN(emptyBuild(), 'alpha', 'a1', 4)
    s = spendN(s, 'alpha', 'a2', 1) // a2 is 1/2 — tier is open, prereq is not met
    expect(canSpend(fixture, s.build, alpha, talent('alpha', 'a3'))).toBe(false)

    s = spendN(s, 'alpha', 'a2', 1) // a2 now 2/2
    expect(canSpend(fixture, s.build, alpha, talent('alpha', 'a3'))).toBe(true)
  })
})

describe('rank and budget caps', () => {
  it('stops at maxRank', () => {
    const s = spendN(emptyBuild(), 'alpha', 'a1', 9)
    expect(rankOf(s.build, 'alpha', 'a1')).toBe(5)
  })

  it('stops at the class point budget', () => {
    // The fixture is too small to hold 51 points, so cap it at what fits.
    const capped = { ...fixture, maxPoints: 12 }
    let s = emptyBuild()
    for (const [treeId, talentId] of [
      ['alpha', 'a1'],
      ['alpha', 'a2'],
      ['beta', 'b1'],
    ] as const) {
      const tree = capped.trees.find((t) => t.id === treeId)!
      const target = talent(treeId, talentId)
      for (let i = 0; i < 10; i++) {
        if (!canSpend(capped, s.build, tree, target)) break
        s = spend(capped, s, tree, target)
      }
    }
    expect(totalSpent(s.build)).toBe(capped.maxPoints)
    expect(canSpend(capped, s.build, beta, talent('beta', 'b1'))).toBe(false)
    expect(canSpend(capped, s.build, alpha, talent('alpha', 'a5'))).toBe(false)
  })
})

describe('refunds', () => {
  it('only allows a refund that leaves a build still reachable in order', () => {
    // 5 + 2 + 3 = 10 points, exactly what row 3 costs, then one point on row 3.
    let s = spendN(emptyBuild(), 'alpha', 'a1', 5)
    s = spendN(s, 'alpha', 'a2', 2)
    s = spendN(s, 'alpha', 'a5', 3)
    s = spendN(s, 'alpha', 'a4', 1) // row 3
    expect(spentInTree(s.build, 'alpha')).toBe(11)

    // Every point below row 3 is load-bearing: take any one away and the row-3
    // point could no longer have been placed, so all of them are refused.
    for (const id of ['a1', 'a2', 'a5'] as const) {
      expect(canRefund(fixture, s.build, alpha, talent('alpha', id)), id).toBe(false)
      expect(refund(fixture, s, alpha, talent('alpha', id)), id).toBe(s)
    }

    // The row-3 point itself always comes off — otherwise this would be a dead
    // end with no way back.
    expect(canRefund(fixture, s.build, alpha, talent('alpha', 'a4'))).toBe(true)
    s = refund(fixture, s, alpha, talent('alpha', 'a4'))
    expect(spentInTree(s.build, 'alpha')).toBe(10)

    // With row 3 empty, the points underneath are free again.
    expect(canRefund(fixture, s.build, alpha, talent('alpha', 'a1'))).toBe(true)
  })

  it('rejects a refund that would orphan a dependent talent', () => {
    let s = spendN(emptyBuild(), 'alpha', 'a1', 5)
    s = spendN(s, 'alpha', 'a2', 2)
    s = spendN(s, 'alpha', 'a3', 1)

    expect(canRefund(fixture, s.build, alpha, talent('alpha', 'a2'))).toBe(false)
    expect(canRefund(fixture, s.build, alpha, talent('alpha', 'a3'))).toBe(true)
  })

  it('removes the most recent pick of that talent from the order', () => {
    let s = spendN(emptyBuild(), 'alpha', 'a1', 2)
    s = spendN(s, 'alpha', 'a2', 1)
    s = spendN(s, 'alpha', 'a1', 1)
    expect(s.order.map((p) => p.talentId)).toEqual(['a1', 'a1', 'a2', 'a1'])

    const after = refund(fixture, s, alpha, talent('alpha', 'a1'))
    expect(after.order.map((p) => p.talentId)).toEqual(['a1', 'a1', 'a2'])
  })

  it('refuses to refund a talent with no points', () => {
    expect(canRefund(fixture, {}, alpha, talent('alpha', 'a1'))).toBe(false)
  })
})

describe('required level', () => {
  it('is null for an empty build', () => {
    expect(requiredLevel(fixture, {})).toBeNull()
  })

  it('is 10 for the first point', () => {
    const one = spendN(emptyBuild(), 'alpha', 'a1', 1)
    expect(requiredLevel(fixture, one.build)).toBe(10)
  })

  it('tracks the point total: 31 points is level 40, 51 is level 60', () => {
    // Arithmetic over the total, so the shape of the build is irrelevant here.
    expect(requiredLevel(fixture, { alpha: { a1: 20 }, beta: { b1: 11 } })).toBe(40)
    expect(requiredLevel(fixture, { alpha: { a1: 51 } })).toBe(60)
  })
})

describe('describeRank', () => {
  it('substitutes multiple placeholders from the rank row', () => {
    expect(describeRank(talent('alpha', 'a5'), 2)).toBe('gain 2 and two')
  })

  it('clamps out-of-range ranks and passes through rankless talents', () => {
    expect(describeRank(talent('alpha', 'a5'), 0)).toBe('gain 1 and one')
    expect(describeRank(talent('alpha', 'a5'), 99)).toBe('gain 3 and three')
    expect(describeRank(talent('alpha', 'a1'), 1)).toBe('x')
  })
})
