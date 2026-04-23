const reasons = [
  {
    num: '01',
    title: 'Presupuesto claro y sin cargo',
    desc: 'Voy a ver la obra si es necesario, te paso el detalle por escrito y lo que hablamos es lo que se paga. Sin letra chica.',
  },
  {
    num: '02',
    title: 'Prolijidad dentro y fuera',
    desc: 'Cubrimos muebles, protegemos pisos y dejamos el lugar limpio al cerrar cada jornada. Se nota al entrar.',
  },
  {
    num: '03',
    title: 'Respondo cuando escribís',
    desc: 'Atiendo el WhatsApp yo mismo. Nada de call centers ni rebotes entre tres personas distintas.',
  },
  {
    num: '04',
    title: 'Materiales de primera',
    desc: 'Trabajo con marcas conocidas (Sherwin Williams, Inca, Incacril). Podemos ajustar según tu presupuesto.',
  },
]

export default function WhyChooseMe() {
  return (
    <section className="py-[88px] bg-bg" id="por-que">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[640px] mb-14 reveal">
          <p className="text-[0.85rem] font-semibold tracking-[0.12em] uppercase text-accent mb-[14px]">
            Por qué me eligen
          </p>
          <h2 className="font-display font-medium tracking-tight leading-[1.05] text-[clamp(2rem,5vw,3rem)]">
            Trabajo <em className="italic font-normal">honesto</em>, sin sorpresas.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
          {reasons.map(({ num, title, desc }) => (
            <div
              key={num}
              className="reveal flex gap-[18px] p-[22px] bg-paper rounded-site border border-[var(--line)]"
            >
              <span className="font-display italic text-[1.8rem] text-accent leading-none flex-shrink-0 min-w-[42px]">
                {num}
              </span>
              <div>
                <h4 className="font-display font-semibold text-[1.15rem] mb-[6px] leading-snug">
                  {title}
                </h4>
                <p className="text-[0.95rem] text-ink-soft">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
