import type { ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'
import { cn } from '../../lib/cn'

export const inputClasses = (invalid?: boolean, withIcon = true) =>
  cn(
    'block h-13 w-full rounded-xl border bg-bg text-[15px] text-white placeholder:text-white/30 transition-colors outline-none',
    'focus:border-cyan focus:ring-4 focus:ring-cyan/15',
    'disabled:opacity-60 read-only:text-white/70',
    withIcon ? 'pl-11 pr-4' : 'px-4',
    invalid ? 'border-orange focus:border-orange focus:ring-orange/20' : 'border-line hover:border-white/25',
  )

interface FieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: ReactNode
  children: ReactNode
  className?: string
}

export function Field({ id, label, required, error, hint, children, className }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-white/80">
        {label}
        {required ? (
          <span className="text-cyan" aria-hidden="true">*</span>
        ) : (
          <span className="font-medium normal-case tracking-normal text-muted">(optional)</span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-orange animate-fade-in" role="alert">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  )
}

/** Icon slot positioned inside an input wrapper (wrapper must be `relative`). */
export function InputIcon({ children }: { children: ReactNode }) {
  return (
    <span className="pointer-events-none absolute inset-y-0 left-0 flex w-11 items-center justify-center text-white/35 [&>svg]:size-[18px]">
      {children}
    </span>
  )
}
