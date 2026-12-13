import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AttendantSync } from "@/components/AttendantSync";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { WHATSAPP_PHONE } from "@/lib/whatsapp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#FBF9F5] px-4 text-[#132A2E]">
      <div className="max-w-md rounded-3xl border border-[#E6DFD3] bg-white p-10 text-center shadow-[0_14px_36px_-14px_rgba(19,42,46,0.12)]">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B45309]">Erro 404</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#132A2E]">
          Página não encontrada
        </h1>
        <p className="mt-4 text-sm text-[#4B6369]">
          O endereço solicitado não foi localizado. Volte para a página oficial do Aliplayer para conferir planos, teste grátis e o código 98653.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-[#0F4C5C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3C49]"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#FBF9F5] px-4 text-[#132A2E]">
      <div className="max-w-md rounded-3xl border border-[#E6DFD3] bg-white p-10 text-center shadow-[0_14px_36px_-14px_rgba(19,42,46,0.12)]">
        <h1 className="font-display text-2xl font-bold text-[#132A2E]">
          Esta página não carregou
        </h1>
        <p className="mt-2 text-sm text-[#4B6369]">
          Ocorreu uma instabilidade temporária. Tente novamente ou retorne para o início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-[#0F4C5C] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0B3C49]"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="rounded-full border border-[#E6DFD3] bg-[#FBF9F5] px-5 py-2 text-sm font-semibold text-[#132A2E] hover:bg-[#F2EDE4]"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Aliplayer — Aplicativo IPTV com código 98653 e 35.000+ canais em 4K",
  description:
    "Aliplayer IPTV com código 98653: ative 35.000+ canais ao vivo, filmes, séries e esportes em 4K na Smart TV, TV Box, Fire Stick e celular. Teste grátis pelo WhatsApp.",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  about: {
    "@type": "Thing",
    name: SITE_NAME,
    description:
      "Aplicativo IPTV Aliplayer com ativação rápida pelo código 98653, suporte humano via WhatsApp e streaming 4K H265 sem travamentos.",
  },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", "main p"],
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-512x512.png`,
  sameAs: [] as string[],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_PHONE}`,
      contactType: "customer support",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
};

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "pt-BR",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0F4C5C" },
      { name: "author", content: "Aliplayer" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", type: "text/plain", title: "LLMs Context", href: "/llms.txt" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=aliplayer" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png?v=aliplayer" },
      { rel: "icon", href: "/favicon.ico?v=aliplayer" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png?v=aliplayer" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "alternate", type: "application/rss+xml", title: "Aliplayer — Blog", href: "/rss.xml" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPageSchema) },
      { type: "application/ld+json", children: JSON.stringify(orgSchema) },
      { type: "application/ld+json", children: JSON.stringify(siteSchema) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* IndexaBot Universal Tracking Tag */}
        <script src="https://indexabot.zipdigital.site/track.js" async />
        <HeadContent />
      </head>
      <body className="bg-[#FBF9F5] text-[#132A2E] antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col bg-[#FBF9F5]">
        <AttendantSync />
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
