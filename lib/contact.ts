// WhatsApp de OpoLab (fase F). The number lives in the deployment, not in the
// code: set NEXT_PUBLIC_WHATSAPP_NUMBER (with country code, e.g. 34600111222).
// Without it, the WhatsApp buttons simply do not show.

/** Digits only, with country code; null when it is not a usable number. */
export function parseWhatsappNumber(value: unknown): string | null {
  if (typeof value !== "string") return null;

  const digits = value.replace(/[^\d]/g, "").replace(/^00/, "");

  return digits.length >= 9 && digits.length <= 15 ? digits : null;
}

/** Link that opens a WhatsApp chat with the message already written. */
export function whatsappLink(number: unknown, message: string): string | null {
  const digits = parseWhatsappNumber(number);

  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null;
}

export function storeWhatsappMessage(specialtyName: string | null) {
  return specialtyName
    ? `Hola, uso OpoLab y me interesan los temas desarrollados de ${specialtyName}.`
    : "Hola, uso OpoLab y me interesan los temas desarrollados.";
}
