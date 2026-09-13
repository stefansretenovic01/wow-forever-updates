import type { Talent, TalentTree, WowClass } from '@/data/types'
import { cn } from '@/lib/utils'
import { canRefund, canSpend, isAvailable, rankOf, type Build } from '@/talents/rules'
import { useAnimate, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { TalentIcon } from './TalentIcon'
import { TalentTooltipContent } from './TalentTooltip'
import { Tooltip } from './ui/Tooltip'

type Props = {
  cls: WowClass
  build: Build
  tree: TalentTree
  talent: Talent
  onSpend: () => void
  onRefund: () => void
}

export function TalentTile({ cls, build, tree, talent, onSpend, onRefund }: Props) {
  const rank = rankOf(build, tree.id, talent.id)
  const available = isAvailable(cls, build, tree, talent)
  const maxed = rank >= talent.maxRank
  const spendable = canSpend(cls, build, tree, talent)
  const refundable = canRefund(cls, build, tree, talent)

  // Dim anything the next click can't reach. That covers locked tiers and
  // unmet prerequisites, and once the budget runs out it covers every empty
  // talent too — otherwise a full build still looks like it has room in it.
  // Talents already holding points stay lit: they're trained, not offered.
  const dimmed = !available || (rank === 0 && !spendable)

  // Points are in, but the tree below depends on them, so they can't come out.
  const lockedIn = rank > 0 && !refundable

  // The cursor answers "can I change this tile?", not "can I add to it". A
  // locked-in talent reads as blocked even at 2/3 with points to spare: being
  // unable to take the points back is the surprising part, and leaving the
  // normal pointer there made the refused right-click look like a dead click.
  const blocked = dimmed || lockedIn || (!spendable && !refundable)

  const [scope, animate] = useAnimate<HTMLButtonElement>()
  const reduceMotion = useReducedMotion()
  const previousRank = useRef(rank)

  useEffect(() => {
    // The focal animation: a single pop when a point goes in. Refunds are
    // deliberately silent — undo shouldn't celebrate.
    if (rank > previousRank.current && !reduceMotion && scope.current) {
      animate(scope.current, { scale: [1, 1.08, 1] }, { type: 'spring', bounce: 0, visualDuration: 0.2 })
    }
    previousRank.current = rank
  }, [rank, reduceMotion, animate, scope])

  const state = !available
    ? ' (locked)'
    : dimmed
      ? ' (no points remaining)'
      : lockedIn
        ? ' (cannot be unlearned yet)'
        : ''
  const label = `${talent.name}, rank ${rank} of ${talent.maxRank}${state}`

  return (
    <Tooltip content={<TalentTooltipContent cls={cls} build={build} tree={tree} talent={talent} />}>
      <button
        ref={scope}
        type="button"
        aria-label={label}
        aria-disabled={!spendable && !refundable}
        style={{
          gridRow: talent.pos.row,
          gridColumn: talent.pos.col,
        }}
        onClick={onSpend}
        onContextMenu={(event) => {
          event.preventDefault()
          onRefund()
        }}
        onKeyDown={(event) => {
          // Shift+Enter mirrors right click for keyboard users.
          if (event.shiftKey && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault()
            onRefund()
          }
        }}
        className={cn(
          'relative size-[var(--cell)] rounded-[var(--radius-tile)] border-2 bg-muted',
          'transition-[border-color,box-shadow,opacity,filter] duration-[var(--duration-fast)] ease-[var(--ease-standard)]',
          'overflow-visible',
          dimmed
            ? 'border-border opacity-45 grayscale'
            : 'border-border-strong hover:border-foreground/60',
          rank > 0 && !maxed && 'border-available hover:border-available',
          // Maxed is a finished state, not an invitation, so it gets the same
          // treatment as every other tile — only the border colour differs.
          maxed && 'border-maxed hover:border-maxed',
          blocked && 'cursor-not-allowed',
        )}
      >
        <span className="block size-full overflow-hidden rounded-[4px]">
          <TalentIcon icon={talent.icon} name={talent.name} />
        </span>

        {/* Rank badge. Mono digits keep the dense grid scannable. */}
        <span
          aria-hidden="true"
          className={cn(
            'absolute -right-1.5 -bottom-1.5 min-w-[1.76rem] rounded border px-1',
            'bg-background/95 text-center font-mono text-[0.75rem] leading-[1.27rem] font-bold tabular-nums',
            maxed
              ? 'border-maxed text-maxed'
              : rank > 0
                ? 'border-available text-available'
                : 'border-border text-muted-foreground',
          )}
        >
          {rank}/{talent.maxRank}
        </span>
      </button>
    </Tooltip>
  )
}
