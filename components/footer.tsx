import { Instagram, MapPin, MessageCircle, Phone, Zap } from "lucide-react";
import { BrandWhite } from "@/components/brandwhite";
import { business } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div className="footer-brand">
          <BrandWhite />
          <p>
            Mais segurança e tranquilidade
            <br />
            para o seu dia a dia.
          </p>
          <div className="social-links">
            <a
              href={business.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conversar no WhatsApp"
            >
              <MessageCircle aria-hidden="true" />
            </a>
            <a
              href={business.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver Instagram do Bruno"
            >
              <Instagram aria-hidden="true" />
            </a>
          </div>
        </div>
        <nav aria-label="Links do rodapé">
          <h3>Explore o site</h3>
          <a href="#inicio">Início</a>
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Sobre o Bruno</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#duvidas">Dúvidas frequentes</a>
        </nav>
        <nav aria-label="Serviços do rodapé">
          <h3>O que eu faço</h3>
          <a href="#servicos">Instalações elétricas</a>
          <a href="#servicos">Iluminação</a>
          <a href="#servicos">Quadros e disjuntores</a>
          <a href="#servicos">Reparos e manutenção</a>
          <a href="#servicos">Padrão de entrada Light</a>
        </nav>
        <div className="footer-contact">
          <h3>Fale comigo</h3>
          <a href={business.phoneHref}>
            <Phone aria-hidden="true" />
            {business.phone}
          </a>
          <p>
            <MapPin aria-hidden="true" />
            {business.location}
          </p>
          <p>{business.hours}</p>
          <a className="footer-budget" href="#contato">
            Solicitar orçamento
          </a>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <p>
          © {new Date().getFullYear()} Bruno Eletricista. Todos os direitos
          reservados.
        </p>
        <p>
          <Zap aria-hidden="true" /> Trabalho com cuidado. Serviço com
          propósito.
        </p>
      </div>
      <p className="footer-verse">
        “Consagre ao Senhor tudo o que você faz, e os seus planos serão
        bem-sucedidos.” · Provérbios 16.3
      </p>
    </footer>
  );
}
