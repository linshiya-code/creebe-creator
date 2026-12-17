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
      {/* background glows */}
      <div className="absolute -left-40 top-20 -z-10 size-[30rem] rounded-full bg-purple/15 blur-[120px]" aria-hidden="true" />
      <div className="absolute -right-20 bottom-0 -z-10 size-[26rem] rounded-full bg-cyan/10 blur-[120px]" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <div>
          <Eyebrow className="animate-fade-in">Creators × Brands</Eyebrow>

          <h1 className="mt-5 font-display text-[clamp(3.6rem,17vw,5.5rem)] leading-[0.92] sm:text-[6.5rem] lg:text-[clamp(4rem,13.5svh,7.75rem)]">
            <span className="block text-white">Connect.</span>
            <span className="block text-cyan">Create.</span>
            <span className="block text-white">Get Rewarded.</span>
          </h1>
          <div className="mt-5 h-2.5 w-40 -skew-x-12 rounded-sm bg-orange sm:h-3 sm:w-56" aria-hidden="true" />

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted lg:mt-[clamp(1.25rem,3.5svh,1.75rem)]">
            Your creativity deserves opportunities. Connect with businesses, create promotional content, and earn
            rewards based on your performance.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:mt-[clamp(1.5rem,4.5svh,2.25rem)]">
            <ButtonLink href="#join" size="lg" className="group">
              Join as a Creator
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink href="#benefits" size="lg" variant="secondary">
              See Benefits
            </ButtonLink>
          </div>
        </div>

        <HeroArt />
      </div>
    </section>
  )
}
