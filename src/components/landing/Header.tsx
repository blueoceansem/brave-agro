import { useEffect, useState } from "react";

import logo from "@/assets/brave-agro-logo-branco.webp.asset.json";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const links = [
  { href: "#producao", label: "Para a sua produção" },
  { href: "#gestao", label: "Gestão completa" },
  { href: "#simples", label: "Simples de usar" },
  { href: "#sistema", label: "Conheça o sistema" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "bg-forest shadow-card" : "bg-transparent",
      )}
    >
      <div className="shell flex h-[68px] items-center justify-between gap-6">
        <a href="https://braveagro.com.br/" className="shrink-0" aria-label="Brave Agro">
          <img src={logo.url} alt="Brave Agro" width={300} height={110} className="h-9 w-auto" />
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Seções">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[0.95rem] font-medium text-paper/90 transition-colors after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-mint after:transition-transform after:duration-300 hover:text-paper hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-11 items-center rounded-sm bg-paper px-5 text-[0.95rem] font-semibold text-forest transition-colors hover:bg-mist sm:inline-flex"
        >
          Falar com um especialista
        </a>
      </div>
    </header>
  );
}
