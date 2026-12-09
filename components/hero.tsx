import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { Translations } from '@/lib/i18n/translations'

const PORTRAIT_URL =
  'https://avatars.githubusercontent.com/u/51093343?s=800&u=b78f0963c1b7045559d46f7b11ec83904c7d4e31&v=4'

const order = (i: number) => ({ '--i': i }) as CSSProperties

export function Hero({ t }: { t: Translations['hero'] }) {
  return (
    <section id="top" className="relative">
      <div className="mx-auto grid min-h-[88dvh] max-w-6xl items-center gap-12 px-5 pt-24 pb-16 sm:px-8 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8">
          {/* Real state, not decoration: the one status indicator on the page. */}
          <p
            className="enter flex items-center gap-2 text-sm text-muted-foreground"
            style={order(0)}
          >
            <span aria-hidden className="h-2 w-2 rounded-full bg-primary" />
            {t.availability}
          </p>

          <h1
            className="enter mt-6 text-4xl font-semibold leading-[1.05] tracking-tighter sm:text-5xl lg:text-[3.6rem]"
            style={order(1)}
          >
            {t.titleLine1} <span className="text-muted-foreground lg:block">{t.titleLine2}</span>
          </h1>

          <p
            className="enter mt-6 max-w-[46ch] text-lg leading-relaxed text-muted-foreground"
            style={order(2)}
          >
            {t.summary}
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={order(3)}>
            <a
              href="#projetos"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium whitespace-nowrap text-primary-foreground transition-transform hover:-translate-y-px active:scale-[0.98]"
            >
              {t.ctaPrimary}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center rounded-full border border-border-strong px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors hover:bg-surface-2 active:scale-[0.98]"
            >
              {t.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="enter md:col-span-4" style={order(2)}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-xl bg-surface-2 md:ml-auto md:mr-0 md:max-w-none">
            <Image
              src={PORTRAIT_URL}
              alt="Mauricio Girardi"
              fill
              priority
              sizes="(min-width: 768px) 360px, 320px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <dl className="grid grid-cols-1 border-y border-border sm:grid-cols-3">
          {[
            [t.stats.experienceValue, t.stats.experienceLabel],
            [t.stats.projectsValue, t.stats.projectsLabel],
            [t.stats.trafficValue, t.stats.trafficLabel],
          ].map(([value, label], index) => (
            <div
              key={label}
              className={`flex flex-col-reverse gap-1 py-7 ${
                index > 0 ? 'border-t border-border sm:border-t-0 sm:border-l sm:pl-8' : ''
              }`}
            >
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
