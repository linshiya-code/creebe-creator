import { useEffect, useRef } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { mockCreators } from '../../data/content'
import type { Registration } from '../../lib/types'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { Portrait } from '../ui/Portrait'

export function SuccessScreen({ registration, onBack }: { registration: Registration; onBack: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const art = mockCreators[4]

  useEffect(() => {
    window.scrollTo({ top: 0 })
    headingRef.current?.focus()
  }, [])

  const rows: Array<[string, string]> = [
    ['Name', registration.fullName],
    ['City', registration.city],
    ['WhatsApp', registration.whatsapp],
    ['Email', registration.email],
  ]
  if (registration.instagram) rows.push(['Instagram', `@${registration.instagram}`])

  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(80%_70%_at_20%_100%,#8f1025_0%,#350811_45%,#080608_100%)]">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 -z-10 hidden w-[42%] [mask-image:linear-gradient(to_right,transparent,black_45%)] lg:block"
      >
        <Portrait avatar={art.avatar} light="left" />
      </div>

      <header className="border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center px-5 sm:px-10">
          <Logo />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[90rem] flex-1 items-center px-5 py-14 sm:px-10">
        <div className="w-full max-w-2xl">
          <div className="grid size-16 place-items-center bg-ruby text-white animate-pop">
            <Check className="size-8" strokeWidth={3} />
          </div>

          <h1
            ref={headingRef}
            tabIndex={-1}
            className="mt-8 font-display text-[clamp(3.5rem,13vw,10rem)] leading-[0.84] text-white outline-none"
          >
            You're on
            <br />
            the <span className="text-flame">list.</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-white/75">
            Thanks for joining our creator community. We'll notify you when we launch.
          </p>

          <dl className="mt-10 max-w-md divide-y divide-white/15 border-y border-white/20 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3.5">
                <dt className="font-display text-xs tracking-[0.14em] text-mist">{label}</dt>
                <dd className="truncate font-semibold text-white">{value}</dd>
              </div>
            ))}
          </dl>

          <Button size="lg" variant="secondary" className="mt-10" onClick={onBack}>
            <ArrowLeft className="size-5" />
            Back to home
          </Button>
        </div>
      </div>
    </main>
  )
}
