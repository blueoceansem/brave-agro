import { describe, expect, it } from "vitest";

import { WHATSAPP_URL } from "@/lib/whatsapp";

describe("WhatsApp link", () => {
  it("opens the chat with the automatic message from the copy", () => {
    const url = new URL(WHATSAPP_URL);
    expect(url.host).toBe("wa.me");
    expect(url.searchParams.get("text")).toBe(
      "Olá! Vi o anúncio da Brave Agro e quero conhecer melhor o sistema para controlar os custos e a gestão da minha fazenda.",
    );
  });
});
