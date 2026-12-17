import { accentClasses, highlights } from '../../data/content'
import { cn } from '../../lib/cn'
import { Reveal } from '../ui/Reveal'

export function Highlights() {
  return (
    <section aria-label="Highlights" className="pb-20 sm:pb-28">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-3">
        {highlights.map((item, i) => {
          const a = accentClasses[item.accent]
          return (
            <Reveal key={item.title} delay={i * 110}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 sm:p-8">
                <span className="pointer-events-none absolute -right-3 -top-6 font-display text-[9rem] leading-none text-outline transition-colors duration-300 select-none group-hover:[-webkit-text-stroke-color:rgb(255_255_255/0.18)]">
                  0{i + 1}
                </span>
                <span className={cn('relative grid size-13 place-items-center rounded-2xl text-bg transition-transform duration-300 group-hover:-rotate-6', a.bg)}>
                  <item.icon className="size-6" />
                </span>
                <h3 className="relative mt-10 font-display text-3xl leading-none text-white">{item.title}</h3>
                <p className="relative mt-3 text-muted">{item.description}</p>
                <span className={cn('absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100', a.bg)} />
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
