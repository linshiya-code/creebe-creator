import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '../ui/Button'
import { Eyebrow } from '../ui/SectionHeading'
import { HeroArt } from './HeroArt'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:flex lg:min-h-svh lg:items-center lg:pt-24 lg:pb-12"
    >
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_40rem_at_80%_30%,rgb(143_16_37/0.55),transparent_65%),radial-gradient(40rem_30rem_at_0%_100%,rgb(53_8_17/0.8),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <div>
          <Eyebrow className="animate-fade-in">Creators × Brands</Eyebrow>

          <h1 className="mt-5 font-display text-[clamp(3.6rem,17vw,5.5rem)] leading-[0.92] sm:text-[6.5rem] lg:text-[clamp(4rem,13.5svh,7.75rem)]">
            <span className="block text-white">Create.</span>
            <span className="block text-brand">Connect.</span>
            <span className="block text-white">Get Rewarded.</span>
          </h1>
          <div className="mt-5 h-1.5 w-40 rounded-full bg-gradient-to-r from-burgundy via-crimson to-warm sm:w-56" aria-hidden="true" />

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted lg:mt-[clamp(1.25rem,3.5svh,1.75rem)]">
            Your creativity deserves more opportunities. Connect with businesses, create promotional content and earn
            rewards based on your performance.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:mt-[clamp(1.5rem,4.5svh,2.25rem)]">
            <ButtonLink href="#join" size="lg" className="group">
              Join as a Creator
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink href="#how-it-works" size="lg" variant="secondary">
              Discover How It Works
            </ButtonLink>
          </div>
        </div>

        <HeroArt />
      </div>
    </section>
  )
}
