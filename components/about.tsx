import { Check } from 'lucide-react'
import type { Translations } from '@/lib/i18n/translations'
import { SectionHeading } from './section-heading'

export function About({ t }: { t: Translations['about'] }) {
  return (
    <section id="sobre" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <SectionHeading title={t.headingTitle} className="md:sticky md:top-28" />
        </div>

        <div className="reveal md:col-span-8">
          <p className="max-w-[60ch] text-xl leading-relaxed text-pretty text-muted-foreground sm:text-2xl sm:leading-relaxed">
            {t.paragraph1}
          </p>
          <p className="mt-6 max-w-[65ch] leading-relaxed text-muted-foreground">{t.paragraph2}</p>

          <ul className="mt-12 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {t.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
