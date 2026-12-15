import type { CSSProperties } from "react";

import heroDesktop from "@/assets/trator-entardecer-desktop.webp.asset.json";
import heroMobile from "@/assets/trator-entardecer-mobile.webp.asset.json";
import { WHATSAPP_URL } from "@/lib/whatsapp";

import { CtaButton } from "./CtaButton";

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;
const bar = (ms: number) => ({ "--bar-delay": `${ms}ms` }) as CSSProperties;

const costs = [
  { label: "Insumos", value: "R$ 2.140", width: "86%" },
  { label: "Diesel", value: "R$ 620", width: "42%" },
  { label: "Máquinas", value: "R$ 1.220", width: "64%" },
];

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-night text-paper">
      <picture>
        <source media="(min-width: 1024px)" srcSet={heroDesktop.url} />
        <img
          src={heroMobile.url}
          alt="Trator na lavoura ao entardecer"
          className="hero-photo"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
      </picture>
      {/* legibility gradients */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-night/60 via-transparent via-20% to-transparent lg:bg-linear-to-r lg:from-night lg:via-night/70 lg:via-40% lg:to-transparent lg:to-70%"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 hidden h-40 bg-linear-to-t from-night to-transparent lg:block"
      />

      <div className="shell relative flex min-h-[clamp(640px,100svh,880px)] flex-col justify-end pt-[52vw] pb-28 sm:pt-[46vw] md:pb-16 lg:justify-center lg:pt-28 lg:pb-20">
        <div className="max-w-[640px]">
          <p className="eyebrow rise text-mint" style={delay(100)}>
            Controle da sua fazenda
          </p>
          <h1
            className="display rise mt-5 text-[clamp(2.15rem,6.2vw,4.25rem)] font-extrabold text-balance"
            style={delay(220)}
          >
            Saiba exatamente quanto custa produzir em cada área da sua fazenda.
          </h1>
          <p
            className="rise mt-6 max-w-[520px] text-lg leading-relaxed text-mist md:text-xl"
            style={delay(360)}
          >
            Controle os gastos com insumos, diesel, máquinas, estoque e financeiro em um único
            sistema.
          </p>
          <div className="rise mt-9 flex flex-col items-start gap-4" style={delay(500)}>
            <CtaButton href={WHATSAPP_URL} variant="light" className="w-full sm:w-auto">
              Falar com um especialista
            </CtaButton>
            <p className="flex items-center gap-2.5 text-sm text-sage">
              <span className="relative flex size-2.5">
                <span className="ring-ping absolute inset-0 rounded-full bg-mint" />
                <span className="relative size-2.5 rounded-full bg-mint" />
              </span>
              Atendimento pelo WhatsApp, sem compromisso.
            </p>
          </div>
        </div>

        {/* floating sample card, like the reference's field cards */}
        <div
          className="rise absolute right-5 bottom-16 hidden w-[310px] md:right-8 lg:block xl:right-14"
          style={delay(750)}
          aria-hidden
        >
          <div className="drift rounded-sm bg-paper p-5 text-ink shadow-float">
            <p className="text-[0.62rem] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              Safra 25/26 · Talhão 07
            </p>
            <p className="display mt-2 text-2xl">R$ 3.980 por ha</p>
            <ul className="mt-4 space-y-3">
              {costs.map((cost, index) => (
                <li key={cost.label}>
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-muted-foreground">{cost.label}</span>
                    <span>{cost.value}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 bg-secondary">
                    <div
                      className="bar-grow h-full bg-brand"
                      style={{ width: cost.width, ...bar(1100 + index * 160) }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.65rem] text-muted-foreground">Dados de exemplo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
