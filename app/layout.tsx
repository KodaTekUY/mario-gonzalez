import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter_Tight } from 'next/font/google'
import './globals.css'
import { siteConfig } from '@/lib/config'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  axes: ['opsz'],
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: `${siteConfig.nombre} — Pintura, Albañilería y Reformas · Montevideo y Costa de Oro`,
  description: `Servicios de pintura interior y exterior, albañilería, humedad y reformas en Montevideo, Costa de Oro y Canelones. Más de ${siteConfig.años} años de experiencia. Presupuesto sin cargo por WhatsApp.`,
  openGraph: {
    type: 'website',
    title: `${siteConfig.nombre} — Pintura y Albañilería en Montevideo y Costa de Oro`,
    description:
      'Trabajos prolijos, presupuesto sin cargo y atención directa. Pintura, revoque, humedad y reformas.',
    locale: 'es_UY',
  },
  icons: {
    icon: {
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23c2553a'/%3E%3Ctext x='50%25' y='54%25' font-family='Georgia,serif' font-size='30' font-weight='700' text-anchor='middle' fill='%23f7f3ec' dominant-baseline='middle'%3EMG%3C/text%3E%3C/svg%3E",
      type: 'image/svg+xml',
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1613',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: siteConfig.nombre,
    image: '',
    description: 'Pintura, albañilería y reformas en Montevideo, Costa de Oro y Canelones.',
    telephone: `+598${siteConfig.telefono}`,
    priceRange: '$$',
    areaServed: ['Montevideo', 'Canelones', 'Costa de Oro'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Montevideo',
      addressCountry: 'UY',
    },
  }

  return (
    <html lang="es" className={`${fraunces.variable} ${interTight.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg text-ink font-sans leading-[1.55]">{children}</body>
    </html>
  )
}
