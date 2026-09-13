import type { TalentPos } from '@/data/types'
import { cn } from '@/lib/utils'

/**
 * Prerequisite arrows.
 *
 * Drawn with calc() against the grid's `--cell` and `--gap` variables rather
 * than a measured SVG overlay, so they stay correct when the tile size changes
 * at a breakpoint — no layout measurement, no resize observer.
 */

const CELL = 'var(--cell)'
const PITCH = `calc(var(--cell) + var(--gap))`

/** Distance from the grid origin to the start of row/column `n` (1-indexed). */
const start = (n: number) => `calc(${PITCH} * ${n - 1})`
/** Distance from the grid origin to the centre of row/column `n`. */
const center = (n: number) => `calc(${PITCH} * ${n - 1} + ${CELL} / 2)`
/** Distance from the grid origin to the far edge of row/column `n`. */
const end = (n: number) => `calc(${start(n)} + ${CELL})`

type Props = {
  from: TalentPos
  to: TalentPos
  met: boolean
}

export function TalentArrow({ from, to, met }: Props) {
  // A met prerequisite means the talent behind it is maxed, so the arrow uses
  // the same orange that marks a maxed tile.
  const color = met ? 'bg-maxed' : 'bg-border-strong'
  const head = met ? 'border-t-maxed' : 'border-t-border-strong'
  const segment = cn('absolute', color)

  const vertical = from.col === to.col
  const horizontal = from.row === to.row

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 transition-opacity duration-[var(--duration-base)]',
        met ? 'opacity-90' : 'opacity-40',
      )}
    >
      {horizontal ? (
        // Same row: one horizontal run, arrowhead pointing along it.
        <>
          <span
            className={cn(segment, 'h-0.5')}
            style={{
              top: `calc(${center(from.row)} - 1px)`,
              left: end(from.col),
              width: `calc(${start(to.col)} - ${end(from.col)})`,
            }}
          />
          <Head
            className={head}
            style={{
              top: `calc(${center(to.row)} - 4px)`,
              left: `calc(${start(to.col)} - 9px)`,
              transform: 'rotate(-90deg)',
            }}
          />
        </>
      ) : (
        <>
          {/* Vertical run: down from the prerequisite. Stops at the target row
              centre when the arrow also has to travel sideways. */}
          <span
            className={cn(segment, 'w-0.5')}
            style={{
              left: `calc(${center(from.col)} - 1px)`,
              top: end(from.row),
              height: vertical
                ? `calc(${start(to.row)} - ${end(from.row)})`
                : `calc(${center(to.row)} - ${end(from.row)})`,
            }}
          />

          {vertical ? (
            <Head
              className={head}
              style={{
                left: `calc(${center(to.col)} - 5px)`,
                top: `calc(${start(to.row)} - 7px)`,
              }}
            />
          ) : (
            <>
              {/* Sideways run along the target row. */}
              <span
                className={cn(segment, 'h-0.5')}
                style={{
                  top: `calc(${center(to.row)} - 1px)`,
                  left:
                    to.col > from.col
                      ? center(from.col)
                      : `calc(${end(to.col)} + 0px)`,
                  width:
                    to.col > from.col
                      ? `calc(${start(to.col)} - ${center(from.col)})`
                      : `calc(${center(from.col)} - ${end(to.col)})`,
                }}
              />
              <Head
                className={head}
                style={{
                  top: `calc(${center(to.row)} - 4px)`,
                  left:
                    to.col > from.col
                      ? `calc(${start(to.col)} - 9px)`
                      : `calc(${end(to.col)} + 1px)`,
                  transform: to.col > from.col ? 'rotate(-90deg)' : 'rotate(90deg)',
                }}
              />
            </>
          )}
        </>
      )}
    </div>
  )
}

/** A CSS triangle pointing down; rotated by the caller for other directions. */
function Head({ className, style }: { className: string; style: React.CSSProperties }) {
  return (
    <span
      className={cn(
        'absolute h-0 w-0 border-x-5 border-t-7 border-x-transparent',
        className,
      )}
      style={style}
    />
  )
}
