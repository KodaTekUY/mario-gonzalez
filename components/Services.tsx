import { ClipboardCheck, Clock3, Droplets, PaintRoller, PanelsTopLeft } from 'lucide-react'

type Service = {
  icon: React.ReactNode
  title: string
  desc: string
  featured?: boolean
  wide?: boolean
}

const services: Service[] = [
  {
    icon: <PaintRoller className="w-[26px] h-[26px]" strokeWidth={1.8} />,
    title: 'Pintura interior y exterior',
    desc: 'Látex, esmalte, barnices, impermeabilizantes. Preparación completa de superficies: masillado, lijado y sellado. Terminaciones prolijas y parejas, con cuidado del mobiliario.',
    featured: true,
    wide: true,
  },
  {
    icon: <Droplets className="w-[26px] h-[26px]" strokeWidth={1.8} />,
    title: 'Humedad e impermeabilización',
    desc: 'Tratamiento de humedad por capilaridad y filtraciones. Impermeabilización de techos, azoteas y terrazas.',
  },
  {
    icon: <PanelsTopLeft className="w-[26px] h-[26px]" strokeWidth={1.8} />,
    title: 'Cielorrasos y revestimientos',
    desc: 'Cielorrasos de yeso y durlock, reparación de grietas, molduras y terminaciones decorativas.',
  },
  {
    icon: <ClipboardCheck className="w-[26px] h-[26px]" strokeWidth={1.8} />,
    title: 'Finalización de obras',
    desc: 'Pintura, masillado, lijado, sellado, instalación de artefactos y accesorios y limpieza final.',
  },
  {
    icon: <Clock3 className="w-[26px] h-[26px]" strokeWidth={1.8} />,
    title: 'Trabajos urgentes',
    desc: 'Filtraciones, roturas, arreglos previos a mudanzas o ventas. Respuesta rápida por WhatsApp.',
  },
]

export default function Services() {
  return (
    <section className="py-[88px] bg-paper border-t border-b border-[var(--line)]" id="servicios">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[640px] mb-14 reveal">
          <p className="text-[0.85rem] font-semibold tracking-[0.12em] uppercase text-accent mb-[14px]">
            Servicios
          </p>
          <h2 className="font-display font-medium tracking-tight leading-[1.05] text-[clamp(2rem,5vw,3rem)] mb-[18px]">
            Todo lo que <em className="italic font-normal">necesita tu casa</em>.
          </h2>
          <p className="text-[1.05rem] text-ink-soft">
            Me especializo en pintura, pero también hago albañilería, finalización de obras y más.
            Si tenés varios arreglos pendientes, los resolvés en una sola coordinación.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <div
              key={service.title}
              className={[
                'reveal border rounded-site p-7 transition-all duration-[250ms] relative overflow-hidden',
                service.featured
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-bg border-[var(--line)] hover:-translate-y-[3px] hover:shadow-site hover:border-transparent',
                service.wide ? 'md:col-span-2' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {service.featured && (
                <span className="absolute top-5 right-5 bg-accent text-white px-[10px] py-1 rounded-full text-[0.72rem] font-semibold tracking-[.05em] uppercase">
                  Especialidad
                </span>
              )}

              <div
                className={`w-[52px] h-[52px] rounded-[13px] grid place-items-center mb-5 ${
                  service.featured
                    ? 'bg-white/[0.08] text-paper'
                    : 'bg-bg-deep text-ink'
                }`}
              >
                {service.icon}
              </div>

              <h3 className="font-display font-medium text-[1.35rem] mb-[10px] leading-tight">
                {service.title}
              </h3>
              <p
                className={`text-[0.95rem] ${
                  service.featured ? 'text-paper/70' : 'text-ink-soft'
                }`}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
