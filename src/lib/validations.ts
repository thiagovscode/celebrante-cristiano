import { z } from "zod";

export const ceremonyTypes = [
  "Casamento Cristão",
  "Casamento Civil",
  "Casamento Civil em Diligência",
  "Renovação de Votos",
  "Cerimônia Personalizada",
  "Ainda não sei / quero orientação",
] as const;

export const quoteSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome.").max(80, "Nome muito longo."),
  parceiro: z.string().trim().max(80, "Nome muito longo.").optional(),
  tipo: z.string().min(1, "Selecione o tipo de cerimônia."),
  data: z
    .string()
    .optional()
    .refine((v) => {
      if (!v) return true;
      const picked = new Date(`${v}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return !Number.isNaN(picked.getTime()) && picked >= today;
    }, "A data prevista não pode estar no passado."),
  local: z.string().trim().min(3, "Informe a cidade e o local do evento.").max(120, "Texto muito longo."),
  mensagem: z.string().trim().max(600, "Máximo de 600 caracteres.").optional(),
  consent: z.boolean().refine((v) => v, "É necessário concordar para enviar."),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;
