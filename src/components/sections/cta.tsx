import { Reveal } from "@/components/shared/reveal";
import { WhatsAppLink } from "@/components/shared/whatsapp-link";

export function Cta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-olive-deep py-28 text-center text-ivory sm:py-40">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(184,152,90,0.22),transparent_60%)]" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-4xl">
          <span aria-hidden className="mx-auto mb-10 block h-px w-16 bg-champagne-soft" />
          <h2 id="cta-title" className="text-4xl sm:text-6xl lg:text-7xl">
            Vamos fazer parte de um dos momentos mais importantes da sua história?
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg text-ivory/75 sm:text-xl">
            Entre em contato e converse sobre a cerimônia que você sempre sonhou.
          </p>
          <WhatsAppLink size="lg" className="mt-11 w-full sm:w-auto" label="Fale com Cristiano pelo WhatsApp" />
        </Reveal>
      </div>
    </section>
  );
}
