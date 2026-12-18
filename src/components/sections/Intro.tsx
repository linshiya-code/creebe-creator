import { highlights, mockCreators } from '../../data/content'
import { Eyebrow } from '../ui/SectionHeading'
import { Portrait } from '../ui/Portrait'

export function Intro() {
  const feature = mockCreators[3]
  return (
    <section id="intro" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <Eyebrow>The platform</Eyebrow>
          <div className="mt-8 hidden aspect-[3/4] w-48 overflow-hidden border border-white/10 lg:block xl:w-56">
            <Portrait avatar={feature.avatar} light="right" />
          </div>
        </div>

        <div className="lg:col-span-9">
          <p className="font-display text-[clamp(2rem,5.6vw,5.25rem)] normal-case leading-[1.02] tracking-[-0.04em] text-white">
            Creebe is where creators meet <span className="text-ruby">businesses</span>. Make promotional content,
            join real campaigns, and be rewarded for the <span className="text-ruby">performance</span> you earn.
          </p>

          <ul className="mt-16 grid gap-10 sm:grid-cols-3 lg:mt-24">
            {highlights.map(({ title, description, icon: Icon }, i) => (
              <li key={title} className="group border-t border-white/15 pt-6 transition-colors hover:border-ruby">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs tracking-[0.18em] text-mist">0{i + 1}</span>
                  <Icon className="size-5 text-ruby transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-2xl leading-[1.05] text-white">{title}</h3>
                <p className="mt-3 max-w-xs leading-relaxed text-mist">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
