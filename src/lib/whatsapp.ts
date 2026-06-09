import type { Settings } from "./types";

type TemplateValues = Record<string, string | number | undefined>;

export function renderTemplate(template: string, values: TemplateValues) {
  return Object.entries(values).reduce((message, [key, value]) => {
    return message.replaceAll(`{{${key}}}`, String(value ?? ""));
  }, template);
}

export function buildWhatsAppUrl(settings: Settings, message: string) {
  const number = settings.whatsapp_number.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
