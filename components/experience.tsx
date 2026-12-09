import { Plus } from 'lucide-react'
import { formatDurationSince } from '@/lib/duration'
import type { Language, Translations } from '@/lib/i18n/translations'
import { SectionHeading } from './section-heading'

const COMPANIES = [
  'KuantoKusta',
  'ITSector',
  'EVOKE IT - Innovation Studio',
  'Tagcoders - Software Development Company',
  'Bliss Applications',
  'Cognyte',
  'Maxtrack',
  'BOM',
]

export function Experience({ t, language }: { t: Translations['experience']; language: Language }) {
  return (
    <section id="experiencia" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title={t.headingTitle} />

        <div className="reveal mt-12 border-b border-border">
          {t.roles.map((item, index) => (
            <details
              key={`${COMPANIES[index]}-${item.period}`}
              open={index === 0}
              className="group border-t border-border"
            >
              <summary className="grid cursor-pointer grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-6 sm:grid-cols-[13rem_1fr_auto]">
                <span className="col-span-2 font-mono text-xs text-muted-foreground sm:col-span-1 sm:pt-1.5">
                  {item.period}
                  <span className="mt-0.5 block">
                    {item.startDate ? formatDurationSince(item.startDate, language) : item.duration}
                  </span>
                </span>
                <span>
                  <span className="block text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">
                    {item.role}
                  </span>
                  <span className="block text-sm text-muted-foreground">{COMPANIES[index]}</span>
                </span>
                <span className="flex h-8 w-8 items-center justify-center self-start rounded-full border border-border transition-colors group-hover:border-border-strong">
                  <Plus
                    aria-hidden
                    className="details-icon h-4 w-4 transition-transform duration-300"
                  />
                </span>
              </summary>

              <div className="pb-8 sm:pl-[calc(13rem+1.5rem)]">
                <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                  {item.meta.split(' · ').map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
                <p className="mt-4 max-w-[65ch] text-sm leading-6 whitespace-pre-line text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
