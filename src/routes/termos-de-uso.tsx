import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — Aliplayer";
const DESCRIPTION =
  "Termos de Uso do Aliplayer: condições de contratação dos planos, ativação, renovação, uso responsável e suporte técnico.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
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
              name: "Termos de Uso",
              item: `${SITE_URL}/termos-de-uso`,
            },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-24 bg-[#FBF9F5]">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pb-20">
        <div className="mx-auto max-w-3xl editorial-card rounded-3xl p-8 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">
            Condições Gerais
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#132A2E] sm:text-4xl">
            Termos de Uso
          </h1>
          <p className="mt-3 text-sm text-[#4B6369]">Última atualização: maio de 2026</p>

          <div className="mt-8 space-y-6 text-[#4B6369] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">1. Aceitação</h2>
              <p className="mt-2">
                Ao solicitar um teste gratuito ou contratar qualquer plano do Aliplayer, o usuário declara estar ciente e de acordo com estes Termos de Uso e com a Política de Privacidade vigente.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                2. Descrição do serviço
              </h2>
              <p className="mt-2">
                O serviço consiste na disponibilização de credenciais e lista de acesso IPTV compatíveis com o aplicativo Aliplayer e players homologados, pelo período exato do plano contratado (Mensal, Trimestral, Semestral ou Anual).
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                3. Uso pessoal e responsabilidade
              </h2>
              <p className="mt-2">
                As credenciais liberadas são individuais e intransferíveis, respeitando o limite de telas contratado. O usuário compromete-se a utilizar o serviço em conformidade com a legislação aplicável.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                4. Pagamento e renovação
              </h2>
              <p className="mt-2">
                A ativação é concluída após a confirmação do pagamento via Pix, cartão ou boleto no gateway oficial. Não existe renovação automática compulsória: o cliente renova somente se desejar continuar ao término do ciclo.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                5. Suporte técnico
              </h2>
              <p className="mt-2">
                O atendimento de suporte é prestado todos os dias pelo WhatsApp oficial para auxílio na instalação, configuração do código 98653 e ajustes de reprodução.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#132A2E]">
                6. Atualizações destes termos
              </h2>
              <p className="mt-2">
                Estes termos podem ser atualizados para refletir melhorias operacionais ou exigências legais, passando a vigorar a partir de sua publicação nesta página.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
