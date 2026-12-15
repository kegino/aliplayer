import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — Aliplayer";
const DESCRIPTION =
  "Política de Privacidade do Aliplayer: saiba como tratamos seus dados pessoais com transparência e segurança em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24 bg-[#FBF9F5]">
      <div className="container-page py-8">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
        />
      </div>

      <article className="container-page pb-20">
        <div className="mx-auto max-w-3xl editorial-card rounded-3xl p-8 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#92400E]">
            Transparência & LGPD
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#132A2E] sm:text-4xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-[#4B6369]">Última atualização: maio de 2026</p>

          <div className="mt-8 space-y-6 text-[#4B6369] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                1. Informações coletadas
              </h2>
              <p className="mt-2">
                O Aliplayer coleta apenas os dados estritamente necessários para ativação e suporte do serviço, como nome, contato no WhatsApp, dispositivo utilizado e confirmação de pagamento emitida pelo gateway oficial. Dados bancários ou de cartão de crédito nunca são armazenados em nossos servidores.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                2. Finalidade do tratamento
              </h2>
              <p className="mt-2">
                As informações informadas são utilizadas exclusivamente para liberação de testes, ativação de planos via código 98653, renovação da assinatura e suporte técnico ao cliente. Não vendemos nem compartilhamos seus dados com terceiros para fins publicitários.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                3. Cookies e métricas
              </h2>
              <p className="mt-2">
                Utilizamos cookies essenciais ao carregamento da plataforma e métricas agregadas de desempenho para aprimorar a navegação e a velocidade das páginas.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                4. Direitos do titular (LGPD)
              </h2>
              <p className="mt-2">
                Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar confirmação de tratamento, atualização ou exclusão dos seus dados a qualquer momento pelo nosso atendimento oficial.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                5. Canal de contato
              </h2>
              <p className="mt-2">
                Para dúvidas relacionadas à privacidade ou proteção de dados no Aliplayer, entre em contato pelo WhatsApp oficial {WHATSAPP_DISPLAY}.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
