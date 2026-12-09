'use client'

import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { type CSSProperties, useEffect, useRef, useState } from 'react'
import type { Translations } from '@/lib/i18n/translations'
import { SectionHeading } from './section-heading'

const RECOMMENDATIONS_URL = 'https://www.linkedin.com/in/mauricio-girardi/details/recommendations/'

// Track is full-bleed but its first card lines up with the page content column.
const EDGE = 'max(2rem, calc((100% - 72rem) / 2 + 2rem))'

const NAV_BUTTON =
  'flex h-10 w-10 items-center justify-center rounded-full border border-border-strong transition-[background-color,opacity,transform] hover:bg-surface-2 active:scale-[0.96] disabled:pointer-events-none disabled:opacity-35'

export function Testimonials({ t }: { t: Translations['testimonials'] }) {
  const trackRef = useRef<HTMLElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  // Derive the button states from the track's own scroll position. Only two
  // booleans are stored, so React skips re-renders while they don't change.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const update = () => {
      const max = track.scrollWidth - track.clientWidth
      setAtStart(track.scrollLeft <= 2)
      setAtEnd(track.scrollLeft >= max - 2)
    }

    update()
    track.addEventListener('scroll', update, { passive: true })
    const resize = new ResizeObserver(update)
    resize.observe(track)
    return () => {
      track.removeEventListener('scroll', update)
      resize.disconnect()
    }
  }, [])

  function scroll(direction: 1 | -1) {
    const track = trackRef.current
    const card = track?.firstElementChild as HTMLElement | null
    if (!track || !card) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({
      left: direction * (card.offsetWidth + 16),
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section id="recomendacoes" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <SectionHeading title={t.headingTitle} className="max-w-xl" />

          <div className="flex items-center gap-6">
            <a
              href={RECOMMENDATIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-primary"
            >
              {t.sourceLabel}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <div className="hidden gap-2 md:flex">
              <button
                type="button"
                onClick={() => scroll(-1)}
                disabled={atStart}
                aria-label={t.previous}
                aria-controls="testimonials-track"
                className={NAV_BUTTON}
              >
                <ArrowLeft aria-hidden className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                disabled={atEnd}
                aria-label={t.next}
                aria-controls="testimonials-track"
                className={NAV_BUTTON}
              >
                <ArrowRight aria-hidden className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <section
        ref={trackRef}
        id="testimonials-track"
        aria-label={t.headingTitle}
        className="reveal scrollbar-none mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scroll-padding-inline:1.25rem] sm:px-[var(--edge)] sm:[scroll-padding-inline:var(--edge)]"
        style={{ '--edge': EDGE } as CSSProperties}
      >
        {t.items.map((item) => (
          <figure
            key={item.name}
            className="flex w-[85%] shrink-0 snap-start flex-col justify-between gap-8 rounded-xl border border-border bg-surface p-7 sm:w-[27rem]"
          >
            <blockquote className="leading-relaxed text-pretty">“{item.quote}”</blockquote>
            <figcaption>
              <p className="text-sm font-semibold">{item.name}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{item.role}</p>
            </figcaption>
          </figure>
        ))}
      </section>
    </section>
  )
}
