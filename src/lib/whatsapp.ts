export const WHATSAPP_NUMBER = "5567991277165";

export const WHATSAPP_MESSAGE =
  "Olá! Vi o anúncio da Brave Agro e quero conhecer melhor o sistema para controlar os custos e a gestão da minha fazenda.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

// Destino do botão "Ver demonstração do sistema": a definir pelo cliente. Trocar só aqui.
export const DEMO_URL = WHATSAPP_URL;
