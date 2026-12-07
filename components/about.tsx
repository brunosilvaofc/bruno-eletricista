import Image from "next/image";
import { CheckCircle2, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { business } from "@/lib/site";

const benefits = [
  "Profissional com formação técnica",
  "Orçamento explicado antes da execução",
  "Cuidado com o seu imóvel em cada etapa",
  "Garantia nos serviços realizados",
];

export function About() {
  return (
    <section id="sobre" className="about-section" aria-labelledby="about-title">
      <div className="section-shell about-layout">
        <div className="about-content" data-reveal>
          <p className="section-eyebrow">Conheça o Bruno Eletricista</p>
          <h2 id="about-title" className="section-title">
            Sua tranquilidade começa com um serviço bem-feito.
          </h2>
          <p className="section-description">
            Sou o Bruno e trabalho com instalações e manutenções elétricas
            residenciais e comerciais. Meu compromisso é entender o que seu
            imóvel precisa e cuidar da execução com atenção à segurança.
          </p>
          <ul className="about-list">
            {benefits.map((benefit) => (
              <li key={benefit}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <a
            className="button button-dark"
            href={business.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={20} aria-hidden="true" /> Fale diretamente
            comigo
          </a>
          <p className="about-note">
            <MapPin size={17} aria-hidden="true" /> Área de atendimento:{" "}
            {business.location}
          </p>
        </div>
        <div className="about-visual" data-reveal data-reveal-delay="1">
          <div className="about-visual-circle" aria-hidden="true" />
          <Image
            src="/images/electrician.png"
            alt="Bruno Eletricista"
            width={810}
            height={1000}
            className="about-image"
            sizes="(max-width: 767px) 90vw, 480px"
            style={{
              transform: "translateY(4px)",
              display: "block",
            }}
          />
          <div className="about-visual-badge">
            <ShieldCheck size={34} aria-hidden="true" />
            <div>
              <strong>Segurança</strong>
              <span>em cada conexão.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
