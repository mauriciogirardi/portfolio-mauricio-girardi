import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { getLanguage } from '@/lib/i18n/get-language'
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/lib/site'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Mauricio Girardi',
    'Front-End Engineer',
    'Desenvolvedor Front-End',
    'React',
    'Next.js',
    'TypeScript',
    'Design System',
    'Senior Frontend Developer',
    'React Native',
    'Web Performance',
    'SEO',
    'Accessibility',
    'Portugal',
    'Remote',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
}

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  jobTitle: 'Senior Frontend Developer',
  url: SITE_URL,
  email: 'devmauriciogirardi@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Albergaria-a-Velha',
    addressRegion: 'Aveiro',
    addressCountry: 'PT',
  },
  sameAs: ['https://www.linkedin.com/in/mauricio-girardi/', 'https://github.com/mauriciogirardi'],
  knowsAbout: [
    'React',
    'Next.js',
    'TypeScript',
    'React Native',
    'Design Systems',
    'Web Performance',
    'SEO',
    'Accessibility',
  ],
}

const THEME_INIT_SCRIPT = `(function(){try{var m=document.cookie.match(/(?:^|; )theme=([^;]*)/);var t=m?decodeURIComponent(m[1]):null;if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const language = await getLanguage()

  return (
    <html
      lang={language === 'en' ? 'en' : 'pt-BR'}
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: inline script must run synchronously before first paint to set the theme and avoid a flash */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script type="application/ld+json">{JSON.stringify(PERSON_JSON_LD)}</script>
      </head>
      <body
        className="min-h-full flex flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
