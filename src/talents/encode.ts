import type { WowClass } from '@/data/types'
import {
  deriveOrder,
  emptyBuild,
  isOrderLegal,
  orderedTalents,
  rankOf,
  totalSpent,
  withRank,
  type Build,
  type BuildState,
  type PickOrder,
} from './rules'

/**
 * URL encoding.
 *
 * Ranks travel as one digit per talent in row-major order, trees joined by `-`
 * and trailing zeros trimmed — `#/druid/05003023-23-0`. That form is short and
 * stays readable, which matters for a link people paste into chat.
 *
 * The pick order can't be recovered from ranks alone, so when it differs from
 * the canonical replay it rides along as `?o=`, one character per point spent.
 *
 * Every decode path is total: malformed input yields an empty build rather than
 * throwing, because the input is a URL a stranger may have edited by hand.
 */

const ORDER_ALPHABET =
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'

const TREE_SEPARATOR = '-'

/** Every talent across the class, flattened in the canonical encoding order. */
function flatTalents(cls: WowClass) {
  return cls.trees.flatMap((tree) =>
    orderedTalents(tree).map((talent) => ({ treeId: tree.id, talentId: talent.id })),
  )
}

/* -------------------------------------------------------------------------- */
/* Ranks                                                                      */
/* -------------------------------------------------------------------------- */

export function encodeRanks(cls: WowClass, build: Build): string {
  const segments = cls.trees.map((tree) =>
    orderedTalents(tree)
      .map((talent) => String(rankOf(build, tree.id, talent.id)))
      .join('')
      .replace(/0+$/, ''),
  )
  // Drop trailing empty trees too, so an untouched class encodes to "".
  while (segments.length && segments[segments.length - 1] === '') segments.pop()
  return segments.join(TREE_SEPARATOR)
}

function decodeRanks(cls: WowClass, encoded: string): Build | null {
  let build: Build = {}
  const segments = encoded.split(TREE_SEPARATOR)
  if (segments.length > cls.trees.length) return null

  for (let i = 0; i < segments.length; i++) {
    const tree = cls.trees[i]
    const talents = orderedTalents(tree)
    const segment = segments[i]
    if (segment.length > talents.length) return null
    for (let j = 0; j < segment.length; j++) {
      const digit = segment.charCodeAt(j) - 48
      if (digit < 0 || digit > 9) return null
      if (digit === 0) continue
      if (digit > talents[j].maxRank) return null
      build = withRank(build, tree.id, talents[j].id, digit)
    }
  }
  if (totalSpent(build) > cls.maxPoints) return null
  return build
}

/* -------------------------------------------------------------------------- */
/* Order                                                                      */
/* -------------------------------------------------------------------------- */

export function encodeOrder(cls: WowClass, order: PickOrder): string | null {
  const flat = flatTalents(cls)
  // The alphabet holds 64 symbols; a class with more talents than that would
  // need a wider encoding, so drop the order rather than emit a wrong one.
  if (flat.length > ORDER_ALPHABET.length) return null

  const index = new Map(flat.map((entry, i) => [`${entry.treeId}/${entry.talentId}`, i]))
  let out = ''
  for (const pick of order) {
    const i = index.get(`${pick.treeId}/${pick.talentId}`)
    if (i === undefined) return null
    out += ORDER_ALPHABET[i]
  }
  return out
}

function decodeOrder(cls: WowClass, encoded: string): PickOrder | null {
  const flat = flatTalents(cls)
  if (flat.length > ORDER_ALPHABET.length) return null
  const order: PickOrder = []
  for (const char of encoded) {
    const i = ORDER_ALPHABET.indexOf(char)
    if (i < 0 || i >= flat.length) return null
    order.push(flat[i])
  }
  return order
}

/**
 * Re-exported so the URL layer and the rules layer validate against exactly the
 * same notion of "a build the player could have reached".
 */
export { deriveOrder }

/** The ranks a pick order adds up to, ignoring whether the sequence is legal. */
function tally(order: PickOrder): Build {
  let build: Build = {}
  for (const pick of order) {
    build = withRank(
      build,
      pick.treeId,
      pick.talentId,
      rankOf(build, pick.treeId, pick.talentId) + 1,
    )
  }
  return build
}

function sameBuild(a: Build, b: Build): boolean {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)])
  for (const treeId of keys) {
    const at = a[treeId] ?? {}
    const bt = b[treeId] ?? {}
    const talentIds = new Set([...Object.keys(at), ...Object.keys(bt)])
    for (const id of talentIds) {
      if ((at[id] ?? 0) !== (bt[id] ?? 0)) return false
    }
  }
  return true
}

/* -------------------------------------------------------------------------- */
/* Public API                                                                 */
/* -------------------------------------------------------------------------- */

/** Hash-router path for a build, e.g. `/druid/05003-23?o=00112`. */
export function buildPath(cls: WowClass, state: BuildState): string {
  const ranks = encodeRanks(cls, state.build)
  if (!ranks) return `/${cls.id}`

  let path = `/${cls.id}/${ranks}`
  const canonical = deriveOrder(cls, state.build)
  const needsOrder =
    canonical === null ||
    canonical.length !== state.order.length ||
    canonical.some(
      (pick, i) =>
        pick.treeId !== state.order[i].treeId || pick.talentId !== state.order[i].talentId,
    )
  if (needsOrder) {
    const encoded = encodeOrder(cls, state.order)
    if (encoded) path += `?o=${encoded}`
  }
  return path
}

/** Absolute, shareable URL for a build. */
export function buildUrl(cls: WowClass, state: BuildState): string {
  return `${window.location.origin}${window.location.pathname}#${buildPath(cls, state)}`
}

/**
 * Rebuilds state from the URL pieces. Anything unparseable, illegal, or
 * internally inconsistent degrades to the nearest sane result — a valid build
 * with a derived order, or an empty build.
 */
export function decodeBuild(
  cls: WowClass,
  ranks: string | undefined,
  order: string | undefined,
): BuildState {
  if (!ranks) return emptyBuild()

  const build = decodeRanks(cls, ranks)
  if (!build) return emptyBuild()

  if (order) {
    // The order is trusted only if it is a legal sequence *and* adds up to the
    // ranks alongside it — otherwise a hand-edited `?o=` could put the sidebar
    // out of step with the grid.
    const picks = decodeOrder(cls, order)
    if (picks && isOrderLegal(cls, picks) && sameBuild(tally(picks), build)) {
      return { build, order: picks }
    }
  }

  const derived = deriveOrder(cls, build)
  // Ranks that no legal sequence can reach mean a hand-edited or stale URL.
  if (!derived) return emptyBuild()
  return { build, order: derived }
}
