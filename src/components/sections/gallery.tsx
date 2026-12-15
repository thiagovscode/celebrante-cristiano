import { SectionHeading } from "@/components/shared/section-heading";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { galleryItems } from "@/data/gallery";
import { resolveImage } from "@/lib/images";

export function Gallery() {
  const items = galleryItems.map((g) => ({ ...g, resolvedSrc: resolveImage(g.src) }));
  return (
    <section id="galeria" aria-labelledby="galeria-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="galeria-title"
          eyebrow="Galeria"
          title="Momentos que ficam para sempre"
          description="Imagens ilustrativas — serão substituídas pelas fotografias e vídeos reais das cerimônias."
        />
        <GalleryGrid items={items} />
      </div>
    </section>
  );
}
