import type { Testimonial } from "@/types";

/** Conteúdo DEMONSTRATIVO. Substitua por depoimentos reais e defina isExample: false. */
export const testimonials: Testimonial[] = [1, 2, 3].map((n) => ({
  id: `exemplo-${n}`,
  text: "Aqui entrará o depoimento real de um casal atendido, contando como foi a experiência da cerimônia.",
  couple: "Nome do casal",
  context: "Tipo de cerimônia · Cidade",
  isExample: true,
}));
