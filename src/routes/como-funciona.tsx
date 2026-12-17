import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ALIPLAYER_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona o Aliplayer — Ativação com Código 98653 em 5 Minutos";
const DESCRIPTION =
  "Veja como instalar e ativar o Aliplayer usando o código 98653 na Smart TV, TV Box, Fire TV Stick e celular. Passo a passo simples com suporte no WhatsApp.";

const STEPS = [
  {
    n: "01",
    t: "Instale o aplicativo Aliplayer",
    d: "Baixe o Aliplayer ou o player compatível na loja da sua Smart TV (Samsung, LG, Android TV), TV Box, Fire TV Stick ou smartphone.",
  },
  {
    n: "02",
    t: `Informe o código ${ALIPLAYER_CODE} no WhatsApp`,
    d: "Abra uma conversa no nosso WhatsApp oficial mencionando o código 98653 e o modelo do seu aparelho para ativação imediata.",
  },
  {
    n: "03",
    t: "Teste grátis ou escolha seu plano",
    d: "Você pode validar tudo em um teste gratuito ou já escolher entre os planos Mensal (R$35), Trimestral (R$100), Semestral (R$170) e Anual (R$300).",
  },
  {
    n: "04",
    t: "Receba suas credenciais prontas",
    d: "Enviamos usuário, senha, código de acesso ou link M3U junto com o tutorial ilustrado para o seu dispositivo em cerca de 5 minutos.",
  },
  {
    n: "05",
    t: "Sincronize os 35.000+ canais",
    d: "Ao entrar no Aliplayer, a grade de canais ao vivo, esportes em 60fps, filmes e séries em 4K carrega organizada por categorias.",
  },
  {
    n: "06",
    t: "Conte com suporte humano sempre",
    d: "Precisou ajustar legenda, trocar de aparelho ou renovar? Nosso time responde no WhatsApp todos os dias.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `Como instalar e ativar o Aliplayer com o código ${ALIPLAYER_CODE}`,
          description: DESCRIPTION,
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-24 bg-[#FBF9F5]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow={`Ativação Código ${ALIPLAYER_CODE}`}
          title={
            <>
              Do download à tela em 4K{" "}
              <span className="editorial-accent-text">em poucos minutos</span>
            </>
          }
          description="Sem burocracia técnica: siga os seis passos abaixo e tenha nossa equipe acompanhando você pelo WhatsApp."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="editorial-card rounded-3xl p-7">
              <span className="inline-flex items-center rounded-full bg-[#0F4C5C] px-3.5 py-1 font-display text-sm font-bold text-[#FBF9F5]">
                Passo {s.n}
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#132A2E]">{s.t}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B6369]">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ativação Aliplayer Código 98653"
            label="Ativar com Código 98653"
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
      </section>
    </div>
  );
}
