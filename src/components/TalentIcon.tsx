import { cn, ICON_EXTENSIONS, iconUrl } from '@/lib/utils'
import { useState } from 'react'

type Props = {
  icon: string
  /** Used for the fallback glyph, never rendered as alt text. */
  name: string
  className?: string
}

/**
 * Renders an icon slug from `public/icons/`, trying each supported extension
 * before giving up.
 *
 * A missing file is expected rather than exceptional — talent art is being
 * collected class by class — so the fallback is a readable one: the talent's
 * initials on a muted tile.
 *
 * Decorative: whatever contains this already carries the accessible name.
 */
export function TalentIcon({ icon, name, className }: Props) {
  // The slug is kept alongside the attempt count so that a change of icon
  // restarts the probe by derivation, rather than through an effect that would
  // render the stale extension once first.
  const [probe, setProbe] = useState({ icon, attempt: 0 })
  const attempt = probe.icon === icon ? probe.attempt : 0

  const exhausted = attempt >= ICON_EXTENSIONS.length

  if (!icon || exhausted) {
    const initials = name
      .replace(/[^\p{L}\s]/gu, '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() ?? '')
      .join('')

    return (
      <span
        aria-hidden="true"
        className={cn(
          'grid h-full w-full place-items-center bg-muted font-mono text-[0.77rem] font-bold tracking-tight text-muted-foreground',
          className,
        )}
      >
        {initials || '?'}
      </span>
    )
  }

  return (
    <img
      // Remounting per attempt is what makes the browser retry the new src.
      key={ICON_EXTENSIONS[attempt]}
      src={iconUrl(icon, ICON_EXTENSIONS[attempt])}
      alt=""
      aria-hidden="true"
      draggable={false}
      loading="lazy"
      onError={() => setProbe({ icon, attempt: attempt + 1 })}
      className={cn('h-full w-full object-cover', className)}
    />
  )
}
