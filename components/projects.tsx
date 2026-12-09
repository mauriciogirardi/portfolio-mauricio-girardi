import { ArrowUpRight, Lock } from 'lucide-react'
import type { Translations } from '@/lib/i18n/translations'
import { GithubIcon } from './icons'
import { SectionHeading } from './section-heading'

const COMPANIES = [
  'KuantoKusta',
  'github.com/mauriciogirardi',
  'ITSector',
  'Bliss Applications',
  'Cognyte',
  'Maxtrack',
]

type Project = Translations['projects']['items'][number]

function Metric({ value }: { value: string }) {
  return <p className="text-sm font-medium text-primary">{value.split(' · ').join(', ')}</p>
}

function Source({ project, t }: { project: Project; t: Translations['projects'] }) {
  if (project.repoUrl) {
    return (
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={t.repoTitle}
        className="group inline-flex items-center gap-1.5 text-sm font-medium underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-primary"
      >
        <GithubIcon className="h-3.5 w-3.5" />
        {t.repoLabel}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    )
  }
  return (
    <span
      title={t.ndaTitle}
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"
    >
      <Lock aria-hidden className="h-3.5 w-3.5" />
      {t.ndaLabel}
    </span>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}

export function Projects({ t }: { t: Translations['projects'] }) {
  const featured = t.items.slice(0, 2)
  const rest = t.items.slice(2)

  return (
    <section id="projetos" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading title={t.headingTitle} />

        <div className="mt-12 space-y-14">
          {featured.map((project, index) => (
            <article
              key={project.title}
              className="reveal grid gap-6 border-t border-border-strong pt-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-5">
                <p className="font-mono text-xs text-muted-foreground">{COMPANIES[index]}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                  {project.title}
                </h3>
                <div className="mt-3">
                  <Metric value={project.metric} />
                </div>
              </div>
              <div className="flex flex-col gap-6 md:col-span-7">
                <p className="max-w-[65ch] leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Tags tags={project.tags} />
                  <Source project={project} t={t} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {rest.map((project, index) => (
            <article
              key={project.title}
              className="reveal flex flex-col border-t border-border pt-6"
            >
              <p className="font-mono text-xs text-muted-foreground">
                {COMPANIES[index + featured.length]}
              </p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{project.title}</h3>
              <div className="mt-2">
                <Metric value={project.metric} />
              </div>
              <p className="mt-4 mb-6 flex-1 text-sm leading-6 text-muted-foreground">
                {project.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Tags tags={project.tags} />
                <Source project={project} t={t} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
