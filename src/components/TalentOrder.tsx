import type { WowClass } from '@/data/types'
import { cn } from '@/lib/utils'
import type { BuildState } from '@/talents/rules'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useMemo } from 'react'
import { TalentIcon } from './TalentIcon'

type Props = {
  cls: WowClass
  state: BuildState
  className?: string
}

/**
 * The sequence points were spent in. Each entry is one point, so a talent
 * taken to 3/3 appears three times — which is what a levelling guide needs.
 */
export function TalentOrder({ cls, state, className }: Props) {
  const reduceMotion = useReducedMotion()

  const entries = useMemo(() => {
    const seen = new Map<string, number>()
    return state.order.map((pick, index) => {
      const tree = cls.trees.find((t) => t.id === pick.treeId)
      const talent = tree?.talents.find((t) => t.id === pick.talentId)
      const key = `${pick.treeId}/${pick.talentId}`
      const rank = (seen.get(key) ?? 0) + 1
      seen.set(key, rank)
      return {
        key: `${key}#${rank}`,
        name: talent?.name ?? pick.talentId,
        icon: talent?.icon ?? '',
        rank,
        maxRank: talent?.maxRank ?? rank,
        // The point number is also the character level it was spent at.
        level: cls.firstPointLevel + index,
      }
    })
  }, [cls, state.order])

  return (
    <section
      aria-label="Talent order"
      className={cn(
        'flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border',
        'bg-card/92 backdrop-blur-sm',
        className,
      )}
    >
      <header className="flex items-baseline justify-between border-b border-border bg-surface/80 px-3 py-2.5">
        <h2 className="text-sm font-semibold">Talent Order</h2>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {entries.length}
        </span>
      </header>

      {entries.length === 0 ? (
        <p className="p-4 text-sm text-muted-foreground">
          Points appear here in the order you spend them, with the level each one is earned at.
        </p>
      ) : (
        <ol className="max-h-[32rem] overflow-y-auto p-2">
          <AnimatePresence initial={false}>
            {entries.map((entry) => (
              <motion.li
                key={entry.key}
                layout={reduceMotion ? false : 'position'}
                initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
                transition={{ type: 'spring', bounce: 0.15, visualDuration: 0.35 }}
                className="flex items-center gap-2.5 rounded px-1.5 py-1 hover:bg-muted"
              >
                <span className="w-6 shrink-0 text-right font-mono text-xs text-muted-foreground tabular-nums">
                  {entry.level}
                </span>
                <span className="size-7 shrink-0 overflow-hidden rounded border border-border">
                  <TalentIcon icon={entry.icon} name={entry.name} />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm">{entry.name}</span>
                <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                  {entry.rank}/{entry.maxRank}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      )}
    </section>
  )
}
