import { Fragment } from 'react'
import { marqueeItems } from '../../data/content'

export function Marquee() {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marqueeItems.map((item) => (
        <Fragment key={item}>
          <span className="px-6 font-display text-2xl whitespace-nowrap text-bg sm:text-4xl">{item}</span>
          <span className="text-xl text-bg sm:text-2xl">◆</span>
        </Fragment>
      ))}
    </div>
  )

  return (
    <div className="relative -rotate-1 overflow-hidden border-y-2 border-bg bg-cyan py-4 sm:py-5">
      <p className="sr-only">{marqueeItems.join(', ')}</p>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]" aria-hidden="true">
        {row(false)}
        {row(true)}
        {row(true)}
        {row(true)}
      </div>
    </div>
  )
}
