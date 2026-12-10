import { Download } from 'lucide-react'
import type { Language } from '@/lib/i18n/translations'

export function PrintButton({ label, language }: { label: string; language: Language }) {
  return (
    <a
      href={`/cv-mauricio-girardi-${language}.pdf`}
      download={`CV-Mauricio-Girardi-${language.toUpperCase()}.pdf`}
      className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
    >
      <Download className="h-4 w-4" />
      {label}
    </a>
  )
}
