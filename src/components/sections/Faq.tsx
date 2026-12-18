import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../../data/content'
import { cn } from '../../lib/cn'
import { Eyebrow } from '../ui/SectionHeading'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.88]">
            Quick
            <br />
            <span className="text-ruby">answers.</span>
          </h2>
        </div>

        <div className="lg:col-span-8">
          {faqs.map((item, i) => {
            const open = openIndex === i
            return (
              <div key={item.question} className="border-t border-white/15 last:border-b">
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame sm:py-8"
                  >
                    <span className="font-display text-xl normal-case leading-tight transition-colors group-hover:text-flame sm:text-3xl">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        'grid size-10 shrink-0 place-items-center border transition-all duration-300',
                        open ? 'rotate-45 border-ruby bg-ruby' : 'border-white/25 group-hover:border-white',
                      )}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-8 text-base leading-relaxed text-mist sm:text-lg">{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
