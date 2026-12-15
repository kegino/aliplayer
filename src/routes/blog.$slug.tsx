import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ALIPLAYER_CODE, CHECKOUT_URL } from "@/lib/whatsapp";
import { getPost, POSTS } from "@/content/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Artigo não encontrado — Aliplayer" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: `${loaderData.title} — Blog Aliplayer`,
        description: loaderData.description,
        path,
        image: loaderData.image,
        ogType: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            image: loaderData.image.startsWith("http")
              ? loaderData.image
              : `${SITE_URL}${loaderData.image}`,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            inLanguage: "pt-BR",
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "Aliplayer",
              logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-512x512.png` },
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
              {
                "@type": "ListItem",
                position: 3,
                name: loaderData.title,
                item: `${SITE_URL}${path}`,
              },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: loaderData.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="pt-28 container-page py-20 text-center bg-[#FBF9F5]">
      <h1 className="font-display text-4xl font-bold text-[#132A2E]">Artigo não encontrado</h1>
      <p className="mt-3 text-[#4B6369]">
        Continue navegando pelos tutoriais oficiais do blog Aliplayer.
      </p>
      <Link
        to="/blog"
        className="mt-6 inline-flex items-center gap-2 font-semibold text-[#0F4C5C] hover:underline"
      >
        <ArrowLeft className="size-4" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pt-24 bg-[#FBF9F5]">
      <div className="container-page py-8">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Blog", to: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <header className="container-page">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-[#D97706]/12 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#9A5204]">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#132A2E] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#4B6369]">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-[#E6DFD3] py-3.5 text-sm text-[#4B6369]">
            <span className="font-semibold text-[#132A2E]">{post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5 text-[#0F4C5C]" aria-hidden="true" /> {post.readTime}
            </span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-10">
        <div className="mx-auto max-w-4xl aspect-video overflow-hidden rounded-3xl border border-[#E6DFD3] bg-[#132A2E] shadow-[0_20px_48px_-22px_rgba(19,42,46,0.25)]">
          <img
            src={post.image}
            alt={post.imageAlt}
            title={post.title}
            loading="lazy"
            decoding="async"
            width={1200}
            height={675}
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10 pb-16">
        <div className="mx-auto max-w-3xl space-y-6 text-base sm:text-lg text-[#364F55] leading-relaxed">
          {post.body.map((paragraph: string, i: number) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {/* Petrol-Teal Conversion Box */}
        <div className="mx-auto mt-14 max-w-3xl rounded-3xl bg-[#0F4C5C] p-8 sm:p-10 text-center text-[#FBF9F5] shadow-[0_24px_48px_-18px_rgba(15,76,92,0.5)]">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FBBF24]">
            Código rápido {ALIPLAYER_CODE}
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
            Pronto para ativar o Aliplayer na sua tela?
          </h2>
          <p className="mt-2 text-[#D5E6EA]">
            Solicite seu teste grátis pelo WhatsApp sem cartão ou garanta sua assinatura com 35.000+ canais em 4K.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword={`Teste Aliplayer via ${post.slug}`}
              label="Fazer Teste Grátis"
              variant="whatsapp"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword={`Assinatura Aliplayer via ${post.slug}`}
              label="Assinar Agora"
              variant="bronze"
            />
          </div>
        </div>

        {/* Per-article FAQ */}
        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-[#132A2E] sm:text-3xl">
            Perguntas frequentes sobre este guia
          </h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </div>

        {/* Related Articles */}
        <div className="mx-auto mt-16 max-w-5xl border-t border-[#E6DFD3] pt-12">
          <h2 className="font-display text-2xl font-bold text-[#132A2E] sm:text-3xl">
            Continue lendo no Blog Aliplayer
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group editorial-card rounded-3xl overflow-hidden transition-all hover:-translate-y-1 hover:border-[#0F4C5C]/40"
              >
                <div className="aspect-video overflow-hidden bg-[#132A2E]">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    title={p.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#132A2E] group-hover:text-[#0F4C5C] transition-colors">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
