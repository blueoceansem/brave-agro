import { Check, FileText, Laptop, Smartphone, Tablet } from "lucide-react";

import { Reveal } from "./Reveal";

const points = [
  "Registre gastos diretamente pelo celular, de forma rápida e prática.",
  "Acesse o sistema pelo celular, computador ou tablet.",
  "Receba notas fiscais automaticamente pelo XML ou pela integração com o SIEG.",
  "Registre as informações no momento em que acontecem, sem depender de voltar ao escritório.",
];

function Phone() {
  return (
    <div className="relative mx-auto w-[270px]" aria-hidden>
      <div className="rounded-[2.4rem] border-[9px] border-ink bg-background shadow-float">
        <div className="flex items-center justify-between rounded-t-[1.7rem] bg-forest px-5 py-4 text-paper">
          <span className="text-sm font-semibold">Novo gasto</span>
          <span className="rounded-sm border border-mint/50 px-1.5 py-0.5 text-[0.55rem] tracking-[0.2em] text-mint">
            CAMPO
          </span>
        </div>
        <div className="space-y-3 px-4 pt-5 pb-8">
          {[
            ["Valor", "R$ 1.250,00"],
            ["Categoria", "Diesel"],
            ["Talhão", "Talhão 07"],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-[0.65rem] font-medium text-muted-foreground">{label}</p>
              <div className="mt-1 rounded-sm border border-border bg-paper px-3 py-2.5 text-sm font-semibold">
                {value}
              </div>
            </div>
          ))}
          <div className="mt-2 flex h-11 items-center justify-center gap-2 rounded-sm bg-forest text-sm font-semibold text-paper">
            <Check className="icon-pulse size-4" /> Salvar
          </div>
        </div>
      </div>

      <div className="drift absolute top-[46%] -right-10 w-[190px] rounded-sm bg-paper p-4 shadow-float sm:-right-24">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-accent text-primary">
            <FileText className="icon-wiggle size-4.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[0.6rem] tracking-[0.2em] text-muted-foreground uppercase">XML · SIEG</p>
            <p className="text-sm font-semibold">Nota fiscal recebida</p>
          </div>
        </div>
        <div className="mt-3 h-1 bg-secondary">
          <div className="bar-grow h-full w-full bg-brand" />
        </div>
      </div>

      <div className="absolute bottom-12 -left-6 flex gap-2 rounded-sm bg-forest p-3 text-mint shadow-card sm:-left-16">
        <Smartphone className="icon-float size-5" />
        <Laptop className="icon-float size-5 [animation-delay:400ms]" />
        <Tablet className="icon-float size-5 [animation-delay:800ms]" />
      </div>
      <p className="mt-10 text-center text-xs text-muted-foreground">Dados de exemplo</p>
    </div>
  );
}

export function Simples() {
  return (
    <section id="simples" className="overflow-hidden bg-paper py-20 md:py-28">
      <div className="shell grid grid-cols-1 items-center gap-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow text-primary">Simples de usar</p>
            <h2 className="display mt-4 text-[clamp(1.9rem,4.2vw,3.25rem)] text-balance">
              Feito para quem está no campo, não para ficar preenchendo planilhas.
            </h2>
          </Reveal>
          <ol className="mt-10">
            {points.map((point, index) => (
              <li key={point} className="border-b border-border first:border-t">
                <Reveal delay={index * 110}>
                  <div className="flex gap-5 py-6">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {index + 1}
                    </span>
                    <p className="min-w-0 text-lg leading-relaxed text-muted-foreground">{point}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal variant="right" className="pb-6">
          <Phone />
        </Reveal>
      </div>
    </section>
  );
}
