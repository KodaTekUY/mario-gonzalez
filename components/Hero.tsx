import { siteConfig } from '@/lib/config'
import WhatsAppIcon from './icons/WhatsAppIcon'

export default function Hero() {
  const waUrl = `https://wa.me/598${siteConfig.telefono}?text=Hola%2C%20vi%20tu%20web%20y%20quiero%20un%20presupuesto`

  return (
    <section className="py-14 lg:py-[80px] lg:pb-[120px] relative overflow-hidden bg-bg">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-[72px] items-center">

          {/* Texto */}
          <div className="reveal">
            <div className="inline-flex items-center gap-2 px-[14px] py-[6px] bg-paper border border-[var(--line)] rounded-full text-[0.82rem] font-medium text-ink-soft mb-6">
              <span className="w-[7px] h-[7px] rounded-full bg-[#27a147] shadow-[0_0_0_3px_rgba(39,161,71,0.18)] flex-shrink-0" />
              Disponible esta semana
            </div>

            <h1 className="font-display font-medium tracking-tight leading-[1.05] text-[clamp(2.4rem,7vw,4.6rem)] mb-[22px]">
              Pintura y albañilería{' '}
              <em className="font-normal italic text-accent">bien hechas</em>
              , en tu casa.
            </h1>

            <p className="text-[1.15rem] text-ink-soft max-w-[520px] mb-8 leading-[1.55]">
              Más de {siteConfig.años} años trabajando en Montevideo, Costa de Oro y Canelones.
              Pintura interior y exterior, revoque, humedad, reformas y mantenimiento.{' '}
              <strong>Presupuesto sin cargo.</strong>
            </p>

            <div className="flex flex-wrap gap-3 mb-9">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-[0.92rem] no-underline bg-wa text-white shadow-[0_4px_12px_rgba(37,211,102,0.25)] transition-all duration-150 hover:bg-wa-dark hover:-translate-y-px hover:shadow-[0_8px_20px_rgba(37,211,102,.35)]"
              >
                <WhatsAppIcon />
                Pedir presupuesto
              </a>
              <a
                href={`tel:+598${siteConfig.telefono}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-[0.92rem] no-underline bg-transparent text-ink border-[1.5px] border-solid border-ink transition-all duration-150 hover:bg-ink hover:text-paper"
              >
                Llamar directo
              </a>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-6 pt-7 border-t border-[var(--line)]">
              {[
                { num: `${siteConfig.años}+`, label: 'años de oficio' },
                { num: `+${siteConfig.trabajos}`, label: 'trabajos realizados' },
                { num: '100%', label: 'presupuesto sin cargo' },
              ].map(({ num, label }) => (
                <div key={label} className="flex flex-col">
                  <span className="font-display text-[1.7rem] font-semibold text-accent leading-none">
                    {num}
                  </span>
                  <span className="text-[0.83rem] text-ink-soft mt-1">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="reveal relative aspect-[4/5] max-w-[480px] mx-auto w-full">
            <div className="absolute top-0 left-0 w-[68%] h-[68%] rounded-site shadow-site bg-gradient-to-br from-[#d9653f] to-[#b94628] -rotate-3" />
            <div className="absolute bottom-0 right-0 w-[62%] h-[58%] rounded-site shadow-site bg-gradient-to-br from-[#4a5236] to-[#2f3521] rotate-2" />
            <div className="absolute top-[25%] right-[6%] w-[38%] h-[32%] rounded-site shadow-site bg-gradient-to-br from-[#f4efe6] to-[#ddd3bd] border border-[var(--line)] -rotate-6 grid place-items-center p-4">
              <span className="font-display italic text-base text-ink text-center leading-snug">
                Cada obra,<br />un detalle a la vez.
              </span>
            </div>
            <div className="absolute -bottom-2 left-[10%] bg-paper px-[22px] py-[14px] rounded-[14px] shadow-site -rotate-2 z-10">
              <strong className="font-display text-[1.2rem] block">★ 5</strong>
              <span className="text-[0.82rem] text-ink-soft">según clientes</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
