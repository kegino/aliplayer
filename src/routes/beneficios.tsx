import { createFileRoute } from "@tanstack/react-router";
import {
  KeyRound,
  Zap,
  Tv,
  Film,
  Trophy,
  MonitorPlay,
  Globe,
  ShieldCheck,
  Headphones,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ALIPLAYER_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do Aliplayer — 35.000+ Canais 4K H265 e Código 98653";
const DESCRIPTION =
  "Conheça os benefícios do Aliplayer IPTV: ativação rápida com código 98653, 35.000+ canais em 4K, filmes, séries, esportes 60fps, H265 e suporte humano.";

const BENEFITS = [
  {
    icon: KeyRound,
    t: `Ativação expressa (Cód. ${ALIPLAYER_CODE})`,
    d: "Basta informar o código 98653 no atendimento WhatsApp para configurar seu Aliplayer rapidamente, sem erros de digitação.",
  },
  {
    icon: Zap,
    t: "Servidores H265 sem travar",
    d: "Compressão HEVC de alta eficiência com rotas otimizadas no Brasil para reprodução fluida em 4K, Full HD, HD e SD.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Grade nacional e internacional completa com canais abertos, fechados, notícias, documentários e guia de programação.",
  },
  {
    icon: Film,
    t: "Cinema 4K e séries VOD",
    d: "Catálogo atualizado frequentemente com estreias dubladas, legendadas, programação infantil e seção adulto (+18) com senha.",
  },
  {
    icon: Trophy,
    t: "Esportes ao vivo em 60fps",
    d: "Brasileirão, Libertadores, Champions League, UFC, Fórmula 1, NBA e eventos pay-per-view sem pagar por jogo avulso.",
  },
  {
    icon: MonitorPlay,
    t: "Todas as suas telas",
    d: "Compatível com Smart TV Samsung, LG, Android TV, TV Box, Amazon Fire TV Stick, celulares Android, iPhone e receptores MAG.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Suporte completo aos protocolos mais modernos para garantir troca ágil de canais tanto em cabo Ethernet quanto em Wi-Fi 5 GHz.",
  },
  {
    icon: ShieldCheck,
    t: "Pagamento protegido",
    d: "Contratação transparente via Pix, cartão ou boleto no link oficial, sem fidelidade e sem cobranças automáticas ocultas.",
  },
  {
    icon: Headphones,
    t: "Suporte humano todos os dias",
    d: "Atendimento de verdade pelo WhatsApp para orientar download, configuração do Aliplayer e renovação do plano.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24 bg-[#FBF9F5]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Por que escolher o Aliplayer"
          title={
            <>
              Estabilidade, catálogo e{" "}
              <span className="editorial-accent-text">facilidade real</span>
            </>
          }
          description="Veja os pilares técnicos e de atendimento que fazem mais de 6.100 instalações ativas confiarem no Aliplayer todos os dias."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="editorial-card rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0F4C5C]/35"
            >
              <div className="grid size-12 place-items-center rounded-2xl bg-[#F2EDE4] text-[#0F4C5C] border border-[#E6DFD3]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#132A2E]">{t}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B6369]">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[#0F4C5C] p-10 sm:p-14 text-center text-[#FBF9F5] shadow-[0_24px_50px_-20px_rgba(15,76,92,0.45)]">
          <Sparkles className="mx-auto size-8 text-[#FBBF24]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            Experimente todos os benefícios do Aliplayer na prática
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#D5E6EA]">
            Peça seu teste grátis pelo WhatsApp com o código {ALIPLAYER_CODE} e valide a imagem 4K antes de fechar seu plano.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Aliplayer Código 98653"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura Aliplayer"
              label="Assinar Agora"
              variant="bronze"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
