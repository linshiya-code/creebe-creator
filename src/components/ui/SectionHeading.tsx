import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Diamond } from './Diamond'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand sm:text-sm', className)}>
      <Diamond className="size-2" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-3xl text-center', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-[2.75rem] leading-[0.95] text-white sm:text-6xl lg:text-7xl">{title}</h2>
      {description && (
        <p className={cn('mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      )}
    </div>
  )
}
