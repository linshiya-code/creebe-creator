import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden font-display text-[0.8rem] tracking-[0.04em] transition-[background-color,border-color,color,transform,box-shadow] duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:cursor-not-allowed disabled:opacity-40 select-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-b from-ruby to-crimson text-white shadow-[0_10px_30px_-12px_rgb(229_27_53/0.7)] hover:from-flame hover:to-ruby disabled:hover:from-ruby disabled:hover:to-crimson',
  secondary: 'border border-white/30 text-white hover:border-white hover:bg-white hover:text-ink',
  ghost: 'text-mist hover:text-white',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-5',
  md: 'h-12 px-6',
  lg: 'h-14 px-8 sm:text-[0.9rem]',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

export const buttonClasses = (variant: Variant = 'primary', size: Size = 'md', className?: string) =>
  cn(base, variants[variant], sizes[size], className)

export function Button({
  variant,
  size,
  className,
  children,
  type = 'button',
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </a>
  )
}
