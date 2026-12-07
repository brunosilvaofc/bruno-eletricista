import { contato } from "@/config/contato"

const phoneNumber = `${contato.ddi.replace(/\D/g, "")}${contato.telefone.replace(/\D/g, "")}`
const whatsappBaseHref = `https://wa.me/${phoneNumber}`
const city = contato.cidade.trim()
const region = contato.regiao.trim()
const instagramUsername = contato.instagram.trim().replace(/^@+/, "")

export function whatsappLink(message: string) {
  return `${whatsappBaseHref}?text=${encodeURIComponent(message)}`
}

export const business = {
  name: "Bruno Eletricista",
  phone: contato.telefone,
  phoneHref: `tel:+${phoneNumber}`,
  whatsappBaseHref,
  whatsappHref: whatsappLink("Olá, Bruno! Gostaria de solicitar um orçamento."),
  instagramHref: `https://instagram.com/${encodeURIComponent(instagramUsername)}`,
  instagram: `@${instagramUsername}`,
  city,
  region,
  location: [city, region].filter(Boolean).join(" e "),
  hours: contato.horarios,
} as const
