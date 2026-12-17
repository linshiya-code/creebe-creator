import { BadgeCheck, MapPin } from 'lucide-react'
import { accentClasses, mockCreators } from '../../data/content'
import { cn } from '../../lib/cn'
import { CreatorAvatar } from '../ui/CreatorAvatar'
import { InstagramIcon } from '../ui/InstagramIcon'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const tilts = ['md:-rotate-2', 'md:rotate-1 md:translate-y-8', 'md:-rotate-1', 'md:rotate-2', 'md:-rotate-1 md:translate-y-8', 'md:rotate-1']

export function CreatorShowcase() {
  return (
    <section id="discover" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Fresh creators"
              title={
                <>
                  Meet the creator <span className="text-cyan">community</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xs text-sm text-muted md:text-right">
              Sample profiles for illustration only. These are fictional creators, not platform members.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 md:pb-8">
          {mockCreators.map((creator, i) => {
            const a = accentClasses[creator.accent]
            return (
              <li key={creator.handle} className={cn('transition-transform duration-300 hover:rotate-0', tilts[i % tilts.length])}>
                <Reveal delay={(i % 3) * 100}>
                  <article className="group overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-2 hover:border-white/25">
                    <div className={cn('relative aspect-[4/4.2] overflow-hidden', a.bg)}>
                      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(#050505_1.5px,transparent_1.5px)] [background-size:14px_14px]" />
                      <div className="absolute inset-x-4 bottom-0 top-6 transition-transform duration-500 group-hover:scale-105">
                        <CreatorAvatar avatar={creator.avatar} />
                      </div>
                      <span className="absolute left-3 top-3 rounded-full bg-bg px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white sm:text-[11px]">
                        {creator.category}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate font-display text-xl leading-none text-white sm:text-2xl">{creator.name}</h3>
                        <BadgeCheck className={cn('size-4 shrink-0', a.text)} />
                      </div>
                      <p className="mt-2 flex items-center gap-1.5 truncate text-xs text-white/70 sm:text-sm">
                        <InstagramIcon className="size-3.5 shrink-0" />
                        <span className="truncate">@{creator.handle}</span>
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted sm:text-sm">
                        <MapPin className="size-3.5 shrink-0" />
                        {creator.city}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
