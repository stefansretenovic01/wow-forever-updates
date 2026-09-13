import type { Talent, TalentTree as TalentTreeType, WowClass } from '@/data/types'
import { cn } from '@/lib/utils'
import { prereqMet, prereqOf, spentInTree, type Build } from '@/talents/rules'
import { RotateCcw } from 'lucide-react'
import { TalentArrow } from './TalentArrow'
import { TalentIcon } from './TalentIcon'
import { TalentTile } from './TalentTile'

type Props = {
  cls: WowClass
  build: Build
  tree: TalentTreeType
  onSpend: (tree: TalentTreeType, talent: Talent) => void
  onRefund: (tree: TalentTreeType, talent: Talent) => void
  onReset: (treeId: string) => void
  className?: string
}

const COLUMNS = 4

export function TalentTree({ cls, build, tree, onSpend, onRefund, onReset, className }: Props) {
  const spent = spentInTree(build, tree.id)
  const rows = tree.talents.reduce((max, t) => Math.max(max, t.pos.row), 1)
  const arrows = tree.talents
    .map((talent) => ({ talent, prereq: prereqOf(tree, talent) }))
    .filter((pair): pair is { talent: Talent; prereq: Talent } => Boolean(pair.prereq))

  return (
    <section
      aria-label={`${tree.name} talents`}
      className={cn(
        'flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border',
        'bg-card/92 backdrop-blur-sm',
        className,
      )}
    >
      <header className="flex items-center gap-3 border-b border-border bg-surface/80 px-3 py-2.5">
        <span className="size-7 shrink-0 overflow-hidden rounded-full border border-border-strong">
          <TalentIcon icon={tree.icon} name={tree.name} />
        </span>
        <h2 className="min-w-0 flex-1 truncate text-sm font-semibold">{tree.name}</h2>

        <span
          className={cn(
            'font-mono text-sm font-bold tabular-nums',
            spent > 0 ? 'text-[var(--color-class)]' : 'text-muted-foreground',
          )}
        >
          {spent}
        </span>

        <button
          type="button"
          onClick={() => onReset(tree.id)}
          disabled={spent === 0}
          title={`Reset ${tree.name}`}
          aria-label={`Reset ${tree.name}`}
          className={cn(
            'rounded p-1 text-muted-foreground transition-colors duration-[var(--duration-instant)]',
            'hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30',
          )}
        >
          <RotateCcw className="size-4" aria-hidden="true" />
        </button>
      </header>

      <div className="flex flex-1 justify-center overflow-x-auto p-4">
        <div
          className="relative grid shrink-0 gap-[var(--gap)]"
          style={{
            gridTemplateColumns: `repeat(${COLUMNS}, var(--cell))`,
            gridTemplateRows: `repeat(${rows}, var(--cell))`,
          }}
        >
          {arrows.map(({ talent, prereq }) => (
            <TalentArrow
              key={`arrow-${talent.id}`}
              from={prereq.pos}
              to={talent.pos}
              met={prereqMet(build, tree, talent)}
            />
          ))}

          {tree.talents.map((talent) => (
            <TalentTile
              key={talent.id}
              cls={cls}
              build={build}
              tree={tree}
              talent={talent}
              onSpend={() => onSpend(tree, talent)}
              onRefund={() => onRefund(tree, talent)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
