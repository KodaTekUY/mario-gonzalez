import { siteConfig } from '@/lib/config'
import WhatsAppIcon from './icons/WhatsAppIcon'

export default function FinalCTA() {
  const waUrl = `https://wa.me/598${siteConfig.telefono}?text=Hola%2C%20vi%20tu%20web%20y%20quiero%20un%20presupuesto`

  return (
    <section className="py-20 lg:py-[110px] bg-accent text-paper relative overflow-hidden cta-overlay">
      <div className="max-w-[1180px] mx-auto px-6 relative z-10">
        <div className="reveal">
          <h2 className="font-display font-medium tracking-tight leading-[1.05] text-[clamp(2rem,5.5vw,3.4rem)] text-paper mb-[18px]">
            ¿Listo para <em className="italic font-normal text-white/85">arrancar</em>?
          </h2>
          <p className="text-[1.1rem] text-paper/90 max-w-[540px] mb-8 leading-[1.55]">
            Contame qué necesitás por WhatsApp y coordinamos una visita para que veas el
            presupuesto antes de decidir. Sin compromiso.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold text-[1rem] no-underline bg-wa text-white shadow-[0_4px_12px_rgba(37,211,102,0.25)] transition-all duration-150 hover:bg-wa-dark hover:-translate-y-px"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              Escribir por WhatsApp
            </a>
            <a
              href={`tel:+598${siteConfig.telefono}`}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold text-[1rem] no-underline bg-transparent text-paper border-[1.5px] border-solid border-paper transition-all duration-150 hover:bg-paper hover:text-accent"
            >
              Llamar al {siteConfig.telefonoVisual}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
