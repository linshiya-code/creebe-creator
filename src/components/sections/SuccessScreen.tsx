import { useEffect, useRef } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import type { Registration } from '../../lib/types'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'

const shapes = [
  'left-[6%] top-[18%] size-16 rounded-2xl bg-cyan rotate-12',
  'right-[8%] top-[14%] size-12 rounded-full bg-orange',
  'left-[10%] bottom-[14%] size-10 rotate-45 bg-lime',
  'right-[12%] bottom-[18%] size-20 rounded-full border-[10px] border-purple',
]

export function SuccessScreen({ registration, onBack }: { registration: Registration; onBack: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null)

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
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <div className="absolute -left-40 top-0 -z-10 size-[30rem] rounded-full bg-cyan/15 blur-[130px]" aria-hidden="true" />
      <div className="absolute -right-40 bottom-0 -z-10 size-[30rem] rounded-full bg-orange/15 blur-[130px]" aria-hidden="true" />
      {shapes.map((cls, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`absolute -z-10 hidden animate-float opacity-90 md:block ${cls}`}
          style={{ animationDelay: `${i * 0.7}s` }}
        />
      ))}

      <header className="border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-5 sm:px-8">
          <Logo />
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center px-5 py-14">
        <div className="w-full max-w-2xl text-center">
          <div className="mx-auto grid size-20 place-items-center rounded-full bg-cyan text-bg shadow-[0_0_60px_-10px] shadow-cyan animate-pop">
            <Check className="size-10" strokeWidth={3} />
          </div>

          <h1
            ref={headingRef}
            tabIndex={-1}
            className="mt-8 font-display text-6xl leading-[0.9] text-white outline-none sm:text-8xl"
          >
            You're on
            <br />
            the <span className="text-cyan">list!</span>
          </h1>
          <div className="mx-auto mt-5 h-2.5 w-32 -skew-x-12 bg-orange" aria-hidden="true" />
          <p className="mx-auto mt-7 max-w-md text-lg leading-relaxed text-muted">
            Thanks for joining our creator community. We'll notify you when we launch.
          </p>

          <dl className="mx-auto mt-10 max-w-md divide-y divide-line rounded-2xl border border-line bg-surface px-5 text-left text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3">
                <dt className="font-semibold uppercase tracking-wider text-muted">{label}</dt>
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
