import { createFileRoute } from "@tanstack/react-router";

import { CtaFinal } from "@/components/landing/CtaFinal";
import { Gestao } from "@/components/landing/Gestao";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Producao } from "@/components/landing/Producao";
import { Simples } from "@/components/landing/Simples";
import { Sistema } from "@/components/landing/Sistema";
import { StickyCta } from "@/components/landing/StickyCta";

const title = "Brave Agro — Controle da sua fazenda";
const description =
  "Controle os gastos com insumos, diesel, máquinas, estoque e financeiro em um único sistema.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Producao />
        <Gestao />
        <Simples />
        <Sistema />
        <CtaFinal />
      </main>
      <StickyCta />
    </>
  );
}
