import { ArrowRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "light" | "solid" | "outline";
  icon?: "whatsapp" | "arrow";
  className?: string;
};

const variants = {
  light: "bg-paper text-forest hover:bg-mist",
  solid: "bg-primary text-primary-foreground hover:bg-forest",
  outline: "border border-primary text-primary hover:bg-primary hover:text-primary-foreground",
} as const;

export function CtaButton({
  href,
  children,
  variant = "solid",
  icon = "whatsapp",
  className,
}: CtaButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex min-h-14 items-center justify-center gap-3 rounded-sm px-7 text-base font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        variants[variant],
        className,
      )}
    >
      {icon === "whatsapp" ? (
        <MessageCircle className="icon-wiggle size-5 shrink-0" aria-hidden />
      ) : null}
      <span>{children}</span>
      {icon === "arrow" ? (
        <ArrowRight
          className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden
        />
      ) : null}
    </a>
  );
}
