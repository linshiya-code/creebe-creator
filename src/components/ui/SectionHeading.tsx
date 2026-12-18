import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Small index-style label: a rule, then uppercase text. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('inline-flex items-center gap-3 font-display text-xs tracking-[0.18em] text-ruby', className)}>
      <span aria-hidden="true" className="h-px w-8 bg-ruby" />
      {children}
    </p>
  )
}
