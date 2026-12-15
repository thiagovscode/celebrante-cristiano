import { BookOpen, Info, Scale } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function Differences() {
  return (
    <section id="diferencial" aria-labelledby="dif-title" className="section-y">
      <div className="container-x">
        <SectionHeading id="dif-title" eyebrow="Dois papéis, um só cuidado" title="Celebrante Cristão e Juiz de Paz" />
        <div className="grid overflow-hidden rounded-md md:grid-cols-2">
          <Reveal className="bg-sand px-8 py-14 sm:px-14 sm:py-20">
            <BookOpen className="size-9 text-champagne" strokeWidth={1.1} aria-hidden />
            <h3 className="mt-8 text-4xl text-olive-deep sm:text-5xl">Celebrante Cristão</h3>
            <p className="mt-5 max-w-md text-lg text-graphite-soft">
              Condução de cerimônias com espiritualidade, mensagens cristãs, emoção e personalização.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="bg-olive-deep px-8 py-14 text-ivory sm:px-14 sm:py-20">
            <Scale className="size-9 text-champagne-soft" strokeWidth={1.1} aria-hidden />
            <h3 className="mt-8 text-4xl sm:text-5xl">Juiz de Paz</h3>
            <p className="mt-5 max-w-md text-lg text-ivory/75">
              Autoridade responsável pela celebração do casamento civil, dentro das atribuições legais e territoriais aplicáveis.
            </p>
          </Reveal>
        </div>
        <Reveal className="mx-auto mt-12 flex max-w-3xl gap-4 text-graphite-soft">
          <Info className="mt-1 size-5 shrink-0 text-champagne" strokeWidth={1.4} aria-hidden />
          <p>
            <strong className="font-medium text-graphite">Bom saber:</strong> uma cerimônia simbólica ou religiosa não é, automaticamente, um casamento civil com validade jurídica. O casamento civil segue procedimentos próprios, definidos em lei e pelo cartório. A cerimônia de fé e o ato civil são momentos distintos, e conversamos sobre cada um deles com clareza antes do grande dia.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
