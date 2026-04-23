const zones = [
  'Montevideo',
  'Ciudad de la Costa',
  'Solymar',
  'Lagomar',
  'El Pinar',
  'Atlántida',
  'Parque del Plata',
  'La Floresta',
  'Pando',
  'Canelones',
  'Las Piedras',
  'Salinas',
]

export default function Zones() {
  return (
    <section className="py-[72px] bg-bg" id="zonas">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-9 lg:gap-16 items-start">

          <div className="reveal">
            <p className="text-[0.85rem] font-semibold tracking-[0.12em] uppercase text-accent mb-[14px]">
              Dónde trabajo
            </p>
            <h2 className="font-display font-medium tracking-tight leading-[1.05] text-[clamp(2rem,5vw,3rem)]">
              Montevideo, Costa de Oro{' '}
              <em className="italic font-normal">y todo Canelones</em>.
            </h2>
            <p className="text-ink-soft mt-4 text-[1.02rem] leading-[1.55]">
              Atiendo toda la zona metropolitana. Si estás fuera de estas localidades, escribime
              igual: muchas veces podemos coordinar.
            </p>
          </div>

          <div className="reveal grid grid-cols-2 md:grid-cols-3 gap-[10px] mt-6 lg:mt-0">
            {zones.map((zone) => (
              <span
                key={zone}
                className="bg-paper border border-[var(--line)] px-[14px] py-[10px] rounded-full text-[0.88rem] flex items-center gap-2 before:content-[''] before:w-[6px] before:h-[6px] before:rounded-full before:bg-accent before:flex-shrink-0"
              >
                {zone}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
