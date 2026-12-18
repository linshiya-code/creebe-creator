import { Mail } from 'lucide-react'
import { siteConfig } from '../../config/site'
import { Logo } from '../ui/Logo'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(60%_100%_at_50%_100%,#350811_0%,transparent_100%)]"
      />
      <div className="relative mx-auto max-w-[90rem] px-5 pt-16 sm:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">{siteConfig.description}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-4 text-sm md:col-span-4 md:col-start-8">
            <a href={siteConfig.privacyUrl} className="text-mist transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href={siteConfig.termsUrl} className="text-mist transition-colors hover:text-white">
              Terms and Conditions
            </a>
            <a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex items-center gap-2 text-white transition-colors hover:text-flame">
              <Mail className="size-4 text-ruby" />
              {siteConfig.contactEmail}
            </a>
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="mt-16 select-none text-center font-display text-[clamp(5rem,26vw,24rem)] leading-[0.75] tracking-[-0.06em] text-outline"
        >
          {siteConfig.name}
        </p>

        <div className="relative flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-mist sm:flex-row sm:justify-between">
          <span>
            © {year} {siteConfig.name}. All rights reserved.
          </span>
          <span>Made for creators</span>
        </div>
      </div>
    </footer>
  )
}
