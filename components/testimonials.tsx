import type { Translations } from '@/lib/i18n/translations'
import { SectionHeading } from './section-heading'

export function Testimonials({ t }: { t: Translations['testimonials'] }) {
  return (
    <section id="recomendacoes" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading index="05" label={t.headingLabel} title={t.headingTitle} />
        <div className="grid gap-5 sm:grid-cols-2">
          {t.items.map((item) => (
            <figure key={item.name} className="glass flex flex-col rounded-2xl p-6">
              <blockquote className="flex-1 text-sm leading-6 text-muted-foreground">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-border pt-4">
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.role}</p>
                <a
                  href="https://www.linkedin.com/in/mauricio-girardi/details/recommendations/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-mono text-[10px] uppercase tracking-wide text-primary hover:underline"
                >
                  {t.sourceLabel}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
