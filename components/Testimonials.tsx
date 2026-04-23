import { siteConfig } from '@/lib/config'

export default function Testimonials() {
  return (
    <section
      className="py-[88px] bg-bg-deep border-t border-b border-[var(--line)]"
      id="testimonios"
    >
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[640px] mb-14 reveal">
          <p className="text-[0.85rem] font-semibold tracking-[0.12em] uppercase text-accent mb-[14px]">
            Opiniones
          </p>
          <h2 className="font-display font-medium tracking-tight leading-[1.05] text-[clamp(2rem,5vw,3rem)]">
            Lo que dicen <em className="italic font-normal">quienes ya me contrataron</em>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {siteConfig.testimonios.map(({ texto, cliente, inicial, zona }) => (
            <div
              key={cliente}
              className="reveal bg-paper rounded-site p-7 border border-[var(--line)] relative"
            >
              <span
                className="font-display italic text-[2.5rem] leading-none text-accent absolute top-[14px] right-[22px]"
                aria-hidden="true"
              >
                &quot;
              </span>
              <div className="text-[#e8a733] text-[0.9rem] tracking-[2px]" aria-label="5 estrellas">
                ★★★★★
              </div>
              <p className="text-[1.02rem] text-ink leading-[1.6] mt-[14px] mb-[18px]">
                {texto}
              </p>
              <div className="flex items-center gap-3 pt-[18px] border-t border-[var(--line)]">
                <div className="w-[42px] h-[42px] rounded-full bg-accent text-paper grid place-items-center font-semibold font-display flex-shrink-0">
                  {inicial}
                </div>
                <div>
                  <strong className="block text-[0.95rem]">{cliente}</strong>
                  <span className="text-[0.82rem] text-ink-soft">{zona}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
