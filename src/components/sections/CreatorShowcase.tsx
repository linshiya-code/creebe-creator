import { MapPin } from 'lucide-react'
import { mockCreators } from '../../data/content'
import { Eyebrow } from '../ui/SectionHeading'
import { InstagramIcon } from '../ui/InstagramIcon'
import { Portrait } from '../ui/Portrait'

export function CreatorShowcase() {
  return (
    <section id="discover" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-10">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow>Discover</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.88]">
              Creators who
              <br />
              <span className="text-ruby">own the frame.</span>
            </h2>
          </div>
          <p className="max-w-sm text-mist lg:col-span-4 lg:justify-self-end">
            A glimpse of the community we're building. These are illustrative sample profiles, not real users.
          </p>
        </div>
      </div>

      {/* mobile/tablet: swipeable rail · desktop: staggered grid */}
      <ul className="mx-auto mt-14 flex max-w-[90rem] snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-10 lg:mt-20 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:gap-y-10 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {mockCreators.map((c, i) => (
          <li
            key={c.handle}
            className={`group w-[72vw] shrink-0 snap-center sm:w-[44vw] lg:w-auto lg:shrink ${
              i % 3 === 1 ? 'lg:mt-20' : i % 3 === 2 ? 'lg:mt-8' : ''
            }`}
          >
            <article className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-wine transition-colors duration-500 group-hover:border-ruby/70 lg:aspect-[3/4]">
              <div className="size-full transition-transform duration-[900ms] ease-out group-hover:scale-105">
                <Portrait avatar={c.avatar} image={c.image} alt={`Sample portrait of ${c.name}`} light={i % 2 ? 'right' : 'left'} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />

              <span className="absolute left-4 top-4 border border-white/25 bg-ink/50 px-3 py-1.5 font-display text-[0.65rem] tracking-[0.16em] backdrop-blur-md">
                {c.category}
              </span>
              <span className="absolute right-4 top-4 font-display text-xs tracking-widest text-white/60">
                0{i + 1}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className="font-display text-3xl leading-none sm:text-4xl">{c.name}</h3>
                <div className="mt-3 h-px w-10 bg-ruby transition-all duration-500 group-hover:w-full" />
                <div className="mt-3 flex items-center justify-between gap-3 text-sm text-mist">
                  <span className="flex min-w-0 items-center gap-1.5 truncate">
                    <InstagramIcon className="size-3.5 shrink-0 text-flame" />
                    <span className="truncate">@{c.handle}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {c.city}
                  </span>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
