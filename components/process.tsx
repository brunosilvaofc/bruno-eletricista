import { ClipboardCheck, MessageCircle, Wrench } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    title: "Conte o que você precisa",
    description: "Envie uma mensagem com o serviço desejado e seu bairro. Se tiver fotos do local, elas ajudam a entender a necessidade.",
  },
  {
    icon: ClipboardCheck,
    title: "Receba a avaliação",
    description: "Conversamos sobre o que precisa ser feito. Quando necessário, combinamos uma visita para avaliar o local e definir o orçamento.",
  },
  {
    icon: Wrench,
    title: "Combine o atendimento",
    description: "Com o orçamento aprovado, alinhamos os materiais e agendamos o serviço no melhor horário disponível para você.",
  },
]

export function Process() {
  return (
    <section id="como-funciona" className="process-section" aria-labelledby="process-title">
      <div className="section-shell">
        <div className="section-heading" data-reveal>
          <p className="section-eyebrow">Simples, do primeiro contato à solução</p>
          <h2 id="process-title" className="section-title">Vamos resolver isso juntos.</h2>
          <p className="section-description">Você fala diretamente com quem vai cuidar do serviço.</p>
        </div>
        <div className="process-grid">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <article className="process-step" key={title} data-reveal data-reveal-delay={index}>
              <div className="process-icon"><Icon size={28} strokeWidth={1.7} aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
