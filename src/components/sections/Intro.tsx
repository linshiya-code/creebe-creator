import { accentClasses, introPoints } from '../../data/content'
import { cn } from '../../lib/cn'
import { SectionHeading } from '../ui/SectionHeading'

export function Intro() {
  return (
    <section id="platform" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="The creator economy"
            title={
              <>
                Where creativity meets <span className="text-brand">opportunity.</span>
              </>
            }
            description="We bring businesses and content creators together to create meaningful promotional collaborations."
          />
        </div>

        <ol className="relative">
          <span className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-gradient-to-b from-brand via-crimson/60 to-transparent" aria-hidden="true" />
          {introPoints.map((point, i) => {
            const a = accentClasses[point.accent]
            return (
              <li key={point.title} className="relative flex gap-6 pb-12 last:pb-0 sm:gap-8">
                <span className={cn('relative z-10 grid size-11 shrink-0 place-items-center rounded-full text-white ring-8 ring-bg', i === 2 ? 'bg-rose text-wine' : a.bg)}>
                  <point.icon className="size-5" />
                </span>
                <div className="-mt-1">
                  <span className="font-display text-sm tracking-widest text-brand">0{i + 1}</span>
                  <h3 className="mt-1 font-display text-3xl leading-[1.02] text-white sm:text-5xl">{point.title}</h3>
                  <p className="mt-3 max-w-md text-muted">{point.description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
