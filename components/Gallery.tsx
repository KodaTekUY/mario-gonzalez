const placeholders = [
  'Foto 1',
  'Foto 2',
  'Foto 3',
  'Foto 4',
  'Foto 5',
  'Foto 6',
]

export default function Gallery() {
  return (
    <section className="py-[88px] bg-ink text-paper" id="trabajos">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[640px] mb-14 reveal">
          <p className="text-[0.85rem] font-semibold tracking-[0.12em] uppercase text-[#e5875e] mb-[14px]">
            Trabajos
          </p>
          <h2 className="font-display font-medium tracking-tight leading-[1.05] text-[clamp(2rem,5vw,3rem)] text-paper mb-[18px]">
            Fotos de obras <em className="italic font-normal">recientes</em>.
          </h2>
          <p className="text-[1.05rem] text-paper/70">
            El mejor presupuesto se ve, no se cuenta. Algunos trabajos de los últimos meses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {placeholders.map((label) => (
            <div
              key={label}
              className="reveal aspect-[4/3] rounded-site overflow-hidden relative bg-gradient-to-br from-[#3a312a] to-ink grid place-items-center border border-white/[0.06] gallery-item-noise"
            >
              {/* Reemplazar este span con <Image> de next/image cuando tengas fotos */}
              <span className="relative font-display italic text-paper/35 text-[0.95rem] px-5 py-3 border border-dashed border-paper/20 rounded-lg">
                Reemplazar por {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
