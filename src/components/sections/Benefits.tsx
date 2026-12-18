import { benefits, mockCreators } from '../../data/content'
import { Eyebrow } from '../ui/SectionHeading'
import { Portrait } from '../ui/Portrait'

export function Benefits() {
  const hero = mockCreators[1]
  return (
    <section id="benefits" className="relative overflow-hidden bg-gradient-to-b from-ink via-wine-deep to-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: sticky visual */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Benefits</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.75rem,7vw,6.25rem)] leading-[0.88]">
              Built to <span className="text-ruby">reward</span> the work.
            </h2>
            <div className="relative mt-10 aspect-[16/11] overflow-hidden border border-white/10 lg:aspect-[4/4.6]">
              <Portrait avatar={hero.avatar} light="right" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 flex items-end gap-4 bg-ruby px-5 py-4">
                <span className="font-display text-4xl leading-none">3</span>
                <span className="max-w-[9rem] font-display text-[0.7rem] leading-snug tracking-[0.14em]">
                  Reasons to join the early list
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: editorial rows */}
        <ol className="lg:col-span-7 lg:pt-28">
          {benefits.map(({ title, description, icon: Icon }, i) => (
            <li
              key={title}
              className="group relative overflow-hidden border-t border-white/15 py-10 last:border-b sm:py-14"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-crimson/50 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <div className="grid grid-cols-[auto_1fr] gap-x-6 sm:gap-x-10">
                <span className="font-display text-[clamp(4.5rem,11vw,9rem)] leading-[0.8] text-outline-ruby transition-colors duration-500 group-hover:text-ruby">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <Icon className="size-6 text-flame" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.6rem)] leading-[1.02]">{title}</h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-mist sm:text-lg">{description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
