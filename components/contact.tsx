"use client";

import { useState } from "react";
import {
  ChevronDown,
  Clock3,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { business } from "@/lib/site";

const serviceOptions = [
  "Tomadas e interruptores",
  "Iluminação",
  "Quadro de distribuição",
  "Chuveiro elétrico",
  "Padrão de entrada Light",
  "Fiação e circuitos",
  "Outro serviço / tirar uma dúvida",
];

export function Contact() {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [details, setDetails] = useState("");
  const message = `Olá, Bruno! Meu nome é ${name.trim()}. Gostaria de solicitar um orçamento.\n\nServiço: ${service}\nBairro / cidade: ${neighborhood.trim()}${details.trim() ? `\nDetalhes: ${details.trim()}` : ""}`;

  return (
    <section
      id="contato"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="section-shell contact-layout">
        <div className="contact-content" data-reveal>
          <p className="section-eyebrow">
            <span /> VAMOS CONVERSAR
          </p>
          <h2 id="contact-title" className="section-title">
            Um bom serviço
            <br />
            começa com uma
            <br />
            <span>boa conversa.</span>
          </h2>
          <p className="section-description">
            Conte o que você precisa. Vamos entender o serviço e combinar os
            próximos passos, sem compromisso.
          </p>
          <div className="contact-information">
            <a href={business.phoneHref}>
              <Phone aria-hidden="true" />
              <span>
                <small>WHATSAPP</small>
                <strong>{business.phone}</strong>
              </span>
            </a>
            <div>
              <MapPin aria-hidden="true" />
              <span>
                <small>ONDE ATENDO</small>
                <strong>{business.location}</strong>
              </span>
            </div>
            <div>
              <Clock3 aria-hidden="true" />
              <span>
                <small>HORÁRIO DE ATENDIMENTO</small>
                <strong>{business.hours}</strong>
              </span>
            </div>
            <a
              href={business.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram aria-hidden="true" />
              <span>
                <small>ACOMPANHE NO INSTAGRAM</small>
                <strong>{business.instagram}</strong>
              </span>
            </a>
          </div>
        </div>
        <form
          className="quote-form"
          data-reveal
          data-reveal-delay="1"
          action={business.whatsappBaseHref}
          method="get"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="form-heading">
            <MessageCircle aria-hidden="true" />
            <div>
              <h3>Vamos cuidar da sua elétrica?</h3>
              <p>Prepare sua mensagem para o Bruno.</p>
            </div>
          </div>
          <input type="hidden" name="text" value={message} />
          <label htmlFor="quote-name">
            Seu nome <span>*</span>
          </label>
          <input
            id="quote-name"
            autoComplete="given-name"
            placeholder="Como posso te chamar?"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            pattern=".*\S.*"
            maxLength={80}
          />
          <label htmlFor="quote-service">
            Do que você precisa? <span>*</span>
          </label>
          <div className="select-wrapper">
            <select
              id="quote-service"
              value={service}
              onChange={(event) => setService(event.target.value)}
              required
            >
              <option value="" disabled>
                Selecione um serviço
              </option>
              {serviceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" />
          </div>
          <label htmlFor="quote-neighborhood">
            Bairro e cidade <span>*</span>
          </label>
          <input
            id="quote-neighborhood"
            placeholder={`Seu bairro, ${business.city}`}
            value={neighborhood}
            onChange={(event) => setNeighborhood(event.target.value)}
            required
            pattern=".*\S.*"
            maxLength={120}
          />
          <label htmlFor="quote-details">
            Conte um pouco mais <span className="optional">(opcional)</span>
          </label>
          <textarea
            id="quote-details"
            placeholder="Descreva o que precisa ser feito…"
            rows={3}
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            maxLength={1500}
          />
          <button className="button button-yellow" type="submit">
            <MessageCircle aria-hidden="true" /> Continuar no WhatsApp
          </button>
          <p className="form-note">
            O WhatsApp abrirá com sua mensagem pronta. Você revisa e envia por
            lá.
          </p>
        </form>
      </div>
    </section>
  );
}
