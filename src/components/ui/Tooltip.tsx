import { cn } from '@/lib/utils'
import * as RadixTooltip from '@radix-ui/react-tooltip'
import type { ReactNode } from 'react'

export const TooltipProvider = RadixTooltip.Provider

type Props = {
  content: ReactNode
  children: ReactNode
  side?: RadixTooltip.TooltipContentProps['side']
  align?: RadixTooltip.TooltipContentProps['align']
  className?: string
}

/**
 * Radix handles the part that is genuinely hard here: collision-aware
 * positioning, and opening on keyboard focus as well as hover.
 */
export function Tooltip({ content, children, side = 'right', align = 'start', className }: Props) {
  return (
    <RadixTooltip.Root>
      <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
      <RadixTooltip.Portal>
        <RadixTooltip.Content
          side={side}
          align={align}
          sideOffset={10}
          collisionPadding={12}
          className={cn(
            'z-50 max-w-xs rounded-[var(--radius-card)] border border-border-strong bg-card/98 p-3',
            'text-sm leading-relaxed shadow-2xl shadow-black/60 backdrop-blur-sm',
            'data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0',
            className,
          )}
        >
          {content}
          <RadixTooltip.Arrow className="fill-border-strong" width={10} height={5} />
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  )
}
