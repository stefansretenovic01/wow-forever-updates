import type { WowClass } from '@/data/types'
import { cn } from '@/lib/utils'
import { buildUrl } from '@/talents/encode'
import { pointsRemaining, requiredLevel, spentInTree, totalSpent, type BuildState } from '@/talents/rules'
import { Check, Link2, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'

type Props = {
  cls: WowClass
  state: BuildState
  onResetAll: () => void
}

export function BuildSummary({ cls, state, onResetAll }: Props) {
  const spent = totalSpent(state.build)
  const remaining = pointsRemaining(cls, state.build)
  const level = requiredLevel(cls, state.build)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  async function copyLink() {
    const url = buildUrl(cls, state)
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    } catch {
      // Clipboard access can be denied or unavailable over plain HTTP; showing
      // the URL still lets the user copy it by hand.
      window.prompt('Copy this link', url)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[var(--radius-card)] border border-border bg-card/92 px-4 py-3 backdrop-blur-sm">
      <p
        aria-hidden="true"
        className="border-r border-border pr-6 text-xl font-bold tracking-tight text-[var(--color-class)]"
      >
        {cls.name}
      </p>

      <Stat label="Points spent">
        <span className="text-[var(--color-class)]">{spent}</span>
        <span className="text-muted-foreground">/{cls.maxPoints}</span>
      </Stat>

      <Stat label="Distribution">
        {cls.trees.map((tree, i) => (
          <span key={tree.id}>
            {i > 0 && <span className="text-muted-foreground">/</span>}
            <span className={spentInTree(state.build, tree.id) ? '' : 'text-muted-foreground'}>
              {spentInTree(state.build, tree.id)}
            </span>
          </span>
        ))}
      </Stat>

      <Stat label="Required level">
        {level === null ? <span className="text-muted-foreground">—</span> : level}
      </Stat>

      <Stat label="Remaining">
        <span className={remaining === 0 ? 'text-muted-foreground' : ''}>{remaining}</span>
      </Stat>

      <div className="ml-auto flex items-center gap-2">
        <Action onClick={copyLink} disabled={spent === 0}>
          {copied ? (
            <Check className="size-4 text-available" aria-hidden="true" />
          ) : (
            <Link2 className="size-4" aria-hidden="true" />
          )}
          {copied ? 'Copied' : 'Copy link'}
        </Action>

        <Action onClick={onResetAll} disabled={spent === 0}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Reset
        </Action>
      </div>
    </div>
  )
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs tracking-wide text-muted-foreground uppercase">{label}</span>
      <span className="font-mono text-lg leading-tight font-bold tabular-nums">{children}</span>
    </div>
  )
}

function Action({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex min-h-11 items-center gap-2 rounded-[var(--radius-tile)] border border-border-strong px-3 text-sm font-medium',
        'transition-colors duration-[var(--duration-instant)] hover:border-foreground/60 hover:bg-muted',
        'disabled:pointer-events-none disabled:opacity-40',
      )}
    >
      {children}
    </button>
  )
}
