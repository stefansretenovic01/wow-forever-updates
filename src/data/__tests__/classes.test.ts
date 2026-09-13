import { CLASSES, CLASS_ROSTER, hasTalentData, ORPHANED_CLASS_IDS } from '@/data/roster'
import { encodeOrder } from '@/talents/encode'
import type { Talent, TalentTree, WowClass } from '@/data/types'
import { canSpend, orderedTalents, prereqOf, tierCost, withRank, type Build } from '@/talents/rules'
import { describe, expect, it } from 'vitest'

/**
 * Integrity checks over the hand-authored talent data. These are the mistakes
 * that transcription actually produces — a duplicated id, a prerequisite
 * pointing at an empty cell, a ranks array that disagrees with maxRank — and
 * none of them would throw at runtime, they would just render wrong.
 */
const populated = CLASSES.filter(hasTalentData)

/**
 * Whether *some* legal build within the point budget contains this talent.
 *
 * Not the same as "fill the tree and see what you get": several trees hold more
 * points than a character has, so filling greedily runs out of budget before it
 * ever reaches the deepest row. A player gets there by skipping talents, so the
 * check spends one point at a time — always the earliest talent that will take
 * one, since every point counts equally toward the tier — and stops the moment
 * the target becomes affordable.
 */
function canBeIncluded(cls: WowClass, tree: TalentTree, target: Talent): boolean {
  let build: Build = {}
  for (let spent = 0; spent < cls.maxPoints; spent++) {
    if (canSpend(cls, build, tree, target)) return true
    const next = orderedTalents(tree).find(
      (t) => t.id !== target.id && canSpend(cls, build, tree, t),
    )
    if (!next) break
    build = withRank(build, tree.id, next.id, (build[tree.id]?.[next.id] ?? 0) + 1)
  }
  return canSpend(cls, build, tree, target)
}

it('has at least one class with talent data', () => {
  expect(populated.length).toBeGreaterThan(0)
})

describe.each(populated.map((cls) => [cls.id, cls] as const))('%s', (_id, cls) => {
  it('has unique tree ids', () => {
    const ids = cls.trees.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has unique talent ids and grid positions within each tree', () => {
    for (const tree of cls.trees) {
      const ids = tree.talents.map((t) => t.id)
      expect(new Set(ids).size, `${tree.id} talent ids`).toBe(ids.length)

      const cells = tree.talents.map((t) => `${t.pos.row}:${t.pos.col}`)
      expect(new Set(cells).size, `${tree.id} grid cells`).toBe(cells.length)
    }
  })

  it('keeps every talent inside a 4-column grid', () => {
    for (const tree of cls.trees) {
      for (const talent of tree.talents) {
        expect(talent.pos.col, `${tree.id}/${talent.id}`).toBeGreaterThanOrEqual(1)
        expect(talent.pos.col, `${tree.id}/${talent.id}`).toBeLessThanOrEqual(4)
        expect(talent.pos.row, `${tree.id}/${talent.id}`).toBeGreaterThanOrEqual(1)
      }
    }
  })

  it('gives every multi-rank talent one ranks entry per rank', () => {
    for (const tree of cls.trees) {
      for (const talent of tree.talents) {
        expect(talent.maxRank, `${tree.id}/${talent.id}`).toBeGreaterThan(0)
        if (talent.ranks) {
          expect(talent.ranks.length, `${tree.id}/${talent.id} ranks`).toBe(talent.maxRank)
        }
      }
    }
  })

  it('has no placeholder left unfilled in a description', () => {
    for (const tree of cls.trees) {
      for (const talent of tree.talents) {
        const placeholders = [...talent.description.matchAll(/\{(\d+)\}/g)].map((m) => Number(m[1]))
        if (placeholders.length === 0) continue

        expect(talent.ranks, `${tree.id}/${talent.id} uses {n} but has no ranks`).toBeDefined()
        const widest = Math.max(...placeholders)
        for (const row of talent.ranks!) {
          expect(
            row.split('|').length,
            `${tree.id}/${talent.id} rank row "${row}" is missing a value`,
          ).toBeGreaterThan(widest)
        }
      }
    }
  })

  it('points every prerequisite at a talent that exists in the same tree', () => {
    for (const tree of cls.trees) {
      for (const talent of tree.talents) {
        if (!talent.requires) continue
        const prereq = prereqOf(tree, talent)
        expect(
          prereq,
          `${tree.id}/${talent.id} requires ${talent.requires.row}:${talent.requires.col}, which is empty`,
        ).toBeDefined()
        expect(prereq!.id, `${tree.id}/${talent.id} requires itself`).not.toBe(talent.id)
        expect(
          prereq!.pos.row,
          `${tree.id}/${talent.id} requires a talent below it`,
        ).toBeLessThanOrEqual(talent.pos.row)
      }
    }
  })

  it('leaves every talent reachable within the point budget', () => {
    for (const tree of cls.trees) {
      for (const talent of tree.talents) {
        expect(
          canBeIncluded(cls, tree, talent),
          `${tree.id}/${talent.id} cannot be included in any build of ${cls.maxPoints} points`,
        ).toBe(true)
      }
    }
  })

  it('never gates a row beyond what the tree can hold', () => {
    for (const tree of cls.trees) {
      const deepest = Math.max(...tree.talents.map((t) => t.pos.row))
      expect(tierCost(cls, deepest), `${tree.id} deepest row`).toBeLessThan(cls.maxPoints)
    }
  })

  it('fits inside the URL order alphabet', () => {
    const total = cls.trees.reduce((n, tree) => n + tree.talents.length, 0)
    expect(
      encodeOrder(cls, [{ treeId: cls.trees[0].id, talentId: cls.trees[0].talents[0].id }]),
      `${cls.id} has ${total} talents; the order encoding holds 64`,
    ).not.toBeNull()
  })
})

/**
 * Art on disk, by slug. `public/` is generated by `npm run assets`, so a slug
 * with no file there means either a typo or a forgotten sync — both of which
 * render as initials rather than failing, and so would otherwise go unnoticed.
 *
 * Globbed rather than read with `fs` so the file stays type-checkable under
 * the app's tsconfig, which has no node types.
 */
function slugsIn(files: Record<string, unknown>): Set<string> {
  return new Set(
    Object.keys(files).map((file) => file.replace(/^.*\/|\.(jpg|png|webp|avif)$/g, '')),
  )
}

describe('art', () => {
  const icons = slugsIn(import.meta.glob('../../../public/icons/*'))
  const backgrounds = slugsIn(import.meta.glob('../../../public/backgrounds/*'))

  it('has a file for every icon slug the data names', () => {
    // An empty icon is the documented fallback (initials), not a failure.
    const missing: string[] = []
    for (const cls of populated) {
      if (cls.icon && !icons.has(cls.icon)) missing.push(`${cls.id}: ${cls.icon}`)
      for (const tree of cls.trees) {
        if (tree.icon && !icons.has(tree.icon)) missing.push(`${cls.id}/${tree.id}: ${tree.icon}`)
        for (const talent of tree.talents) {
          if (talent.icon && !icons.has(talent.icon)) {
            missing.push(`${cls.id}/${tree.id}/${talent.id}: ${talent.icon}`)
          }
        }
      }
    }
    expect(missing, 'run `npm run assets` after adding art').toEqual([])
  })

  it('has a background for every tree, under the tree icon slug', () => {
    // TalentTree derives the background from tree.icon; a miss is silent.
    const missing = populated.flatMap((cls) =>
      cls.trees.filter((tree) => !backgrounds.has(tree.icon)).map((tree) => `${cls.id}/${tree.id}`),
    )
    expect(missing).toEqual([])
  })
})

describe('roster', () => {
  it('has no class file that the roster does not list', () => {
    // A typo'd `id` inside a class file would otherwise vanish silently:
    // auto-discovery would load it and then nothing would ever render it.
    expect(ORPHANED_CLASS_IDS).toEqual([])
  })

  it('lists every class exactly once', () => {
    const ids = CLASSES.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids).toEqual(CLASS_ROSTER.map((entry) => entry.id))
  })

  it('keeps a transcribed class in step with its roster identity', () => {
    for (const cls of populated) {
      const entry = CLASS_ROSTER.find((e) => e.id === cls.id)!
      expect(cls.name, `${cls.id} name`).toBe(entry.name)
      expect(cls.color, `${cls.id} colour`).toBe(entry.color)
    }
  })
})
