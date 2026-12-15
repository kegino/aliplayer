import { Star, ShieldCheck, KeyRound, Tv } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { ALIPLAYER_CODE, CHECKOUT_URL } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FBF9F5] pt-28 pb-16 sm:pt-32 sm:pb-24">
      {/* Subtle Mediterranean warm light radial backdrops */}
      <div
        className="pointer-events-none absolute -top-24 right-0 -z-0 h-[420px] w-[420px] rounded-full bg-[#B45309]/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 -z-0 h-[360px] w-[360px] rounded-full bg-[#0F4C5C]/7 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left 6 cols — Editorial Copy & Conversion */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D97706]/45 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#9A5204] shadow-[0_6px_18px_-10px_rgba(217,119,6,0.35)]">
            <span className="size-2 rounded-full bg-[#B45309]" aria-hidden="true" />
            Aliplayer Oficial • Código {ALIPLAYER_CODE} • Teste Grátis
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#132A2E] sm:text-5xl xl:text-[3.5rem]">
            Aliplayer em 4K:{" "}
            <span className="editorial-accent-text">35.000+ canais</span>{" "}
            com ativação pelo código {ALIPLAYER_CODE}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B6369] sm:text-lg">
            Transforme sua Smart TV, TV Box, Fire Stick ou celular em uma central completa de TV ao vivo, filmes, séries e esportes em 60fps sem travamentos. Ativação direta com o <strong className="font-semibold text-[#132A2E]">código {ALIPLAYER_CODE}</strong> pelo WhatsApp e planos a partir de <strong className="font-semibold text-[#0F4C5C]">R$35</strong>.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
              variant="primary"
              size="lg"
            />
          </div>

          {/* Editorial Social Proof */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#E6DFD3] pt-6">
            <div className="flex items-center gap-1.5" aria-label="Avaliação 4,9 de 5 estrelas">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
              ))}
              <span className="ml-1 font-display text-base font-bold text-[#132A2E]">4,9/5</span>
            </div>
            <p className="text-sm text-[#4B6369]">
              Mais de <strong className="font-semibold text-[#132A2E]">6.100 instalações ativas</strong> no Aliplayer
            </p>
          </div>
        </div>

        {/* Right 6 cols — Warm Framed 16:9 Media + Floating Deep Petrol Card */}
        <div className="lg:col-span-6">
          <div className="relative pb-10 sm:pb-12">
            <div className="rounded-3xl border-2 border-[#D97706]/35 bg-white p-2.5 shadow-[0_24px_60px_-24px_rgba(19,42,46,0.28)]">
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#132A2E]">
                <img
                  src={heroBg}
                  alt="Aliplayer IPTV exibindo cinema em 4K, séries e canais ao vivo sem travar"
                  title="Aliplayer — Streaming 4K com código 98653"
                  width={1920}
                  height={1080}
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#132A2E]/65 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#132A2E]/85 px-3.5 py-1.5 text-xs font-semibold text-[#FBF9F5] backdrop-blur-md">
                  <Tv className="size-3.5 text-[#D97706]" aria-hidden="true" />
                  4K • Full HD • H265
                </div>
              </div>
            </div>

            {/* Floating Deep Petrol-Teal Status Card */}
            <div className="relative -mt-8 mx-4 sm:mx-6 rounded-2xl bg-[#0F4C5C] p-5 text-[#FBF9F5] shadow-[0_20px_44px_-14px_rgba(15,76,92,0.55)] border border-[#2DD4BF]/25">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#B45309] text-white">
                    <KeyRound className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold tracking-tight sm:text-base">
                      Código {ALIPLAYER_CODE} • 35.000+ Canais 4K • Ativação em 5 min
                    </p>
                    <p className="mt-0.5 text-xs text-[#D5E6EA]">
                      Smart TV Samsung/LG • Android TV • TV Box • Fire Stick • Celular
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-[#FBF9F5]">
                  <ShieldCheck className="size-3.5 text-[#2DD4BF]" aria-hidden="true" />
                  Online 24h
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
