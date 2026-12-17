import { ArrowUpRight } from 'lucide-react'
import { accentClasses, benefits } from '../../data/content'
import { cn } from '../../lib/cn'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Benefits() {
  return (
    <section id="benefits" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Benefits"
            title={
              <>
                Why creators <span className="text-orange">join</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit, i) => (
            <Reveal key={benefit.title} delay={i * 110} className={cn(i === 1 && 'md:translate-y-10')}>
              <article
                className={cn(
                  'group relative flex h-full min-h-80 flex-col overflow-hidden rounded-[2rem] p-8 text-bg transition-transform duration-300 hover:-translate-y-2 hover:-rotate-1 sm:p-9',
                  accentClasses[benefit.accent].bg,
                )}
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl bg-bg text-white">
                    <benefit.icon className="size-6" />
                  </span>
                  <ArrowUpRight className="size-8 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <h3 className="mt-auto pt-12 font-display text-4xl leading-[0.95] sm:text-[2.75rem]">{benefit.title}</h3>
                <p className="mt-4 text-base font-medium leading-relaxed text-bg/80">{benefit.description}</p>
                <span className="pointer-events-none absolute -bottom-16 -right-16 size-44 rounded-full border-[18px] border-bg/10" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
