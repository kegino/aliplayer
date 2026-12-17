import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ALIPLAYER_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos Aliplayer — Assinatura a partir de R$35 com 35.000+ Canais 4K";
const DESCRIPTION =
  "Confira os planos oficiais Aliplayer: Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300. Código 98653, 35.000+ canais em 4K, filmes, séries e esportes.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos Aliplayer",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `Aliplayer ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24 bg-[#FBF9F5]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-16">
        <SectionHeading
          eyebrow={`Planos Aliplayer • Código ${ALIPLAYER_CODE}`}
          title={
            <>
              Escolha seu plano e{" "}
              <span className="editorial-accent-text">ative em minutos</span>
            </>
          }
          description="Todos os planos oferecem o mesmo catálogo completo com 35.000+ canais, filmes, séries, esportes em 4K e suporte humano pelo WhatsApp."
        />
      </section>

      <section className="border-y border-[#E6DFD3] bg-[#F2EDE4] py-16 sm:py-20">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="rounded-3xl bg-[#0F4C5C] p-8 sm:p-12 text-center text-[#FBF9F5] shadow-[0_24px_50px_-20px_rgba(15,76,92,0.45)]">
          <ShieldCheck className="mx-auto size-9 text-[#FBBF24]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
            Ainda em dúvida sobre qual plano do Aliplayer escolher?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#D5E6EA]">
            Solicite um teste gratuito informando o código {ALIPLAYER_CODE} ou fale com nossa equipe no WhatsApp para receber ajuda na hora.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Aliplayer Código 98653"
              label="Fazer Teste Grátis"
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
