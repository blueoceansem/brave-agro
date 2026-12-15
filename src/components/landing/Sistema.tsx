import { useState, type CSSProperties } from "react";

import logo from "@/assets/brave-agro-logo-branco.webp.asset.json";
import maquina from "@/assets/colheitadeira.webp.asset.json";
import { DEMO_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

import { CtaButton } from "./CtaButton";
import { Reveal } from "./Reveal";

type Row = { label: string; value: string; pct: number };
type Tab = { id: string; label: string; rows: Row[] };

const tabs: Tab[] = [
  {
    id: "talhao",
    label: "Custo por talhão",
    rows: [
      { label: "Talhão 03", value: "R$ 3.420 / ha", pct: 66 },
      { label: "Talhão 07", value: "R$ 3.980 / ha", pct: 80 },
      { label: "Talhão 12", value: "R$ 2.910 / ha", pct: 54 },
      { label: "Pomar 02", value: "R$ 5.160 / ha", pct: 96 },
    ],
  },
  {
    id: "estoque",
    label: "Insumos e estoque",
    rows: [
      { label: "Glifosato", value: "1.240 L", pct: 78 },
      { label: "Ureia", value: "18 t", pct: 52 },
      { label: "Semente de soja", value: "320 sc", pct: 34 },
      { label: "Sal mineral", value: "95 sc", pct: 61 },
    ],
  },
  {
    id: "diesel",
    label: "Diesel e máquinas",
    rows: [
      { label: "Colheitadeira", value: "980 L", pct: 94 },
      { label: "Trator 01", value: "412 L", pct: 62 },
      { label: "Pulverizador", value: "265 L", pct: 44 },
      { label: "Caminhão", value: "190 L", pct: 30 },
    ],
  },
  {
    id: "financeiro",
    label: "Financeiro",
    rows: [
      { label: "Contas a pagar", value: "R$ 84.300", pct: 72 },
      { label: "Extratos bancários", value: "3 contas", pct: 40 },
      { label: "Notas fiscais", value: "27 no mês", pct: 58 },
      { label: "Pago no mês", value: "R$ 212.900", pct: 88 },
    ],
  },
];

export function Sistema() {
  const [active, setActive] = useState("talhao");
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <section id="sistema" className="border-t border-border bg-background py-20 md:py-28">
      <div className="shell">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-primary">Conheça o sistema</p>
            <h2 className="display mt-4 text-[clamp(2rem,4.6vw,3.5rem)] text-balance">
              Veja como é simples ter o controle da sua fazenda.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Conheça na prática as ferramentas da Brave Agro e descubra como centralizar a gestão
              da sua produção, acompanhar os custos e organizar a rotina da fazenda em um só lugar.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
          <Reveal variant="zoom">
            <div className="overflow-hidden rounded-sm border border-border bg-paper shadow-card">
              <div className="flex items-center gap-4 bg-forest px-5 py-4 text-paper">
                <img src={logo.url} alt="" width={300} height={110} loading="lazy" className="h-6 w-auto" />
                <div className="flex gap-1.5" aria-hidden>
                  <span className="size-2 rounded-full bg-mint" />
                  <span className="size-2 rounded-full bg-mint/50" />
                  <span className="size-2 rounded-full bg-mint/25" />
                </div>
              </div>
              <div
                role="tablist"
                aria-label="Ferramentas do sistema"
                className="flex gap-1 overflow-x-auto border-b border-border px-3 sm:px-5"
              >
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={tab.id === active}
                    onClick={() => setActive(tab.id)}
                    className={cn(
                      "-mb-px shrink-0 border-b-[3px] px-3 py-4 text-sm font-semibold transition-colors",
                      tab.id === active
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              {current ? (
                <ul key={current.id} role="tabpanel" className="space-y-5 p-5 sm:p-7">
                  {current.rows.map((row, index) => (
                    <li key={row.label}>
                      <div className="flex items-baseline justify-between gap-4 text-sm">
                        <span className="font-medium text-muted-foreground">{row.label}</span>
                        <span className="font-semibold">{row.value}</span>
                      </div>
                      <div className="mt-2 h-2.5 bg-secondary">
                        <div
                          className="bar-grow h-full bg-primary"
                          style={
                            { width: `${row.pct}%`, "--bar-delay": `${index * 110}ms` } as CSSProperties
                          }
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Dados de exemplo</p>
          </Reveal>

          <Reveal variant="right" delay={150} className="flex flex-col gap-10">
            <div className="cut-b hidden bg-paper p-[3px] drop-shadow-xl lg:block">
              <img
                src={maquina.url}
                alt="Colheitadeira trabalhando na lavoura"
                loading="lazy"
                decoding="async"
                width={900}
                height={607}
                className="cut-b aspect-[4/3] w-full object-cover"
              />
            </div>
            <CtaButton href={DEMO_URL} variant="solid" icon="arrow" className="w-full sm:w-auto lg:w-full">
              Ver demonstração do sistema
            </CtaButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
