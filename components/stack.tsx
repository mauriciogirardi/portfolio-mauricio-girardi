import { Blocks, Gauge, Palette, TestTube } from 'lucide-react'
import type { Translations } from '@/lib/i18n/translations'
import { SectionHeading } from './section-heading'

const ICONS = [Blocks, Palette, Gauge, TestTube]

// Bento: one cell per group. The core stack is the tall lead cell; the others vary
// in surface (tint, plain, dot pattern) so the grid reads as a composition.
const CELLS = [
  'md:row-span-2 bg-primary-soft border-primary/25',
  'md:col-span-2 bg-surface',
  'bg-dots bg-surface',
  'bg-surface-2',
]

export function Stack({ t }: { t: Translations['stack'] }) {
  return (
    <section id="stack" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title={t.headingTitle} className="max-w-xl" />

        <div className="reveal mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-[auto_auto]">
          {t.groups.map(({ title, items }, index) => {
            const Icon = ICONS[index]
            const lead = index === 0
            return (
              <div
                key={title}
                className={`flex flex-col rounded-xl border border-border p-6 sm:p-7 ${CELLS[index]}`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon aria-hidden className="h-4 w-4 text-primary" strokeWidth={2} />
                  <h3 className="text-sm font-medium">{title}</h3>
                </div>

                {lead ? (
                  <ul className="mt-auto space-y-1 pt-10">
                    {items.map((item) => (
                      <li key={item} className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
