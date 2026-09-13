import type { Talent, TalentTree as TalentTreeType, WowClass } from '@/data/types'
import { cn, treeBackgroundUrl } from '@/lib/utils'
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
      <header className="flex items-center gap-3 border-b border-border bg-surface/80 px-3.5 py-[0.7rem]">
        <span className="size-[1.9rem] shrink-0 overflow-hidden rounded-full border border-border-strong">
          <TalentIcon icon={tree.icon} name={tree.name} />
        </span>
        <h2 className="min-w-0 flex-1 truncate text-[0.95rem] font-semibold">{tree.name}</h2>

        <span
          className={cn(
            'font-mono text-[0.95rem] font-bold tabular-nums',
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
          <RotateCcw className="size-[1.1rem]" aria-hidden="true" />
        </button>
      </header>

      {/* The tree body, with the vanilla per-spec art behind it.

          The art is a layer of this wrapper rather than of the scroller
          inside it, so a narrow viewport scrolls the grid across a fixed
          background instead of dragging the painting along with it. It stops
          below the header on purpose: the header is the only text in this
          panel, and `bg-surface/80` isn't opaque enough to carry it over
          artwork. Tune the numbers in `index.css`, not here. */}
      <div className="relative flex flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${treeBackgroundUrl(tree.icon)})`,
            opacity: 'var(--tree-art-opacity)',
            filter: 'blur(var(--tree-art-blur)) saturate(var(--tree-art-saturate))',
          }}
        />
        {/* Scrim. Heaviest at the edges, where the art would otherwise fight
            the panel border and the tiles' own drop of contrast. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, color-mix(in oklab, var(--color-background) var(--tree-art-tint-edge), transparent), color-mix(in oklab, var(--color-background) var(--tree-art-tint-mid), transparent) 40%, color-mix(in oklab, var(--color-background) var(--tree-art-tint-edge), transparent))',
          }}
        />

        <div className="relative flex flex-1 justify-center overflow-x-auto p-[1.1rem]">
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
      </div>
    </section>
  )
}
