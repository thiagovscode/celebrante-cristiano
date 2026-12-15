import { SectionHeading } from "@/components/shared/section-heading";
import { ServicesGrid } from "@/components/sections/services-grid";
import { services } from "@/data/services";
import { resolveImage } from "@/lib/images";

export function Services() {
  const items = services.map((s) => ({ ...s, resolvedImage: resolveImage(s.image) }));
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="section-y bg-sand/60">
      <div className="container-x">
        <SectionHeading
          id="servicos-title"
          eyebrow="Serviços"
          title="Uma cerimônia para cada momento da sua história"
          description="Escolha o formato que mais combina com vocês. Tudo pode ser conversado e ajustado pelo WhatsApp."
        />
        <div className="pb-12">
          <ServicesGrid items={items} />
        </div>
      </div>
    </section>
  );
}
