'use client'

import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import type { Language, Translations } from '@/lib/i18n/translations'
import { LanguageToggle } from './language-toggle'
import { ThemeToggle } from './theme-toggle'

export function Navbar({
  nav,
  languageToggleLabel,
  themeToggleLabel,
  language,
}: {
  nav: Translations['nav']
  languageToggleLabel: string
  themeToggleLabel: string
  language: Language
}) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <nav
        aria-label={nav.ariaLabel}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8"
      >
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
          <span
            aria-hidden
            className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground font-mono text-[11px] font-bold text-background"
          >
            MG
          </span>
          Mauricio Girardi
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contacto"
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-px active:scale-[0.98] lg:inline-block"
          >
            {nav.cta}
          </a>
          <LanguageToggle label={languageToggleLabel} language={language} />
          <ThemeToggle label={themeToggleLabel} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? nav.closeMenu : nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors hover:border-border-strong lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background px-5 py-3 lg:hidden">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-base text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
