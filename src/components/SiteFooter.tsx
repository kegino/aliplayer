import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { ALIPLAYER_CODE, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-[#E6DFD3] bg-[#F2EDE4]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link to="/" className="inline-flex items-center gap-3 font-display text-xl font-bold text-[#132A2E]">
            <img
              src="/logo.webp"
              alt="Logotipo Aliplayer"
              title="Aliplayer"
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              className="size-10 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>Aliplayer</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4B6369]">
            O Aliplayer reúne mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K com ativação rápida pelo código <strong className="text-[#132A2E]">{ALIPLAYER_CODE}</strong> e suporte humano todos os dias no WhatsApp ({WHATSAPP_DISPLAY}).
          </p>
          <div className="mt-6">
            <WhatsAppButton
              keyword="Atendimento Aliplayer Código 98653"
              label="Falar no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
          </div>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-display text-xs font-bold tracking-[0.18em] text-[#92400E] uppercase">
            Navegação
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-[#4B6369]">
            <li><Link to="/planos" className="hover:text-[#0F4C5C] transition-colors">Planos Aliplayer</Link></li>
            <li><Link to="/beneficios" className="hover:text-[#0F4C5C] transition-colors">Benefícios</Link></li>
            <li><Link to="/como-funciona" className="hover:text-[#0F4C5C] transition-colors">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-[#0F4C5C] transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-[#0F4C5C] transition-colors">Blog & Guias</Link></li>
            <li><Link to="/faq" className="hover:text-[#0F4C5C] transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-xs font-bold tracking-[0.18em] text-[#92400E] uppercase">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#4B6369]">
            <li><Link to="/contato" className="hover:text-[#0F4C5C] transition-colors">Contato & Suporte</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-[#0F4C5C] transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-[#0F4C5C] transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E6DFD3]">
        <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#4B6369]">
          <p>© {year} Aliplayer. Todos os direitos reservados.</p>
          <p>Código de ativação rápida: <strong className="text-[#132A2E]">{ALIPLAYER_CODE}</strong> • Brasil</p>
        </div>
      </div>
    </footer>
  );
}
