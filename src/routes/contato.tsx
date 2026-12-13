import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield, KeyRound } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ALIPLAYER_CODE, WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato Aliplayer — Suporte Humano e Ativação Código 98653";
const DESCRIPTION =
  "Fale com o atendimento oficial do Aliplayer pelo WhatsApp. Suporte todos os dias para teste grátis, ativação com código 98653, renovação e ajuda técnica.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "Aliplayer",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24 bg-[#FBF9F5]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Fale com a equipe{" "}
              <span className="editorial-accent-text">Aliplayer</span>
            </>
          }
          description="Atendimento humano direto no WhatsApp todos os dias para teste grátis, ativação do código 98653, suporte de instalação e renovação."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Teste Grátis & Assinatura",
              d: "Quer testar o Aliplayer com o código 98653 ou ativar seu plano agora mesmo? Chame nossa equipe.",
              k: "Teste e Assinatura Aliplayer Código 98653",
            },
            {
              icon: Clock,
              t: "Renovação Rápida",
              d: "Mantenha seu mesmo login, lista de favoritos e configurações intactas renovando em minutos pelo WhatsApp.",
              k: "Renovação Aliplayer",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Precisa de ajuda para instalar na Smart TV, TV Box, Fire Stick ou ajustar a qualidade 4K? Resolvemos com você.",
              k: "Suporte Técnico Aliplayer",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="editorial-card rounded-3xl p-7 flex flex-col">
              <div className="grid size-12 place-items-center rounded-2xl bg-[#F2EDE4] text-[#0F4C5C] border border-[#E6DFD3]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#132A2E]">{t}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B6369] flex-1">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#0F4C5C] p-10 text-center text-[#FBF9F5] shadow-[0_24px_48px_-20px_rgba(15,76,92,0.5)]">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
            <KeyRound className="size-3.5" aria-hidden="true" />
            Código de ativação: {ALIPLAYER_CODE}
          </div>
          <p className="mt-4 text-sm text-[#D5E6EA]">Atendimento humano • Todos os dias</p>
          <p className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            WhatsApp Oficial: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
}
