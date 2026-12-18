import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-wide transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan/40 disabled:cursor-not-allowed disabled:opacity-40 select-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-cyan text-bg hover:bg-[#3dd6ef] disabled:hover:bg-cyan',
  secondary:
    'border border-white/25 text-white hover:border-white hover:bg-white hover:text-bg',
  ghost: 'text-muted hover:text-white',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-5 text-xs',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-8 text-sm sm:text-base',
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
