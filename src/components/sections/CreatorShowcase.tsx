import { BadgeCheck, MapPin } from 'lucide-react'
import { mockCreators } from '../../data/content'
import { cn } from '../../lib/cn'
import { CreatorAvatar } from '../ui/CreatorAvatar'
import { InstagramIcon } from '../ui/InstagramIcon'
import { SectionHeading } from '../ui/SectionHeading'

const tilts = ['md:-rotate-2', 'md:rotate-1 md:translate-y-8', 'md:-rotate-1', 'md:rotate-2', 'md:-rotate-1 md:translate-y-8', 'md:rotate-1']

export function CreatorShowcase() {
  return (
    <section id="discover" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionHeading
              eyebrow="The creator community"
              title={
                <>
                  Creativity has no <span className="text-brand">category.</span>
                </>
              }
            />
          </div>
          <div>
            <p className="max-w-xs text-sm text-muted md:text-right">
              Sample profiles for illustration only. These are fictional creators, not platform members.
            </p>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 md:pb-8">
          {mockCreators.map((creator, i) => {
                        return (
              <li key={creator.handle} className={tilts[i % tilts.length]}>
                <div>
                  <article className="group overflow-hidden rounded-3xl border border-line bg-surface transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-white/25">
                    <div className={cn('relative aspect-[4/4.2] overflow-hidden bg-gradient-to-br from-burgundy via-crimson to-brand')}>
                      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(#080608_1.5px,transparent_1.5px)] [background-size:14px_14px]" />
                      <div className="absolute inset-x-4 bottom-0 top-6 transition-transform duration-500 group-hover:scale-105">
                        <CreatorAvatar avatar={creator.avatar} />
                      </div>
                      <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-white">
                        {creator.category}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate font-display text-xl leading-none text-white sm:text-2xl">{creator.name}</h3>
                        <BadgeCheck className={cn('size-4 shrink-0 text-brand')} />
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
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
