import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { ALIPLAYER_CODE, CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-[#E6DFD3] bg-[#FBF9F5]/95 backdrop-blur-md transition-shadow duration-300",
        scrolled && "shadow-[0_10px_30px_-18px_rgba(19,42,46,0.18)]",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 font-display text-xl font-bold text-[#132A2E]"
          aria-label="Aliplayer — Página inicial"
        >
          <img
            src="/logo.webp"
            alt="Logo Aliplayer"
            title="Aliplayer Oficial"
            width={40}
            height={40}
            decoding="async"
            className="size-10 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="flex items-center gap-2 tracking-tight">
            <span>Aliplayer</span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-[#D97706]/35 bg-[#D97706]/10 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#9A5204]">
              Cód. {ALIPLAYER_CODE}
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-[#4B6369] transition-colors hover:bg-[#F2EDE4] hover:text-[#0F4C5C]"
              activeProps={{ className: "bg-[#F2EDE4] text-[#0F4C5C] font-semibold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura Aliplayer"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-11 items-center justify-center rounded-full border border-[#E6DFD3] bg-white text-[#132A2E] hover:bg-[#F2EDE4]"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#E6DFD3] bg-[#FBF9F5]">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#4B6369] hover:bg-[#F2EDE4] hover:text-[#0F4C5C]"
                activeProps={{ className: "bg-[#F2EDE4] text-[#0F4C5C] font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-[#E6DFD3] flex flex-col gap-2">
              <WhatsAppButton
                keyword="Teste Grátis Aliplayer Código 98653"
                label="Fazer Teste Grátis"
                variant="whatsapp"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura Aliplayer"
                label="Assinar Agora"
                variant="primary"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
