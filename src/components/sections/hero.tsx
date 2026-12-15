import { ArrowDown } from "lucide-react";
import { HeroMedia } from "@/components/sections/hero-media";
import { Reveal } from "@/components/shared/reveal";
import { WhatsAppLink } from "@/components/shared/whatsapp-link";
import { Button } from "@/components/ui/button";
import { resolveImage } from "@/lib/images";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-olive-deep">
      <HeroMedia
        src={resolveImage("/images/hero/hero.jpg")}
        alt="Cerimônia de casamento ao ar livre ao entardecer, com casal diante de um arco de flores"
      />
      <div className="container-x relative pb-28 pt-40 sm:pb-32 lg:pb-36">
        <Reveal y={16} className="mb-7 flex items-center gap-4">
          <span aria-hidden className="h-px w-10 bg-champagne-soft" />
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.32em] text-champagne-soft">
            Celebrante Cristão <span aria-hidden>|</span> <span className="sr-only">e </span>Juiz de Paz
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 id="hero-title" className="max-w-4xl text-[2.9rem] text-ivory sm:text-7xl lg:text-[6.25rem] lg:leading-[0.98]">
            Cada história de amor merece uma <em className="font-normal italic text-champagne-soft">celebração especial.</em>
          </h1>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mt-8 max-w-xl text-lg text-ivory/85 sm:text-xl">
            Celebrante Cristão e Juiz de Paz. Transformando momentos únicos em cerimônias marcadas pela fé, pelo amor e pela emoção.
          </p>
        </Reveal>
        <Reveal delay={0.4} className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Button asChild variant="light" size="lg">
            <a href="#servicos">Conheça os serviços</a>
          </Button>
          <WhatsAppLink size="lg" label="Converse pelo WhatsApp" />
        </Reveal>
      </div>
      <a
        href="#sobre"
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-ivory/70 transition hover:text-ivory sm:block"
      >
        <ArrowDown className="size-6 animate-bounce [animation-duration:2.5s] motion-reduce:animate-none" strokeWidth={1.2} />
      </a>
    </section>
  );
}
