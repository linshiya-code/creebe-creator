import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/content'
import { cn } from '../../lib/cn'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'

export function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 768 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-bg/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a
          href="#top"
          onClick={close}
          aria-label="Back to top"
          className="group rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan/40"
        >
          <Logo />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative px-3.5 py-2 text-sm font-semibold uppercase tracking-wider text-muted transition-colors after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-cyan after:transition-transform hover:text-white hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
          <ButtonLink href="#join" size="sm" className="ml-4">
            Join as Creator
          </ButtonLink>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-white/40 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          'overflow-hidden border-t border-white/10 transition-[max-height,opacity] duration-300 md:hidden',
          open ? 'max-h-[28rem] opacity-100' : 'pointer-events-none max-h-0 border-transparent opacity-0',
        )}
      >
        <div className="flex flex-col px-5 pb-6 pt-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              tabIndex={open ? 0 : -1}
              className="border-b border-white/10 py-4 font-display text-3xl text-white transition-colors hover:text-cyan"
            >
              {link.label}
            </a>
          ))}
          <ButtonLink href="#join" onClick={close} tabIndex={open ? 0 : -1} className="mt-6 w-full">
            Join as Creator
          </ButtonLink>
        </div>
      </div>
    </header>
  )
}
