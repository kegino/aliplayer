import { createFileRoute, Link } from "@tanstack/react-router";
import {
  KeyRound,
  Film,
  Trophy,
  Headphones,
  CheckCircle2,
  ArrowRight,
  Clock,
  Sparkles,
  Smartphone,
  Tv,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ALIPLAYER_CODE, CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "Aliplayer — Código 98653, Teste Grátis e 35.000+ Canais em 4K";
const DESCRIPTION =
  "Aliplayer IPTV com código 98653: assista 35.000+ canais, filmes, séries e esportes 60fps em 4K na Smart TV, TV Box, Fire Stick e celular. Teste grátis no WhatsApp.";

const FEATURE_TILES = [
  {
    icon: KeyRound,
    title: "Código Rápido 98653",
    desc: "Ativação direta informando o código 98653 no WhatsApp, sem digitar endereços M3U longos no controle remoto.",
  },
  {
    icon: Film,
    title: "Cinema 4K & VOD",
    desc: "Mais de 35.000 canais, lançamentos de cinema, séries completas, infantis, dublados, legendados e adulto (+18).",
  },
  {
    icon: Trophy,
    title: "Esportes 60fps",
    desc: "Futebol ao vivo, Brasileirão, Libertadores, Champions, UFC e F1 em servidores H265 estáveis nos horários de pico.",
  },
  {
    icon: Headphones,
    title: "Suporte Humano WhatsApp",
    desc: "Especialistas reais todos os dias para orientar instalação, ativação do Aliplayer e ajustes de qualidade na sua tela.",
  },
];

const ACTIVATION_STEPS = [
  {
    num: "01",
    title: "Instale o Aliplayer",
    desc: "Baixe o Aliplayer ou o player compatível na sua Smart TV Samsung, LG, Android TV, TV Box, Fire TV Stick ou celular.",
  },
  {
    num: "02",
    title: `Informe o código ${ALIPLAYER_CODE} e peça seu acesso no WhatsApp`,
    desc: "Chame nossa equipe no WhatsApp oficial, informe o código 98653 e receba seu login de teste grátis ou assinatura em até 5 minutos.",
  },
  {
    num: "03",
    title: "Assista 35.000+ canais e filmes em 4K",
    desc: "Insira o acesso no Aliplayer e aproveite canais ao vivo, esportes em 60fps, filmes e séries sem travamentos em H265.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Aliplayer — Assinatura IPTV 4K com Código 98653",
          category: "Aplicativo e Streaming IPTV",
          brand: { "@type": "Brand", name: "Aliplayer" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "6120",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `Aliplayer ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias oficiais do blog Aliplayer",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* 2-Column App Highlights + 4 Clean White Feature Tiles */}
      <section className="border-t border-[#E6DFD3] bg-[#FBF9F5] py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column — Editorial Highlights */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Destaques Aliplayer"
              title={
                <>
                  Projetado para abrir rápido e{" "}
                  <span className="editorial-accent-text">rodar liso em 4K</span>
                </>
              }
              description="O Aliplayer combina interface leve com rotas dedicadas em H265. Você não perde tempo com menus pesados e recebe orientação humana do início ao fim."
              center={false}
            />

            <div className="mt-8 rounded-2xl border border-[#E6DFD3] bg-white p-6 shadow-[0_12px_30px_-16px_rgba(19,42,46,0.12)]">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[#0F4C5C]/10 text-[#0F4C5C]">
                  <Tv className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#132A2E]">
                    Compatibilidade multiplataforma
                  </h3>
                  <p className="text-xs text-[#4B6369]">
                    Smart TV • TV Box • Fire Stick • Android • iPhone
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-[#4B6369]">
                {[
                  "Protocolos M3U, MAG, HLS, MPEGTS e RTMP",
                  "Qualidades 4K, Full HD, HD e SD com compressão H265",
                  `Ativação expressa com o código ${ALIPLAYER_CODE} no WhatsApp`,
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-[#D97706]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-4 pt-4 border-t border-[#E6DFD3]">
                <Link
                  to="/beneficios"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:text-[#92400E] transition-colors"
                >
                  Explorar todos os benefícios <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column — 4 Clean White Feature Tiles */}
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {FEATURE_TILES.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="editorial-card rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#0F4C5C]/35"
              >
                <div className="grid size-12 place-items-center rounded-2xl bg-[#F2EDE4] text-[#0F4C5C] border border-[#E6DFD3]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#132A2E]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B6369]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section on Warm #F2EDE4 Band */}
      <section id="planos" className="border-y border-[#E6DFD3] bg-[#F2EDE4] py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos Aliplayer"
            title="Planos transparentes com catálogo completo"
            description="Todos os planos liberam os mesmos 35.000+ canais, filmes, séries e esportes em 4K. Escolha o ciclo ideal para sua rotina."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:text-[#92400E] transition-colors"
            >
              Comparar detalhes dos planos Aliplayer <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Code Activation Horizontal Cards */}
      <section className="bg-[#FBF9F5] py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={`Código ${ALIPLAYER_CODE}`}
            title="Ative o Aliplayer em 3 passos diretos"
            description="Do download ao primeiro canal em 4K em poucos minutos, com suporte humano acompanhando no WhatsApp."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {ACTIVATION_STEPS.map((step) => (
              <article
                key={step.num}
                className="editorial-card relative flex flex-col rounded-3xl p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center rounded-full bg-[#0F4C5C] px-3.5 py-1 font-display text-sm font-bold text-[#FBF9F5]">
                    Passo {step.num}
                  </span>
                  <Smartphone className="size-5 text-[#D97706]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#132A2E]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4B6369]">{step.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:text-[#92400E] transition-colors"
            >
              Ver guia completo de instalação <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Deep Petrol-Teal & Bronze CTA Section */}
      <section className="bg-[#FBF9F5] py-10 sm:py-16">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0F4C5C] px-7 py-14 text-center text-[#FBF9F5] shadow-[0_28px_60px_-24px_rgba(15,76,92,0.55)] sm:px-14 sm:py-20">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#B45309]/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#2DD4BF]/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FBBF24]/35 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Código de Ativação {ALIPLAYER_CODE}
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Teste o Aliplayer grátis agora na sua tela
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#D5E6EA] sm:text-lg">
                Comprove a estabilidade dos servidores H265 e a nitidez em 4K antes de assinar. Sem cartão de crédito e com liberação rápida pelo WhatsApp.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton
                  keyword="Teste Grátis Aliplayer Código 98653"
                  label="Quero Testar Grátis"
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
          </div>
        </div>
      </section>

      {/* High-Contrast Light FAQ Accordion */}
      <section className="bg-[#FBF9F5] py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Perguntas Frequentes"
            title="Dúvidas comuns sobre o Aliplayer"
            description="Respostas objetivas sobre o código 98653, dispositivos compatíveis, qualidade 4K e formas de assinatura."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#4B6369]">
              Quer saber mais detalhes?{" "}
              <Link to="/faq" className="font-semibold text-[#0F4C5C] hover:underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#0F4C5C] hover:underline">
                fale com o suporte
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Blog Preview Strip */}
      <section className="border-t border-[#E6DFD3] bg-[#F2EDE4]/60 py-20">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Guias Oficiais"
              title="Tutoriais para aproveitar o Aliplayer"
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:text-[#92400E] transition-colors"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group editorial-card flex flex-col overflow-hidden rounded-3xl transition-all hover:-translate-y-1 hover:border-[#0F4C5C]/40"
              >
                <div className="aspect-video overflow-hidden bg-[#132A2E]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#92400E]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#132A2E] group-hover:text-[#0F4C5C] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-[#4B6369] line-clamp-2">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#4B6369]">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" /> {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
