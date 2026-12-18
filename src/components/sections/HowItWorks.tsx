import { steps } from '../../data/content'
import { cn } from '../../lib/cn'
import { SectionHeading } from '../ui/SectionHeading'

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-burgundy/60 py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(40rem_25rem_at_10%_0%,rgb(229_27_53/0.22),transparent_60%)]" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              Three steps.
              <br />
              One creative <span className="text-brand">journey.</span>
            </>
          }
        />

        <ol className="mt-16 space-y-6 md:space-y-0">
          {steps.map((step, i) => (
            <li
              key={step.number}
              className={cn(
                'relative grid items-center gap-2 border-t border-white/10 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:py-10',
                i % 2 === 1 && 'md:[&>div:first-child]:order-2',
              )}
            >
              <div className={cn('flex items-baseline gap-4', i % 2 === 1 && 'md:justify-end')}>
                <span className="font-display text-[5.5rem] leading-none text-outline sm:text-[9rem]" aria-hidden="true">
                  {step.number}
                </span>
                <span className="font-display text-5xl text-white sm:text-7xl">
                  {step.title.split(' ').map((word, j) => (
                    <span key={j} className={cn(j > 0 && 'text-brand')}>
                      {j > 0 && ' '}
                      {word}
                    </span>
                  ))}
                </span>
              </div>
              <p className={cn('max-w-md text-lg leading-relaxed text-muted', i % 2 === 1 && 'md:justify-self-start')}>
                <span className="sr-only">Step {step.number}: </span>
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
