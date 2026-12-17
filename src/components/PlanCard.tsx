import { Check, Star } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  monthlyNote: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol e Esportes ao vivo",
  "Desenhos e programação Kids",
  "Categoria Adulto (+18) com senha",
  "Conteúdos Dublados e Legendados",
  "Servidores H265 sem travamentos",
  "Compatível M3U, MAG, HLS, MPEGTS, RTMP",
  "Ativação Código 98653 via WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 mês de acesso",
    monthlyNote: "Sem fidelidade • Renove quando quiser",
    keyword: "Plano Mensal Aliplayer",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    period: "3 meses de acesso",
    monthlyNote: "Equivale a R$33,33/mês",
    keyword: "Plano Trimestral Aliplayer",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 meses de acesso",
    monthlyNote: "Equivale a R$28,33/mês",
    keyword: "Plano Semestral Aliplayer",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    period: "12 meses de acesso",
    monthlyNote: "Equivale a R$25,00/mês • Economize 33%",
    keyword: "Plano Anual Aliplayer",
    featured: true,
    badge: "Melhor custo-benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  const isFeatured = Boolean(plan.featured);

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-3xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1",
        isFeatured
          ? "bg-[#0F4C5C] text-[#FBF9F5] border-[#0F4C5C] shadow-[0_24px_54px_-18px_rgba(15,76,92,0.55)]"
          : "bg-white text-[#132A2E] border-[#E6DFD3] shadow-[0_14px_34px_-16px_rgba(19,42,46,0.12)] hover:border-[#0F4C5C]/35",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#B45309] px-3.5 py-1 text-xs font-bold text-white shadow-[0_10px_24px_-8px_rgba(217,119,6,0.65)]">
          <Star className="size-3.5 fill-current" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="text-center pb-5 border-b border-current/10">
        <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
        <div className="mt-4 flex items-baseline justify-center gap-1">
          <span className="font-display text-5xl font-bold tracking-tight">{plan.price}</span>
        </div>
        <p className={cn("mt-1.5 text-sm font-medium", isFeatured ? "text-[#D5E6EA]" : "text-[#4B6369]")}>
          {plan.period}
        </p>
        <p className={cn("mt-1 text-xs font-semibold", isFeatured ? "text-[#FBBF24]" : "text-[#92400E]")}>
          {plan.monthlyNote}
        </p>
      </header>

      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                isFeatured ? "text-[#FBBF24]" : "text-[#0F4C5C]",
              )}
              aria-hidden="true"
            />
            <span className={isFeatured ? "text-[#E9F3F5]" : "text-[#4B6369]"}>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={isFeatured ? "bronze" : "primary"}
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} Aliplayer`}
          label="Fazer Teste Grátis"
          variant={isFeatured ? "ghostLight" : "ghost"}
          size="sm"
        />
      </div>
    </article>
  );
}
