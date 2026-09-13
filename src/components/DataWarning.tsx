/**
 * Site-wide caveat about the talent data.
 *
 * Every table is hand-transcribed from phone recordings, so some numbers are
 * still unconfirmed (see docs/questions/). The banner says so once, up front.
 *
 * It sits below the nav but outside the sticky header, so it does not stick
 * itself: it is read on load and then scrolls under the nav. Pinning it would
 * cost a permanent strip of height on a page whose whole job is showing a
 * dense grid.
 *
 * Colour is `--color-maxed` rather than a new warning token — it is already the
 * system's attention orange and already contrast-measured (7.40:1, see
 * docs/DESIGN-BRIEF.md §6). No talent state is in scope up here, so reusing it
 * cannot be confused with a maxed tile.
 */
export function DataWarning() {
  return (
    // Two layers: the nav's own backdrop treatment, plus the orange wash. The
    // wash alone is too transparent to guarantee the text's contrast over the
    // background art.
    <div className="border-b border-maxed/40 bg-background/90 backdrop-blur-md">
      <div className="bg-maxed/10">
        <div className="mx-auto flex max-w-[1600px] items-center gap-2.5 px-4 py-2 text-sm text-maxed sm:px-6">
          <WarningIcon />
          <p>Some values can be incorrect, not everything is 100% confirmed.</p>
        </div>
      </div>
    </div>
  )
}

function WarningIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 fill-current">
      <path d="M12 2.25a1.6 1.6 0 0 1 1.394.81l9.1 15.89A1.6 1.6 0 0 1 21.1 21.35H2.9a1.6 1.6 0 0 1-1.394-2.4l9.1-15.89A1.6 1.6 0 0 1 12 2.25Zm0 5.6a1.05 1.05 0 0 0-1.05 1.1l.28 5.05a.77.77 0 0 0 1.54 0l.28-5.05A1.05 1.05 0 0 0 12 7.85Zm0 8.3a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z" />
    </svg>
  )
}
