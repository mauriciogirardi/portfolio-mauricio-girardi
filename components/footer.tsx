import type { Translations } from '@/lib/i18n/translations'

export function Footer({ t }: { t: Translations['footer'] }) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} Mauricio Girardi. {t.rights}
        </p>
        <p>{t.madeWith}</p>
      </div>
    </footer>
  )
}
