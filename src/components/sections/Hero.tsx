import { ArrowDown, ArrowRight } from 'lucide-react'
import { mockCreators } from '../../data/content'
import { ButtonLink } from '../ui/Button'
import { Portrait } from '../ui/Portrait'

const lead = mockCreators[2]
const inset = mockCreators[0]

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-ink">
      {/* atmosphere */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(70%_60%_at_80%_25%,#350811_0%,#080608_70%)]"
      />

      {/* main portrait: full-bleed backdrop on mobile, right-hand plate on desktop */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[56svh] min-h-[22rem] lg:inset-y-0 lg:left-auto lg:right-[4vw] lg:h-full lg:w-auto lg:aspect-[4/5]"
        style={{
          maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
        }}
      >
        <div
          className="size-full lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
        >
          <Portrait avatar={lead.avatar} light="left" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent lg:via-transparent" />

      <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-end px-5 pb-10 pt-28 sm:px-10 lg:pb-14">
        {/* floating inset portrait (desktop) */}
        <figure
          aria-hidden="true"
          className="absolute right-10 top-[26%] hidden w-44 -rotate-3 border border-white/15 shadow-2xl shadow-black/60 xl:block"
        >
          <div className="aspect-[4/5]">
            <Portrait avatar={inset.avatar} light="right" />
          </div>
          <figcaption className="flex items-center justify-between bg-ink px-3 py-2 font-display text-[0.65rem] tracking-[0.14em] text-mist">
            <span>{inset.category}</span>
            <span className="text-ruby">●</span>
          </figcaption>
        </figure>

        <p className="animate-rise font-display text-xs tracking-[0.2em] text-flame [animation-delay:100ms]">
          Early access · Creators × Brands
        </p>

        <h1 className="mt-5 font-display text-[clamp(3.4rem,min(14.5vw,19svh),13.5rem)] leading-[0.82] tracking-[-0.05em]">
          <span className="block animate-rise text-white [animation-delay:200ms]">Connect.</span>
          <span className="block animate-rise bg-gradient-to-r from-ruby via-flame to-ruby bg-clip-text text-transparent [animation-delay:320ms]">
            Create.
          </span>
          <span className="block animate-rise text-white [animation-delay:440ms] lg:pl-[8vw]">Get Rewarded.</span>
        </h1>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <div className="animate-rise lg:col-span-5 [animation-delay:600ms]">
            <p className="max-w-md text-base leading-relaxed text-mist sm:text-lg">
              Your creativity deserves opportunities. Connect with businesses, create promotional content, and earn
              rewards based on your performance.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#join" size="lg">
                Join as a Creator
                <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="#benefits" size="lg" variant="secondary">
                See Benefits
              </ButtonLink>
            </div>
          </div>

          <dl className="hidden animate-rise grid-cols-3 gap-6 border-t border-white/15 pt-5 lg:col-span-5 lg:col-start-8 lg:grid [animation-delay:700ms]">
            {[
              ['Free', 'to join'],
              ['WhatsApp', 'verified signup'],
              ['Performance', 'based rewards'],
            ].map(([big, small]) => (
              <div key={big}>
                <dt className="font-display text-xl text-white">{big}</dt>
                <dd className="mt-1 text-sm text-mist">{small}</dd>
              </div>
            ))}
          </dl>
        </div>

        <a
          href="#intro"
          aria-label="Scroll to content"
          className="mt-10 hidden size-11 place-items-center self-start border border-white/20 text-white transition-colors hover:border-ruby hover:bg-ruby lg:grid"
        >
          <ArrowDown className="size-4" />
        </a>
      </div>
    </section>
  )
}
