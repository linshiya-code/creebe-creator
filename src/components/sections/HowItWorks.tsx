import { steps } from '../../data/content'
import { Eyebrow } from '../ui/SectionHeading'

const offsets = ['lg:mt-0', 'lg:mt-14', 'lg:mt-28', 'lg:mt-44']

export function HowItWorks() {
  return (
    <section
      id="how"
      className="relative overflow-hidden bg-[radial-gradient(90%_70%_at_0%_100%,#8f1025_0%,#350811_45%,#080608_100%)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-10">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.88]">
          From sign-up to <span className="text-flame">spotlight.</span>
        </h2>

        <ol className="relative mt-16 grid gap-0 lg:mt-20 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`group relative flex gap-5 border-l border-white/20 py-6 pl-5 sm:gap-8 sm:pl-8 lg:flex-col lg:gap-4 lg:border-l-0 lg:border-t lg:py-0 lg:pl-0 lg:pt-6 ${offsets[i]}`}
            >
              <span className="absolute -left-[5px] top-8 size-2.5 rotate-45 bg-ruby lg:-top-[5px] lg:left-0" aria-hidden="true" />
              <span className="font-display text-[clamp(4.5rem,18vw,8rem)] leading-[0.8] text-outline transition-colors duration-500 group-hover:text-white lg:text-[clamp(5rem,9vw,9rem)]">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl text-white sm:text-3xl">{step.title}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-mist">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
