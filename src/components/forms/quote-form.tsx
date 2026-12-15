"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ExternalLink } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/icons";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ceremonyTypes, quoteSchema, type QuoteFormValues } from "@/lib/validations";
import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-md border border-graphite/20 bg-ivory px-4 py-3.5 text-base text-graphite outline-none transition placeholder:text-graphite/40 focus:border-champagne focus:ring-4 focus:ring-champagne/15 aria-[invalid=true]:border-red-700/60";

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-graphite">
        {label} {optional && <span className="text-graphite-soft">(opcional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export function QuoteForm() {
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormValues>({ resolver: zodResolver(quoteSchema), defaultValues: { consent: false, tipo: "" } });

  const today = new Date().toISOString().split("T")[0];

  const onSubmit = (values: QuoteFormValues) => {
    // Nenhum dado é armazenado: apenas montamos a mensagem e abrimos o WhatsApp.
    const url = buildWhatsAppUrl(buildQuoteMessage(values));
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const a11y = (name: keyof QuoteFormValues) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 rounded-md bg-ivory p-6 shadow-[0_30px_70px_-40px_rgba(45,52,38,0.45)] sm:p-10">
      <div>
        <h3 className="text-3xl text-olive-deep">Solicite um orçamento</h3>
        <p className="mt-2 text-sm text-graphite-soft">Ao enviar, o WhatsApp abrirá com a mensagem já preenchida. Nada é armazenado neste site.</p>
      </div>

      <Field id="nome" label="Seu nome" error={errors.nome?.message}>
        <input id="nome" autoComplete="name" className={inputClass} {...register("nome")} {...a11y("nome")} />
      </Field>
      <Field id="parceiro" label="Nome do(a) parceiro(a)" optional error={errors.parceiro?.message}>
        <input id="parceiro" className={inputClass} {...register("parceiro")} {...a11y("parceiro")} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="tipo" label="Tipo de cerimônia" error={errors.tipo?.message}>
          <select id="tipo" className={inputClass} {...register("tipo")} {...a11y("tipo")}>
            <option value="">Selecione…</option>
            {ceremonyTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field id="data" label="Data prevista" optional error={errors.data?.message}>
          <input id="data" type="date" min={today} className={inputClass} {...register("data")} {...a11y("data")} />
        </Field>
      </div>
      <Field id="local" label="Cidade e local do evento" error={errors.local?.message}>
        <input id="local" placeholder="Ex.: cidade e nome do espaço" className={inputClass} {...register("local")} {...a11y("local")} />
      </Field>
      <Field id="mensagem" label="Mensagem adicional" optional error={errors.mensagem?.message}>
        <textarea id="mensagem" rows={4} className={cn(inputClass, "resize-y")} {...register("mensagem")} {...a11y("mensagem")} />
      </Field>

      <div>
        <div className="flex items-start gap-3">
          <input id="consent" type="checkbox" className="mt-1 size-5 shrink-0 accent-olive" {...register("consent")} {...a11y("consent")} />
          <label htmlFor="consent" className="text-sm text-graphite-soft">
            Concordo em enviar estas informações ao Cristiano pelo WhatsApp para fins de orçamento, conforme a{" "}
            <Link href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-olive" target="_blank">
              Política de Privacidade
            </Link>
            .
          </label>
        </div>
        {errors.consent && <p id="consent-error" role="alert" className="mt-1.5 text-sm text-red-800">{errors.consent.message}</p>}
      </div>

      <Button type="submit" variant="wa" size="lg" className="w-full">
        <WhatsAppIcon /> Enviar pelo WhatsApp
      </Button>

      {waUrl && (
        <p role="status" className="text-center text-sm text-graphite-soft">
          Abrindo o WhatsApp… Se nada aconteceu,{" "}
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-olive underline underline-offset-2">
            clique aqui <ExternalLink className="size-3.5" />
          </a>
          .
        </p>
      )}
    </form>
  );
}
