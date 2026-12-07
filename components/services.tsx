import { Cable, Check, HousePlug, Lightbulb, MessageCircle, Plug, ShowerHead, Zap } from "lucide-react"
import { whatsappLink } from "@/lib/site"

const services = [
  {
    icon: Plug,
    title: "Tomadas e interruptores",
    description: "Mais praticidade nos ambientes, com pontos elétricos bem instalados e conexões seguras.",
    items: ["Instalação de novos pontos", "Troca de tomadas e interruptores", "Manutenção de conexões"],
  },
  {
    icon: Lightbulb,
    title: "Iluminação",
    description: "A luz certa transforma sua casa ou seu comércio. Cuide de cada ambiente com uma boa instalação.",
    items: ["Lustres e luminárias", "Spots e fitas de LED", "Substituição de iluminação"],
  },
  {
    icon: Zap,
    title: "Quadros elétricos",
    description: "Organização e manutenção do quadro de distribuição para uma instalação mais confiável.",
    items: ["Montagem de quadros", "Organização dos circuitos", "Manutenção da distribuição"],
  },
  {
    icon: ShowerHead,
    title: "Chuveiros elétricos",
    description: "Do chuveiro novo à manutenção do atual, atenção à instalação e à compatibilidade elétrica.",
    items: ["Instalação e substituição", "Manutenção do chuveiro", "Avaliação das conexões"],
  },
  {
    icon: HousePlug,
    title: "Padrão de entrada Light",
    description: "Instalação e adequação da entrada de energia, considerando as exigências da concessionária.",
    items: ["Instalação do padrão", "Adequação da entrada", "Avaliação do serviço necessário"],
  },
  {
    icon: Cable,
    title: "Fiação e novos circuitos",
    description: "Uma rede elétrica preparada para a rotina do imóvel e para as mudanças que você planeja.",
    items: ["Substituição de fiação antiga", "Passagem de novos circuitos", "Ampliação da rede elétrica"],
  },
]

export function Services() {
  return (
    <section id="servicos" className="services-section" aria-labelledby="services-title">
      <div className="section-shell">
        <div className="section-heading" data-reveal>
          <p className="section-eyebrow">O que eu faço</p>
          <h2 id="services-title" className="section-title">Uma solução para cada necessidade.</h2>
          <p className="section-description">
            Instalação, manutenção e reparos elétricos para deixar sua casa ou seu negócio funcionando bem.
          </p>
        </div>
        <div className="services-grid">
          {services.map(({ icon: Icon, title, description, items }, index) => (
            <article className="service-card" key={title} data-reveal data-reveal-delay={index % 3}>
              <div className="service-icon"><Icon size={28} strokeWidth={1.7} aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="service-list">
                {items.map((item) => (
                  <li key={item}><Check size={15} aria-hidden="true" /><span>{item}</span></li>
                ))}
              </ul>
              <a
                className="service-link"
                href={whatsappLink(`Olá, Bruno! Gostaria de um orçamento para ${title.toLowerCase()}.`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Solicitar orçamento para ${title.toLowerCase()} pelo WhatsApp`}
              >
                Solicitar orçamento <MessageCircle size={18} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
