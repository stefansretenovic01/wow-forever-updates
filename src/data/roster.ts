import { CLASSIC_RULES, type WowClass } from './types'

/**
 * The class list.
 *
 * Talent data is **auto-discovered** from `src/data/classes/*.ts` — adding a
 * class means adding one file there and nothing else. That matters because
 * several agents transcribe classes in parallel; a shared registry file would
 * be the one thing they all had to edit, and the one thing they'd clobber.
 *
 * A class with no data file yet still appears in the picker, using the identity
 * below, and the calculator shows an empty state for it.
 */
const ROSTER = [
  { id: 'druid', name: 'Druid', color: '#FF7C0A' },
  { id: 'hunter', name: 'Hunter', color: '#AAD372' },
  { id: 'mage', name: 'Mage', color: '#3FC7EB' },
  { id: 'paladin', name: 'Paladin', color: '#F48CBA' },
  { id: 'priest', name: 'Priest', color: '#E6E6E6' },
  { id: 'rogue', name: 'Rogue', color: '#FFF468' },
  // Shaman's canonical #0070DD only reaches 3.25:1 on the card background,
  // so it is lightened here to clear 4.5:1 for the small text it tints.
  { id: 'shaman', name: 'Shaman', color: '#2E9BF0' },
  { id: 'warlock', name: 'Warlock', color: '#8788EE' },
  { id: 'warrior', name: 'Warrior', color: '#C69B6D' },
] as const

export type RosterEntry = (typeof ROSTER)[number]

export const CLASS_ROSTER: readonly RosterEntry[] = ROSTER

function isWowClass(value: unknown): value is WowClass {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as WowClass).id === 'string' &&
    Array.isArray((value as WowClass).trees)
  )
}

// Eager so the classes are plain values, not promises — the whole dataset is a
// few hundred KB of static objects and every screen needs it immediately.
const modules = import.meta.glob<Record<string, unknown>>('./classes/*.ts', {
  eager: true,
})

const transcribed = new Map<string, WowClass>()
for (const [path, mod] of Object.entries(modules)) {
  const found = Object.values(mod).find(isWowClass)
  if (!found) {
    console.warn(`[roster] ${path} exports no WowClass and was ignored`)
    continue
  }
  transcribed.set(found.id, found)
}

export const CLASSES: WowClass[] = ROSTER.map(
  (entry) =>
    transcribed.get(entry.id) ?? {
      ...entry,
      icon: `class-${entry.id}`,
      trees: [],
      ...CLASSIC_RULES,
    },
)

/** Class files found on disk that no roster entry claims — always a typo. */
export const ORPHANED_CLASS_IDS = [...transcribed.keys()].filter(
  (id) => !ROSTER.some((entry) => entry.id === id),
)

export function getClass(id: string | undefined): WowClass | undefined {
  return CLASSES.find((c) => c.id === id)
}

export function hasTalentData(cls: WowClass): boolean {
  return cls.trees.length > 0
}
