import { siteConfig } from '../../config/site'
import { cn } from '../../lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="grid size-8 -rotate-6 place-items-center rounded-lg bg-gradient-to-br from-crimson to-brand transition-transform duration-300 group-hover:rotate-0">
        <svg viewBox="0 0 24 24" className="size-4 translate-x-px fill-white" aria-hidden="true">
          <path d="M8 5.5v13l10.5-6.5z" />
        </svg>
      </span>
      <span className="font-display text-2xl leading-none text-white">
        {siteConfig.name}
        <span className="text-warm">.</span>
      </span>
    </span>
  )
}
