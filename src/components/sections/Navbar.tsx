import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/content'
import { cn } from '../../lib/cn'
import { ButtonLink } from '../ui/Button'
import { Logo } from '../ui/Logo'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled || open ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 sm:px-10 lg:h-20" aria-label="Main">
        <a
          href="#top"
          onClick={close}
          aria-label="Back to top"
          className="group relative z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
        >
          <Logo />
        </a>

        <div className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 font-display text-[0.78rem] tracking-[0.14em] text-mist transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ruby transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ButtonLink href="#join" size="sm" className="hidden sm:inline-flex">
            Join as Creator
          </ButtonLink>
          <button
            type="button"
            className="relative z-10 grid size-10 place-items-center border border-white/20 text-white transition-colors hover:border-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Full-screen menu (mobile / tablet) */}
      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-0 -z-10 flex flex-col justify-between overflow-y-auto bg-[radial-gradient(120%_70%_at_100%_100%,#8f1025_0%,#350811_45%,#080608_100%)] px-5 pb-8 pt-24 transition-[opacity,visibility] duration-300 sm:px-10 lg:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <div className="flex flex-col">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              tabIndex={open ? 0 : -1}
              className="flex items-baseline gap-4 border-b border-white/10 py-5 font-display text-[clamp(2.25rem,10vw,4.5rem)] leading-none text-white transition-colors hover:text-flame"
            >
              <span className="text-xs tracking-widest text-ruby">0{i + 1}</span>
              {link.label}
            </a>
          ))}
        </div>
        <ButtonLink href="#join" size="lg" onClick={close} tabIndex={open ? 0 : -1} className="mt-10 w-full">
          Join as Creator
        </ButtonLink>
      </div>
    </header>
  )
}
