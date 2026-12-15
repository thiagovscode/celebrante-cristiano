import { Quote } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { testimonials } from "@/data/testimonials";
import { withBase } from "@/lib/utils";

export function Testimonials() {
  return (
    <section id="depoimentos" aria-labelledby="dep-title" className="section-y bg-sand/60">
      <div className="container-x">
        <SectionHeading
          id="dep-title"
          eyebrow="Depoimentos"
          title="Palavras de quem já celebrou"
          description="Conteúdo demonstrativo — os depoimentos abaixo são exemplos e serão substituídos pelos depoimentos reais dos casais."
        />
        <ul className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={t.id}>
              <Reveal delay={i * 0.1} className="h-full">
                <figure className="relative flex h-full flex-col rounded-md bg-ivory p-8 shadow-[0_20px_50px_-30px_rgba(45,52,38,0.35)] sm:p-10">
                  {t.isExample && (
                    <span className="absolute right-6 top-6 rounded-full border border-champagne/60 px-3 py-0.5 text-[0.62rem] uppercase tracking-[0.2em] text-champagne">
                      Exemplo
                    </span>
                  )}
                  <Quote className="size-8 text-champagne/70" strokeWidth={1.2} aria-hidden />
                  <blockquote className="mt-5 flex-1 font-serif text-2xl italic leading-snug text-graphite">{t.text}</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4 border-t border-graphite/10 pt-6">
                    {t.photo ? (
                      <Image src={withBase(t.photo)} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                    ) : (
                      <span aria-hidden className="grid size-12 place-items-center rounded-full bg-sand font-serif text-champagne">
                        N&amp;N
                      </span>
                    )}
                    <span>
                      <span className="block text-graphite">{t.couple}</span>
                      <span className="text-sm text-graphite-soft">{t.context}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
