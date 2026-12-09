import { ArrowUpRight } from 'lucide-react'
import type { Translations } from '@/lib/i18n/translations'
import { GithubIcon, LinkedinIcon } from './icons'
import { SectionHeading } from './section-heading'

const EMAIL = 'devmauriciogirardi@gmail.com'

const CHANNELS = [
  {
    icon: LinkedinIcon,
    value: 'linkedin.com/in/mauricio-girardi',
    href: 'https://www.linkedin.com/in/mauricio-girardi/',
  },
  {
    icon: GithubIcon,
    value: 'github.com/mauriciogirardi',
    href: 'https://github.com/mauriciogirardi',
  },
]

export function Contact({ t }: { t: Translations['contact'] }) {
  return (
    <section id="contacto" className="border-t border-border bg-surface py-20 md:py-28">
      <div className="reveal mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title={t.headingTitle} />
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
          {t.heading2} {t.paragraph}
        </p>

        <a
          href={`mailto:${EMAIL}`}
          aria-label={`${t.channelLabels[0]}: ${EMAIL}`}
          className="group mt-12 inline-flex max-w-full items-center gap-3 text-2xl font-semibold tracking-tight break-all sm:text-4xl lg:text-5xl"
        >
          <span className="underline decoration-border-strong decoration-2 underline-offset-[0.2em] transition-colors group-hover:decoration-primary">
            {EMAIL}
          </span>
          <ArrowUpRight
            aria-hidden
            className="h-6 w-6 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:h-9 sm:w-9"
          />
        </a>

        <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
          {CHANNELS.map(({ icon: Icon, value, href }, index) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 text-sm"
              >
                <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                <span>
                  <span className="sr-only">{t.channelLabels[index + 1]}: </span>
                  <span className="underline decoration-border-strong underline-offset-4 transition-colors group-hover:decoration-primary">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
