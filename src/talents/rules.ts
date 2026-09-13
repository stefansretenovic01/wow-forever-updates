import type { Talent, TalentTree, WowClass } from '@/data/types'

/** Points spent, keyed by tree id then talent id. Absent key means 0. */
export type Build = Record<string, Record<string, number>>

/** One entry per point spent, in the order it was spent. */
export type PickOrder = Array<{ treeId: string; talentId: string }>

export type BuildState = {
  build: Build
  order: PickOrder
}

export const emptyBuild = (): BuildState => ({ build: {}, order: [] })

/* -------------------------------------------------------------------------- */
/* Lookups                                                                    */
/* -------------------------------------------------------------------------- */

const orderedCache = new WeakMap<TalentTree, Talent[]>()

/**
 * A tree's talents in row-major order. This ordering is the contract the URL
 * encoding depends on, so it is derived from the grid position rather than the
 * order talents happen to appear in the data file.
 */
export function orderedTalents(tree: TalentTree): Talent[] {
  const cached = orderedCache.get(tree)
  if (cached) return cached
  const sorted = [...tree.talents].sort(
    (a, b) => a.pos.row - b.pos.row || a.pos.col - b.pos.col,
  )
  orderedCache.set(tree, sorted)
  return sorted
}

export function talentAt(tree: TalentTree, row: number, col: number): Talent | undefined {
  return tree.talents.find((t) => t.pos.row === row && t.pos.col === col)
}

export function rankOf(build: Build, treeId: string, talentId: string): number {
  return build[treeId]?.[talentId] ?? 0
}

export function spentInTree(build: Build, treeId: string): number {
  const tree = build[treeId]
  if (!tree) return 0
  let sum = 0
  for (const id in tree) sum += tree[id]
  return sum
}

export function totalSpent(build: Build): number {
  let sum = 0
  for (const treeId in build) sum += spentInTree(build, treeId)
  return sum
}

/* -------------------------------------------------------------------------- */
/* Requirements                                                               */
/* -------------------------------------------------------------------------- */

/** Points needed in a tree before any talent on `row` can be trained. */
export function tierCost(cls: WowClass, row: number): number {
  return (row - 1) * cls.pointsPerTier
}

export function tierUnlocked(
  cls: WowClass,
  build: Build,
  treeId: string,
  row: number,
): boolean {
  return spentInTree(build, treeId) >= tierCost(cls, row)
}

/** A talent's prerequisite, if it has one and the position resolves. */
export function prereqOf(tree: TalentTree, talent: Talent): Talent | undefined {
  if (!talent.requires) return undefined
  return talentAt(tree, talent.requires.row, talent.requires.col)
}

export function prereqMet(build: Build, tree: TalentTree, talent: Talent): boolean {
  const prereq = prereqOf(tree, talent)
  if (!prereq) return true
  return rankOf(build, tree.id, prereq.id) >= prereq.maxRank
}

/** Both gates that make a talent clickable at all, ignoring its own rank. */
export function isAvailable(
  cls: WowClass,
  build: Build,
  tree: TalentTree,
  talent: Talent,
): boolean {
  return tierUnlocked(cls, build, tree.id, talent.pos.row) && prereqMet(build, tree, talent)
}

export function pointsRemaining(cls: WowClass, build: Build): number {
  return cls.maxPoints - totalSpent(build)
}

/**
 * Level the character must reach to have spent this many points.
 * The first point arrives at `firstPointLevel`, so N points needs
 * `firstPointLevel - 1 + N`. Returns null for an empty build.
 */
export function requiredLevel(cls: WowClass, build: Build): number | null {
  const spent = totalSpent(build)
  if (spent === 0) return null
  return cls.firstPointLevel - 1 + spent
}

/* -------------------------------------------------------------------------- */
/* Mutation legality                                                          */
/* -------------------------------------------------------------------------- */

export function canSpend(
  cls: WowClass,
  build: Build,
  tree: TalentTree,
  talent: Talent,
): boolean {
  if (pointsRemaining(cls, build) <= 0) return false
  if (rankOf(build, tree.id, talent.id) >= talent.maxRank) return false
  return isAvailable(cls, build, tree, talent)
}

/**
 * A legal sequence of picks that fills `tree` to exactly the ranks in `build`,
 * or null when no such sequence exists.
 *
 * Reachability is stricter than "valid at rest", and the difference matters.
 * A tree with row 1 at 4/5 and row 2 holding points satisfies every tier
 * requirement on its final total, yet could never have been built: row 2 needs
 * 5 points in the tree before its first point can go in, and row 1 only has 4.
 * Checking the resting state alone would admit that build, and then nothing
 * could produce an order for it.
 */
export function treeOrder(
  cls: WowClass,
  build: Build,
  tree: TalentTree,
): PickOrder | null {
  const target = spentInTree(build, tree.id)
  let current: Build = {}
  const order: PickOrder = []

  let progressed = true
  while (progressed) {
    progressed = false
    for (const talent of orderedTalents(tree)) {
      const want = rankOf(build, tree.id, talent.id)
      while (
        rankOf(current, tree.id, talent.id) < want &&
        canSpend(cls, current, tree, talent)
      ) {
        current = withRank(
          current,
          tree.id,
          talent.id,
          rankOf(current, tree.id, talent.id) + 1,
        )
        order.push({ treeId: tree.id, talentId: talent.id })
        progressed = true
      }
    }
  }

  return spentInTree(current, tree.id) === target ? order : null
}

export function isTreeReachable(cls: WowClass, build: Build, tree: TalentTree): boolean {
  return treeOrder(cls, build, tree) !== null
}

/** A legal sequence of picks producing `build`, or null if none exists. */
export function deriveOrder(cls: WowClass, build: Build): PickOrder | null {
  const order: PickOrder = []
  for (const tree of cls.trees) {
    const forTree = treeOrder(cls, build, tree)
    if (!forTree) return null
    order.push(...forTree)
  }
  return order
}

/** Whether a recorded pick order is one the player could actually have made. */
export function isOrderLegal(cls: WowClass, order: PickOrder): boolean {
  let build: Build = {}
  for (const pick of order) {
    const tree = cls.trees.find((t) => t.id === pick.treeId)
    const talent = tree?.talents.find((t) => t.id === pick.talentId)
    if (!tree || !talent || !canSpend(cls, build, tree, talent)) return false
    build = withRank(build, tree.id, talent.id, rankOf(build, tree.id, talent.id) + 1)
  }
  return true
}

/**
 * Removing a point is only legal if it leaves a build the player could still
 * have reached point by point.
 *
 * The order sidebar attaches a character level to every point, so a build that
 * can't be assembled in order would make that display a fiction. Pulling a
 * point out from under a tier — or out of a prerequisite — is therefore
 * refused; the points above it have to come out first.
 */
export function canRefund(
  cls: WowClass,
  build: Build,
  tree: TalentTree,
  talent: Talent,
): boolean {
  const rank = rankOf(build, tree.id, talent.id)
  if (rank === 0) return false
  return isTreeReachable(cls, withRank(build, tree.id, talent.id, rank - 1), tree)
}

/* -------------------------------------------------------------------------- */
/* Immutable updates                                                          */
/* -------------------------------------------------------------------------- */

export function withRank(
  build: Build,
  treeId: string,
  talentId: string,
  rank: number,
): Build {
  const tree = { ...build[treeId] }
  if (rank <= 0) delete tree[talentId]
  else tree[talentId] = rank
  const next = { ...build, [treeId]: tree }
  if (Object.keys(tree).length === 0) delete next[treeId]
  return next
}

export function spend(
  cls: WowClass,
  state: BuildState,
  tree: TalentTree,
  talent: Talent,
): BuildState {
  if (!canSpend(cls, state.build, tree, talent)) return state
  return {
    build: withRank(state.build, tree.id, talent.id, rankOf(state.build, tree.id, talent.id) + 1),
    order: [...state.order, { treeId: tree.id, talentId: talent.id }],
  }
}

export function refund(
  cls: WowClass,
  state: BuildState,
  tree: TalentTree,
  talent: Talent,
): BuildState {
  if (!canRefund(cls, state.build, tree, talent)) return state
  const order = [...state.order]
  // Drop the most recent pick of this talent so the remaining sequence still
  // reads as the order the player actually clicked in.
  for (let i = order.length - 1; i >= 0; i--) {
    if (order[i].treeId === tree.id && order[i].talentId === talent.id) {
      order.splice(i, 1)
      break
    }
  }

  const build = withRank(
    state.build,
    tree.id,
    talent.id,
    rankOf(state.build, tree.id, talent.id) - 1,
  )

  // Removing a pick from the middle can leave the remaining sequence illegal
  // even though the build itself is still reachable — a later pick may have
  // relied on the point just taken back. The sidebar labels every point with
  // the level it is earned at, so an unplayable order can't stand; fall back
  // to a derived one. `canRefund` guarantees a derivation exists.
  return {
    build,
    order: isOrderLegal(cls, order) ? order : (deriveOrder(cls, build) ?? order),
  }
}

export function resetTree(state: BuildState, treeId: string): BuildState {
  const build = { ...state.build }
  delete build[treeId]
  return { build, order: state.order.filter((p) => p.treeId !== treeId) }
}

/* -------------------------------------------------------------------------- */
/* Text                                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Fills `{0}`, `{1}`… in a description from `ranks[rank - 1]`, which may hold
 * several comma-separated values for multi-placeholder descriptions.
 */
export function describeRank(talent: Talent, rank: number): string {
  if (!talent.ranks?.length) return talent.description
  const index = Math.min(Math.max(rank, 1), talent.ranks.length) - 1
  const values = talent.ranks[index].split('|')
  return talent.description.replace(/\{(\d+)\}/g, (match, i: string) => values[Number(i)] ?? match)
}
