import { siteConfig } from '../../config/site'
import { cn } from '../../lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="grid size-8 place-items-center rounded-full border border-ruby/70 transition-colors duration-300 group-hover:bg-ruby">
        <svg viewBox="0 0 24 24" className="size-3.5 translate-x-px fill-white" aria-hidden="true">
          <path d="M8 5.5v13l10.5-6.5z" />
        </svg>
      </span>
      <span className="font-display text-xl leading-none tracking-[-0.02em] text-white">
        {siteConfig.name}
      </span>
    </span>
  )
}
