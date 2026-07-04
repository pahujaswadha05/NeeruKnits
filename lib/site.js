// TODO before going live: replace with Neeru's real WhatsApp number.
export const WHATSAPP_NUMBER = "91XXXXXXXXXX";

export function whatsappLink(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
