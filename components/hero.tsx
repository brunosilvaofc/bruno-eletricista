import Image from "next/image";
import {
  BadgeCheck,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { business } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <svg
        className="hero-bolt"
        viewBox="0 0 240 480"
        fill="none"
        aria-hidden="true"
      >
        <path className="hero-bolt-outline" pathLength="1" d="M130 8 16 255h99L75 471l150-284H124L201 8Z" />
        <path className="hero-bolt-trace" pathLength="1" d="M130 8 16 255h99L75 471l150-284H124L201 8Z" />
      </svg>
      <div className="section-shell hero-layout">
        <div className="hero-content">
          <p className="section-eyebrow">
            <span /> SEU ELETRICISTA · {business.city}
          </p>
          <h1 id="hero-title">
            <span className="hero-title-line">Sua casa ligada.</span>
            <br />
            <span className="hero-title-line">Sua família</span>
            <br />
            <span className="hero-title-line hero-highlight">em segurança.</span>
          </h1>
          <p className="hero-description">
            Instalações, manutenção e reparos elétricos com o cuidado que seu
            lar ou sua empresa merecem.
          </p>
          <div className="hero-actions">
            <a
              href={business.whatsappHref}
              className="button button-dark"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" /> Pedir meu orçamento
            </a>
            
          </div>
          <div className="hero-benefits">
            <div>
              <span className="benefit-icon">
                <ShieldCheck aria-hidden="true" />
              </span>
              <p>
                <strong>Segurança</strong>
                <span>em cada detalhe</span>
              </p>
            </div>
            <div>
              <span className="benefit-icon">
                <BadgeCheck aria-hidden="true" />
              </span>
              <p>
                <strong>Qualificação</strong>
                <span>e serviço com garantia</span>
              </p>
            </div>
            <div>
              <span className="benefit-icon">
                <MessageCircle aria-hidden="true" />
              </span>
              <p>
                <strong>Contato direto</strong>
                <span>com o profissional</span>
              </p>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-halo" aria-hidden="true" />
          <svg
            className="hero-seal"
            viewBox="0 0 160 160"
            role="img"
            aria-label="Cuidado e confiança, do início ao fim"
          >
            <defs>
              <path id="hero-seal-top" d="M28 80a52 52 0 0 1 104 0" />
              <path id="hero-seal-bottom" d="M22 80a58 58 0 0 0 116 0" />
            </defs>
            <circle cx="80" cy="80" r="79" fill="#ffe17c" />
            <circle cx="80" cy="80" r="75" fill="var(--navy)" />
            <circle className="seal-ring" pathLength="1" cx="80" cy="80" r="69" fill="none" stroke="var(--yellow)" strokeWidth=".8" />
            <circle cx="80" cy="80" r="38" fill="none" stroke="var(--yellow)" strokeOpacity=".28" strokeWidth=".7" />
            <g fill="#fff" fontSize="10" fontWeight="650" letterSpacing="1.15" textAnchor="middle">
              <text><textPath href="#hero-seal-top" startOffset="50%">CUIDADO &amp; CONFIANÇA</textPath></text>
              <text><textPath href="#hero-seal-bottom" startOffset="50%">DO INÍCIO AO FIM</textPath></text>
            </g>
            <g fill="var(--yellow)">
              <path d="m20 75 1.5 3.5L25 80l-3.5 1.5L20 85l-1.5-3.5L15 80l3.5-1.5Z" />
              <path d="m140 75 1.5 3.5L145 80l-3.5 1.5L140 85l-1.5-3.5L135 80l3.5-1.5Z" />
              <path className="seal-lightning" d="M86 49 57 84h21l-6 27 32-37H82Z" stroke="var(--yellow)" strokeWidth="2" strokeLinejoin="round" />
            </g>
          </svg>
          <Image
            className="hero-person"
            src="/images/electrician.png"
            alt="Imagem ilustrativa de eletricista com capacete amarelo e ferramentas"
            width={1024}
            height={1536}
            sizes="(max-width: 600px) 90vw, (max-width: 1023px) 60vw, 540px"
            priority
          />
          <div className="hero-location">
            <span>
              <MapPin aria-hidden="true" />
            </span>
            <p>
              <strong>Perto de você.</strong>
              <span>{business.location}</span>
            </p>
          </div>
          <span className="illustration-note">Imagem ilustrativa</span>
        </div>
      </div>
      <svg
        className="hero-wave"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 100C260-15 425 75 750 56c360-21 450-33 690-56v120H0Z" />
      </svg>
    </section>
  );
}
