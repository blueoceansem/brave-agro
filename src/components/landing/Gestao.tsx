import { Fuel, MapPinned, Package, Wallet, type LucideIcon } from "lucide-react";

import { FieldLines } from "./FieldLines";
import { Reveal } from "./Reveal";

const items: { title: string; text: string; icon: LucideIcon; iconClass: string }[] = [
  {
    title: "Insumos e estoque:",
    text: "acompanhe tudo o que entrou, saiu e ainda está disponível no galpão.",
    icon: Package,
    iconClass: "icon-float",
  },
  {
    title: "Diesel e máquinas:",
    text: "controle o consumo de combustível e os custos de manutenção de cada máquina.",
    icon: Fuel,
    iconClass: "icon-wiggle",
  },
  {
    title: "Custo por talhão:",
    text: "saiba quanto está sendo investido em cada área da produção.",
    icon: MapPinned,
    iconClass: "icon-pulse",
  },
  {
    title: "Financeiro:",
    text: "organize contas a pagar, extratos bancários e notas fiscais em um só lugar.",
    icon: Wallet,
    iconClass: "icon-float",
  },
];

export function Gestao() {
  return (
    <section id="gestao" className="relative overflow-hidden bg-ink py-20 text-paper md:py-28">
      <FieldLines className="text-mint/10" />
      <div className="shell relative grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <Reveal variant="left" className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-mint">Gestão completa</p>
          <h2 className="display mt-4 text-[clamp(2rem,4.6vw,3.5rem)] text-balance">
            Tudo o que acontece na sua fazenda, sob controle.
          </h2>
        </Reveal>

        <ul>
          {items.map((item, index) => (
            <li key={item.title} className="border-b border-paper/15 first:border-t lg:first:border-t-0">
              <Reveal delay={index * 110} variant="right">
                <div className="group flex gap-5 py-7 md:gap-7 md:py-8">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-sm border border-mint/40 text-mint transition-colors duration-300 group-hover:bg-mint group-hover:text-ink">
                    <span className={item.iconClass}>
                      <item.icon className="icon-draw size-6" strokeWidth={1.75} aria-hidden />
                    </span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="display text-xl text-mint md:text-2xl">{item.title}</h3>
                    <p className="mt-2 max-w-[520px] text-base leading-relaxed text-mist md:text-lg">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
