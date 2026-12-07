import { MessageCircle } from "lucide-react"
import { business } from "@/lib/site"

export function WhatsAppButton() {
  return <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer" className="floating-whatsapp" aria-label="Conversar com Bruno pelo WhatsApp"><MessageCircle aria-hidden="true" /><span>Fale com o Bruno</span></a>
}
