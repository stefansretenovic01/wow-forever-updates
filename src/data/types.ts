/**
 * Talent data shapes.
 *
 * This game version has no API, so every class file under `data/classes/` is
 * hand-authored against these types. Nothing else in the app parses raw data —
 * if the data source changes, it changes here and nowhere else.
 */

/** 1-indexed grid position inside a tree. Row drives the tier requirement. */
export type TalentPos = { row: number; col: number }

export type Talent = {
  /** Stable slug, unique within its tree. Used as the key in a Build. */
  id: string
  name: string
  /** Filename under `public/icons/`, without extension. */
  icon: string
  maxRank: number
  pos: TalentPos
  /** Position of a talent in the same tree that must be maxed first. */
  requires?: TalentPos
  /** `{0}` placeholders are substituted from `ranks[rank - 1]`. */
  description: string
  /** Per-rank substitution values, one entry per rank. */
  ranks?: string[]
}

export type TalentTree = {
  /** Stable slug, unique within its class. */
  id: string
  name: string
  icon: string
  talents: Talent[]
}

export type WowClass = {
  /** Stable slug used in the URL, e.g. `druid`. */
  id: string
  name: string
  /** Class identity colour, bound to `--color-class`. */
  color: string
  icon: string
  trees: TalentTree[]
  /** Total points available at max level. */
  maxPoints: number
  /** Points needed in a tree per row to unlock the next one. */
  pointsPerTier: number
  /** Character level at which the first talent point is earned. */
  firstPointLevel: number
}

/** Shared defaults; a class file can override any of them. */
export const CLASSIC_RULES = {
  maxPoints: 51,
  pointsPerTier: 5,
  firstPointLevel: 10,
} as const
