import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, KeyRound } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ALIPLAYER_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis Aliplayer — Ative pelo WhatsApp com Código 98653";
const DESCRIPTION =
  "Solicite seu teste grátis do Aliplayer pelo WhatsApp usando o código 98653. Avalie 35.000+ canais, filmes, séries e futebol em 4K sem cartão de crédito.";

const INCLUDES = [
  `Liberação expressa com código ${ALIPLAYER_CODE} em cerca de 5 minutos`,
  "Acesso completo aos 35.000+ canais ao vivo em 4K, Full HD, HD e SD",
  "Catálogo de filmes e séries com opções dubladas e legendadas",
  "Futebol em 60fps, UFC, Fórmula 1 e canais esportivos ao vivo",
  "Compatível com Smart TV, TV Box, Fire TV Stick, Android e iPhone",
  "Zero cobrança automática e sem necessidade de cartão de crédito",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24 bg-[#FBF9F5]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={`Teste Grátis • Código ${ALIPLAYER_CODE}`}
              title={
                <>
                  Avalie o Aliplayer{" "}
                  <span className="editorial-accent-text">antes de assinar</span>
                </>
              }
              description="Teste a estabilidade dos nossos servidores H265 diretamente na sua televisão ou celular. Liberação rápida via WhatsApp com atendimento humano."
              center={false}
            />

            <ul className="mt-8 space-y-3.5">
              {INCLUDES.map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-[#4B6369]">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-[#0F4C5C]"
                    aria-hidden="true"
                  />
                  <span>{i}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
                variant="primary"
                size="lg"
              />
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-3xl bg-[#0F4C5C] p-8 sm:p-10 text-[#FBF9F5] shadow-[0_24px_54px_-20px_rgba(15,76,92,0.5)]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#D97706] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <KeyRound className="size-3.5" aria-hidden="true" />
              Código {ALIPLAYER_CODE}
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold sm:text-3xl">
              Como pedir seu teste em 3 passos
            </h2>
            <ol className="mt-6 space-y-5 text-sm leading-relaxed text-[#D5E6EA]">
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/15 font-display font-bold text-[#FBBF24]">
                  1
                </span>
                <span>
                  Clique em <strong className="text-white">Solicitar Teste Grátis</strong> para abrir o WhatsApp com a mensagem pronta do Aliplayer.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/15 font-display font-bold text-[#FBBF24]">
                  2
                </span>
                <span>
                  Informe seu aparelho (Smart TV, TV Box, Fire Stick ou celular) e o código <strong className="text-white">{ALIPLAYER_CODE}</strong>.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/15 font-display font-bold text-[#FBBF24]">
                  3
                </span>
                <span>
                  Receba o acesso imediato e comprove a velocidade, o catálogo 4K e os esportes ao vivo sem travar.
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
