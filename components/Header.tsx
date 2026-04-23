import Link from 'next/link'
import { siteConfig } from '@/lib/config'
import WhatsAppIcon from './icons/WhatsAppIcon'

const navLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#trabajos', label: 'Trabajos' },
  { href: '#testimonios', label: 'Opiniones' },
  { href: '#zonas', label: 'Zonas' },
]

export default function Header() {
  const waUrl = `https://wa.me/598${siteConfig.telefono}?text=Hola%2C%20vi%20tu%20web%20y%20quiero%20un%20presupuesto`

  return (
    <header className="sticky top-0 bg-bg/[0.82] backdrop-blur-[14px] border-b border-[var(--line)] z-50">
      <div className="max-w-[1180px] mx-auto px-6 flex items-center justify-between py-4">
        <Link
          href="#"
          className="flex items-center gap-[10px] font-display text-[1.3rem] font-semibold tracking-tight text-ink no-underline"
        >
          <span className="w-[34px] h-[34px] bg-accent rounded-[9px] grid place-items-center text-paper text-[1.05rem] shadow-[inset_0_-3px_0_rgba(0,0,0,.15)] flex-shrink-0">
            MG
          </span>
          {siteConfig.nombre}
        </Link>

        <nav className="hidden md:flex gap-7" aria-label="Navegación principal">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-ink-soft no-underline text-[0.93rem] font-medium transition-colors duration-200 hover:text-accent"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-[0.92rem] no-underline bg-wa text-white shadow-[0_4px_12px_rgba(37,211,102,0.25)] transition-all duration-150 hover:bg-wa-dark hover:-translate-y-px hover:shadow-[0_8px_20px_rgba(37,211,102,.35)]"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
    </header>
  )
}
