import { CLASSES } from '@/data/roster'
import { cn } from '@/lib/utils'
import { NavLink } from 'react-router'
import { TalentIcon } from './TalentIcon'

/**
 * Always-present class switcher, so changing class is one click from anywhere
 * in the calculator rather than a trip back to the home grid.
 */
export function ClassStrip({ activeId }: { activeId?: string }) {
  return (
    <nav aria-label="Class" className="flex flex-wrap gap-1.5">
      {CLASSES.map((cls) => {
        const active = cls.id === activeId
        return (
          <NavLink
            key={cls.id}
            to={`/${cls.id}`}
            title={cls.name}
            aria-label={cls.name}
            aria-current={active ? 'page' : undefined}
            style={{ '--color-class': cls.color } as React.CSSProperties}
            className={cn(
              'block size-11 shrink-0 overflow-hidden rounded-[var(--radius-tile)] border-2 bg-muted',
              'transition-[border-color,opacity] duration-[var(--duration-fast)] ease-[var(--ease-standard)]',
              active
                ? 'border-[var(--color-class)]'
                : 'border-border opacity-65 hover:border-border-strong hover:opacity-100',
            )}
          >
            <TalentIcon icon={cls.icon} name={cls.name} />
          </NavLink>
        )
      })}
    </nav>
  )
}
