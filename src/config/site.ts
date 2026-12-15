/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 * Edite aqui: nome, telefone, Instagram, e-mail, cidade/região e URL.
 * Valores marcados como EXEMPLO devem ser substituídos pelos dados reais.
 */
export const siteConfig = {
  name: "Cristiano",
  role: "Celebrante Cristão | Juiz de Paz",
  title: "Celebrante Cristão e Juiz de Paz",
  description:
    "Cristiano, celebrante cristão e Juiz de Paz: casamento cristão, casamento civil, casamento civil em diligência (fora do cartório), renovação de votos e cerimônias personalizadas.",
  // URL final do site publicado (sem barra no final)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.seudominio.com.br",
  locale: "pt_BR",

  whatsapp: {
    // Somente números: código do país (55) + DDD + número. EXEMPLO — substituir.
    number: "5500000000000",
    display: "(00) 00000-0000",
    defaultMessage:
      "Olá, Cristiano! Conheci seu site e gostaria de obter informações sobre a celebração do meu casamento.",
  },

  instagram: { handle: "seuinstagram", url: "https://www.instagram.com/seuinstagram" },
  email: "contato@seudominio.com.br",

  location: {
    city: "[CIDADE]",
    region: "[REGIÃO/UF]",
    serviceArea: "[CIDADE] e região",
  },

  /** Placeholders editáveis exibidos nas seções (substitua quando tiver as informações reais). */
  profile: {
    story:
      "[EDITAR] Conte aqui a trajetória do Cristiano: como começou a celebrar, o que o motivou e o propósito do seu trabalho.",
    education: "[EDITAR] Formação / cursos",
    experience: "[EDITAR] Tempo de atuação",
    ceremonies: "[EDITAR] Número de cerimônias",
    credentials: "[EDITAR] Nomeação / registros",
  },
} as const;
