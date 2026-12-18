import { Mail } from 'lucide-react'
import { siteConfig } from '../../config/site'
import { Logo } from '../ui/Logo'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line bg-gradient-to-b from-bg to-burgundy/50">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">{siteConfig.description}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-3 text-sm font-semibold sm:flex-row sm:items-center sm:gap-8">
            <a href={siteConfig.privacyUrl} className="text-muted transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href={siteConfig.termsUrl} className="text-muted transition-colors hover:text-white">
              Terms and Conditions
            </a>
            <a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex items-center gap-2 text-white transition-colors hover:text-brand">
              <Mail className="size-4 text-brand" />
              {siteConfig.contactEmail}
            </a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <span>
            © {year} {siteConfig.name}. All rights reserved.
          </span>
          <span>Made for creators ◆</span>
        </div>
      </div>
    </footer>
  )
}
