import { MessageCircle } from "lucide-react";

import { WHATSAPP_URL } from "@/lib/whatsapp";

/** Fixed button shown only on phones. */
export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-paper/15 bg-ink/95 p-3 backdrop-blur-sm md:hidden">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-13 items-center justify-center gap-2.5 rounded-sm bg-paper text-base font-semibold text-forest"
      >
        <MessageCircle className="icon-wiggle size-5" aria-hidden />
        Falar com um especialista
      </a>
    </div>
  );
}
