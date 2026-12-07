import { MessageCircle, Plus } from "lucide-react"
import { business } from "@/lib/site"

const questions = [
  {
    question: "Quais regiões você atende?",
    answer: `Área de atendimento: ${business.location}. Envie seu bairro pelo WhatsApp para confirmar a disponibilidade de atendimento no seu endereço.`,
  },
  {
    question: "Você atende casas e estabelecimentos comerciais?",
    answer: "Sim. Realizo instalações, manutenções e reparos elétricos em imóveis residenciais e comerciais, de pequenos ajustes à substituição de fiação e ampliação de circuitos.",
  },
  {
    question: "Como posso solicitar um orçamento?",
    answer: "Envie uma mensagem contando qual serviço você precisa, o bairro do imóvel e, se possível, fotos do local. O orçamento é sem compromisso. Alguns serviços precisam de avaliação presencial; nesse caso, combinamos os detalhes da visita antes do agendamento.",
  },
  {
    question: "Qual é o horário de atendimento?",
    answer: `Horário de atendimento: ${business.hours}. Para situações urgentes, entre em contato para consultar a disponibilidade. O agendamento é confirmado diretamente com você.`,
  },
  {
    question: "Preciso comprar os materiais antes?",
    answer: "O ideal é conversar antes de comprar. Os materiais necessários dependem da instalação e do serviço. Durante a avaliação, alinhamos os itens, as especificações e quem ficará responsável pela compra.",
  },
  {
    question: "Os serviços têm garantia?",
    answer: "Sim, os serviços realizados têm garantia. O prazo e as condições são informados conforme o trabalho contratado. Você pode esclarecer todos os detalhes antes de aprovar o orçamento.",
  },
]

export function FAQ() {
  return (
    <section id="duvidas" className="faq-section" aria-labelledby="faq-title">
      <div className="section-shell faq-layout">
        <div className="faq-intro" data-reveal>
          <p className="section-eyebrow">Dúvidas frequentes</p>
          <h2 id="faq-title" className="section-title">Tudo claro antes de começar.</h2>
          <p className="section-description">Encontre aqui as respostas para organizar seu atendimento com tranquilidade.</p>
          <a className="button button-dark" href={business.whatsappHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} aria-hidden="true" /> Tire sua dúvida comigo
          </a>
        </div>
        <div className="faq-list" data-reveal data-reveal-delay="1">
          {questions.map(({ question, answer }, index) => (
            <details className="faq-item" key={question} name="service-faq" open={index === 0}>
              <summary><span>{question}</span><Plus size={20} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
