import { Beef, Citrus, Wheat, type LucideIcon } from "lucide-react";

import graos from "@/assets/colheita-graos.webp.asset.json";
import gado from "@/assets/gado-pasto.webp.asset.json";
import pomar from "@/assets/pomar-laranja.webp.asset.json";

import { Reveal } from "./Reveal";

type Item = {
  name: string;
  text: string;
  image: string;
  alt: string;
  cut: string;
  icon: LucideIcon;
  iconClass: string;
};

const items: Item[] = [
  {
    name: "Grãos",
    text: "acompanhe os custos de cada safra, do plantio à colheita, com controle de insumos e diesel por talhão.",
    image: graos.url,
    alt: "Colheitadeira vista de cima na lavoura de grãos",
    cut: "cut-a",
    icon: Wheat,
    iconClass: "icon-wiggle",
  },
  {
    name: "Fruticultura",
    text: "saiba quanto custa produzir em cada talhão e acompanhe os gastos de cada pomar.",
    image: pomar.url,
    alt: "Pomar de laranja ao entardecer",
    cut: "cut-b",
    icon: Citrus,
    iconClass: "icon-spin",
  },
  {
    name: "Pecuária",
    text: "controle os gastos da criação, o estoque de insumos e a manutenção das máquinas em um só lugar.",
    image: gado.url,
    alt: "Gado nelore no pasto",
    cut: "cut-c",
    icon: Beef,
    iconClass: "icon-float",
  },
];

export function Producao() {
  return (
    <section id="producao" className="bg-background py-20 md:py-28">
      <div className="shell">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-primary">Para a sua produção</p>
          <h2 className="display mt-4 text-[clamp(2rem,4.6vw,3.5rem)] text-balance">
            Um sistema para cada tipo de fazenda.
          </h2>
        </Reveal>
        <div className="mt-8 h-[3px] w-full bg-primary md:mt-10" />

        <div className="mt-12 grid gap-14 md:mt-16 md:grid-cols-3 md:gap-8 lg:gap-12">
          {items.map((item, index) => (
            <Reveal key={item.name} delay={index * 140} variant="zoom">
              <article className="group">
                <div className="relative">
                  <div
                    className={`${item.cut} bg-paper p-[3px] drop-shadow-xl transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      width={900}
                      height={600}
                      className={`${item.cut} aspect-[4/3] w-full object-cover`}
                    />
                  </div>
                  <span className="absolute top-[14%] left-[9%] rounded-full bg-paper px-4 py-1.5 text-sm font-semibold shadow-card">
                    {item.name}
                  </span>
                  <span className="absolute right-[4%] -bottom-5 flex size-16 items-center justify-center rounded-sm bg-paper text-primary shadow-card">
                    <item.icon className={`${item.iconClass} size-7`} strokeWidth={1.75} aria-hidden />
                  </span>
                </div>
                <p className="mt-10 text-lg leading-relaxed text-muted-foreground">
                  <strong className="font-semibold text-foreground">{item.name}:</strong>{" "}
                  {item.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
