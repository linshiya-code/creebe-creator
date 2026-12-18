import { cn } from '../../lib/cn'

/** Small rotated-square bullet used across the page. */
export function Diamond({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('inline-block size-2.5 shrink-0 rotate-45 bg-brand', className)} />
}
