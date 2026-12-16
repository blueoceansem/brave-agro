import logo from "@/assets/brave-agro-logo-branco.webp.asset.json";
import { WHATSAPP_URL } from "@/lib/whatsapp";

import { CtaButton } from "./CtaButton";
import { FieldLines } from "./FieldLines";
import { Reveal } from "./Reveal";

export function CtaFinal() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest py-24 text-paper md:py-32">
        <FieldLines className="text-mint/20" />
        <div className="shell relative">
          <Reveal className="max-w-3xl">
            <h2 className="display text-[clamp(2.1rem,5vw,3.9rem)] text-balance">
              Sua fazenda merece uma gestão mais organizada e eficiente.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist md:text-xl">
              Fale com um especialista da Brave Agro e veja como o sistema pode funcionar na
              realidade da sua produção.
            </p>
            <CtaButton href={WHATSAPP_URL} variant="light" className="mt-10 w-full sm:w-auto">
              Falar com um especialista
            </CtaButton>
            <p className="mt-10 border-t border-paper/15 pt-6 text-sm text-sage">
              Brave Agro · Dourados, MS · Atendimento para fazendas de todo o Brasil.
            </p>
          </Reveal>
        </div>
      </section>
      <footer className="bg-ink pt-10 pb-28 text-sage md:pb-10">
        <div className="shell flex items-center justify-between gap-6">
          <a href="https://braveagro.com.br/" className="shrink-0">
            <img src={logo.url} alt="Brave Agro" width={300} height={110} loading="lazy" className="h-8 w-auto" />
          </a>
          <p className="text-sm">© 2026 Brave Agro</p>
        </div>
      </footer>
    </>
  );
}
