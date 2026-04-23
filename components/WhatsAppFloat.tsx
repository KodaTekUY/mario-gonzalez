import { siteConfig } from '@/lib/config'
import WhatsAppIcon from './icons/WhatsAppIcon'

export default function WhatsAppFloat() {
  const waUrl = `https://wa.me/598${siteConfig.telefono}?text=Hola%2C%20vi%20tu%20web%20y%20quiero%20un%20presupuesto`

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-[22px] right-[22px] w-[58px] h-[58px] bg-wa rounded-full grid place-items-center z-[100] transition-transform hover:scale-[1.08] wa-pulse"
    >
      <WhatsAppIcon className="w-[30px] h-[30px] text-white" />
    </a>
  )
}
