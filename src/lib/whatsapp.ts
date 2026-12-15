import { siteConfig } from "@/config/site";

export function buildWhatsAppUrl(message: string = siteConfig.whatsapp.defaultMessage) {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export type QuoteData = {
  nome: string;
  parceiro?: string;
  tipo: string;
  data?: string;
  local: string;
  mensagem?: string;
};

function formatDate(iso?: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

export function buildQuoteMessage(d: QuoteData) {
  const lines = [
    "Olá, Cristiano! Gostaria de solicitar um orçamento.",
    "",
    `*Nome:* ${d.nome}`,
    d.parceiro ? `*Parceiro(a):* ${d.parceiro}` : "",
    `*Tipo de cerimônia:* ${d.tipo}`,
    d.data ? `*Data prevista:* ${formatDate(d.data)}` : "*Data prevista:* ainda não definida",
    `*Cidade e local:* ${d.local}`,
    d.mensagem ? `*Mensagem:* ${d.mensagem}` : "",
  ];
  return lines.filter((l, i) => l !== "" || i === 1).join("\n");
}
