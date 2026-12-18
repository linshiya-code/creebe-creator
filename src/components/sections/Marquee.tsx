import { marqueeItems } from '../../data/content'

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="overflow-hidden border-y border-white/10 bg-wine py-5 sm:py-7" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center">
        {items.map((item, i) => (
          <span key={i} className="flex items-center">
            <span
              className={`px-6 font-display text-[clamp(2.25rem,6vw,5rem)] leading-none sm:px-10 ${
                i % 2 ? 'text-white' : 'text-outline'
              }`}
            >
              {item}
            </span>
            <span className="size-2 rotate-45 bg-ruby" />
          </span>
        ))}
      </div>
    </div>
  )
}
