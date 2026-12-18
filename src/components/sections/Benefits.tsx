import { benefits } from '../../data/content'
import { cn } from '../../lib/cn'
import { SectionHeading } from '../ui/SectionHeading'

const layout = [
  'md:col-span-3 lg:col-span-3',
  'md:col-span-3 lg:col-span-3',
  'md:col-span-2 lg:col-span-2',
  'md:col-span-2 lg:col-span-2',
  'md:col-span-2 lg:col-span-2',
]

export function Benefits() {
  return (
    <section id="benefits" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Creator benefits"
          title={
            <>
              Your content.
              <br />
              Your <span className="text-brand">opportunities.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-4 md:grid-cols-6">
          {benefits.map((benefit, i) => (
            <article
              key={benefit.title}
              className={cn(
                'group relative flex min-h-56 flex-col overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-surface-2 to-surface p-7 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-brand/60 sm:p-8',
                layout[i],
              )}
            >
              <span className="pointer-events-none absolute -right-4 -top-8 font-display text-[8rem] leading-none text-outline select-none" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="relative grid size-12 place-items-center rounded-xl bg-brand/15 text-brand ring-1 ring-brand/40 transition-colors group-hover:bg-brand group-hover:text-white">
                <benefit.icon className="size-5" />
              </span>
              <h3 className="relative mt-auto pt-10 font-display text-3xl leading-none text-white sm:text-4xl">{benefit.title}</h3>
              <p className="relative mt-3 text-muted">{benefit.description}</p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-crimson to-warm transition-transform duration-500 group-hover:scale-x-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
