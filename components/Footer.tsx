import { siteConfig } from '@/lib/config'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-paper/70 pt-12 pb-7 text-[0.9rem]">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-8 mb-8">
          <div>
            <h5 className="font-display font-semibold text-[1rem] text-paper mb-[14px]">
              {siteConfig.nombre}
            </h5>
            <p className="max-w-[420px] leading-[1.55]">
              Pintura, albañilería y reformas en Montevideo, Costa de Oro y Canelones.
              Presupuestos sin cargo, atención directa.
            </p>
          </div>

          <div>
            <h5 className="font-display font-semibold text-[1rem] text-paper mb-[14px]">
              Contacto
            </h5>
            <a
              href={`tel:+598${siteConfig.telefono}`}
              className="text-paper/70 no-underline block py-1 transition-colors hover:text-accent"
            >
              {siteConfig.telefonoVisual}
            </a>
            <a
              href={`https://wa.me/598${siteConfig.telefono}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/70 no-underline block py-1 transition-colors hover:text-accent"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-paper/70 no-underline block py-1 transition-colors hover:text-accent"
            >
              {siteConfig.email}
            </a>
          </div>

          <div>
            <h5 className="font-display font-semibold text-[1rem] text-paper mb-[14px]">
              Horario
            </h5>
            <p className="py-1">Lunes a Sábado</p>
            <p className="py-1">8:00 – 19:00 hs</p>
          </div>
        </div>

        <div className="pt-[22px] border-t border-paper/10 text-[0.82rem] text-paper/50 text-center">
          © {year == 2026 ? year : ('2026 - ' + year)} {siteConfig.nombre} · Uruguay
        </div>
      </div>
    </footer>
  )
}
